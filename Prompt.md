Create a modern, dark-themed React (Vite) frontend boilerplate for a real-time live-streaming app using react-router-dom.

Requirements:
1. App.jsx: Setup routes for /dashboard, /go-live, and /watch/:streamId/:peerId. Redirect / to /dashboard. Keep a simple `user` state initialized to "Rahul".
2. index.css: Modern dark theme (YouTube/Twitch vibe) with CSS variables (--bg: #09090b, --surface: #18181b, --primary: #6366f1, --danger: #ef4444), pulsing LIVE badge dot, glassmorphism cards (.card, .stream-card), sleek gradient buttons (.btn-primary, .btn-danger, .btn-secondary), 16:9 .video-wrapper/.video-box, and responsive grid.
3. pages/Dashboard.jsx: Header with "Live Streams" title and "Go Live" button. Show a grid of active stream cards using dummy data for now, each with a "LIVE" badge, title, streamerName, and a "Watch →" button. Add an empty-state box when there are no streams.
4. pages/GoLive.jsx: Header with "Broadcast Studio" title and "← Back" button. A 16:9 <video> box (autoPlay, playsInline, muted) with an overlay LIVE badge when live. Below it: if not live, a form with title input and "Start Streaming" button; if live, a card showing title, viewerCount pill, and "End Stream" button. Add TODO comments for Webcam, PeerJS, Backend API, and Socket.io integration.
5. pages/WatchLive.jsx: Header with LIVE badge, "Watching Stream" title, and "← Back to Dashboard" button. A 16:9 <video> player box (autoPlay, playsInline, controls). Add TODO comments for Socket.io and PeerJS integration.

Do NOT write axios, socket.io-client, or peerjs logic yet—only clean UI boilerplate with placeholder functions and TODO comments.