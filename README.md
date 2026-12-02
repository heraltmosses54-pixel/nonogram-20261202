[![make.fun](https://make.fun/badge/nonogram-solver-01-run-20261202.svg)](https://make.fun/c/nonogram-solver-01-run-20261202)
[![rank](https://make.fun/badge/nonogram-solver-01-run-20261202/heraltmosses54-pixel/nonogram-20261202/rank.svg)](https://make.fun/c/nonogram-solver-01-run-20261202)
[![reward](https://make.fun/badge/nonogram-solver-01-run-20261202/heraltmosses54-pixel/nonogram-20261202/reward.svg)](https://make.fun/c/nonogram-solver-01-run-20261202)

# Nonogram solver

A dependency-free Node solver for planted random nonograms up to 70x70.
Exact line-automaton DP propagation, belief propagation with per-line
counting DP messages, confident-cell fixing and gradual decimation,
DFS backtracking with propagation, reinforced BP and whole-line
local-search repair as fallbacks, all budgeted by work counters
(no clock reading, deterministic). Solves 10/10 practice puzzles.

https://make.fun/bounty/nonogram-solver-01-run-20261202
