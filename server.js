// Answers the legacy app's version check: https://zrurihai.com/liveadmin/api/app-version
const http = require("node:http");

const BODY = JSON.stringify({
  status: 1,
  message: "Successful",
  data: { setting: { value_key: "400", app_version_ios: "400" } },
});

http.createServer((req, res) => {
  const path = req.url.split("?")[0].replace(/\/+$/, "");
  console.log(req.method, req.url); // shows any other path the app still calls
  if (path === "/liveadmin/api/app-version") {
    res.writeHead(200, { "content-type": "application/json", "cache-control": "no-store" });
    return res.end(BODY);
  }
  res.writeHead(path === "" ? 200 : 404).end(); // "/" is for health checks
}).listen(process.env.PORT || 3000);
