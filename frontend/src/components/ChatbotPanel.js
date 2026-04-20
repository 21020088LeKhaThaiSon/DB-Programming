import { useState } from 'react';
import { askChatbot } from '../services/api';

export default function ChatbotPanel() {
  const [messages, setMessages] = useState([
    { text: 'Hello! Bạn muốn hỏi gì về Classicmodels?', sender: 'bot' }
  ]);
  const [input, setInput] = useState('');

  const sendMessage = () => {
    if (!input.trim()) return;

    const next = [...messages, { text: input, sender: 'user' }];
    setMessages(next);
    setInput('');

    askChatbot(input)
      .then((response) => {
        setMessages((curr) => [...curr, { text: response.answer, sender: 'bot' }]);
      })
      .catch(() => {
        setMessages((curr) => [...curr, { text: 'Lỗi khi gọi chatbot. Vui lòng thử lại sau.', sender: 'bot' }]);
      });
  };

  return (
    <div className="page">
      <div className="page-header">
        <h2>Chatbot</h2>
        <p>Ask questions about customers, orders, sales, and reports.</p>
      </div>

      <section className="card chatbot-card">
        <div className="chat-window">
          {messages.map((message, index) => (
            <div key={index} className={`message ${message.sender}`}>
              {message.text}
            </div>
          ))}
        </div>

        <div className="chat-input-row">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Gõ câu hỏi của bạn..."
          />
          <button onClick={sendMessage}>Send</button>
        </div>
      </section>
    </div>
  );
}
