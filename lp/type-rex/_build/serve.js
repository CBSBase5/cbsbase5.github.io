/* Tiny helper for the Playwright tests: serves the repo root on a free port. */
var http = require("http"), fs = require("fs"), path = require("path");
var ROOT = path.resolve(__dirname, "../../..");
var TYPES = { ".html": "text/html", ".js": "application/javascript", ".css": "text/css", ".svg": "image/svg+xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".webm": "audio/webm", ".mp3": "audio/mpeg", ".json": "application/json", ".ico": "image/x-icon" };
module.exports = function(){
  return new Promise(function(res){
    var srv = http.createServer(function(req, rsp){
      var p = decodeURIComponent(req.url.split("?")[0]);
      if(p.endsWith("/")) p += "index.html";
      var f = path.join(ROOT, p);
      if(f.indexOf(ROOT) !== 0 || !fs.existsSync(f)){ rsp.writeHead(404); rsp.end("nope"); return; }
      rsp.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" });
      fs.createReadStream(f).pipe(rsp);
    }).listen(0, "127.0.0.1", function(){ res({ url: "http://127.0.0.1:" + srv.address().port, close: function(){ srv.close(); } }); });
  });
};
module.exports.launch = function(){
  var pw = require("/opt/npm-tools/node_modules/playwright");
  return pw.chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--autoplay-policy=no-user-gesture-required"] });
};
