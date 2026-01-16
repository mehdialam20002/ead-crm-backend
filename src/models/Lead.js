import mongoose from "mongoose";

const leadSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  stage: {
    type: String,
    enum: ["new", "in-progress", "converted", "lost"],
    default: "new"
  },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Lead", leadSchema);
