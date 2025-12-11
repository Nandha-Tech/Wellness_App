import React, { useEffect, useState } from "react";
import api from "../api";
import { useAuth } from "../context/AuthContext";

function MessagesPage() {
  const { user } = useAuth();
  const [otherUsers, setOtherUsers] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  // For simplicity, this pulls all users with opposite role types,
  // then you can pick who you want to chat with.
  const fetchOtherUsers = async () => {
    const res = await api.get("/admin/mock-users-and-trainers");
    const list =
      user.role === "USER" ? res.data.trainers : res.data.users;
    setOtherUsers(list);
  };

  const fetchConversation = async (id) => {
    if (!id) return;
    const res = await api.get(`/messages/conversation/${id}`);
    setMessages(res.data);
  };

  useEffect(() => {
    fetchOtherUsers().catch(console.error);
  }, []);

  useEffect(() => {
    if (selectedId) {
      fetchConversation(selectedId).catch(console.error);
    }
  }, [selectedId]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!text.trim() || !selectedId) return;
    await api.post("/messages", { receiverId: selectedId, text });
    setText("");
    fetchConversation(selectedId).catch(console.error);
  };

  return (
    <div className="app-main">
      <div className="layout-two-col">
        <div className="card">
          <h2>{user.role === "USER" ? "Your Trainers" : "Your Clients"}</h2>
          <ul style={{ listStyle: "none", padding: 0, fontSize: "0.9rem" }}>
            {otherUsers.map((u) => (
              <li key={u._id} style={{ marginBottom: "0.4rem" }}>
                <button
                  className="btn btn-ghost"
                  onClick={() => setSelectedId(u._id)}
                >
                  {u.name} ({u.email})
                </button>
              </li>
            ))}
            {otherUsers.length === 0 && (
              <li style={{ fontSize: "0.8rem", opacity: 0.8 }}>
                No matching users yet. Create accounts using the auth screen.
              </li>
            )}
          </ul>
        </div>

        <div className="card">
          <h2>Conversation</h2>
          {!selectedId && (
            <p style={{ fontSize: "0.8rem", opacity: 0.8 }}>
              Select a person on the left to start chatting.
            </p>
          )}
          {selectedId && (
            <>
              <div
                style={{
                  maxHeight: "320px",
                  overflowY: "auto",
                  border: "1px solid #111827",
                  borderRadius: "0.5rem",
                  padding: "0.5rem",
                  marginBottom: "0.5rem"
                }}
              >
                {messages.map((m) => (
                  <div
                    key={m._id}
                    style={{
                      textAlign: m.senderId === user.id ? "right" : "left",
                      marginBottom: "0.25rem"
                    }}
                  >
                    <span
                      style={{
                        display: "inline-block",
                        background: m.senderId === user.id ? "#4f46e5" : "#020617",
                        padding: "0.25rem 0.6rem",
                        borderRadius: "999px",
                        fontSize: "0.8rem"
                      }}
                    >
                      {m.text}
                    </span>
                  </div>
                ))}
                {messages.length === 0 && (
                  <div style={{ fontSize: "0.8rem", opacity: 0.8 }}>
                    No messages yet. Say hi 👋
                  </div>
                )}
              </div>

              <form onSubmit={handleSend} className="row">
                <input
                  style={{ flex: 1 }}
                  placeholder="Type a message..."
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                />
                <button className="btn btn-primary" type="submit">
                  Send
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default MessagesPage;