require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { AppDataSource } = require("./config/data-source");

const userRoutes = require("./routes/userRoutes");
const teamRoutes = require("./routes/teamRoutes");
const roleRoutes = require("./routes/roleRoutes");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => res.send("API running"));

app.use("/users", userRoutes);
app.use("/teams", teamRoutes);
app.use("/roles", roleRoutes);

const PORT = process.env.PORT || 3000;

AppDataSource.initialize()
  .then(() => {
    console.log("Connected to SQLite database");
    app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
  })
  .catch((err) => console.error("Database initialization error:", err));
