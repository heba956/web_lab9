const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    content: { type: String, required: true },
  },
  {
    toJSON: {
      virtuals: true,                                  // include "id"
      versionKey: false,                               // drop __v
      transform: (doc, ret) => { delete ret._id; },    // drop _id
    },
  }
);

module.exports = mongoose.model("Post", postSchema);