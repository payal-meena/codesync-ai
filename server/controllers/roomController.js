import Room from "../models/Room.js";
import crypto from "crypto";

export const createRoom = async (req, res) => {
  try {
    const { title, language } = req.body;
    const roomId = crypto.randomBytes(4).toString("hex"); // e.g., "a1b2c3d4"

    const room = await Room.create({
      roomId,
      title: title || "Technical Interview",
      language: language || "java",
      createdBy: req.user._id,
    });

    res.status(201).json(room);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getRoomById = async (req, res) => {
  try {
    const room = await Room.findOne({ roomId: req.params.roomId });
    if (!room) return res.status(404).json({ message: "Room not found" });
    res.json(room);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
