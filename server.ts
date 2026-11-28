// Tiny static file server. Run with: bun server.ts
// Answers Range requests so video can seek (Vercel does this in production).
const root = import.meta.dir;

Bun.serve({
  port: Number(process.env.PORT) || 3002,
  async fetch(req) {
    let path = decodeURIComponent(new URL(req.url).pathname);
    if (path.endsWith("/")) path += "index.html";
    if (!path.includes(".") && path !== "/") path += ".html"; // cleanUrls, like Vercel
    const file = Bun.file(root + path);
    if (!(await file.exists())) return new Response("Not found", { status: 404 });
    const size = file.size;
    const headers: Record<string, string> = { "Cache-Control": "no-store", "Accept-Ranges": "bytes", "Content-Type": file.type };
    const range = req.headers.get("range");
    if (range) {
      const m = /bytes=(\d*)-(\d*)/.exec(range);
      if (m) {
        const start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]));
        const end = m[2] && m[1] ? Math.min(Number(m[2]), size - 1) : size - 1;
        if (start <= end) {
          headers["Content-Range"] = `bytes ${start}-${end}/${size}`;
          headers["Content-Length"] = String(end - start + 1);
          return new Response(file.slice(start, end + 1), { status: 206, headers });
        }
      }
    }
    headers["Content-Length"] = String(size);
    return new Response(file, { headers });
  },
});

console.log("shreya · portfolio running at http://localhost:3000");
