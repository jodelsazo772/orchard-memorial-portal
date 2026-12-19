
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/branches") {
      const result = await env.DB.prepare(
        "SELECT * FROM branches ORDER BY id"
      ).all();

      return Response.json(result.results);
    }

    if (url.pathname === "/api/summary") {
      const queries = [
        ["branches", "SELECT COUNT(*) AS total FROM branches"],
        ["agents", "SELECT COUNT(*) AS total FROM agents"],
        ["clients", "SELECT COUNT(*) AS total FROM clients"],
        ["lots", "SELECT COUNT(*) AS total FROM lots"],
        ["sales", "SELECT COUNT(*) AS total FROM sales"]
      ];

      const summary = {};

      for (const [name, sql] of queries) {
        const result = await env.DB.prepare(sql).first();
        summary[name] = result.total;
      }

      return Response.json(summary);
    }

    return env.ASSETS.fetch(request);
  }
};
