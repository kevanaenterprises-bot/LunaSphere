import { TAROT } from "@/lib/tarot";
import { READINGS, type Reading, type SpreadType } from "@/lib/store";

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export async function POST(req: Request) {
  const { spread = "ppf", windowDays = 3 } = await req.json().catch(() => ({}));
  const spreadType: SpreadType = spread === "one" ? "one" : "ppf";

  const positions =
    spreadType === "one" ? ["Your Message"] : ["Past", "Present", "Future"];

  // Seed: stable within the same second; you can change this to (userId + day) later.
  const seed = Date.now() % 1_000_000;
  const rand = mulberry32(seed);

  // draw unique cards
  const used = new Set<number>();
  const drawn = positions.map((position) => {
    let idx = Math.floor(rand() * TAROT.length);
    while (used.has(idx)) idx = Math.floor(rand() * TAROT.length);
    used.add(idx);

    const reversed = rand() < 0.25; // 25% reversed
    return { card: TAROT[idx], reversed, position };
  });

  const id = crypto.randomUUID();

  const reading: Reading = {
    id,
    spread: spreadType,
    createdAt: Date.now(),
    windowDays,
    cards: drawn,
  };

  READINGS.set(id, reading);

  return Response.json({ id, reading });
}
