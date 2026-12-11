import { expect,test } from "vitest";
import { inspectPage,publicHost,publicAddress } from "../../src/lib/tools/site-check";
import { ratingsNeeded,workflow } from "../../src/lib/tools/business";
import { preview } from "../../src/lib/product-preview";

test("only bare public hostnames and routable IPv4 destinations are accepted",()=>{
 expect(publicHost("https://LKMedia.net/")).toBe("lkmedia.net");
 for(const bad of ["localhost","http://127.1","https://example.com:444/","site.test","example.com/?account=123","example.org/admin","user@site.org","::1","10.0.0.1"])expect(()=>publicHost(bad)).toThrow();
 for(const bad of ["127.0.0.1","0.1.1.1","169.254.169.254","172.16.0.2","192.168.1.1","100.64.1.2","255.255.255.255","::1"])expect(publicAddress(bad)).toBe(false);
 expect(publicAddress("1.1.1.1")).toBe(true);
});
test("HTML check parses actual elements, ignores script text and decorative alt",()=>{
 expect(inspectPage('<title>Title</title><script>"<form>"</script><img src="/wp-content/a.png" alt=""><img><h1>Test</h1><a href="/kontakt">Kontakt</a>')).toMatchObject({title:true,form:false,wordpress:true,images:2,missing:1,headings:1,contact:true,description:false});
});
test("ratings round up only when necessary and handle perfect scores",()=>{
 expect(ratingsNeeded(80,4.2,4.5)).toBe(48);
 expect(ratingsNeeded(7,4.1,4.2)).toBe(1);
 expect(ratingsNeeded(2,5,5)).toBe(0);
 expect(ratingsNeeded(10,4,5)).toBeNull();
});
test("sensitive workflows and low volumes recommend a confined trial",()=>{
 const text=workflow("quote","low","sensitive","high");
 for(const part of ["Vorlage","Preisliste","erfundenen","freigeben"])expect(text).toContain(part);
});
test("product calculations, link checks and escaped WordPress block",()=>{
 expect(preview("angebotsrechner",["10","10","40","3"])?.title).toContain("170");
 expect(preview("seo-bericht",["10","100","3","100"])?.body).toContain("sinkender");
 expect(preview("bewertungsassistent",["Firma","https://google.com.example.org/"])).toBeNull();
 expect(preview("wordpress-vorlagen",["Handwerk","<div>"])?.block).toContain("&lt;div&gt;");
});
