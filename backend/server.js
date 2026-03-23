const express = require("express");

const app = express();
const port = process.env.PORT || 3000;

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET,OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});

app.get("/", (_req, res) => {
  res.send(`
    <html>
      <head>
        <meta charset="UTF-8" />
        <title>Backend Demo</title>
        <style>
          body {
            margin: 0;
            font-family: Arial, sans-serif;
            background: #0f172a;
            color: #e2e8f0;
            display: grid;
            place-items: center;
            min-height: 100vh;
          }
          .card {
            width: min(680px, 100%);
            background: #111827;
            border: 1px solid #334155;
            border-radius: 18px;
            padding: 28px;
            box-sizing: border-box;
          }
          h1 {
            margin-top: 0;
          }
          code {
            color: #7dd3fc;
          }
        </style>
      </head>
      <body>
        <section class="card">
          <p>Backend</p>
          <h1>Docker icin basit BE uygulamasi</h1>
          <p>Bu uygulama Node.js ve Express ile calisiyor.</p>
          <p>JSON endpoint: <code>/message</code></p>
          <p>Health endpoint: <code>/health</code></p>
        </section>
      </body>
    </html>
  `);
});

app.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    app: "backend",
  });
});

app.get("/message", (_req, res) => {
  res.json({
    app: "backend",
    message: "Merhaba! Bu cevap backend container'inden geldi.",
    timestamp: new Date().toISOString(),
  });
});

app.listen(port, () => {
  console.log(`Backend app listening on port ${port}`);
});
