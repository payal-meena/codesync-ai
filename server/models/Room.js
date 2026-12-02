import mongoose from "mongoose";

const roomSchema = new mongoose.Schema({
    roomId: {
        type: String,
        required: true,
        unique: true
    },
    title: {
        type: String,
        default: "Technical Interview",
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId, 
        ref: "User",
    },
    language: {
        type: String,
        default: "java",
    },
    code : {
        type: String,
        default: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello CodeSync!");\n    }\n}',
    },
    aiFeedback: {
        type: String,
        default: ""
    },
    status: {
        type: String,
        enum: ["active", "completed"], 
        default: "active"
    }
}, { timestamps: true }
);

export default mongoose.model("Room" , roomSchema );