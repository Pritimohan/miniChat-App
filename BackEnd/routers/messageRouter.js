import express from "express";
import Message from "../models/messageModel.js"
import { io } from "../socketIo/socketIo.js";


const router = express.Router();

router.post('/send', async (req, res) => {
  try {
    const { room, sender, text, receiver } = req.body;

    if (!room || !sender || !text) {
      return res.status(400).json({ error: "Room, sender, and text are required" });
    }
    const message = new Message({
      room,
      sender,
      to: receiver || null,
      text
    });
    await message.save();

    // io.to(room).emit('message', message);
    res.status(200).json({ message: "Message sent successfully" });

  } catch (error) {
    console.error("Error sending message:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});


router.get('/history/:room', async (req, res) => {
  try {
    const roomName = req.params.room;
    if (!roomName) {
      return res.status(400).json({ error: "Room name is required" });
    }
    const messages = await Message.find({ room: roomName }).sort({ createdAt: 1 });
    if (!messages || messages.length === 0) {
      return res.status(404).json({ error: "No messages found for this room" });
    }

    res.status(200).json(messages);
  } catch (error) {
    console.error("Error fetching message history:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;