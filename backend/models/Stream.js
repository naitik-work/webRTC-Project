import mongoose from "mongoose";

const streamSchema= new mongoose.Schema({
    title:{
        type: String,
        required: true
    },
    streamerName:{
        type: String,
        required: true
    },
    peerId: {
        type: String,
        required: true
    },
    isLive: {
        type: Boolean,
        default: true
    },
},

    {timestamps: true}
)

export default mongoose.model('Stream', streamSchema);

