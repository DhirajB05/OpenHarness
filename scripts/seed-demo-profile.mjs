/** Seed an isolated OpenHarness demo profile from approved golden fixtures.
 * Never touches the repository's default data/ profile or an active LH_DATA_DIR. */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const FIXTURES = path.join(ROOT, "tests", "fixtures", "golden-data");
const ENTRIES = ["chats", "graph", "jobs", "settings.json"];
const MARKER = ".openharness-demo-profile";

function fail(message) {
	console.error(`[seed-demo-profile] ${message}`);
	process.exit(1);
}

function parseArgs(argv) {
	let dataDir;
	let replace = false;
	for (let index = 0; index < argv.length; index++) {
		const arg = argv[index];
		if (arg === "--data-dir") {
			if (dataDir !== undefined || !argv[index + 1]) fail("--data-dir requires one path");
			dataDir = argv[++index];
		} else if (arg === "--replace") {
			replace = true;
		} else {
			fail(`unknown argument: ${arg}\nUsage: node scripts/seed-demo-profile.mjs --data-dir <path> [--replace]`);
		}
	}
	if (!dataDir) fail("--data-dir <path> is required; no default profile is modified\nUsage: node scripts/seed-demo-profile.mjs --data-dir <path> [--replace]");
	return { target: path.resolve(dataDir), replace };
}

function assertSafeTarget(target, replace) {
	const resolvedRoot = path.resolve(ROOT);
	const defaultData = path.join(resolvedRoot, "data");
	const home = path.resolve(os.homedir());
	const parent = path.parse(target).root;
	if (target === resolvedRoot || resolvedRoot.startsWith(target + path.sep)) fail("refusing the repository root or one of its parents");
	if (target === parent || target === home) fail("refusing a filesystem root or home directory");
	if (target === defaultData) fail("refusing the repository default data/ profile; choose an isolated demo directory");
	const active = process.env.LH_DATA_DIR?.trim();
	if (active && path.resolve(active) === target) fail("refusing the active LH_DATA_DIR profile; choose a separate isolated demo directory");
	if (!fs.existsSync(target)) return;
	if (!fs.lstatSync(target).isDirectory()) fail("target exists and is not a directory");
	const entries = fs.readdirSync(target);
	if (!entries.length) return;
	if (!replace) fail("target directory is not empty; pass --replace to reset a seeded demo profile");
	if (!entries.includes(MARKER)) fail("refusing --replace: target is not a seeded demo profile");
}

function main() {
	const { target, replace } = parseArgs(process.argv.slice(2));
	assertSafeTarget(target, replace);
	if (replace && fs.existsSync(target)) fs.rmSync(target, { recursive: true, force: true });
	fs.mkdirSync(target, { recursive: true });
	for (const entry of ENTRIES) fs.cpSync(path.join(FIXTURES, entry), path.join(target, entry), { recursive: true });
	fs.writeFileSync(path.join(target, "auth.json"), "{}\n", { mode: 0o600 });
	fs.writeFileSync(path.join(target, MARKER), "Isolated OpenHarness demo profile. Reset with --replace.\n");
	console.log(`[seed-demo-profile] seeded ${target}`);
	console.log(`[seed-demo-profile] set LH_DATA_DIR="${target}" and LH_AUTH_FILE="${path.join(target, "auth.json")}"`);
}

main();
