import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, expect, it, vi } from 'vitest';
import { berlinDay, recordLead, runLeads, withLeads } from '../../src/lib/leads/store';
import { POST } from '../../src/pages/api/contact';

const send = vi.hoisted(() => vi.fn());
vi.mock('../../src/lib/mailer', () => ({ sendMail: send }));
afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  send.mockReset();
});

const id = 'aabbcc001122';
const range = ['2026-12-15', '2027-01-11'];
it('counts projects once by Berlin receipt date, retaining milestones and excluding non-leads', () => {
  expect(berlinDay(new Date('2026-12-14T23:00:00Z'))).toBe(range[0]);
  withLeads(':memory:', false, db => {
    recordLead(db, id, range[0], 'form', 'maintenance', 'referral', '/wartung');
    expect(runLeads(db, ['report', ...range])).toMatchObject([{pending:1, qualified:0}]);
    runLeads(db,['set', id,'quality=yes','meeting=yes']);
    runLeads(db,['set', id,'offer=yes','outcome=won']);
    runLeads(db,['add','phone',range[1],'seo','unknown']);
    runLeads(db,['add','phone','2027-01-12','seo','unknown']);
    expect(runLeads(db,['report',...range])).toMatchObject([
      {service:'maintenance',source:'/wartung',discovery:'referral',records:1,qualified:1,meetings:1,offers:1,won:1,paid:0},
      {service:'seo',channel:'phone',source:'',enquiries:1,pending:1},
    ]);
    for (const reason of ['duplicate','spam','existing','test']) {
      runLeads(db,['set',id,'quality='+reason]);
      expect(runLeads(db,['report', ...range])).toMatchObject([{enquiries:0,qualified:0,meetings:0,won:0},{}]);
    }
    expect(() => runLeads(db,['set',id,'paid=yes','name=private'])).toThrow();
    expect(() => runLeads(db,['set','000000000000','paid=yes'])).toThrow();
    expect(() => runLeads(db,['add','phone','2026-02-30','seo','unknown'])).toThrow();
    expect(() => runLeads(db,['report',range[1],range[0]])).toThrow();
    expect(runLeads(db,['set',id,'quality=yes'])).toMatchObject({paid:'no',offer:'yes'});
  });
});

async function submit(website='') {
  const body = new URLSearchParams({ name:'Private',email:'private@example.test',message:'Private',
    service:'maintenance',source:'/wartung',discovery:'google',website });
  return POST({request:new Request('http://localhost/api/contact',{method:'POST',body}),clientAddress:'127.0.0.1'} as Parameters<typeof POST>[0]);
}
it('persists only accepted form categories, linked to the mail by random ID',async () => {
  const dir=mkdtempSync(join(tmpdir(),'lk-leads-'));
  const path=join(dir,'db');
  vi.stubEnv('LEADS_DB',path);
  vi.spyOn(console,'error').mockImplementation(()=>{});
  try {
    expect((await submit('bot')).status).toBe(303);
    send.mockRejectedValueOnce(Error('SMTP'));
    expect((await submit()).status).toBe(503);
    expect(() => withLeads(path,true,()=>{})).toThrow();
    expect((await submit()).status).toBe(303);
    const mail=send.mock.calls.at(-1)?.[0].text;
    const ref=mail.match(/^Anfrage-ID: ([a-f0-9]{12})\n/)[1];
    const rows=withLeads(path,true,db=>runLeads(db,['list',berlinDay(),berlinDay()]));
    expect(rows).toEqual([{id:ref,day:berlinDay(),service:'maintenance',channel:'form',source:'/wartung',discovery:'google',quality:'open',meeting:'no',offer:'no',paid:'no',outcome:'open'}]);
  } finally { rmSync(dir,{recursive:true}); }
});
it('does not ask for a retry when storage fails after SMTP acceptance',async () => {
  vi.stubEnv('LEADS_DB',tmpdir());
  const error=vi.spyOn(console,'error').mockImplementation(()=>{});
  expect((await submit()).status).toBe(303);
  expect(send).toHaveBeenCalledTimes(1);
  expect(error.mock.calls).toEqual([['[contact] Anfrageauswertung fehlgeschlagen']]);
});
