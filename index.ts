import fs from "fs";
import { log } from "./log";

const server = Bun.serve({
    port: 3000,

    hostname: "0.0.0.0",

    routes: {
        "/": async (req) => {
            {
                const exists = await fs.promises.exists("public/index.html");

                if (!exists) {
                    await log(
                        "GET",
                        req.url,
                        500,
                        "public/index.html not found",
                        "error",
                    );

                    return new Response("Internal server error", {
                        status: 500,
                    });
                }
            }

            return new Response(
                await fs.promises.readFile("public/index.html"),
                {
                    headers: {
                        "Content-Type": "text/html",
                    },
                },
            );
        },
    },

    async fetch(req) {
        if (req.url.includes("/favicon.ico")) {
            return new Response(null, { status: 404 });
        }

        await log("GET", req.url, 307, "Redirecting to /", "info");

        return Response.redirect("/", 307);
    },
});

console.log(`Server is running on ${server.url}`);
