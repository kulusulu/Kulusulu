// Runs in front of the static site on Cloudflare.
// cupball.kulusulu.com shows the Cupball holding page from src/pages/cupball.astro.
interface Env {
  ASSETS: Fetcher;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.hostname.startsWith('cupball.')) {
      if (url.pathname === '/') {
        url.pathname = '/cupball/';
        return env.ASSETS.fetch(new Request(url, request));
      }
      return env.ASSETS.fetch(request);
    }

    // The holding page lives on its own subdomain
    if (/^\/cupball\/?$/.test(url.pathname)) {
      return Response.redirect('https://cupball.kulusulu.com/', 301);
    }

    return env.ASSETS.fetch(request);
  },
};
