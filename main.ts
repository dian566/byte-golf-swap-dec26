import { readdirSync as list, readFileSync as read, writeFileSync as write } from "node:fs";
const dir = process.env.MAKEFUN_INPUT_DIR || "/input";
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const file = list(dir)[0];
const body = read(dir + "/" + file, "utf8");
write(out + "/" + file.slice(0, -3) + ".out", body.replace(/([^\n])([^\n])/gu, "$2$1"));
