import {createHmac} from 'node:crypto';
import {strFromU8,unzipSync} from "fflate";
import {expect, test, vi} from "vitest";
import {catalog,type Setup} from "../../src/lib/automation/catalog";
import {parseSetup,startCheckout} from "../../src/lib/automation/checkout";
import {openStore,claim,save,lookup} from "../../src/lib/automation/store";
import {paid,recordEvent,transaction,verifySignature} from "../../src/lib/automation/stripe";
import {processOrder,type Dependencies} from "../../src/lib/automation/process";
import {reviewKit} from "../../src/lib/automation/package";
import {inspectPage} from "../../src/lib/tools/site-check";

const review={kind:"review",company:"Müller & <Partner>",link:"https://g.page/r/example/review",color:"#125634"} as const;
const monitor={kind:"monitor",host:"lkmedia.net",form:true} as const;
const page={...inspectPage("<form></form>"),ms:20,bytes:100,host:"lkmedia.net"};
function session(kind:Setup["kind"]){
 const item=catalog[kind];
 return {id:"cs_live_fixture",status:"complete",payment_status:"paid",currency:"eur",amount_total:item.amount,mode:item.mode,livemode:true,payment_link:item.link,client_reference_id:"ref",customer_details:{email:"buyer@example.test"},subscription:"sub_fixture"};
}
function fixture(setup:Setup){
 const db=openStore(":memory:");
 db.prepare("INSERT INTO drafts VALUES(?,?,?)").run("ref",JSON.stringify(setup),1);
 const event={type:"checkout.session.completed",created:1,livemode:true,data:{object:session(setup.kind)}};
 for(let i=0;i<2;i++)transaction(db,()=>recordEvent(db,event,1));
 const o=claim(db,1)!;
 expect(o).toBeDefined();
 expect(claim(db,2)).toBeUndefined();
 const api={session:async()=>session(setup.kind),subscription:vi.fn(async()=>"active"),check:vi.fn(async()=>page),send:vi.fn(async()=>{})} satisfies Dependencies;
 return {db,o,api};
}
test("signatures bind the exact raw payload and expire",()=>{
 const t=12345678,body='{"ok":true}',key="unit test";
 const header="t="+t+",v1="+createHmac("sha256",key).update(t+"."+body).digest("hex");
 expect(verifySignature(body,header,key,t*1000)).toBe(true);
 expect(verifySignature(body+" ",header,key,t*1000)).toBe(false);
 expect(verifySignature(body,header,key,(t+301)*1000)).toBe(false);
});
test("checkout requires a running worker, validates the domain and only passes a random reference",async()=>{
 const db=openStore(":memory:");
 await expect(startCheckout(db,monitor,async()=>page)).rejects.toThrow("offline");
 db.prepare("INSERT INTO worker VALUES(1,?)").run(Date.now());
 expect(await startCheckout(db,monitor,async()=>({...page,form:false}))).toBeNull();
 const url=new URL((await startCheckout(db,monitor,async()=>page))!);
 expect(url.origin).toBe("https://buy.stripe.com");
 expect([...url.searchParams.keys()]).toEqual(["client_reference_id"]);
 expect(url.href).not.toContain(monitor.host);
 expect(()=>parseSetup(new URLSearchParams({...review,link:"https://google.com.example.org",business:"yes"}))).toThrow();
 expect(parseSetup(new URLSearchParams({...review,business:"yes"}))).toEqual(review);
 db.close();
});
test("no unpaid, cross-product, wrong currency, wrong price or test checkout is provisioned",()=>{
 const s=session("review");
 expect(paid("monitor",s)).toBe(false);
 for(const change of [{livemode:false},{payment_status:"unpaid"},{currency:"usd"},{amount_total:1},{payment_link:"another"}])expect(paid("review",{...s,...change})).toBe(false);
});
test("review delivery retries after mail failure and contains a printable page, escaped HTML, PNG and text",async()=>{
 const {db,o,api}=fixture(review);
 api.send.mockRejectedValueOnce(Error("offline"));
 await expect(processOrder(o,10,api)).rejects.toThrow();
 expect(lookup(db,o.session)?.state).toBe("pending");
 const result=await processOrder(o,20,api);
 expect(result?.state).toBe("delivered");
 save(db,result!);
 expect(claim(db,30)).toBeUndefined();
 const files=unzipSync(await reviewKit(review));
 expect(Object.keys(files)).toHaveLength(5);
 expect(strFromU8(files["bewertung.html"])).toContain("Müller &amp; &lt;Partner&gt;");
 expect(strFromU8(files["druckkarte-a5.html"])).toContain("window.print()");
 expect(files["qr-code.png"][0]).toBe(137);
 db.close();
});
test("two failures raise one alert, recovery clears it, subscription pauses and cancellation stops checks",async()=>{
 const {db,o,api}=fixture(monitor);
 let current=(await processOrder(o,1,api))!;
 expect(current.state).toBe("active");
 api.check.mockResolvedValue({...page,form:false});
 for(const step of [2,3,4])current=(await processOrder(current,step,api))!;
 expect(api.send).toHaveBeenCalledTimes(2);
 expect(current.down).toBe(true);
 api.check.mockResolvedValue(page);
 current=(await processOrder(current,5,api))!;
 expect(current.down).toBe(false);
 expect(api.send).toHaveBeenCalledTimes(3);
 api.subscription.mockResolvedValue("past_due");
 current=(await processOrder(current,6,api))!;
 expect(current.state).toBe("paused");
 api.subscription.mockResolvedValue("canceled");
 expect((await processOrder(current,7,api))?.state).toBe("closed");
 expect(api.check).toHaveBeenCalledTimes(5);
 db.close();
});
test("signed subscription state honors both billing period formats, ignores stale events and remains canceled",()=>{
 const db=openStore(":memory:");
 const change=(status:string,created:number)=>recordEvent(db,{livemode:true,type:"customer.subscription.updated",created,data:{object:{status,id:"sub_fixture",metadata:{lk_product:"monitor"},items:{data:[{price:{id:catalog.monitor.price},current_period_end:555}]}}}},Date.now());
 change("active",1);
 change("past_due",3);
 change("active",2);
 expect(db.prepare("SELECT status,until FROM subscriptions").get()).toMatchObject({status:"past_due",until:555});
 change("canceled",4);
 change("active",5);
 expect(db.prepare("SELECT status FROM subscriptions").get()?.status).toBe("canceled");
 db.close();
});
