import mongoose from "mongoose";

const Schema = mongoose.Schema;

const userSchema = new Schema({
  title: {
    type: String,
    required: true,
    unique: true,
  },
  text: {
    type: String,
    required: true,
    unique: false,
  },
  author: {
    type: String,
    required: true,
    unique: false,
  },
  subdate: {
    type: Date,
    required: true,
    unique: false,
  },
  stat: {
    type: String,
    required: true,
    unique: false,
  },
  ddate: {
    type: Date,
    required: false,
    unique: false,
  },
});

const Article =
  mongoose.models.Article || mongoose.model("Article", userSchema);
export default Article;
