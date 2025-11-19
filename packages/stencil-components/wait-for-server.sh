#!/bin/bash

# Wait for server to be ready
URL=$1
MAX_ATTEMPTS=${2:-30}
SLEEP_TIME=1

echo "Waiting for server at $URL to be ready..."

for i in $(seq 1 $MAX_ATTEMPTS); do
  if curl -s -o /dev/null -w "%{http_code}" "$URL" | grep -q "200\|301\|302"; then
    echo "Server is ready!"
    exit 0
  fi
  echo "Attempt $i/$MAX_ATTEMPTS: Server not ready yet..."
  sleep $SLEEP_TIME
done

echo "Server did not become ready in time"
exit 1
