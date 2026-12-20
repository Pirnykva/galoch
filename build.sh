mkdir -p dist/server
node -e "console.log('const HTML='+JSON.stringify(require('fs').readFileSync('index.html','utf8'))+';')" > dist/server/index.js
cat worker.mjs >> dist/server/index.js
