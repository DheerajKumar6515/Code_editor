import { mongoose } from "mongoose";

const SubmissionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    problem: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Problem",
      required: true,
    },

    // code: {
    //   type: String,
    //   required: true,
    // },

    language: {
      type: String,
      required: true,
      enum: [
        "javascript",
        "python",
        "java",
        "cpp",
        "c",
        "typescript",
      ],
    },

    status: {
      type: String,
      required: true,
      enum: [
        "Accepted",
        "Wrong Answer",
        "Time Limit Exceeded",
        "Runtime Error",
        "Compilation Error",
        "Memory Limit Exceeded",
      ],
      default: "Wrong Answer",
    },

    executionTime: {
      type: Number, // milliseconds
      default: 0,
    },

    // memoryUsed: {
    //   type: Number, // KB or MB
    //   default: 0,
    // },
  },
  {
    timestamps: true,
  }
);

const Submission = mongoose.models.Submission ||
  mongoose.model("Submission", SubmissionSchema);

export default Submission