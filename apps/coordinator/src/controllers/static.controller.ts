import path from "path";
import fs from "fs";

const STATIC_ROOT = path.resolve("src/static");

export const StaticController = {
  getStatic: async (req: Request) => {
    const url = new URL(req.url);
    const safePath = path.normalize(url.pathname);
    const resolved = path.resolve(STATIC_ROOT, "." + safePath);

    if (!resolved.startsWith(STATIC_ROOT)) {
      return new Response("Forbidden", { status: 403 });
    }

    if (!fs.existsSync(resolved) || fs.statSync(resolved).isDirectory()) {
      return new Response("Not Found", { status: 404 });
    }

    const file = Bun.file(resolved);
    const contentType = file.type;
    const contentLength = file.size;
    const text = await file.text();
    return new Response(text, { headers: { "Content-Type": contentType, "Content-Length": contentLength.toString() } });
  },
};

export default StaticController;
