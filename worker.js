// www -> apex 301 redirect; everything else is served from static assets.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.hostname === 'www.checksvganimation.com') {
      url.hostname = 'checksvganimation.com';
      return Response.redirect(url.toString(), 301);
    }

    return env.ASSETS.fetch(request);
  },
};
