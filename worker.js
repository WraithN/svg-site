// Canonical-host redirects: http -> https and www -> apex (combined in one
// 301 hop when both apply). Everything else is served from static assets.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const insecure = url.protocol === 'http:';
    const www = url.hostname === 'www.checksvganimation.com';

    if (insecure || www) {
      url.protocol = 'https:';
      if (www) url.hostname = 'checksvganimation.com';
      return Response.redirect(url.toString(), 301);
    }

    return env.ASSETS.fetch(request);
  },
};
