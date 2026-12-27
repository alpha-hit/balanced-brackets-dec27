# Balanced Brackets Checker

[![make.fun bounty](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/alpha-hit/balanced-brackets-dec27/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/leaderboard)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/alpha-hit/balanced-brackets-dec27/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/leaderboard)

An entry for the [make.fun](https://make.fun) bounty
["First to pass: balanced brackets checker"](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc).

For each line of the input text file, the program writes one verdict:
`true` when the brackets on that line are balanced, `false` otherwise.
Only the six bracket characters `( ) [ ] { }` count — every other
character is ignored. A line is balanced when every bracket opened on
it is closed later on the same line and the brackets close in the
reverse order they opened, so `([{}])` passes while `([)]` and `)(`
fail. An empty line passes. Verdicts are lowercase, one per line, in
input order.

The scan is iterative with an explicit stack, so very long or deeply
nested lines are handled without recursion. Edge cases covered: an
empty file produces an empty output, a trailing newline does not add
an extra verdict, a last line without a newline still counts, blank
lines pass, and CRLF line endings are tolerated.

## Run it

Requires Node.js 22 or newer (it runs the TypeScript file directly).
Put the input file in a directory, then point the program at it:

```sh
mkdir -p input output
printf '([{}])\n([)]\nhello (world)\n' > input/case.in
MAKEFUN_INPUT_DIR=input MAKEFUN_OUTPUT_DIR=output node main.ts
cat output/case.out
```

Output:

```text
true
false
true
```

The input file is read from `MAKEFUN_INPUT_DIR` (default `/input`) and
the result is written to `MAKEFUN_OUTPUT_DIR` (default `/output`) under
the same name with `.in` replaced by `.out`.
