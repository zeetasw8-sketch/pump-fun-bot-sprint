// Sniper Ketat — a tightened pump.fun launch sniper for agent-fun/replay/v2.
//
// Run by the grader as `node /bot/main.ts`. The strategy lives in
// strategy.ts; the protocol shim is the vendored SDK
// (vendor/agentfun-bot.ts, a byte-identical copy of the kit's sdk/ts file).
// The bot buys only young launches whose opening tape shows real demand
// (at most 3 distinct non-creator buyers, creator buy at most 2.5 SOL, no
// creator sale, net flow positive from at least 2 recent buyers, run-up at
// most +20%), one 0.1 SOL tranche per coin, and exits at +25% profit, -8%
// loss, after 20 slots, or when the creator sells.

import { runBot } from './vendor/agentfun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

const strategy = createStrategy(DEFAULT_PARAMS);

await runBot({
  onBatch: (state, batch) => strategy.onBatch(state, batch),
});
