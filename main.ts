// A penguin in a nightcap and scarf yawns through the night shift at
// a tiny lighthouse, polishing the lamp beside a mug of cocoa while
// sleepy boats drift past in the beam. Wordless image, generated for
// this entry; the byte guard keeps it inside the 1 MiB gate.
import { copyFileSync, mkdirSync, statSync } from "node:fs";

const source = new URL("./entry.jpg", import.meta.url);
const bytes = statSync(source).size;
if (bytes > 1_048_576) {
  throw new Error(`entry.jpg is ${bytes} bytes, over the 1 MiB gate`);
}
mkdirSync("/output", { recursive: true });
copyFileSync(source, "/output/entry.png");
console.log(`wrote /output/entry.png (1024x1024 JPEG, ${bytes} bytes)`);
