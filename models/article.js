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
    unique: true,
  },
  author:{
    type:String,
    required: true,
    unique: false,
  },
  date:{
    type: Date,
    required: true,
    unique: false,
  },
});

const Article = mongoose.models.Article || mongoose.model("Article", userSchema);
export default Article;