import mongoose from "mongoose";


const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  author: {
    type: String,
    required: true,
  },
  ISBN: {
    type: String,
    required: true,
    unique: true,
  },
  genre: {
    type: String,
    required: true,
  },
  copiesAvailable: {
    type: Number,
    required: true,
    min: 0,
  },
  issued: {
    type: Boolean,
    default: false,
  },                        
  publishedDate: {
    type: Date,
    required: true,
  },
  pages: {
    type: Number,
    required: true,
  },
},  {
        timestamps: true,
    });

const BookModel = mongoose.model("BookModel", bookSchema);

export default BookModel;
