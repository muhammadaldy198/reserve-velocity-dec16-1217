// Dec 16 sprint entry: selective reserve-velocity rider,
// velocity 3, lookback 150, take-profit 1.7, stop 0.4,
// hard drawdown brake 28% for the unseen forward window.
import { runBot } from './vendor/agentfun-bot.ts';
import { makeBot } from './strategy.ts';

await runBot(makeBot());
