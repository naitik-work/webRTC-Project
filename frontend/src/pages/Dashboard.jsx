// [DASHBOARD-STEP-1] Replace imports & add API constant here
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  // [DASHBOARD-STEP-2] Replace dummy state with real useState([]) + fetchStreams + useEffect here
  const [streams, setStreams] = useState([
    { _id: '123', title: 'Demo Live Stream', streamerName: 'Rahul', peerId: 'demo-peer-id' },
  ]);
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="header">
        <div className="header-title">
          <span className="brand-dot" />
          <h2>Live Streams</h2>
        </div>
        <button type="button" onClick={() => navigate('/go-live')} className="btn btn-danger">
          ● Go Live
        </button>
      </div>

      {streams.length === 0 ? (
        <div className="empty-state">
          <h3>No active streams right now</h3>
          <p className="muted">Click "Go Live" to start broadcasting your camera.</p>
        </div>
      ) : (
        <div className="grid">
          {streams.map((stream) => (
            <div key={stream._id} className="card stream-card">
              <div className="card-info">
                <h3>
                  <span className="live-badge">Live</span>
                  {stream.title}
                </h3>
                <p className="muted">Hosted by {stream.streamerName}</p>
              </div>
              <button
                type="button"
                onClick={() => navigate(`/watch/${stream._id}/${stream.peerId}`)}
                className="btn btn-primary"
              >
                Watch →
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}