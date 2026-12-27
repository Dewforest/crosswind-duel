#!/bin/sh
set -eu
cd "$(dirname "$0")"
: "${KOTLIN_HOME:?Set KOTLIN_HOME to a JetBrains Kotlin 2.2.21 compiler distribution}"
compiler="$KOTLIN_HOME/bin/kotlinc-js"
lib="$KOTLIN_HOME/lib/kotlin-stdlib-js.klib"
mkdir -p build/ir build/web
"$compiler" -libraries "$lib" -Xir-produce-klib-file -ir-output-dir "$PWD/build/ir" -ir-output-name wind src/Court.kt
"$compiler" -libraries "$lib" -Xir-produce-js -Xir-dce -Xinclude="$PWD/build/ir/wind.klib" -ir-output-dir "$PWD/build/web" -ir-output-name wind -module-kind plain
cp build/web/wind.js engine.js
