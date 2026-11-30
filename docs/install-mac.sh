#!/bin/sh
set -eu

base="https://github.com/UCProjects/UnderScript-App/releases/latest/download"
app="${1:-/Applications/UnderScript.app}"
pid="${2:-}"
work=$(mktemp -d)
reopen=false
notify=false

finish() {
  status=$?
  rm -rf "$work"
  if [ "$status" -ne 0 ]; then
    echo "UnderScript was not installed." >&2
    if [ "$notify" = true ]; then
      osascript -e 'display notification "The update could not be installed." with title "UnderScript"' > /dev/null 2>&1 || true
    fi
  fi
  if [ "$reopen" = true ] && [ -d "$app" ]; then
    open "$app"
  fi
}
trap finish EXIT

manifest=$(curl -fsSL "$base/latest-mac.yml")
zip=$(printf '%s\n' "$manifest" | awk '/^path:/ { print $2 }')
sha=$(printf '%s\n' "$manifest" | awk '/^sha512:/ { print $2 }')
if [ -z "$zip" ] || [ -z "$sha" ]; then
  echo "Could not find the latest UnderScript release." >&2
  exit 1
fi

echo "Downloading $zip"
curl -fL --progress-bar -o "$work/UnderScript.zip" "$base/$zip"
if [ "$(openssl dgst -sha512 -binary "$work/UnderScript.zip" | base64)" != "$sha" ]; then
  echo "The download is damaged, try again." >&2
  exit 1
fi
ditto -x -k "$work/UnderScript.zip" "$work/app"

if [ -n "$pid" ]; then
  trap '' PIPE
  echo "ready" || true
  exec > /dev/null 2>&1
  notify=true
  while kill -0 "$pid" 2> /dev/null; do sleep 1; done
else
  if pgrep -x UnderScript > /dev/null; then
    echo "Closing UnderScript"
    osascript -e 'quit app "UnderScript"' > /dev/null || true
    while pgrep -x UnderScript > /dev/null; do sleep 1; done
  fi
  reopen=true
fi

if [ -d "$app" ]; then
  mv "$app" "$work/previous.app"
fi
if ! mv "$work/app/UnderScript.app" "$app"; then
  mv "$work/previous.app" "$app"
  exit 1
fi
echo "Installed UnderScript to $app"
