import dotenv from "dotenv";
import express from "express";
import { app, server } from "./socketIo/socketIo.js";
import cookieParser from 'cookie-parser';
import messageRouter from "./routers/messageRouter.js";
import connectionDB from "./db/connectionDb.js";
import cors from 'cors';

dotenv.config();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH']
}));

const PORT = process.env.PORT || 3000;


app.use("/api", messageRouter);

app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Chat App API' });
});

server.listen(PORT, (err) => {
  if (err) throw err;
  connectionDB(process.env.MONGO_DB_URI);
  console.log(`Server running on http://localhost:${PORT}`)
});
