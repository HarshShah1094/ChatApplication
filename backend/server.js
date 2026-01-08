import express from "express";
import dotenv from "dotenv";
import http from "http";
import connectDB from "./config/db.js";
import routes from "./routes/index.js";
import setupSocket from "./socket/socket.js";
import cors from "cors";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/", routes);

const server = http.createServer(app);

setupSocket(server);

app.get("/", (req,res) => {
    res.send("Chat backend is running..");
});

const PORT = process.env.PORT || 5000;

// Connect to database and start server
const startServer = async () => {
    try {
        await connectDB();
        server.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Failed to start server:', error.message);
        process.exit(1);
    }
};

startServer();