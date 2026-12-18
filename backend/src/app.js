import express from "express";
import { createServer } from "node:http";

import { Server } from "socket.io";

import mongoose from "mongoose";
import { connectToSocket } from "./controllers/socketManager.js";


import cors from "cors";
import usersRoutes from "./routes/usersroutes.js";

const app = express();
const server = createServer(app);
const io = connectToSocket(server);

app.set("port", (process.env.PORT || 5500))
app.use(cors());
app.use(express.json({ limit: "40kb" }));
app.use(express.urlencoded({ limit: "40kb", extended: true }));

app.use("/api/v1/users", usersRoutes);
//app.use("/api/v2/users",  newUsersRoutes);


app.get("/home", (req, res) => {
    return res.json({ "hello": "world" })
});
const start = async () => {
    app.set("mongo_user")
    const connectionDB = await mongoose.connect("mongodb://localhost:27017/")
    console.log(`MONGO Connected DB Host:${connectionDB.connection.host}`)
    server.listen(app.get("port"), () => {
        console.log("listenin on port 5500")
    });
}

start();