import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
    receiverId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },

    senderId: {
        type: mongoose.Schema.Types.ObjectId
    },

    content: {
        type: String,
        minLength: 5,
        maxLength: 5000,
        required: function () {
            return !this.attachments || this.attachments.length === 0;
        }
    },

    attachments: {
        type: [String],
        default: []
    }
}, {
    timestamps: true,
    strict: true,
    strictQuery: true,
    toJSON: {
        virtuals: true
    },
    toObject: {
        virtuals: true
    }
});

export const messageModel = mongoose.model("Message", messageSchema);