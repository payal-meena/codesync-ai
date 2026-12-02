import { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { io } from "socket.io-client";
import API from "../api/axiosInstance";
import { useAuth } from "../context/AuthContext";
import { starterTemplates } from "../constants/starterTemplates";
import RoomNavbar from "../components/RoomNavbar";
import CodeWorkspace from "../components/CodeWorkspace";
import OutputAndReview from "../components/OutputAndReview";

export default function InterviewRoom() {
  const { roomId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const socketRef = useRef(null);

  const [roomTitle, setRoomTitle] = useState("Technical Interview");
  const [language, setLanguage] = useState("java");
  const [code, setCode] = useState(starterTemplates.java);
  const [output, setOutput] = useState("Ready. Click Run to execute code.");
  const [aiFeedback, setAiFeedback] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [notification, setNotification] = useState("");

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        const { data } = await API.get(`/api/rooms/${roomId}`);
        setRoomTitle(data.title);
        setLanguage(data.language);
        setCode(data.code || starterTemplates[data.language]);
        if (data.aiFeedback) setAiFeedback(data.aiFeedback);
      } catch (err) {
        alert("Room not found!");
        navigate("/dashboard");
      }
    };
    fetchRoom();

    const socketUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";
    socketRef.current = io(socketUrl);
    socketRef.current.emit("join-room", { roomId, userName: user.name });

    socketRef.current.on("user-joined", (msg) => {
      setNotification(msg);
      setTimeout(() => setNotification(""), 4000);
    });

    socketRef.current.on("code-update", (newCode) => setCode(newCode));
    socketRef.current.on("language-update", (newLang) => setLanguage(newLang));

    return () => socketRef.current.disconnect();
  }, [roomId, user, navigate]);

  const handleCodeChange = (newCode) => {
    setCode(newCode);
    socketRef.current.emit("code-change", { roomId, code: newCode });
  };

  const handleLanguageChange = (e) => {
    const newLang = e.target.value;
    setLanguage(newLang);
    const newCode = starterTemplates[newLang];
    setCode(newCode);
    socketRef.current.emit("language-change", { roomId, language: newLang });
    socketRef.current.emit("code-change", { roomId, code: newCode });
  };

  const handleRunCode = async () => {
    setIsRunning(true);
    setOutput("Compiling...");
    try {
      const { data } = await API.post("/api/ai/run", { language, code });
      setOutput(data.output || "Finished with exit code 0.");
    } catch (err) {
      setOutput("Execution error.");
    }
    setIsRunning(false);
  };

  const handleAIReview = async () => {
    setIsAnalyzing(true);
    setAiFeedback("Evaluating complexity and code structure...");
    try {
      const { data } = await API.post("/api/ai/feedback", { roomId, code, language });
      setAiFeedback(data.feedback);
    } catch (err) {
      setAiFeedback("Evaluation failed. Please retry.");
    }
    setIsAnalyzing(false);
  };

  return (
    <div className="h-screen w-screen bg-[#0D0D0F] text-zinc-100 flex flex-col overflow-hidden selection:bg-amber-500/30">
      <RoomNavbar
        roomTitle={roomTitle}
        roomId={roomId}
        language={language}
        onLanguageChange={handleLanguageChange}
        onRunCode={handleRunCode}
        onAIReview={handleAIReview}
        isRunning={isRunning}
        isAnalyzing={isAnalyzing}
        notification={notification}
      />
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden min-h-0">
        <CodeWorkspace language={language} code={code} onChange={handleCodeChange} />
        <OutputAndReview output={output} aiFeedback={aiFeedback} />
      </div>
    </div>
  );
}
