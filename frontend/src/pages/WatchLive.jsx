// [WATCHLIVE-STEP-1] Replace imports & add API constant here
import { useRef, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Peer from "peerjs";
import { io } from "socket.io-client";

const API = "http://localhost:5000";

export default function WatchLive() {
  const { streamId, peerId: broadcasterPeerId } = useParams();
  const videoRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    //1.Connect socket.io & join room
    const socket = io(API);
    socket.emit("join-room", streamId);

    socket.on("stream-ended", () => {
      alert("The live stream has ended.");
      navigate("/dashboard");
    });

    //2. Dummy Canvas Stream (because peer.call requires a stream)
    const canvas = document.createElement("canvas");
    const dummyStream = canvas.captureStream();

    //3.call broadcaster via PeerJs

    const peer = new Peer();
    peer.on("open", () => {
      const call = peer.call(broadcasterPeerId, dummyStream);
      if (call) {
        call.on("stream", (remoteStream) => {
          if (videoRef.current) {
            videoRef.current.srcObject = remoteStream;
          }
        });
      }
    });
    //4.Play incoming live stream

    return () => {
      peer.destroy();
      socket.disconnect();
    };
  }, [streamId, broadcasterPeerId, navigate]);

  return (
    <div className="container">
      <div className="header">
        <div className="header-title">
          <span className="live-badge">Live</span>
          <h2>Watching Stream</h2>
        </div>
        <button
          type="button"
          onClick={() => navigate("/dashboard")}
          className="btn btn-secondary"
        >
          ← Back to Dashboard
        </button>
      </div>

      <div className="video-wrapper">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          controls
          className="video-box"
        />
      </div>
    </div>
  );
}
