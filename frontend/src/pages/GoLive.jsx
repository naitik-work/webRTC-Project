// [GOLIVE-STEP-1] Replace imports & add API constant here
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Peer from 'peerjs';
import {io} from 'socket.io-client';
import axios from 'axios';

const API= 'http://localhost:5000';


export default function GoLive({ user }) {
  const [title, setTitle] = useState('');
  const [streamId, setStreamId] = useState(null);
  const [isStarting, setIsStarting] = useState(false);
  const [viewerCount, setViewerCount] = useState(0);

  const videoRef = useRef(null);
  
  const peerRef= useRef(null);
  const socketRef= useRef(null);
  const mediaStreamRef= useRef(null);

  const navigate = useNavigate();

  // [GOLIVE-STEP-3] Replace startBroadcast, endBroadcast, and add cleanup useEffect here
  const startBroadcast = async (e) => {
    e.preventDefault();
    if(!title.trim()) return;

    try{
      setIsStarting(true);

      //1.capture mic and webcam
      const stream= await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      mediaStreamRef.current= stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      //2. Create PeerJs Instance
      const peer= new Peer();
      peerRef.current= peer;

      //3.Save stream in MongoDb once PeerJs assigns peerId

      peer.on('open', async(peerId)=>{
        try{
          const res= await axios.post(`${API}/api/streams/start`, {
            title,
            streamerName: user,
            peerId,
          });

          const newStreamId= res.data._id;
          setStreamId(newStreamId);

          //4.Register broadcaster in Socket.io &listen for viewer count

          const socket= io(API);
          socketRef.current= socket;
          socket.emit('register-broadcaster', newStreamId);
          socket.on('viewer-count',(count)=> setViewerCount(count));
        } catch(err){
          console.error('Backend API Error:', err);
          alert('Failed to connect to backend server');
        } finally{
          setIsStarting(false);
        }
        
      });

      //5. Answer incoming viewer calls with real webcam stream

      peer.on('call', (call)=>{
        call.answer(stream);
      });
    } catch(error){
      alert('Camera/Mic permission denied.');
      setIsStarting(false);
    }
  
    
  };

  const endBroadcast = () => {
    if(streamId){
      axios.post(`${API}/api/streams/${streamId}/end`).catch((err)=>{
        console.error('End stream API error:', err);
      });
    }
    mediaStreamRef.current?.getTracks().forEach((track)=> track.stop());
    peerRef.current?.destroy();
    socketRef.current?.disconnect();
    navigate('/dashboard');
  };

  useEffect(()=>{
    return ()=>{
      mediaStreamRef.current?.getTracks().forEach((track)=> track.stop());
      peerRef.current?.destroy();
      socketRef.current?.disconnect();
    }
  },[])

  return (
    <div className="container">
      <div className="header">
        <div className="header-title">
          <h2>Broadcast Studio</h2>
        </div>
        <button type="button" onClick={() => navigate('/dashboard')} className="btn btn-secondary">
          ← Back
        </button>
      </div>

      <div className="video-wrapper">
        {streamId && (
          <div className="video-overlay-badge">
            <span className="live-badge">Live</span>
          </div>
        )}
        <video ref={videoRef} autoPlay playsInline muted className="video-box" />
      </div>

      {!streamId ? (
        <form onSubmit={startBroadcast} className="card">
          <div className="form-row">
            <input
              type="text"
              className="input"
              placeholder="Give your live stream a title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            <button type="submit" disabled={isStarting} className="btn btn-danger">
              {isStarting ? 'Starting...' : '● Start Streaming'}
            </button>
          </div>
        </form>
      ) : (
        <div className="card">
          <div className="card-info">
            <h3>
              <span className="live-badge">Live</span>
              {title}
            </h3>
            <span className="viewer-pill">
              👁 {viewerCount} watching now
            </span>
          </div>
          <button type="button" onClick={endBroadcast} className="btn btn-danger">
            End Stream
          </button>
        </div>
      )}
    </div>
  );
}