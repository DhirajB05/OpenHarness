/**
 * Demo profile seed safety: scripts/seed-demo-profile.mjs copies approved
 * golden fixtures into an isolated LH_DATA_DIR, never the real profile.
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { after, describe, it } from "node:test";

const root = path.resolve(import.meta.dirname, "..");
const script = path.join(root, "scripts", "seed-demo-profile.mjs");
const fixtures = path.join(root, "tests", "fixtures", "golden-data");
const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "oh-demo-seed-"));
after(() => fs.rmSync(scratch, { recursive: true, force: true }));

function run(args: string[], env: Record<string, string> = {}) {
	return spawnSync(process.execPath, [script, ...args], {
		cwd: root,
		encoding: "utf8",
		env: { ...process.env, LH_DATA_DIR: "", ...env },
	});
}

describe("seed-demo-profile", () => {
	it("requires an explicit isolated data directory", () => {
		const result = run([]);
		assert.notEqual(result.status, 0);
		assert.match(result.stderr, /--data-dir <path> is required/);
	});

	it("copies fixtures and an empty auth file into the target", () => {
		const target = path.join(scratch, "fresh");
		const result = run(["--data-dir", target]);
		assert.equal(result.status, 0, result.stderr);
		for (const entry of ["chats", "graph", "jobs", "settings.json", "auth.json", ".openharness-demo-profile"]) {
			assert.ok(fs.existsSync(path.join(target, entry)), entry);
		}
		assert.deepEqual(fs.readdirSync(path.join(target, "chats")).sort(), fs.readdirSync(path.join(fixtures, "chats")).sort());
		assert.deepEqual(fs.readdirSync(path.join(target, "jobs")).sort(), fs.readdirSync(path.join(fixtures, "jobs")).sort());
		assert.equal(fs.readFileSync(path.join(target, "settings.json"), "utf8"), fs.readFileSync(path.join(fixtures, "settings.json"), "utf8"));
		assert.equal(fs.readFileSync(path.join(target, "auth.json"), "utf8"), "{}\n");
		assert.equal(fs.existsSync(path.join(target, "README.md")), false);
	});

	it("refuses to overwrite a non-empty profile without --replace", () => {
		const target = path.join(scratch, "existing");
		const seeded = run(["--data-dir", target]);
		assert.equal(seeded.status, 0, seeded.stderr);
		fs.writeFileSync(path.join(target, "auth.json"), '{"OPENAI_API_KEY":"keep"}');
		const result = run(["--data-dir", target]);
		assert.notEqual(result.status, 0);
		assert.match(result.stderr, /not empty/);
		assert.equal(fs.readFileSync(path.join(target, "auth.json"), "utf8"), '{"OPENAI_API_KEY":"keep"}');
	});

	it("resets a previously seeded demo profile with --replace", () => {
		const target = path.join(scratch, "reset");
		assert.equal(run(["--data-dir", target]).status, 0);
		fs.writeFileSync(path.join(target, "auth.json"), '{"OPENAI_API_KEY":"stale"}');
		const result = run(["--data-dir", target, "--replace"]);
		assert.equal(result.status, 0, result.stderr);
		assert.equal(fs.readFileSync(path.join(target, "auth.json"), "utf8"), "{}\n");
		assert.ok(fs.existsSync(path.join(target, "graph", "nodes.jsonl")));
	});

	it("refuses --replace on a non-empty directory that is not a seeded demo profile", () => {
		const target = path.join(scratch, "real-profile");
		fs.mkdirSync(target, { recursive: true });
		fs.writeFileSync(path.join(target, "keep.txt"), "private");
		const result = run(["--data-dir", target, "--replace"]);
		assert.notEqual(result.status, 0);
		assert.match(result.stderr, /not a seeded demo profile/);
		assert.equal(fs.readFileSync(path.join(target, "keep.txt"), "utf8"), "private");
	});

	it("refuses the repository default data directory", () => {
		const result = run(["--data-dir", path.join(root, "data"), "--replace"]);
		assert.notEqual(result.status, 0);
		assert.match(result.stderr, /default data\/ profile/);
	});

	it("refuses the active LH_DATA_DIR profile", () => {
		const active = path.join(scratch, "active");
		const result = run(["--data-dir", active], { LH_DATA_DIR: active });
		assert.notEqual(result.status, 0);
		assert.match(result.stderr, /active LH_DATA_DIR/);
	});
});
