import mongoose from "mongoose";
let genderEnum = ["male", "female"];
export const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      minLingth: [2, "too short"],
      maxLingth: [20, "too long"],
    },
    lastName: {
      type: String,
      required: true,
      minLingth: [2, "too short"],
      maxLingth: [20, "too long"],
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
      minLingth: [2, "too short"],
      maxLingth: [20, "too long"],
    },
    gender: {
      type: String,
      enum: {
        values: Object.values(genderEnum),
        message: `only allwod values ${Object.values(genderEnum)}`,
      },
      default: genderEnum.male,
    },
    phone: String,
    confirmemail: Date,
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);
// userSchema
//   .virtual("fullName")
//   .set(function (value) {
//     const [firstName, lastName] = this.value.set({ firstName, lastName });

//   })
//   .get(function () {
//     return this.firstName + " " + this.lastName;
//   });
export const userModel =
  mongoose.models.user || mongoose.model("user", userSchema);
