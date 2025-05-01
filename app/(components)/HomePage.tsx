"use client";

import { useEffect, useRef, useState } from "react";
import { io, Socket } from "socket.io-client";
import { v4 as uuidv4 } from "uuid";

interface Message {
  id: string;
  name: string;
  text: string;
}

let socket: Socket;

export default function HomePage() {
  const inputRef = useRef<HTMLInputElement>(null); // ⬅️ ইনপুটের রেফারেন্স
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [userId] = useState<string>(uuidv4()); // unique sender id
  const [username] = useState<string>(
    `User-${Math.floor(Math.random() * 1000)}`
  );

  useEffect(() => {
    socket = io();

    socket.on("message", (msg: Message) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl + K
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }

      // Spacebar (only when not typing in input/textarea)
      if (e.key === " " && document.activeElement?.tagName !== "INPUT") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const sendMessage = () => {
    if (!message.trim()) return;

    const newMsg: Message = {
      id: userId,
      name: username,
      text: message,
    };

    socket.emit("message", newMsg);
    setMessages((prev) => [...prev, newMsg]);
    setMessage("");
  };

  return (
    <div className="p-4 max-w-md mx-auto min-h-screen flex flex-col">
      <h1 className="text-xl font-bold mb-4 text-center">💬 Realtime Chat</h1>
      <div className="flex-1 overflow-y-auto mb-4 space-y-2">
        {messages.map((msg, i) => {
          const isSelf = msg.id === userId;
          return (
            <div
              key={i}
              className={`flex ${isSelf ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`rounded p-2 max-w-[75%] ${
                  isSelf
                    ? "bg-orange-500 text-white text-right"
                    : "bg-slate-200 text-black text-left"
                }`}
              >
                <p className="text-xs font-semibold mb-1">{msg.name}</p>
                <p className="text-sm" onScroll={() => window.scrollTo(0, 0)}>
                  {msg.text}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex gap-2 sticky bottom-5">
        <input
          ref={inputRef}
          type="text"
          className="px-4 py-2 flex-1 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Type a message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && message.trim() !== "") {
              sendMessage();
            }
          }}
        />
        <button
          onClick={sendMessage}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
}
