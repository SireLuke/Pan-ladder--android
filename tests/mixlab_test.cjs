"use strict";
const e=require("../mixlab/catalog.js");
function tests(e){let n=0;function ok(x){if(!x)throw Error("assertion "+n);n++}function reject(f){let b=false;try{f()}catch{b=true}ok(b)}
ok(new Set(e.catalog.map(x=>x.id)).size===e.catalog.length);ok(e.catalog.every(x=>["concept","prototype","experiment"].includes(x.grade)&&x.note));
for(const m of e.catalog)ok(e.parse(e.serialize([m.id]))[0]===m.id);
const ids=e.catalog.map(m=>m.id);ok(e.parse(e.serialize(ids)).length===ids.length);ok(e.normalize(["fold","rgge","fold"]).join()==="rgge,fold");reject(()=>e.parse('{"schema":"old","modules":[]}'));reject(()=>e.parse('{"schema":"mixlab-v1","modules":["__proto__"]}'));reject(()=>e.parse("x".repeat(16001)));reject(()=>e.normalize("fold"));reject(()=>e.brief(["fold"]));ok(e.assess(["rgge","fold","arith","vera","embankment"]).checks.some(x=>x.includes("COMPOSE-001")));ok(e.assess(["abom","e8"]).checks.some(x=>x.includes("V8 semantics")));ok(e.assess(["pillar-0","vera"]).checks.some(x=>x.includes("human oversight")));ok(e.brief(ids).includes("No execution or certification authorized"));return {assertions:n,modules:ids.length}}
console.log(JSON.stringify(tests(e)));
