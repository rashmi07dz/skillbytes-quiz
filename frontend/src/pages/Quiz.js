import { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getQuestions, startQuiz, submitAnswer, completeQuiz } from "../api";

export default function Quiz() {
  const { chapterId } = useParams();
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [sessionId, setSessionId] = useState(null);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const shownAt = useRef(null);

  useEffect(() => {
    getQuestions(chapterId).then(async r => {
      setQuestions(r.data);
      const res = await startQuiz({ chapter_id: chapterId, user_name: "User_" + Date.now() });
      setSessionId(res.data.session_id);
      shownAt.current = Date.now();
    });
  }, [chapterId]);

  const handleSelect = (idx) => { if (!answered) setSelected(idx); };

  const handleNext = async () => {
    if (selected === null) return;
    const q = questions[current];
    const isCorrect = selected === q.correct;
    if (isCorrect) setScore(s => s + 1);
    setAnswered(true);
    await submitAnswer({
      session_id: sessionId, question_id: q._id,
      selected_option: selected, is_correct: isCorrect,
      shown_at: new Date(shownAt.current).toISOString(),
      response_duration_ms: Date.now() - shownAt.current
    });
    setTimeout(async () => {
      if (current + 1 < questions.length) {
        setCurrent(c => c + 1); setSelected(null); setAnswered(false);
        shownAt.current = Date.now();
      } else {
        await completeQuiz({ session_id: sessionId });
        navigate("/results", { state: { score: score + (isCorrect ? 1 : 0), total: questions.length } });
      }
    }, 800);
  };

  if (!questions.length) return (
    <div style={{display:"flex",alignItems:"center",justifyContent:"center",minHeight:"100vh",background:"#f5f5f5"}}>
      <p style={{color:"#888"}}>Loading questions...</p>
    </div>
  );

  const q = questions[current];
  const progress = ((current) / questions.length) * 100;
  const optionColors = ["#6c5ce7","#00b894","#e17055","#0984e3"];

  return (
    <div style={{minHeight:"100vh",background:"#f5f5f5",padding:"40px 20px"}}>
      <div style={{maxWidth:540,margin:"0 auto"}}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
          <span style={{fontSize:13,color:"#888"}}>Question {current+1} of {questions.length}</span>
          <span style={{fontSize:13,color:"#6c5ce7",fontWeight:600}}>Score: {score}</span>
        </div>
        <div style={{height:6,background:"#e0e0e0",borderRadius:3,marginBottom:24}}>
          <div style={{height:6,background:"#6c5ce7",borderRadius:3,width:`${progress}%`,transition:"width 0.3s"}}/>
        </div>
        <div style={{background:"#fff",borderRadius:20,padding:28,boxShadow:"0 4px 20px rgba(0,0,0,0.1)",marginBottom:20}}>
          <div style={{fontSize:18,fontWeight:600,color:"#1a1a2e",lineHeight:1.5,marginBottom:24}}>{q.text}</div>
          {q.options.map((opt, i) => {
            let bg = "#fafafa", border = "2px solid #eee", color = "#333";
            if (selected === i) { bg = "#f0eeff"; border = "2px solid #6c5ce7"; color = "#6c5ce7"; }
            if (answered && i === q.correct) { bg = "#eafaf1"; border = "2px solid #00b894"; color = "#00b894"; }
            if (answered && selected === i && i !== q.correct) { bg = "#fff0f0"; border = "2px solid #e17055"; color = "#e17055"; }
            return (
              <div key={i} onClick={() => handleSelect(i)}
                style={{padding:"14px 18px",borderRadius:12,marginBottom:10,cursor:answered?"default":"pointer",
                  border, background:bg, color, fontWeight:500, fontSize:15, transition:"all 0.2s"}}>
                <span style={{display:"inline-block",width:24,height:24,borderRadius:"50%",
                  background:optionColors[i],color:"#fff",fontSize:12,fontWeight:700,
                  textAlign:"center",lineHeight:"24px",marginRight:12}}>
                  {String.fromCharCode(65+i)}
                </span>
                {opt}
              </div>
            );
          })}
        </div>
        <button onClick={handleNext} disabled={selected === null || answered}
          style={{width:"100%",padding:16,borderRadius:14,border:"none",
            background:selected !== null && !answered ? "#6c5ce7" : "#ddd",
            color:"#fff",fontSize:16,fontWeight:600,
            cursor:selected !== null && !answered ? "pointer" : "not-allowed",transition:"background 0.2s"}}>
          {current + 1 === questions.length ? "Finish Quiz ??" : "Next Question ?"}
        </button>
      </div>
    </div>
  );
}
