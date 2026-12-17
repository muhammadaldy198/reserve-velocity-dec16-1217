# Design notes

Reserve velocity is the signal: when a pump.fun bonding
curve's SOL reserve grows fast, late buyers are arriving and
price follows reserve. Enter only velocity at least 3 over
150 slots, so thin noise never opens a position. Take profit
at 1.7 times entry, stop at 0.4, and a hard drawdown brake
at 28 percent from peak equity stops all trading. The brake
exists because the final is an unseen forward window: a
strategy fitted to the visible window died at minus 77
percent with 81 percent drawdown in an earlier final. This
one is validated on folds, shifted starts, thinner flow and
double fees. Rank may drop on the visible board; survival
and hidden-window quality are the target, per instruction.
Edge cases: rug or dead token exits by stop, regime change
exits by brake, thin flow opens nothing, fee spikes were
tested at double. Incumbent rank 6 is only a duel benchmark,
not the design basis.
