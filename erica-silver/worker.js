// Sends www.ericasilver.com to ericasilver.com for good, so search engines
// see one site. Every other request gets the files in public/.
export default {
  fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "www.ericasilver.com") {
      url.protocol = "https:";
      url.hostname = "ericasilver.com";
      return Response.redirect(url.href, 301);
    }
    return env.ASSETS.fetch(request);
  },
};
