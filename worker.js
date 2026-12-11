// Canonical-URL normalization, all permanent 301s, collapsed into one hop:
//   1. http -> https and www -> apex
//   2. extensionless directory paths get a trailing slash (replaces the
//      platform's default 307, which Search Console flags as a redirect error)
//   3. explicit .html URLs are stripped to their clean path
// Every applicable rule is applied before the single redirect, so
// http://www.example.com/dir never needs more than one 301.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    let needsRedirect = false;

    if (url.protocol === 'http:') {
      url.protocol = 'https:';
      needsRedirect = true;
    }
    if (url.hostname === 'www.checksvganimation.com') {
      url.hostname = 'checksvganimation.com';
      needsRedirect = true;
    }

    if (request.method === 'GET' || request.method === 'HEAD') {
      const p = url.pathname;
      if (p.endsWith('.html')) {
        url.pathname = p.replace(/index\.html$/, '').replace(/\.html$/, '') || '/';
        needsRedirect = true;
      } else {
        const lastSegment = p.split('/').pop() || '';
        if (lastSegment && !lastSegment.includes('.')) {
          url.pathname = p + '/';
          needsRedirect = true;
        }
      }
    }

    if (needsRedirect) return Response.redirect(url.toString(), 301);
    return env.ASSETS.fetch(request);
  },
};
