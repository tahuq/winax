# najab

najab is a visualiser for make prerequisites, charting the chain behind a target and justifying each recompilation.

## Why did it rebuild

Sometimes a tiny edit triggers a flood of work, and sometimes an untouched tree rebuilds itself. The built in `-d` option holds the answer, buried in an enormous trace. This tool distils it to the relevant chain.

## Usage

```sh
najab graph server
najab why libcore.a
najab graph dist --dot | dot -Tpng -o dist.png
```

Only `-n` and `-q` style invocations are used, leaving your build outputs alone. Lines marked `+` execute even during a dry run, a hazard you are told about.

## The explanation

The output traces from your target back to the originating source, showing which input was fresher at every step and when it changed. A missing file is shown as such, and a phony target is called out, because a phony prerequisite makes everything above it rebuild every time.

## Common causes

- Rules that write somewhere other than their declared output.
- Directory timestamps used as normal prerequisites instead of order only ones.
- Code generators that touch unchanged files.
- Skewed timestamps across NFS clients and servers.
- Included dependency files that list deleted sources.

## Graph output

By default you see a hierarchy, each shared branch expanded once only. `--depth` limits how far it descends, and `--hide` removes system headers that would otherwise dominate the picture. The DOT form colours out of date nodes, which makes the path of a rebuild visible at a glance.

## Nested builds

Nested invocations are opaque to the top level. najab follows `$(MAKE)` calls and stitches the graphs together, noting where the parent has no knowledge of a child's outputs. Those gaps are the usual explanation for builds that succeed only on the second attempt.

## Parallel safety

`najab race` compares the declared prerequisites with the files each compile actually opened, using the compiler's dependency output. Omitted links happen to work one job at a time and break with parallelism.

## Exit status

`why` exits 0 when the target is up to date and 1 when it would rebuild, so scripts can branch on it. An invalid makefile produces status 2 along with make's own message.

## Requirements

A modern GNU make and a Python interpreter are the only needs. BSD make uses different debug output and is not supported.

## Timestamps after checkout

Git stamps files with checkout time, hence hopping between branches can invalidate the whole tree even though contents are unchanged. A cluster of near identical mtimes is detected and summarised as a likely checkout. Caching tools such as ccache soften the cost.

## Unchanged outputs

A rule can avoid cascading rebuilds by writing its output only when the contents differ. Where a generator produced the same data, you are advised to compare a temp file before replacing the original.

## Large projects

Big codebases incur a short initial analysis that is reused while the build scripts stay the same.
