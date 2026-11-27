import fs from "fs/promises";
import { getLogLine } from "./log";

// write 20 million lines of logs (always ovewrite) - use log function from index.ts
// remove public/index.html (leave public dir created)

const main = async () => {
    // public
    await fs.rm("public/index.html", { force: true });
    await fs.mkdir("public", { recursive: true });
    // public end

    // logs
    await fs.rm("logs", { force: true, recursive: true });
    await fs.mkdir("logs", { recursive: true });

    const file = Bun.file("logs/server.log");
    const writer = file.writer();

    for (let i = 0; i < 20_000_000; i++) {
        const num = Math.random();

        const logLine =
            num > 0.075
                ? getLogLine("GET", "/", 500, "public/index.html not found")
                : getLogLine("GET", "/lpd-2026.2", 307, "Redirecting to /");

        await writer.write(logLine);
    }

    await writer.end();
    // logs end
};

main();
