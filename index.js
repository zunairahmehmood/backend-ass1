import express from "express";
import users from "./users.js";

const app = express();
app.use(express.json());

const PORT = 3000;


const isValidEmail = (email) => {
  return email.includes("@") && email.includes(".");
};


app.post("/register", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) return res.status(400).json({ message: "Email & password required" });
  if (!isValidEmail(email)) return res.status(400).json({ message: "Invalid email" });
  if (password.length < 6) return res.status(400).json({ message: "Password must be at least 6 characters" });

  const exists = users.find(u => u.email === email);
  if (exists) return res.status(409).json({ message: "Email already exists" });

  users.push({ email, password });
  res.status(201).json({ message: "User registered successfully" });
});






app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find(u => u.email === email);
  if (!user) return res.status(404).json({ message: "User not found" });

  if (user.password !== password) return res.status(401).json({ message: "Invalid credentials" });

  res.json({ message: "Login successful" });
});



app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});