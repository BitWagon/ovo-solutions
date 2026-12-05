
import mongoose from "mongoose";

const QuoteSchema = new mongoose.Schema(
  {
    service: {
      type: String,
      required: [true, "Please select a service"],
      trim: true,
      maxlength: 100,
    },

    customerType: {
      type: String,
      required: [true, "Please select Home or Business"],
      enum: ["Home", "Business"],
    },

    postcode: {
      type: String,
      required: [true, "Postcode is required"],
      trim: true,
      maxlength: 20,
    },

    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      maxlength: 100,
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      maxlength: 254,
    },

    phone: {
      type: String,
      trim: true,
      maxlength: 30,
      default: "",
    },

    message: {
      type: String,
      trim: true,
      maxlength: 5000,
      default: "",
    },

    status: {
      type: String,
      enum: ["new", "in_progress", "completed", "cancelled"],
      default: "new",
    },
  },
  {
    timestamps: true,
  }
);

const Quote =
  mongoose.models.Quote ||
  mongoose.model("Quote", QuoteSchema);

export default Quote;
