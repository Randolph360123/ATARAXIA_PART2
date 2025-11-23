  // models/chat.js
  import mongoose from "mongoose";

  const messageSchema = new mongoose.Schema({
    role: { type: String, required: true }, // "user" or "ataraxia"
    content: { type: String, required: true },
  });

 const chatSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  sessionId: { type: String, required: true },
  messages: { type: Array, required: true },
  title: String,
  date: { type: Date, default: Date.now }
});

// ✅ Add compound unique index to prevent duplicate sessions
chatSchema.index({ userId: 1, sessionId: 1 }, { unique: true });

export default mongoose.model("Chat", chatSchema);
