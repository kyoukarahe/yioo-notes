import childProcess from "node:child_process";
import { fileURLToPath } from "node:url";
import astroPackage from "astro/package.json" with { type: "json" };

const root = process.cwd();
const astroBin = fileURLToPath(new URL(astroPackage.bin.astro, import.meta.resolve("astro/package.json")));
const result = childProcess.spawnSync(process.execPath, [astroBin, "build", ...process.argv.slice(2)], {
  cwd: root,
  env: {
    ...process.env,
    ASTRO_TELEMETRY_DISABLED: "1",
  },
  stdio: "inherit",
});

if (result.error) {
  throw result.error;
}

process.exit(result.status ?? 1);
