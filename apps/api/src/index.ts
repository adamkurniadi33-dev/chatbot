import express from "express";
import cors from "cors";
import dotenv from "dotenv";
// import { db } from "./db";
// import { culinarySpots } from "./db/schema";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Basic health check
app.get("/", (req, res) => {
    res.send("Den Mas API is running");
});

import apiRouter from "./routes/apiRoutes";

app.use("/api", apiRouter);

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
