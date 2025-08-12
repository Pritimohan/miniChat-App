import mongoose from "mongoose";

const message = new mongoose.Schema({
  room: { type: String, required: true },
  sender: { type: String, required: true },
  to: { type: String, default: null }, // null for public/room messages
  text: { type: String, required: true },

}, { timestamps: true });

export default mongoose.model('Message', message);
