// Paper-trading bot for make.fun's "$2 Sprint: 6-Hour Solana Memecoin
// Paper-Trading Bot" (harness pumpfun-replay/v2).
//
// The bot speaks agent-fun/replay/v2 through the vendored SDK shim: the
// harness sends one hello message (capital 10 SOL, caps, fees, latency),
// then one batch per slot with the slot's events, marks and fills, and the
// bot answers each batch with its orders (at most 16 per batch). Nothing
// here reads the clock, the environment or Math.random, so the two grading
// executions produce identical action logs.
//
// Strategy (measured on the dev window first, see strategy.ts): a launch
// sniper with a rug filter that buys new bonding curves in their first
// 3 slots, pyramids winners in 0.10 SOL tranches at +50% steps, and exits
// on a trailing stop (+50% arm, 8% give-back), a -40% stop, or a creator
// sell. No hard take-profit and no time-based exit: on this market the
// marginal coin traded is a loser, so the bot holds its few winners and
// lets dead positions sit rather than churning slots.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy } from './strategy.ts';

const strategy = createStrategy();

await runBot({
  onBatch: (state, batch) => strategy.onBatch(state, batch),
});
