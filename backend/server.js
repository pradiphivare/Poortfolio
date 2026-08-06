// filepath: /backend/server.js
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Basic health check
app.get('/', (req, res) => {
  res.send('Hello from the backend!');
});

// Route: POST /api/contact -> delegate to backend/api/contact.mjs
app.post('/api/contact', async (req, res) => {
  try {
    // dynamic import to keep module isolated
    const contactModulePath = path.join(__dirname, 'api', 'contact.mjs');
    const contactModule = await import(`file://${contactModulePath}`);
    if (contactModule && typeof contactModule.default === 'function') {
      await contactModule.default(req, res);
    } else {
      res.status(500).send('Contact handler not available');
    }
  } catch (err) {
    console.error('Error in /api/contact route:', err);
    res.status(500).send('Internal Server Error');
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});