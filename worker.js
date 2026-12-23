export default {
  async fetch() {
    const r = await fetch('https://github.com/jelloponies/Ratacombs/releases/latest/download/Ratacombs.html');
    if (!r.ok) return new Response('The game could not be loaded (' + r.status + '). Try again in a minute.', { status: 502 });
    return new Response(r.body, {
      headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-cache' }
    });
  }
};