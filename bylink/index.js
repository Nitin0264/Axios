import express from 'express';
import cors from 'cors';
import axios from 'axios';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const PORT = 3000;

// Handle ES Module __dirname alternative
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(cors());
app.use(express.json());

// Set EJS as the view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// 1. Route to render the main page
app.get('/', (req, res) => {
    res.render('index', { data: null });
});

// 2. API Route that Axios handles to fetch data
app.get('/api/fetch-data', async (req, res) => {
    try {
        // Fetching dummy data using Axios
        const response = await axios.get('https://jsonplaceholder.typicode.com/todos');
        
        // Send the data back to the frontend
        res.json(response.data);
    } catch (error) {
        console.error("Error fetching data with Axios:", error.message);
        res.status(500).json({ error: 'Failed to fetch data' });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Server running smoothly at http://localhost:${PORT}`);
});