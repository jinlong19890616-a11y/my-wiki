#!/bin/sh
# 构建 dist/（GitHub Pages 工作流会调用）
# 用法：./deploy.sh      只构建，不发布
set -eu
cd "$(dirname "$0")"

VER=$(date +%Y%m%d-%H%M)
echo "→ 资源版本：$VER"

rm -rf dist
mkdir -p dist/assets
cp index.html robots.txt dist/

# 只改产物里的版本号，源码保持干净（perl 写法在 macOS / Linux 通用）
WIKI_VER="$VER" perl -pi -e 's/[?]v=[0-9A-Za-z._-]*/"?v=" . $ENV{WIKI_VER}/ge' dist/index.html
cp dist/index.html dist/404.html

cp assets/style.css assets/app.js assets/content.js assets/logo.jpg assets/mark.jpg assets/favicon.png dist/assets/
# 新增的静态资源也要加进上面这行，否则上线后会 404
[ -f CNAME ] && cp CNAME dist/ || true

echo "→ 产物："
find dist -type f -print | sed "s|^|  |"
