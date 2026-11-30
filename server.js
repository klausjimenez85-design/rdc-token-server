
const express = require('express');
const cors = require('cors');
const { AccessToken } = require('livekit-server-sdk');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const apiKey = process.env.LIVEKIT_API_KEY;
const apiSecret = process.env.LIVEKIT_API_SECRET;

app.get('/', (req, res) => {
  res.send('RDC token server OK - LiveKit');
});

app.get('/getToken', async (req, res) => {
  try {
    const room = req.query.room || 'alervites';
    const identity = req.query.identity || req.query.username || 'guggy';
    if (!apiKey || !apiSecret) {
      return res.status(500).json({ error: 'Falta LIVEKIT_API_KEY o LIVEKIT_API_SECRET en Render' });
    }
    const at = new AccessToken(apiKey, apiSecret, { identity: identity });
    at.addGrant({ roomJoin: true, room: room, canPublish: true, canSubscribe: true });
    const token = await at.toJwt();
    res.json({ token: token });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Server en ' + PORT));
