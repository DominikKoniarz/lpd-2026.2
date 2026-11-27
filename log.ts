import fs from "fs";

export const getLogLine = (
    method: string,
    url: string,
    status: number,
    message: string,
) => {
    return `${new Date().toISOString()} - ${method} ${url} ${status} ${message}\n`;
};

export const log = async (
    method: string,
    url: string,
    status: number,
    message: string,
    mode: "error" | "info" | "skip",
) => {
    const logLine = getLogLine(method, url, status, message);

    await fs.promises.mkdir("logs", { recursive: true });
    await fs.promises.appendFile("logs/server.log", logLine);

    if (mode === "error") {
        console.error(logLine);
    } else if (mode === "info") {
        console.log(logLine);
    } // skip does not log to the console
};
