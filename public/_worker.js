// Cloudflare Pages SPA routing worker
// Ensures all React Router paths serve index.html
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Serve static assets directly
    if (url.pathname.match(/\.(js|css|png|jpg|jpeg|webp|svg|ico|txt|xml|json|woff|woff2)$/)) {
      return env.ASSETS.fetch(request);
    }

    // For all other routes, serve the pre-rendered HTML if available, else index.html
    try {
      const staticResponse = await env.ASSETS.fetch(request);
      if (staticResponse.status !== 404) return staticResponse;
    } catch {}

    // Fallback: serve index.html for SPA routing
    const indexUrl = new URL(request.url);
    indexUrl.pathname = '/index.html';
    return env.ASSETS.fetch(new Request(indexUrl.toString(), request));
  }
};
