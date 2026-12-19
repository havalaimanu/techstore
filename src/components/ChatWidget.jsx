import { useState } from "react";
import "../styles/ChatWidget.css";

function ChatWidget() {

    const [isOpen, setIsOpen] = useState(false);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const [messages, setMessages] = useState([
        {
            role: "assistant",
            text: "Hello! Welcome to TechStore. 👋 How can I help you find the perfect gadget today?"
        }
    ]);

    const sendMessage = async (e) => {
        e.preventDefault();

        if (!message.trim() || loading) return;

        const userMessage = message.trim();

        setMessages(prev => [
            ...prev,
            { role: "user", text: userMessage }
        ]);

        setMessage("");
        setLoading(true);

        try {
            const response = await fetch(
                "https://techstore-ai-backend.onrender.com/api/chat",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        message: userMessage
                    })
                }
            );

            if (!response.ok) {
                throw new Error("Unable to get AI response.");
            }

            const answer = await response.text();

            setMessages(prev => [
                ...prev,
                { role: "assistant", text: answer }
            ]);

        } catch (error) {

    console.error("Chat API Error:", error);

    setMessages(prev => [
        ...prev,
        {
            role: "assistant",
            text: "Connection error: " + error.message
        }
    ]);

} finally {
            setLoading(false);
        }
    };

    return (
        <div className="chat-widget">

            {isOpen && (
                <div className="chat-window">

                    <div className="chat-header">
                        <div>
                            <h3>TechStore AI</h3>
                            <span>● Online Shopping Assistant</span>
                        </div>

                        <button
                            className="chat-close"
                            onClick={() => setIsOpen(false)}
                        >
                            ×
                        </button>
                    </div>

                    <div className="chat-body">

                        {messages.map((msg, index) => (
                            <div
                                key={index}
                                className={`chat-message ${msg.role}`}
                            >
                                {msg.text}
                            </div>
                        ))}

                        {loading && (
                            <div className="chat-message assistant">
                                Thinking...
                            </div>
                        )}

                    </div>

                    <form
                        className="chat-input"
                        onSubmit={sendMessage}
                    >
                        <input
                            type="text"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Ask about our products..."
                            disabled={loading}
                        />

                        <button
                            type="submit"
                            disabled={!message.trim() || loading}
                        >
                            Send
                        </button>
                    </form>

                </div>
            )}

            <button
                className="chat-toggle"
                onClick={() => setIsOpen(prev => !prev)}
                aria-label={isOpen ? "Close chat" : "Open chat"}
            >
                {isOpen ? "×" : "💬"}
            </button>

        </div>
    );
}

export default ChatWidget;
