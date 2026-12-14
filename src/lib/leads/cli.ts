import { runLeads, withLeads } from "./store.ts";

const args = process.argv.slice(2);
const path = process.env.LEADS_DB;
if (!path) throw Error("LEADS_DB fehlt");
const readOnly = !["add", "set", "init"].includes(args[0]);
console.log(JSON.stringify(withLeads(path, readOnly, (db) => runLeads(db, args))));
