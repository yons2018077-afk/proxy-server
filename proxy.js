// proxy.js
import express from "express";
import fetch from "node-fetch";

const app = express();

app.get("/fetch", async (req, res) => {
  const url = req.query.url;
  if (!url) return res.status(400).send("missing url");
  try {
    const r = await fetch(url, { method: "GET" });
    res.setHeader("content-type", r.headers.get("content-type") || "application/octet-stream");
    r.body.pipe(res);
  } catch (e) {
    res.status(500).send("proxy error");
  }
});

// ✅ هنا التعديل المهم
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Proxy running on port ${PORT}`));
