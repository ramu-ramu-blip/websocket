import React, { useEffect, useState } from 'react'
import { io } from "socket.io-client";

const socket = io("http://localhost:3000"); // same as your server

const ChatApp = () => {

    const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
   const [user,setUser]=useState("")

  useEffect(() => { 
    const usernamae =prompt("enter your name")
    
    setUser(usernamae)
   
    socket.on("chat", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });
    //  console.log("line 20",us);
// Cleans up the listener when component unmounts
    return () => {
      socket.off("chat");
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() === "") return;
    let payload={input,user}
    setInput("");
    socket.emit("chat", payload);
    console.log(payload);
    
  };
  return (
    <div
      style={{
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
        paddingBottom: "3rem",
      }}
    >
      <ul id="messages" style={{ listStyleType: "none", margin: 0, padding: 0 }} className='m-2'>
        {messages.map((obj, i) => (
         
          
          <li  className={` ${obj.user===user?" flex justify-end p-3  ":" p-3 " }`}
            key={i}
            
          >
           <span className={`${obj.user===user?"bg-green-700 p-3 rounded-[20px] text-white":"bg-sky-600 p-3  text-white  rounded-[20px]"}`}> {obj.input}</span>
          </li>
        ))}
      </ul>

      <form
        onSubmit={handleSubmit}
        style={{
          background: "rgba(0, 0, 0, 0.15)",
          padding: "0.25rem",
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          height: "3rem",
          display: "flex",
          boxSizing: "border-box",
          backdropFilter: "blur(10px)",
        }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='enter message'
          id="input"
          autoComplete="off"
          style={{
            border: "none",
            padding: "0 1rem",
            flexGrow: 1,
            borderRadius: "2rem",
            margin: "0.25rem",
            outline: "none",
          }}
        />
        <button
          type="submit"
          style={{
            background: "#333",
            border: "none",
            padding: "0 1rem",
            margin: "0.25rem",
            borderRadius: "3px",
            color: "#fff",
          }}
        >
          Send
        </button>
      </form>
    </div>
  )
}

export default ChatApp