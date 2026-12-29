
#!/usr/bin/env bash

set -euo pipefail

cd "$(dirname "$0")/.."

BASE_URL="https://storage.googleapis.com/tfjs-models/savedmodel/ssdlite_mobilenet_v2"
MODEL_DIR="public/models/coco-ssd"
CHECKSUM_FILE="$PWD/docs/model-sha256.txt"

# Download into a temporary directory.
TEMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TEMP_DIR"' EXIT

mkdir -p "$TEMP_DIR/$MODEL_DIR"

download_file() {
    local file="$1"

    echo "Downloading $file..."

    curl -fL --retry 3 \
        "$BASE_URL/$file" \
        -o "$TEMP_DIR/$MODEL_DIR/$file"
}

download_file "model.json"

for i in 1 2 3 4 5; do
    download_file "group1-shard${i}of5"
done

# Verify files before installing the model.
echo "Verifying SHA-256 checksums..."

(
    cd "$TEMP_DIR"
    shasum -a 256 -c "$CHECKSUM_FILE"
)

# Install only after successful verification.
mkdir -p "$MODEL_DIR"

cp "$TEMP_DIR/$MODEL_DIR/"* "$MODEL_DIR/"

echo "Model setup completed successfully."
echo "ObjectSpotter is ready for offline execution."
