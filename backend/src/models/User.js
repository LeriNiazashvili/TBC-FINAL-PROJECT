const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "სახელი აუცილებელია"],
      trim: true,
      minlength: [2, "სახელი მინიმუმ 2 სიმბოლო უნდა იყოს"],
      maxlength: [50, "სახელი მაქსიმუმ 50 სიმბოლო უნდა იყოს"],
    },
    email: {
      type: String,
      required: [true, "ელფოსტა აუცილებელია"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "პაროლი აუცილებელია"],
      select: false, // ბაზიდან ავტომატურად არ გამოვიდეს
    },
  },
  { timestamps: true }
);

// შენახვამდე პაროლის ჰეშირება
userSchema.pre("save", async function hashPassword(next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = function comparePassword(candidate) {
  return bcrypt.compare(candidate, this.password);
};

userSchema.methods.toPublic = function toPublic() {
  return { id: this._id, name: this.name, email: this.email, createdAt: this.createdAt };
};

module.exports = mongoose.model("User", userSchema);
