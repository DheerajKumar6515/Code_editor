import mongoose, { Mongoose } from "mongoose";

const exampleSchema = new mongoose.Schema({
    input:String,
    target:mongoose.Schema.Types.Mixed,
    output:String,
    explanation:String,
},{
    _id:false
});

const ProblemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
     // trim: true,
    },

    acceptance: {
      type: String,
      required: true,
    },

    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      required: true,
    },

    frequency: {
      type: String,
      enum: ["High", "Medium", "Low"],
      default: "Low",
    },

    tags: [String],

    status: {
      type: String,
      enum: ["Solved", "Unsolved"],
      default: "Unsolved",
    },

    topic: {
      type: String,
      required: true,
    },

    question: {
      type: String,
      required: true,
    },

    examples: [exampleSchema],

    constraints: [String],

    submission:{
        type:Number,
        default:0
    }

   // hints: [String],

    //similar_questions: [String],
  },
  {
    timestamps: true,
  }
);

const Problem = mongoose.models.Problem ||
  mongoose.model("Problem", ProblemSchema);

export default Problem