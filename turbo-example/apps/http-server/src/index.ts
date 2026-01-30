import "dotenv/config";
import express from "express";
import { client } from "@repo/db/client";
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello from HTTP Server!");
});

app.post("/signup", async (req, res) => {
  try {
    const username = req.body.username;
    const email = req.body.email;

    if (!username || !email) {
      res.status(400).json({ error: "Username and email are required" });
      return;
    }

    const user = await client.user.create({
      data: {
        username,
        email,
      },
    });
    res.json({ message: "User signed up successfully!", id: user.id });
  } catch (error: any) {
    console.error(error);
    res.status(500).json({
      error: "Failed to create user",
      details: error?.message || String(error),
    });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`HTTP Server is running on http://localhost:${PORT}`);
});
