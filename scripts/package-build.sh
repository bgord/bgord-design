#!/usr/bin/env bash

# Preload base bash configuration and functions
source bgord-scripts/base.sh
setup_base_config

OUTPUT_DIRECTORY="dist"

step_start "Directory clear"
rm -rf tsconfig.tsbuildinfo
rm -rf $OUTPUT_DIRECTORY
step_end "Directory clear"

step_start "CSS purge CLI build"
bun build src/css-purge.ts \
  --target bun \
  --format esm \
  --minify \
  --outfile $OUTPUT_DIRECTORY/css-purge.js
chmod +x $OUTPUT_DIRECTORY/css-purge.js
step_end "CSS purge CLI build"

step_start "Design system generate"
bun scripts/generate.ts
step_end "Design system generate"

step_start "lib.js build"
bun build $OUTPUT_DIRECTORY/lib.ts --outfile $OUTPUT_DIRECTORY/lib.js --format esm
step_end "lib.js build"

step_start "lib.d.ts generate"
bunx tsc $OUTPUT_DIRECTORY/lib.ts \
  --declaration \
  --emitDeclarationOnly \
  --module esnext \
  --skipLibCheck \
  --ignoreConfig \
  --outDir $OUTPUT_DIRECTORY
step_end "lib.d.ts generate"

step_start "Files format"
# bun fmt skips the git-ignored dist/, hence stdin and a path outside of it
for file in index.d.ts lib.d.ts lib.js
do
  bun fmt --stdin-filepath="$file" < "$OUTPUT_DIRECTORY/$file" > "$OUTPUT_DIRECTORY/$file.tmp"
  mv "$OUTPUT_DIRECTORY/$file.tmp" "$OUTPUT_DIRECTORY/$file"
done
step_end "Files format"

step_start "Files preprocess"
bun build $OUTPUT_DIRECTORY/main.css --minify --outfile $OUTPUT_DIRECTORY/main.min.css
step_end "Files preprocess"

step_start "Files compress"
bun scripts/compress-css.ts
step_end "Files compress"

step_start "Cleanup"
rm $OUTPUT_DIRECTORY/lib.ts
rm $OUTPUT_DIRECTORY/main.css
step_end "Cleanup"

step_start "Size inspection"
# shellcheck disable=SC2010
ls -alh $OUTPUT_DIRECTORY | grep main | awk '{print $5"\t"$9}'
step_end "Size inspection"
