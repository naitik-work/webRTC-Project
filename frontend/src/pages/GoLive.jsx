// [GOLIVE-STEP-1] Replace imports & add API constant here
import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function GoLive({ user }) {
  const [title, setTitle] = useState('');
  const [streamId, setStreamId] = useState(null);
  const [isStarting, setIsStarting] = useState(false);
  const [viewerCount, setViewerCount] = useState(0);

  const videoRef = useRef(null);
  // [GOLIVE-STEP-2] Add peerRef, socketRef, and mediaStreamRef here
  const navigate = useNavigate();

  // [GOLIVE-STEP-3] Replace startBroadcast, endBroadcast, and add cleanup useEffect here
  const startBroadcast = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    console.log('TODO: Integrate webcam, PeerJS, API & Socket.io', title);
  };

  const endBroadcast = () => {
    console.log('TODO: Integrate end stream API & cleanup');
    navigate('/dashboard');
  };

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