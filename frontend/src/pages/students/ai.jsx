import { useState } from "react";
import "../../styles/ai.css";
import ReactMarkdown from "react-markdown";
import CodeBlock from "./code";
import SNavbar from "../../components/StudentNavbar";
function Chat() {

  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {

    if (!input.trim()) return;

    const userMessage = input;

    setMessages(prev => [
      ...prev,
      { sender: "user", text: userMessage }
    ]);

    setInput("");
    setLoading(true);

    try {

      const res = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: userMessage
        })
      });

      const data = await res.json();

      setMessages(prev => [
        ...prev,
        { sender: "bot", text: data.reply }
      ]);

    } catch (error) {

      setMessages(prev => [
        ...prev,
        { sender: "bot", text: "Server error" }
      ]);

    }

    setLoading(false);
  };

  return (
    <>
      <SNavbar/>
      <div className="chat-wrapper">
    <div className="chat-container">

      <h2>AI Chatbot 🤖</h2>

      <div className="chat-box">

        {messages.map((m, i) => (
          <div key={i} className={`message ${m.sender}`}>
           <ReactMarkdown
  components={{
    code({ inline, className, children }) {

      const match = /language-(\w+)/.exec(className || "");

      return !inline && match ? (
        <CodeBlock
          language={match[1]}
          value={String(children).replace(/\n$/, "")}
        />
      ) : (
        <code className={className}>{children}</code>
      );
    }
  }}
>
  {m.text}
</ReactMarkdown>

          </div>
        ))}

        {loading && <div className="message bot">Typing...</div>}

      </div>

      <div className="input-box">

  <input
    value={input}
    type="text"
    onChange={(e) => setInput(e.target.value)}
    onKeyDown={(e) => e.key === "Enter" && sendMessage()}
    placeholder="Type a message..."
  />

  <button onClick={sendMessage}>Send</button>

</div>



    </div>
    </div>
     </>
  );
}

export default Chat;
