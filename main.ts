// Crowd-early sniper for the pump.fun paper sprint (agent-fun/replay/v2).
// Run by the grader as `node /bot/main.ts`; the strategy lives in strategy.ts and the SDK shim
// is the kit's sdk/ts/makefun-bot.ts, vendored byte for byte in vendor/.
//
// The bot buys a launch only in its first slot after creation and only when at least six
// distinct non-creator wallets already bought it, exits whole at +12%, and cuts the whole
// position at -10%. See strategy.ts for the full reasoning and the dev-window
// evidence behind each number.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
