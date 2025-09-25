const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors({ origin: "https://em-frontend-dd6q-alphaproject.netlify.app" }));
app.use(express.json());

// Dummy login
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;

  if (username === "demo" && password === "password") {
    res.json({ success: true, user: { name: "Demo User" } });
  } else {
    res.status(401).json({ success: false, message: "Invalid credentials" });
  }
});

// Dummy records
app.get("/api/records", (req, res) => {
  res.json([
    { id: 1, title: "Medical Checkup", date: "2023-10-10" },
    { id: 2, title: "Vaccination", date: "2023-12-01" }
  ]);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Backend running on port ${PORT}`));
