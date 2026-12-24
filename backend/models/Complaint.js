import mongoose from "mongoose";

const text = (label, extra = {}) => ({
  type: String, required: [true, `${label} is required`], trim: true, ...extra,
});

const schema = new mongoose.Schema(
  {
    studentName: text("Student name", { minlength: 2, maxlength: 60 }),
    rollNumber: text("Roll number", { uppercase: true, maxlength: 20 }),
    email: text("Email", { lowercase: true, match: [/^\S+@\S+\.\S+$/, "Enter a valid email"] }),
    category: text("Category", {
      enum: ["Classroom", "Laboratory", "Library", "Washroom", "Electricity", "Internet", "Other"],
    }),
    location: text("Location", { maxlength: 100 }),
    description: text("Description", { minlength: 10, maxlength: 1000 }),
    status: { type: String, enum: ["Pending", "In Progress", "Resolved"], default: "Pending" },
  },
  { timestamps: true }
);

export default mongoose.model("Complaint", schema, "complaints");
