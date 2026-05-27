import express from "express";
import cors from "cors";
import axios from "axios";

let app = express();
app.use(cors());
app.use(express.json());

let PORT = 8000;

app.get('/api/jokes', async (req, res) => {
  try {
    const response = await axios.get('https://icanhazdadjoke.com/', {
      headers: { Accept: 'application/json' }
    });
    
    // FIX 1: Send the data back to the frontend!
    res.json(response.data); 
    
  } catch (err) {
    // FIX 2: Fixed the syntax for console.error
    console.error("Error fetching the jokes:", err.message); 
    res.status(500).json({ error: "failed to fetch a joke from the api" });
  }
});

app.listen(PORT, () => {
  console.log(`server is running on the port ${PORT}`);
});