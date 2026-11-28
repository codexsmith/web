import assert from "node:assert/strict";
import fs from "node:fs";
import { createHash } from "node:crypto";
import { informationPreservationPathway as p } from "../src/components/institutional/content/informationPreservationPathway.ts";
import { referenceLibrary } from "../src/components/institutional/content/referenceLibrary.ts";
const hash = value => createHash("sha256").update(JSON.stringify(value)).digest("hex");
assert.equal(hash(p),"bca96bf5e0c4ba70fffe403cba243f66288b3c34e9ff2a4545bcb5f3e00eff3e");
assert.equal(p.id,"information-preservation");
assert.deepEqual(p.stages.map(s=>s.id),Array.from({length:7},(_,i)=>`information-preservation-0${i+1}`));
const works=p.stages.flatMap(s=>s.works);
assert.equal(works.length,12); assert.equal(new Set(works.map(w=>w.workId)).size,12);
assert.equal(referenceLibrary.length,56);
for(const w of works){
  const ref=referenceLibrary.find(x=>x.id===w.workId);
  assert.ok(ref); assert.equal(w.title,ref.title); assert.deepEqual(w.authors,ref.authors); assert.equal(w.year,ref.year); assert.equal(w.catalogUrl,ref.source);
  assert.ok(w.scope && w.limit && w.locator && w.edition);
  assert.ok(["passage","supplement","overview"].includes(w.evidenceType));
}
assert.equal(works.filter(w=>w.evidenceType==="passage").length,10);
assert.deepEqual(works.filter(w=>w.evidenceType!=="passage").map(w=>w.workId).sort(),["aubin-viability","lebesgue-integral"]);
assert.ok(works.find(w=>w.workId==="kolmogorov-probability").locator.includes("Remark 2, p. 5"));
assert.ok(works.find(w=>w.workId==="cousot-abstraction").locator.includes("p. 242"));
for(const link of [...works.flatMap(w=>[w.catalogUrl,w.sourceUrl]),...p.supplements.map(w=>w.url)]){
  const u=new URL(link);assert.equal(u.protocol,"https:");assert.ok(!u.username&&!u.password);assert.ok(!/chatgpt\.com|codexsmith\/boundary-first-labs(?:\/|$)/i.test(link));
}
assert.equal(p.continuation.length,2);assert.equal(p.supplements.length,4);
for(const s of p.stages)assert.ok(s.prompt&&s.exercise&&s.answer&&s.limit&&s.bridge);
assert.ok(p.checkpoint.limit.includes("not new"));
const source=fs.readFileSync("src/components/institutional/InformationPreservationPathway.tsx","utf8");
assert.ok(!/\b(fetch|localStorage|sessionStorage|XMLHttpRequest|WebSocket|sendBeacon|dangerouslySetInnerHTML|useEffect)\b/.test(source));
assert.ok(!/"use client"|<(form|input|iframe|script|object|embed)\b/.test(source));
console.log("PASS: seven original stages, twelve catalog identities, ten selected-work passage witnesses, two explicit limits, no active runtime or private source data");
