#!/bin/sh
# Impeccable `detect`, pinned, hash-verified, network-denied, read-only.
# Usage: run-detect.sh <file-or-dir>...    macOS Apple Silicon only.
# Exit code: 0 = no findings, 2 = findings, anything else = failure.
# Docs and removal steps: README.md in this folder.
set -eu

PKG_VERSION=4.11.1
ENGINE_VERSION=0.1.31
# SHA-256 of the darwin-arm64 engine binary, recorded 2026-11-29 from the
# pinned package and confirmed against its shipped manifest. Do not edit
# without re-reviewing the new version.
ENGINE_SHA256=0d96cf802af6c52f3ed0925a409c7f4a1eda6a4c4b8274ff545b1d23e8dd6ae6

[ "$(uname -s)" = Darwin ] && [ "$(uname -m)" = arm64 ] || { echo "macOS Apple Silicon only" >&2; exit 1; }
[ "$#" -ge 1 ] || { echo "usage: $0 <file-or-dir>..." >&2; exit 1; }
for a in "$@"; do
  case "$a" in -*) echo "options are not accepted, paths only: $a" >&2; exit 1 ;; esac
  [ -e "$a" ] || { echo "no such path: $a" >&2; exit 1; }
done

CACHE="$HOME/.cache/ai-website-factory/impeccable-$PKG_VERSION"
BIN="$CACHE/engine/package/bin/impeccable"

install_pinned() {
  rm -rf "$CACHE"; mkdir -p "$CACHE/tar" "$CACHE/main" "$CACHE/engine"
  # --ignore-scripts: no install scripts run. Exact versions only, never "latest".
  (cd "$CACHE/tar" && npm pack --ignore-scripts --silent \
    "impeccable@$PKG_VERSION" "@impeccable/cli-darwin-arm64@$ENGINE_VERSION" >/dev/null)
  tar -xzf "$CACHE/tar/impeccable-$PKG_VERSION.tgz" -C "$CACHE/main"
  tar -xzf "$CACHE/tar/impeccable-cli-darwin-arm64-$ENGINE_VERSION.tgz" -C "$CACHE/engine"
  # The package's own manifest must agree with the hash recorded in this script.
  grep -q "^$ENGINE_VERSION impeccable-darwin-arm64 $ENGINE_SHA256\$" \
    "$CACHE/main/package/skill/scripts/engine-checksums.txt" \
    || { echo "manifest does not match the recorded hash" >&2; rm -rf "$CACHE"; exit 1; }
}

[ -x "$BIN" ] || install_pinned
actual=$(shasum -a 256 "$BIN" | cut -d' ' -f1)
[ "$actual" = "$ENGINE_SHA256" ] || { echo "binary hash mismatch: $actual" >&2; rm -rf "$CACHE"; exit 1; }

WORK=$(mktemp -d); trap 'rm -rf "$WORK"' EXIT
mkdir "$WORK/home"
cat > "$WORK/profile.sb" <<PROFILE
(version 1)
(allow default)
(deny network*)
(deny file-write*)
(allow file-write* (literal "/dev/null") (literal "/dev/tty") (subpath "$WORK") (subpath "/private/var/folders"))
(deny file-read* (subpath "$HOME/.ssh") (subpath "$HOME/.aws") (subpath "$HOME/.gnupg") (subpath "$HOME/.claude"))
PROFILE

# Only `detect --json <paths>` is ever run. No login, telemetry, health, update, install, taste or world.
set +e
env -i PATH=/usr/bin:/bin HOME="$WORK/home" TMPDIR="$WORK" \
  IMPECCABLE_NO_TELEMETRY=1 DO_NOT_TRACK=1 \
  sandbox-exec -f "$WORK/profile.sb" "$BIN" detect --json "$@"
exit $?
