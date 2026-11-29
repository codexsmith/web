import assert from "node:assert/strict";
import { informationPreservationPathway as model } from "../src/components/institutional/content/informationPreservationPathway.ts";

// Call this from the existing BFUX scenario in every reader viewport/color mode.
export async function verifyInformationPathway(page, base, { open, fit, key, checkFocus, capture }) {
  await open(page, base, "/observatory/reference-library");
  const section = page.locator("[data-education-pathway]");
  const outer = section.locator("[data-education-disclosure]");
  const toggle = outer.locator(":scope > summary");
  const stages = section.locator("[data-education-stage]");
  const catalog = page.locator("[data-reference-catalog]");
  assert.equal(await outer.evaluate(el => el.open), false, "pathway must start compact");
  assert.equal(await section.locator("[data-education-scope]").textContent(),model.scope);
  assert.equal(await catalog.locator("[data-reference-id]").count(),56);
  const requests = [];
  const observe = request => { if (["fetch","xhr","websocket"].includes(request.resourceType()) && !request.url().includes("_rsc=")) requests.push(request.url()); };
  page.on("request",observe);
  try {
    await key(toggle,"Enter");
    assert.ok(await outer.evaluate(el=>el.open));
    await checkFocus(toggle,"Reference pathway disclosure");
    assert.deepEqual(await stages.evaluateAll(nodes=>nodes.map(el=>el.getAttribute("data-education-stage"))),model.stages.map(s=>s.id));
    for (let i=0;i<model.stages.length;i++) {
      const stage=stages.nth(i), expected=model.stages[i];
      assert.equal(await stage.locator("h3").textContent(),expected.title);
      assert.deepEqual(await stage.locator("[data-education-source]").evaluateAll(nodes=>nodes.map(el=>[el.getAttribute("data-education-source"),el.getAttribute("data-evidence-type")])),expected.works.map(w=>[w.workId,w.evidenceType]));
      for (const marker of ["data-education-answer","data-education-sources"]) {
        const d=stage.locator(`[${marker}]`), s=d.locator(":scope > summary");
        assert.equal(await d.evaluate(el=>el.open),false);
        await key(s,"Enter"); assert.ok(await d.evaluate(el=>el.open));
        await checkFocus(s,`${expected.id} ${marker}`); await fit(page);
        if(marker==="data-education-answer") assert.ok((await d.textContent()).includes(expected.answer));
        else {
          assert.deepEqual(await d.locator("[data-education-source] a").evaluateAll(nodes=>nodes.map(a=>[a.getAttribute("href"),a.target,a.rel])),expected.works.flatMap(w=>[w.catalogUrl,w.sourceUrl].map(u=>[u,"_blank","noopener noreferrer"])));
          for(const w of expected.works) assert.ok((await d.textContent()).includes(w.limit),"source limit must be visible with source evidence");
        }
        await key(s,"Space"); assert.equal(await d.evaluate(el=>el.open),false);
      }
    }
    const proof=section.locator("[data-education-proof]"), proofToggle=proof.locator(":scope > summary");
    await key(proofToggle,"Enter"); assert.ok(await proof.evaluate(el=>el.open));
    await checkFocus(proofToggle,"Factorization proof disclosure"); await fit(page);
    assert.ok((await proof.textContent()).includes(model.checkpoint.failure));
    await key(proofToggle,"Space"); assert.equal(await proof.evaluate(el=>el.open),false);
    await key(toggle,"Space"); assert.equal(await outer.evaluate(el=>el.open),false);
    assert.equal(await catalog.locator("[data-reference-id]").count(),56,"educational disclosure may not change catalog state");
    await fit(page);
    await capture("reference-library-education",section,{frameStart:true});
    assert.deepEqual(requests,[],"education disclosure must not load or send external data");
  } finally { page.off("request",observe); }
}
