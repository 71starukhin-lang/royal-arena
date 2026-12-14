Royal Arena 2.0 — online prototype
Install Node.js 20+; in this folder run npm install then npm start.
Open http://localhost:3000. For remote play deploy this folder to a Node.js host supporting WebSockets (e.g. Render), start command npm start, build command npm install. Both players open the same public HTTPS URL. Create a room, share the six-character code, second player joins. No accounts, persistent ratings or reconnect yet. Rooms are held in server memory.
