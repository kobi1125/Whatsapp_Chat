import React, { useState, useEffect } from "react";
import { Camera, MoreVertical } from "lucide-react"; // Added icons

export default function App() {
  const [contacts] = useState([
    { id: 1, name: "John", profile: "https://i.pravatar.cc/150?img=1", status: "At work 💻" },
    { id: 2, name: "Emily", profile: "https://i.pravatar.cc/150?img=2", status: "On vacation 🏖️" },
    { id: 3, name: "Michael", profile: "https://i.pravatar.cc/150?img=3", status: "Available ✅" },
    { id: 4, name: "Sophia", profile: "https://i.pravatar.cc/150?img=4", status: "Busy 🧠" },
  ]);

  const [activeContact, setActiveContact] = useState(contacts[0]);
  const [messages, setMessages] = useState([
    { id: 1, text: "Hey there! 👋", sender: "John", time: "10:30 AM" },
    { id: 2, text: "Hi John! How are you?", sender: "me", time: "10:31 AM" },
  ]);
  const [newMessage, setNewMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<null | {
    name: string;
    profile: string;
    status: string;
  }>(null);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false); // 👈 Dropdown toggle

  // Auto-close status logic
  useEffect(() => {
    if (selectedStatus) {
      setProgress(0);
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setSelectedStatus(null);
            return 100;
          }
          return prev + 2;
        });
      }, 100);
      return () => clearInterval(interval);
    }
  }, [selectedStatus]);

  const handleSend = () => {
    if (newMessage.trim() === "") return;
    const msg = {
      id: Date.now(),
      text: newMessage,
      sender: "me",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages([...messages, msg]);
    setNewMessage("");
  };

  const filteredContacts = contacts.filter((c) =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Left Sidebar */}
      <div className="w-1/3 bg-white border-r border-gray-200 flex flex-col relative">
        {/* Header */}
        <div className="p-4 border-b flex items-center justify-between relative">
          <div className="flex items-center gap-3">
            <Camera className="text-green-600 cursor-pointer" size={22} />
            <h1 className="text-xl font-semibold text-green-600">Chats</h1>
          </div>

          {/* 3-Dot Menu */}
          <div className="relative">
            <MoreVertical
              className="text-gray-700 cursor-pointer"
              size={22}
              onClick={() => setMenuOpen(!menuOpen)}
            />
            {menuOpen && (
              <div className="absolute right-0 mt-2 w-40 bg-white shadow-lg rounded-md border border-gray-200 z-10 animate-fade-in">
                <ul className="text-sm text-gray-700">
                  <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">New group</li>
                  <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Settings</li>
                  <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-red-500">
                    Logout
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Search Bar */}
        <div className="p-3 border-b bg-gray-50">
          <input
            type="text"
            placeholder="Search or start new chat"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-3 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400 text-sm"
          />
        </div>

        {/* Status Section */}
        <div className="border-b p-3">
          <div className="flex items-center gap-3 mb-3">
            <img
              src="https://i.pravatar.cc/50?img=5"
              alt="My Status"
              className="w-10 h-10 rounded-full border-2 border-green-500"
            />
            <div>
              <p className="font-semibold text-gray-800 text-sm">My Status</p>
              <p className="text-xs text-gray-500">Tap to add status update</p>
            </div>
          </div>
          <p className="text-xs text-gray-500 font-semibold mb-2">Recent updates</p>
          {contacts.slice(0, 3).map((c) => (
            <div
              key={c.id}
              className="flex items-center gap-3 py-2 cursor-pointer hover:bg-gray-100 rounded-md p-1"
              onClick={() => setSelectedStatus(c)}
            >
              <img src={c.profile} alt={c.name} className="w-9 h-9 rounded-full border-2 border-gray-300" />
              <div>
                <p className="text-sm text-gray-800 font-medium">{c.name}</p>
                <p className="text-xs text-gray-500">{c.status}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Contacts List */}
        <ul className="flex-1 overflow-y-auto">
          {filteredContacts.map((c) => (
            <li
              key={c.id}
              onClick={() => setActiveContact(c)}
              className={`flex items-center gap-3 p-3 cursor-pointer hover:bg-gray-100 ${
                activeContact.id === c.id ? "bg-gray-100" : ""
              }`}
            >
              <img src={c.profile} alt={c.name} className="w-10 h-10 rounded-full" />
              <span className="text-gray-800 font-medium">{c.name}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Chat Area */}
      <div className="flex flex-col w-2/3">
        {/* Header */}
        <div className="flex items-center gap-3 p-4 border-b bg-white">
          <img src={activeContact.profile} alt={activeContact.name} className="w-10 h-10 rounded-full" />
          <div>
            <p className="font-semibold text-gray-800">{activeContact.name}</p>
            <p className="text-xs text-gray-500">{activeContact.status}</p>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 p-4 overflow-y-auto bg-[url('https://i.imgur.com/dYcYQ7E.png')] bg-cover">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex mb-2 ${msg.sender === "me" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-xs px-4 py-2 rounded-2xl text-sm ${
                  msg.sender === "me"
                    ? "bg-green-500 text-white rounded-br-none"
                    : "bg-white text-gray-800 rounded-bl-none shadow"
                }`}
              >
                <p>{msg.text}</p>
                <span
                  className={`text-[10px] block mt-1 text-right ${
                    msg.sender === "me" ? "text-green-100" : "text-gray-400"
                  }`}
                >
                  {msg.time}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div className="p-3 border-t bg-white flex items-center">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message"
            className="flex-1 border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
          />
          <button
            onClick={handleSend}
            className="ml-3 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-full"
          >
            Send
          </button>
        </div>
      </div>

      {/* Status Popup */}
      {selectedStatus && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 transition-all duration-500">
          <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg w-80 text-center">
            <div
              className="absolute top-0 left-0 h-1 bg-green-500 transition-all duration-100"
              style={{ width: `${progress}%` }}
            ></div>

            <img src={selectedStatus.profile} alt={selectedStatus.name} className="w-full h-64 object-cover" />
            <div className="p-4">
              <h2 className="text-lg font-semibold">{selectedStatus.name}</h2>
              <p className="text-sm text-gray-600 mt-1">{selectedStatus.status}</p>
              <button
                onClick={() => setSelectedStatus(null)}
                className="mt-4 bg-green-500 text-white px-4 py-2 rounded-full hover:bg-green-600"
              >
                Close ✕
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
