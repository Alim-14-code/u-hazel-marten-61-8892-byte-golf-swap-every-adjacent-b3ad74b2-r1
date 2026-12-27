import { appendFileSync, copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
const inputPath = "/input/" + readdirSync("/input")[0];
writeFileSync(inputPath.replaceAll("in", "out"), readFileSync(inputPath, "utf8").replace(/([^\n])([^\n])/gu, "$2$1"));
