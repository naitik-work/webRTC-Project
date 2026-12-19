For the entire live-streaming lifecycle, our REST API only needs 3 endpoints:

1. GET /api/streams — Fetch all currently live streams for the Dashboard.

2. POST /api/streams/start — Save a new stream when a broadcaster clicks Go Live.

3. POST /api/streams/:id/end — Mark a stream as ended (isLive: false) when a broadcaster clicks End Stream.