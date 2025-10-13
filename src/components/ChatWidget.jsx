import React, { useState, useRef, useLayoutEffect, useEffect } from "react";
import "../styles/ChatWidget.css";

const ChatWidget = ({ hideOnRoutes = [], currentRoute }) => {
  // --- Hooks
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);

  const messagesEndRef = useRef(null);
  const chatMessagesRef = useRef(null);
  const inputRef = useRef(null);

  const toggleChat = () => setIsOpen(!isOpen);

  // Auto-focus input when chat opens
  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  // Auto-scroll whenever messages or thinking state changes
  useLayoutEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isThinking]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isThinking) return;

    const userMessage = input.trim();
    setMessages((prev) => [...prev, { sender: "user", text: userMessage }]);
    setInput("");
    setIsThinking(true);

    try {
      // Replace EventSource with fetch if you return string from backend
      const res = await fetch(
        `http://localhost:8080/api/blogs/ask?message=${encodeURIComponent(
          userMessage
        )}`,
        { credentials: "include" }
      );

      const botMessage = await res.text();

      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: botMessage || "Sorry, no response." },
      ]);
      setIsThinking(false);
    } catch (error) {
      console.error("Error contacting chatbot:", error);
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "An error occurred while contacting the chatbot.",
        },
      ]);
      setIsThinking(false);
    }

    // Auto-focus input after sending
    setTimeout(() => inputRef.current?.focus(), 150);
  };

  const renderChatContent = () => (
    <>
      <div className="chat-header">
        <h4>Blog Assistant</h4>
        <button onClick={toggleChat} className="close-btn">
          ×
        </button>
      </div>

      <div className="chat-messages" ref={chatMessagesRef}>
        {messages.map((msg, i) => (
          <div key={i} className={`chat-message ${msg.sender}`}>
            {msg.text}
          </div>
        ))}

        {isThinking && (
          <div className="chat-message bot-temp">
            <div className="thinking-dots">
              <div className="thinking-dot"></div>
              <div className="thinking-dot"></div>
              <div className="thinking-dot"></div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <form className="chat-input-area" onSubmit={handleSend}>
        <input
          ref={inputRef}
          type="text"
          placeholder="Ask about blogs..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={isThinking}
        />
        <button type="submit" disabled={isThinking}>
          {isThinking ? "..." : "Send"}
        </button>
      </form>
    </>
  );

  // --- Hide widget on certain routes
  if (hideOnRoutes.includes(currentRoute)) return null;

  return (
    <>
      <button className="chat-button" onClick={toggleChat}>
        💬
      </button>

      {isOpen && (
        <>
          {isThinking ? (
            <div className="chat-box thinking">
              <div className="chat-box-inner">{renderChatContent()}</div>
            </div>
          ) : (
            <div className="chat-box">{renderChatContent()}</div>
          )}
        </>
      )}
    </>
  );
};

export default ChatWidget;
