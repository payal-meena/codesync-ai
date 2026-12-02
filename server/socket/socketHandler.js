import Room from "../models/Room.js";

export const setupSocket = (io) => {
    io.on("connection", (socket) => {
        console.log("User connected:", socket.id);

        socket.on("join-room", ({roomId, userName}) => {
            socket.join(roomId);
            socket.to(roomId).emit("user-joined", `${userName} joined the interview`);
        });

        socket.on("code-change", async ({ roomId, code }) => {
            socket.to(roomId).emit("code-update", code);
            await Room.findOneAndUpdate({ roomId }, { code });
        });

        socket.on("language-change", async ({ roomId, language }) => {
            socket.to(roomId).emit("language-update", language );
            await Room.findOneAndUpdate({ roomId }, { language });
        });

        socket.on("disconnect", () => {
            console.log("User disconnected:", socket.id);
        });
    });
};