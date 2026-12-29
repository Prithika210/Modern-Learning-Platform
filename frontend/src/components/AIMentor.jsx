
import { useState } from "react";
import {
  Bot,
  Send,
  Plus,
  User,
  Sparkles,
  BookOpen
} from "lucide-react";

function AIMentor({ course }) {
  const [messages, setMessages] = useState([]);
  const [question, setQuestion] = useState("");
  const [mode, setMode] = useState("course");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!question.trim() || loading) return;

    const userMessage = {
      role: "user",
      content: question
    };

    setMessages(previous => [...previous, userMessage]);
    setQuestion("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:8000/ai/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: userMessage.content,
          mode: mode,
          course_title: course?.title || ""
        })
      });

      if (!response.ok) {
        throw new Error("AI service is unavailable.");
      }

      const data = await response.json();

      setMessages(previous => [
        ...previous,
        {
          role: "assistant",
          content: data.reply
        }
      ]);

    } catch (error) {
      setMessages(previous => [
        ...previous,
        {
          role: "assistant",
          content: "AI Mentor is not connected yet. We need to set up the FastAPI backend and AI API before I can answer your questions."
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const newChat = () => {
    setMessages([]);
    setQuestion("");
  };

  return (
    <div className="flex flex-col h-[600px]">

      {/* Header */}
      <div className="flex justify-between items-center border-b pb-4">

        <div className="flex items-center gap-3">
          <div className="bg-blue-100 text-blue-600 p-3 rounded-xl">
            <Bot size={25} />
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-800">
              AI Mentor
            </h2>

            <p className="text-xs text-slate-500">
              Your personal learning assistant
            </p>
          </div>
        </div>

        <button
          onClick={newChat}
          className="flex items-center gap-2 px-4 py-2 border rounded-lg text-sm hover:bg-slate-100"
        >
          <Plus size={17} />
          New Chat
        </button>

      </div>

      {/* Chat Mode */}
      <div className="flex gap-2 py-4">

        <button
          onClick={() => setMode("course")}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm ${
            mode === "course"
              ? "bg-blue-600 text-white"
              : "bg-slate-100 text-slate-600"
          }`}
        >
          <BookOpen size={16} />
          Current Course
        </button>

        <button
          onClick={() => setMode("general")}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm ${
            mode === "general"
              ? "bg-blue-600 text-white"
              : "bg-slate-100 text-slate-600"
          }`}
        >
          <Sparkles size={16} />
          Ask Anything
        </button>

      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto bg-slate-50 rounded-xl p-5 space-y-5">

        {messages.length === 0 && (
          <div className="text-center mt-20">

            <div className="bg-blue-100 text-blue-600 p-4 rounded-2xl inline-block mb-4">
              <Bot size={35} />
            </div>

            <h3 className="text-lg font-bold text-slate-800">
              How can I help you today?
            </h3>

            <p className="text-sm text-slate-500 mt-2">
              Ask questions, understand concepts or get coding help.
            </p>

            <p className="text-xs text-blue-600 mt-3">
              {mode === "course"
                ? `Course: ${course?.title || "Current Course"}`
                : "General learning assistance"}
            </p>

          </div>
        )}

        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex gap-3 ${
              message.role === "user"
                ? "justify-end"
                : "justify-start"
            }`}
          >

            {message.role === "assistant" && (
              <div className="bg-blue-100 text-blue-600 p-2 rounded-lg h-fit">
                <Bot size={19} />
              </div>
            )}

            <div
              className={`max-w-[80%] p-4 rounded-xl text-sm whitespace-pre-wrap ${
                message.role === "user"
                  ? "bg-blue-600 text-white"
                  : "bg-white border text-slate-700"
              }`}
            >
              {message.content}
            </div>

            {message.role === "user" && (
              <div className="bg-slate-200 text-slate-600 p-2 rounded-lg h-fit">
                <User size={19} />
              </div>
            )}

          </div>
        ))}

        {loading && (
          <p className="text-sm text-blue-600">
            AI Mentor is thinking...
          </p>
        )}

      </div>

      {/* Message Input */}
      <div className="flex gap-3 mt-4">

        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") sendMessage();
          }}
          placeholder="Ask your question..."
          className="flex-1 border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          onClick={sendMessage}
          disabled={!question.trim() || loading}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white px-5 rounded-xl"
        >
          <Send size={20} />
        </button>

      </div>

    </div>
  );
}

export default AIMentor;
