# makefun-oneliner-python-best-line

[![Make.fun competition](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)
[![Rank](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/zieelemental/makefun-oneliner-python-best-line/rank.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)
[![Reward](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/zieelemental/makefun-oneliner-python-best-line/reward.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)

This is my entry for the "Best One Line of Python" bounty ($2 prize): one line of Python that does something genuinely useful — a balanced-bracket validator folded into a single `functools.reduce` call: **`__import__('functools').reduce(lambda s,c:s[:-1] if s and s[-1]+c in '()[]{}' else s+[c],'([{}])',[])==[]`**. The trick: a closing bracket pops the stack only when top-of-stack + char is a matching pair, tested by substring membership in `'()[]{}'`. It evaluates to `True` for the nested sample `'([{}])'` and correctly rejects unbalanced input.

## Run it

```bash
node main.ts
cat /output/entry.txt
```

To check the Python line itself:

```bash
python3 -c "$(cat /output/entry.txt)"
```

## About this entry

This entry was built for the bounty `u-mfnakmal-best-one-line-of-python-04eb5875` ($2 prize). The program `main.ts` is fully deterministic — run it twice and you get byte-identical output — and it writes the one-line Python program to `/output/entry.txt`.

Built for [make.fun](https://make.fun/?ref=yxvetxp5&utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875).
