import Stream from "../models/Stream.js";

//1. Get all the currently live streams(for dashboard)

export const getLiveStreams= async (req, res)=>{
    try{
        const streams= await Stream.find({isLive: true}).sort({createdAt: -1});
        res.json(streams);
    }catch(error){
        console.error('getLiveStreams Error:', error);
        res.status(500).json({
            message: 'Failed to fetch live streams'
        });
    }

};

//2. Register a new live stream (when Broadcaster clicks go Liveee)
export const startStream= async (req,res)=>{
    try{
        const {title, streamerName, peerId}= req.body;
        const newStream= await Stream.create({title, streamerName, peerId});

        //Notify all connected dashboards in real-time
        const io= req.app.get('io');
        io.emit('streams-updated');

        res.status(201).json(newStream);

    } catch(error){
        res.status(500).json({
            message: "Failed to start stream"
        });
    }
};

//3. End a live strem(when broadcaster clicks on end stream)

export const endStream= async (req,res)=>{
    try{
        const {id}= req.params;
        await Stream.findByIdAndUpdate(id, {isLive: false});

        //Notify dashboards to remove the live stream..
        const io= req.app.get('io');
        io.emit('stream-updated');
        io.to(id).emit('stream-ended');

    }
    catch(error){
        res.status(500).json({
            message: "Failed to end stream."
        });
    }
};