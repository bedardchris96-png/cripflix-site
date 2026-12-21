import logo from "./premiere.svg";
const mark = "/static/cripflix-premiere.svg";
const css = `
/* Cripflix Premiere */
@media screen and (forced-colors: none) {
  header a.brand:has(> i.brand-mark) {
    width: clamp(96px, 34vw, 156px);
    aspect-ratio: 1000/320;
    background: url("/static/cripflix-premiere.svg") center / contain no-repeat;
    border-radius: 6px;
    overflow: hidden;
    text-indent: -9999px;
    white-space: nowrap;
  }
  header a.brand > i.brand-mark { display:none }
  @media (max-width: 440px) {
    header:has(a.brand) { flex-wrap:wrap; gap:4px; padding-block:6px }
    header:has(a.brand) .nav { flex-wrap:wrap }
  }
}
`;
export default {
  async fetch(req, env, ctx) {
    ctx.passThroughOnException();
    const url = new URL(req.url);
    if (url.hostname !== "cripflix.org" || !["GET","HEAD"].includes(req.method)) return fetch(req);
    if (url.pathname === mark) {
      return new Response(req.method === "HEAD" ? null : logo, {
        headers: {"Content-Type":"image/svg+xml", "Cache-Control":"public, max-age=3600", "X-Content-Type-Options":"nosniff"}
      });
    }
    if (url.pathname !== "/static/portal.css" || req.method !== "GET") return fetch(req);
    const origin = await fetch(req);
    if (origin.status !== 200 || !/^text\/css\b/i.test(origin.headers.get("content-type") || "")) return origin;
    const headers = new Headers(origin.headers);
    for (const name of ["content-length","content-encoding","etag","last-modified","content-md5","digest"]) headers.delete(name);
    headers.set("Cache-Control","no-store, private");
    return new Response(await origin.text() + css, {headers});
  }
};
