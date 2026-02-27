import mongoose from "mongoose";
const TodoSchema = new mongoose.Schema({
    title:{type: String, required: true, default: "Hey"},
    desc: String,
    inDone:Boolean
});

export const Todo = mongoose.model('Todo', TodoSchema)
