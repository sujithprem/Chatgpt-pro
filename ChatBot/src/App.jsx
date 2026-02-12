import React, { useState } from "react";
import "./App.css";
import gptLogo from "./assets/erenai.png";
import addBtn from "./assets/add-30.png";
import msgIcon from "./assets/message.svg";
import home from "./assets/home.svg";
import saved from "./assets/bookmark.svg";
import rocket from "./assets/rocket.svg";
import sendBtn from "./assets/send.svg";
import userIcon from "./assets/user-icon.png";
import { sendMsgToGemini } from "./Openai";

function App() {
  const [input, setInput] = useState("");
  const [chats, setChats] = useState([]);

  const handleSend = async () => {
  if (!input.trim()) return;

  // add user message
  const userMsg = { role: "user", text: input };
  setChats((prev) => [...prev, userMsg]);
  setInput("");

  try {
    const reply = await sendMsgToGemini(input);

    // add bot message
    const botMsg = { role: "bot", text: reply };
    setChats((prev) => [...prev, botMsg]);
  } catch (err) {
    console.error("Chat Error:", err);
  }
};

  return (
    <div className="App">
      {/* SIDEBAR */}
      <div className="sidebar">
        <div className="upperSide">
          <div className="upperSideTop">
            <img src={gptLogo} alt="Logo" className="logo" width={50} />
            <span className="brand">ErenChat</span>
          </div>

          <button className="midBtn">
            <img src={addBtn} alt="new chat" className="addBtn" />
            New Chat
          </button>

          <div className="upperSideBottom">
            <button className="query">
              <img src={msgIcon} alt="" /> What is Programming?
            </button>
            <button className="query">
              <img src={msgIcon} alt="" /> How to use an API?
            </button>
          </div>
        </div>

        <div className="lowerSide">
          <div className="listItems">
            <img src={home} alt="" /> Home
          </div>
          <div className="listItems">
            <img src={saved} alt="" /> Saved
          </div>
          <div className="listItems">
            <img src={rocket} alt="" /> Upgrade to Pro
          </div>
        </div>
      </div>

      {/* MAIN CHAT */}
      <div className="main">
        <div className="chats">
          {chats.map((chat, index) => (
            <div
              key={index}
              className={`chat ${chat.role === "bot" ? "bot" : ""}`}
            >
              <img
                className="chatImg"
                src={chat.role === "bot" ? gptLogo : userIcon}
                alt=""
              />
              <p className="txt">{chat.text}</p>
            </div>
          ))}
        </div>

        {/* INPUT */}
        <div className="chatFooter">
          <div className="inp">
            <input
              type="text"
              placeholder="Send a message"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <button className="send" onClick={handleSend}>
              <img src={sendBtn} alt="" />
            </button>
          </div>

          <p className="disclaimer">
            ErenChat may produce inaccurate information.
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
