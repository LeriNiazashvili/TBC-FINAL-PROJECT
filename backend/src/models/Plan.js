const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    text: { type: String, required: [true, "დავალების ტექსტი აუცილებელია"], trim: true, maxlength: 300 },
    done: { type: Boolean, default: false },
  },
  { _id: true }
);

const phaseSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, "ეტაპის სათაური აუცილებელია"], trim: true, maxlength: 120 },
    duration: { type: String, trim: true, maxlength: 60, default: "" },
    tasks: { type: [taskSchema], default: [] },
  },
  { _id: true }
);

// მთავარი ობიექტი, რომელზეც სრული CRUD გვაქვს: სწავლის გეგმა კონკრეტული პროფესიისთვის
const planSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    career: {
      type: String,
      required: [true, "პროფესიის დასახელება აუცილებელია"],
      trim: true,
      minlength: [2, "პროფესიის დასახელება ძალიან მოკლეა"],
      maxlength: [100, "პროფესიის დასახელება ძალიან გრძელია"],
    },
    level: {
      type: String,
      enum: { values: ["beginner", "intermediate"], message: "დონე უნდა იყოს beginner ან intermediate" },
      default: "beginner",
    },
    hoursPerWeek: {
      type: Number,
      min: [1, "კვირაში მინიმუმ 1 საათი"],
      max: [60, "კვირაში მაქსიმუმ 60 საათი"],
      default: 5,
    },
    summary: { type: String, trim: true, maxlength: 1000, default: "" },
    phases: { type: [phaseSchema], default: [] },
    notes: { type: String, trim: true, maxlength: 2000, default: "" },
    status: {
      type: String,
      enum: { values: ["planned", "in-progress", "completed"], message: "არასწორი სტატუსი" },
      default: "planned",
    },
    aiGenerated: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Plan", planSchema);
