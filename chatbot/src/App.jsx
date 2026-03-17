import { ExternalLink } from 'lucide-react'
import React from 'react'
import { ToastContainer, toast } from 'react-toastify';
import axios from 'axios';

function App() {

  const [message, setMessage] = React.useState('');
  const [chats, setChats] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const API_KEY = import.meta.env.VITE_API_KEY;


  const handleSubmit = async (e) => { // form event receive
    e.preventDefault();
    if (!message.trim()) return;
    
    try {
      setLoading(true);
      const currentMessage = message;
      setMessage(''); // Clear input
      setChats((prev) => [...prev, { sender: "me", message: currentMessage, createdAt: new Date().toISOString() }])
      const payload = {
        contents: [{
          parts: [{
            text: currentMessage
          }]
        }]
      }
      const options = {
        headers: {
          'x-goog-api-key': API_KEY,
          'Content-Type': 'application/json'
        }
      }
      const { data } = await axios.post('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent', payload, options)
      console.log(data.candidates[0].content.parts[0].text);
      setLoading(false);
      const botResponse = data.candidates[0].content.parts[0].text;
      setChats((prev) => [...prev, { sender: "bot", message: botResponse, createdAt: new Date().toISOString() }]);

    }
    catch (error) {
      toast.error(error.message);
    }
    finally{
      setLoading(false);
    }
  }













  return (
    <div className='bg-gray-500 text-white p-4 rounded min-h-screen '>

      <div className='w-9/12 mx-auto bg-white min-h-screen'>
        <h1 className='text-3xl font-bold text-center text-black p-5'>ChatBot</h1>
        <div className='p-8 flex flex-col gap-4'>

          {
            chats.map((item, index) => {
              return (
                <div key={index}>
                  {item.sender == "me" && (<div className='flex flex-col gap-2 justify-start animate__animated animate__fadeIn'>
                    <div className='bg-rose-100 px-6 rounded-xl w-fit py-3 text-gray-900 font-medium'>
                      {item.message}
                    </div>
                  </div>)}

                  {item.sender == "bot" && (<div className='flex flex-col gap-2 items-end animate__animated animate__fadeIn'>
                    <div className='bg-gray-100 px-6 rounded-xl w-fit py-3 text-gray-900 font-medium'>
                      {item.message}
                    </div>
                  </div>)}
                </div>
              )
            })
          }
          {loading && (
            <div className='flex flex-col gap-2 items-end animate__animated animate__fadeIn'>
              <div className='bg-gray-100 px-6 rounded-xl w-fit py-3 text-gray-500 font-medium'>
                Typing...
              </div>
            </div>
          )}


        </div>

        <div className='rounded p-8 fixed bottom-0 w-9/12'>
          <form className='flex gap-4' onSubmit={handleSubmit}>
            <input 
              value={message}
              onChange={(e) => setMessage(e.target.value)} 
              required 
              type="text" 
              className='bg-gray-900 rounded-xl p-6 w-full' 
              placeholder='Type your message...' 
            />
            <button 
              disabled={loading}
              className={`bg-indigo-500 rounded-xl px-12 text-white flex flex-col items-center justify-center hover:scale-105 hover:bg-purple-400 transition-transform duration-300 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}>
              <ExternalLink /> {loading ? 'Sending...' : 'Send'}
            </button>




          </form>


        </div>

      </div>
      <ToastContainer />
    </div>
  )
}

export default App



