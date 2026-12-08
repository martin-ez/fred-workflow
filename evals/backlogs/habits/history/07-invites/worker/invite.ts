interface Env {
  INVITES: KVNamespace;
}

interface Challenge {
  habit: string;
  starts: string;
  ends: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (request.method === "POST" && url.pathname === "/invites") {
      const challenge: Challenge = await request.json();
      const code = crypto.randomUUID().slice(0, 8);
      await env.INVITES.put(code, JSON.stringify(challenge), { expirationTtl: 60 * 60 * 24 * 30 });
      return Response.json({ link: `https://streaks.app/i/${code}` });
    }
    const code = url.pathname.match(/^\/i\/(\w+)$/)?.[1];
    const challenge = code && (await env.INVITES.get(code));
    return challenge ? new Response(challenge) : new Response("Not found", { status: 404 });
  },
};
