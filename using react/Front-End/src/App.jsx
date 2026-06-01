import React from 'react'
import { useState } from 'react'

function App() {
  const [joke, setJoke] = useState("Click the button below to get a laugh!")
  const [loading, setLoading] = useState(false);

 
  const fetchJoke = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:8000/api/jokes');
      const data = await response.json();
     
      setJoke(data.joke); 
    } catch (error) {
      console.error("Error fetching from backend:", error);
      setJoke("Oops! Couldn't reach the server. Make sure your backend is running!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='min-h-screen flex flex-col items-center justify-center bg-gray-900 px-4'>
      
      
      <div className='max-w-md w-full bg-gray-800 p-6 rounded-2xl shadow-xl text-center border border-gray-700'>
        <h1 className='text-2xl font-bold text-white mb-6'> Random Joke Generator</h1>
        
        
        <div className='min-h-[100px] flex items-center justify-center  p-4 rounded-xl mb-6 border border-gray-800 text-black'>
          <p className='text-gray-200 text-lg italic'>
            {loading ? " Thinking of something funny..." : joke}
          </p>
        </div>

        
        <button 
          onClick={fetchJoke}
          disabled={loading}
          className='w-full py-3 px-6 font-semibold bg-white hover:bg-green-400 disabled:bg-gray-600 text-gray-950 rounded-xl transition duration-200 shadow-lg active:scale-95'
        >
          {loading ? "Loading..." : "Generate Joke "}
        </button>
      </div>

    </div>
  )
}

export default App;