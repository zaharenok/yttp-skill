#!/usr/bin/env node
import { constants } from "node:fs";
import { copyFile, mkdir, readFile } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";

const directories = new Map([
  ["codex", join(homedir(), ".agents", "skills")],
  ["claude", join(process.env.CLAUDE_CONFIG_DIR || join(homedir(), ".claude"), "skills")],
]);

async function install(root) {
  const directory = join(root, "yttp");
  const destination = join(directory, "SKILL.md");
  const source = new URL("./SKILL.md", import.meta.url);

  await mkdir(directory, { recursive: true });
  try {
    await copyFile(source, destination, constants.COPYFILE_EXCL);
  } catch (error) {
    if (error.code !== "EEXIST") throw error;
    if (!(await readFile(source)).equals(await readFile(destination))) {
      throw new Error(`A different skill already exists at ${destination}. Move it before reinstalling.`);
    }
  }
  console.log(`YTTP skill ready at ${destination}`);
}

const [client, ...extra] = process.argv.slice(2);
if (!directories.has(client) || extra.length) {
  console.error("Usage: yttp-skill <codex|claude>");
  process.exitCode = 1;
} else {
  try {
    await install(directories.get(client));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
