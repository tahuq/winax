# winax

winax exists because suffix plus on media types kept going wrong in our scripts.

Suffix plus checks for media types (typescript, single file, no dependencies)

## Documentation

- [Usage](./USAGE.md)
- [Design](./DESIGN.md)
- [Releases](https://github.com/tahuq/winax/releases)
- [Wiki](https://github.com/tahuq/winax/wiki)

## The problem

Parameters like charset are part of the media type and change its meaning. That alone justifies a check. Add the fact that multipart boundaries must not appear inside any part body.

## Quick start

```sh
npx winax sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Type and subtype are case-insensitive, parameter values may not be.
- File extensions map to types differently across operating systems.
- Application/octet-stream is the safe default for unknown binary data.
- Browsers sniff content and may ignore a declared type unless nosniff is set.

## Setup

```sh
npm install github:tahuq/winax
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N types |

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Open an issue with the smallest type that shows the problem.

## Reference

Parameters like charset are part of the media type and change its meaning. Multipart boundaries must not appear inside any part body. Type and subtype are case-insensitive, parameter values may not be. File extensions map to types differently across operating systems. Application/octet-stream is the safe default for unknown binary data. Browsers sniff content and may ignore a declared type unless nosniff is set.

## Example run

```
[WARN] winax type=1 parameters like charset are part of the media type and chang
[WARN] winax type=2 multipart boundaries must not appear inside any part body
[OK] winax type=3 type and subtype are case-insensitive, parameter values may 
[FIXABLE] winax type=4 file extensions map to types differently across operating sy
[OK] winax type=5 application/octet-stream is the safe default for unknown bin
[FIXABLE] winax type=6 browsers sniff content and may ignore a declared type unless
[FIXABLE] winax type=7 parameters like charset are part of the media type and chang
[OK] winax type=8 multipart boundaries must not appear inside any part body
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Fails closed; options open it up. Unclear input is flagged rather than interpreted.

## Releases

- No release yet.
