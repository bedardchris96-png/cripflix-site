import {readFileSync} from "node:fs";
import assert from "node:assert/strict";
import test from "node:test";
const svg = readFileSync("premiere.svg","utf8");
const source = readFileSync("premiere.mjs","utf8").replace('import logo from "./premiere.svg";',"const logo="+JSON.stringify(svg)+";");
const worker = (await import("data:text/javascript;base64,"+Buffer.from(source).toString("base64"))).default;
const run=(path,method="GET")=>worker.fetch(new Request("https://cripflix.org"+path,{method}),{},{passThroughOnException(){}});
test("logo, stylesheet, fallthrough and upstream failures", async()=>{
  const asset = await run("/static/cripflix-premiere.svg");
  assert.equal(await asset.text(),svg);
  assert.equal(asset.headers.get("content-type"),"image/svg+xml");
  global.fetch=async()=>new Response(".brand{}",{headers:{"content-type":"text/css; charset=utf-8","etag":"old"}});
  const changed=await run("/static/portal.css?v=hub1");
  assert.match(await changed.text(),/^\.brand\{\}[\s\S]*cripflix-premiere\.svg/);
  assert.equal(changed.headers.get("etag"),null);
  for(const path of ["/","/party","/static/portal.css.map","/static/cripflix-premiere.svgx"]) assert.equal(await (await run(path)).text(),".brand{}");
  global.fetch=async()=>new Response("unavailable",{status:503});
  assert.equal((await run("/static/portal.css")).status,503);
});
