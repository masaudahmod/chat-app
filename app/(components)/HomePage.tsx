"use client";

import { useEffect, useRef, useState } from "react";
import { io, Socket } from "socket.io-client";
import { v4 as uuidv4 } from "uuid";

interface Message {
  id: string;
  name: string;
  text: string;
  email: string;
  time: string;
}

let socket: Socket;

interface HomePageProps {
  userEmail: string;
  userId: string;
}


export default function HomePage({ userEmail, userId }: HomePageProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const lastMessageRef = useRef<HTMLDivElement | null>(null);

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [userIdv4] = useState<string>(uuidv4());
  const [username] = useState<string>(`User-${Math.floor(Math.random() * 1000)}`);

  console.log('🚀 ~ file: page.tsx:37 ~ HomePage ' ,userId, userEmail)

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
    lastMessageRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }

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

    const currentTime = new Date();
    const formattedTime = currentTime.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

    const newMsg: Message = {
      id: userIdv4,
      name: username,
      email: userEmail,
      text: message,
      time: formattedTime,
    };

    socket.emit("message", newMsg);
    setMessages((prev) => [...prev, newMsg]);
    setMessage("");
  };

  return (
    <div className="w-lg mx-auto flex flex-col">
      <div className="flex-1 overflow-y-auto mb-1 space-y-1 px-2 mt-2 rounded overflow-hidden">
        {messages.map((msg, i) => {
          const isSelf = msg.id === userIdv4;
          const isLast = i === messages.length - 1;

          return (
            <div
              key={i}
              ref={isLast ? lastMessageRef : null}
              className={`flex ${isSelf ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`rounded p-2 max-w-[75%] ${
                  isSelf
                    ? "bg-orange-500 text-white text-right"
                    : "bg-slate-200 text-black text-left"
                }`}
              >
                <p className="text-xs font-semibold mb-1">
                  {isSelf ? "Me" : msg.email}
                </p>
                <p className="text-base break-words whitespace-pre-wrap">{msg.text}</p>
                <p className="text-[10px] text-gray-900 mt-1">
                  {msg.time}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex gap-2 sticky bottom-0 bg-slate-100 p-2 rounded">
        <input
          ref={inputRef}
          type="text"
          className="px-4 py-2 flex-1 rounded outline-none text-black"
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
          className="bg-orange-600 text-white px-4 py-2 rounded cursor-pointer hover:bg-orange-700 transition-all duration-300 ease-in-out"
        >
          Send
        </button>
      </div>
    </div>
  );
}
