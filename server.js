
const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static("public"));

app.get("/api/status", (req, res) => {
  res.json({
    online: true,
    name: "Rat Scanner",
    version: "1.0"
  });
});

app.post("/api/check", (req, res) => {
  const { filename, size, consent } = req.body;

  if (!consent) {
    return res.status(403).json({
      error: "Wymagana zgoda użytkownika."
    });
  }

  if (!filename || !Number.isFinite(size) || size <= 0) {
    return res.status(400).json({
      error: "Nieprawidłowy plik."
    });
  }

  res.json({
    success: true,
    message: "Plik został sprawdzony demonstracyjnie.",
    filename,
    size
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Rat Scanner działa na porcie " + PORT);
});
