import './App.css'
import React, { useEffect, useState } from 'react';
import { io } from 'socket.io-client';



function App() {
  const socket = io('http://localhost:3000');
  const [room, setRoom] = useState('');
  const [user, setUser] = useState('');
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [typingUsers, setTypingUsers] = useState(new Set());

  useEffect(() => {
  socket.on('receive-message', (data) => {
      // console.log("Received message:", data);
      setMessages(prev => [...prev, data]);
      console.log(messages);

    });

socket.on('typing', (username) => {
  setTypingUsers(prev => new Set(prev).add(username));
  setTimeout(() => {
    setTypingUsers(prev => {
      const updated = new Set(prev);
      updated.delete(username);
      return updated;
    });
  }, 1000);
});

    return () => {
      socket.off('message');
      socket.off('typing');
    };
  },);

  const sendMessage = () => {
    if (!input.trim()) return;
    fetch('http://localhost:3000/api/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ room, sender: user, text: input })
    });

    socket.emit('message', { room, sender: user, text: input });
    setInput('');
  };

  const handleTyping = () => {
    socket.emit('typing', room, user);
    
  };

  const handleJoinRoom = async () => {
    socket.emit('join', room);
    const response = await fetch(`http://localhost:3000/api/history/${room}`);
    const data = await response.json();
   if (data?.length > 0) {
     setMessages(data);
   }
  }

  return (
    <>
      <div className=' w-screen flex flex-col items-center justify-center h-screen p-5 lg:px-52 '>
        <h2 className='text-2xl bg-[#cb4a4c] px-4 py-2 rounded-full text-black mb-3'>Room: {room}</h2>

        <div className='flex gap-4 justify-center items-center'>
          <input
            className="w-1/2 border border-gray-200 h-10 rounded-md px-5 focus:outline-[#cb4a4c] focus:border-[#cb4a4c]"
            value={user} onChange={(e) => setUser(e.target.value)} placeholder="Your name" />
          <input
            className="w-1/2 border border-gray-200 h-10 rounded-md px-5 focus:outline-[#cb4a4c] focus:border-[#cb4a4c]"
            value={room} onChange={(e) => setRoom(e.target.value)} placeholder="Room name" />

          <button className='px-5 py-2 rounded-full cursor-pointer bg-[#1f2072] text-white' onClick={handleJoinRoom}>Join</button>
        </div>

        <div className='border border-gray-200 rounded-lg p-4 h-[70%] w-full overflow-y-auto my-5'>
          {messages.map((msg, i) => (
            <div className='flex gap-2' key={i}><b className='text-[#cb4a4c]'>{msg.sender}</b>: <p className='font-light'>{msg.text}</p></div>
          ))}
        </div>
        {typingUsers.size > 0 && <p className='text-[#cb4a4c]'>{[...typingUsers].join(', ')} typing...</p>}
        <div className='flex gap-4 justify-center items-center'>
          <input
            className='w-full border border-[#cb4a4c] h-12 rounded-full px-5 focus:outline-[#cb4a4c] lg:w-96'
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleTyping}
            placeholder="Type a message"
          />
          <button className="px-5 py-2 cursor-pointer rounded-full bg-[#1f2072] text-white"  onClick={sendMessage} >Send</button>
        </div>
      </div>
    </>
  )
}

export default App
