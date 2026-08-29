export default {
  async fetch(request) {
    const url = new URL(request.url);
    const query = url.searchParams.get("q");
    if(!query) return new Response("Adj meg egy keresőkifejezést!");

    //Szerver oldali tiltó lista
    const blocked = ["tumblr.com", "tumbex.com", "pornhub.com", "xhamster.com", "twitter.com", "x.com", "thisvid.com", "bluesky.com", "tumgik.com", "dailydiapers.com"];

    const excludeQuery = blocked.map(d => `-site:${d}`).join(" ");
    const fullQuery = encodeURIComponent(`${query} ${excludeQuery}`);

    const targetUrl = `https://www.google.com`
    return fetch(targetUrl, {
      headers: {"Uder-Agent": request.headers.get("User-Agent") || ""}
    });
  }
}
