import React, { useState } from 'react';

function App() {
  const [task, setTask] = useState('');
  const [messages, setMessages] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!task) return;
    setMessages([...messages, { sender: 'user', text: task }]);
    try {
      const response = await fetch('http://127.0.0.1:5000/process_task', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ task })
      });
      const result = await response.json();
      setMessages([...messages, { sender: 'user', text: task }, { sender: 'agent', text: result.output }]);
    } catch (error) {
      setMessages([...messages, { sender: 'user', text: task }, { sender: 'agent', text: `Error: ${error.message}` }]);
    }
    setTask('');
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">AI Agent</h1>
      <div className="border rounded-lg p-4 mb-4 h-96 overflow-y-auto">
        {messages.map((msg, index) => (
          <div key={index} className={`mb-2 ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
            <span className={`inline-block p-2 rounded ${msg.sender === 'user' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}>
              {msg.text}
            </span>
          </div>
        ))}
      </div>
      <form onSubmit={handleSubmit} className="flex">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="flex-1 border rounded-l-lg p-2"
          placeholder="Enter task..."
        />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded-r-lg">Send</button>
      </form>
    </div>
  );
}

export default App;