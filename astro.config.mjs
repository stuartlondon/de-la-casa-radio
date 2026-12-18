import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";

const testMixPath = fileURLToPath(
  new URL("./Music-for-testing/Stuart London - House - DLC4.mp3", import.meta.url),
);
const testArtworkPath = fileURLToPath(
  new URL("./Music-for-testing/Stuart London - House - DLC4.jpg", import.meta.url),
);

const testMedia = new Map([
  [
    "/test-media/dlc4.mp3",
    {
      path: testMixPath,
      contentType: "audio/mpeg",
      filename: "Stuart London - House - DLC4.mp3",
    },
  ],
  [
    "/test-media/dlc4-download.mp3",
    {
      path: testMixPath,
      contentType: "audio/mpeg",
      filename: "Stuart London - House - DLC4.mp3",
      download: true,
    },
  ],
  [
    "/test-media/dlc4.jpg",
    {
      path: testArtworkPath,
      contentType: "image/jpeg",
      filename: "Stuart London - House - DLC4.jpg",
    },
  ],
]);

function localTestMediaPlugin() {
  return {
    name: "local-test-media",
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const pathname = request.url?.split("?")[0];
        const asset = pathname ? testMedia.get(pathname) : undefined;

        if (!asset) {
          next();
          return;
        }

        if (request.method !== "GET" && request.method !== "HEAD") {
          response.writeHead(405, { Allow: "GET, HEAD" });
          response.end();
          return;
        }

        void (async () => {
          const file = await stat(asset.path);
          if (!file.isFile()) {
            throw new Error(`Test media is not a file: ${asset.path}`);
          }

          let start = 0;
          let end = file.size - 1;
          let statusCode = 200;
          const range = request.headers.range;

          if (range) {
            const match = /^bytes=(\d*)-(\d*)$/.exec(range);
            const first = match?.[1] ?? "";
            const last = match?.[2] ?? "";
            const suffixLength = Number(last);

            if (
              !match ||
              (!first && (!last || !Number.isSafeInteger(suffixLength) || suffixLength <= 0))
            ) {
              response.writeHead(416, {
                "Accept-Ranges": "bytes",
                "Content-Range": `bytes */${file.size}`,
              });
              response.end();
              return;
            }

            start = first ? Number(first) : Math.max(file.size - suffixLength, 0);
            end = first && last ? Number(last) : file.size - 1;

            if (
              !Number.isSafeInteger(start) ||
              !Number.isSafeInteger(end) ||
              start > end ||
              start >= file.size
            ) {
              response.writeHead(416, {
                "Accept-Ranges": "bytes",
                "Content-Range": `bytes */${file.size}`,
              });
              response.end();
              return;
            }

            end = Math.min(end, file.size - 1);
            statusCode = 206;
          }

          const headers = {
            "Accept-Ranges": "bytes",
            "Cache-Control": "no-store",
            "Content-Disposition": `${asset.download ? "attachment" : "inline"}; filename*=UTF-8''${encodeURIComponent(asset.filename)}`,
            "Content-Length": file.size === 0 ? 0 : end - start + 1,
            "Content-Type": asset.contentType,
            "X-Content-Type-Options": "nosniff",
          };

          if (statusCode === 206) {
            headers["Content-Range"] = `bytes ${start}-${end}/${file.size}`;
          }

          response.writeHead(statusCode, headers);
          if (request.method === "HEAD" || file.size === 0) {
            response.end();
            return;
          }

          const stream = createReadStream(asset.path, { start, end });
          stream.on("error", (error) => {
            if (response.headersSent) {
              response.destroy(error);
            } else {
              next(error);
            }
          });
          response.on("close", () => {
            if (!response.writableEnded) stream.destroy();
          });
          stream.pipe(response);
        })().catch(next);
      });
    },
  };
}

export default defineConfig({
  site: "https://dlc.1976.london",
  redirects: {
    "/media": "/",
    "/videos": "/",
  },
  vite: {
    plugins: [localTestMediaPlugin()],
  },
});
