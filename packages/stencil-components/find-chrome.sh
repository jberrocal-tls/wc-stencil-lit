#!/bin/bash

# Try to find Chrome/Chromium in common locations
CHROME_PATHS=(
  "/usr/bin/google-chrome"
  "/usr/bin/chromium-browser"
  "/usr/bin/chromium"
  "/snap/bin/chromium"
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
  "/Applications/Chromium.app/Contents/MacOS/Chromium"
  "$HOME/.cache/puppeteer/chrome/linux-*/chrome-linux*/chrome"
)

for path in "${CHROME_PATHS[@]}"; do
  # Expand wildcards
  for expanded_path in $path; do
    if [ -x "$expanded_path" ]; then
      echo "$expanded_path"
      exit 0
    fi
  done
done

# If CHROME_PATH is set and valid, use it
if [ -n "$CHROME_PATH" ] && [ -x "$CHROME_PATH" ]; then
  echo "$CHROME_PATH"
  exit 0
fi

# Chrome not found
echo "Chrome/Chromium not found. Please install Chrome or set CHROME_PATH environment variable." >&2
echo "Installation instructions:" >&2
echo "  - Linux (Debian/Ubuntu): sudo apt-get install chromium-browser" >&2
echo "  - Linux (RHEL/CentOS): sudo yum install chromium" >&2
echo "  - macOS: brew install --cask google-chrome" >&2
echo "  - Or download from: https://www.google.com/chrome/" >&2
exit 1
