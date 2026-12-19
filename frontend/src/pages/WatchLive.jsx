// [WATCHLIVE-STEP-1] Replace imports & add API constant here
import { useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

export default function WatchLive() {
  const { streamId, peerId: broadcasterPeerId } = useParams();
  const videoRef = useRef(null);
  const navigate = useNavigate();

  // [WATCHLIVE-STEP-2] Paste Socket.io + Dummy Canvas + PeerJS useEffect here

  return (
    <div className="container">
      <div className="header">
        <div className="header-title">
          <span className="live-badge">Live</span>
          <h2>Watching Stream</h2>
        </div>
        <button type="button" onClick={() => navigate('/dashboard')} className="btn btn-secondary">
          ← Back to Dashboard
        </button>
      </div>

      <div className="video-wrapper">
        <video ref={videoRef} autoPlay playsInline controls className="video-box" />
      </div>
    </div>
  );
}