import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getSubjects } from "../api";

export default function SubjectSelect() {
  const { examId } = useParams();
  const [subjects, setSubjects] = useState([]);
  const navigate = useNavigate();

  useEffect(() => { getSubjects(examId).then(r => setSubjects(r.data)); }, [examId]);

  const colors = ["#6c5ce7","#00b894","#e17055","#0984e3","#fd79a8"];

  return (
    <div style={{minHeight:"100vh",background:"#f5f5f5",padding:"40px 20px"}}>
      <div style={{maxWidth:500,margin:"0 auto"}}>
        <button onClick={() => navigate("/")}
          style={{marginBottom:24,background:"none",border:"none",cursor:"pointer",
            color:"#6c5ce7",fontSize:14,fontWeight:500,padding:0}}>
          ? Back to Exams
        </button>
        <h2 style={{fontSize:24,fontWeight:700,color:"#1a1a2e",marginBottom:8}}>Choose a Subject</h2>
        <p style={{color:"#888",marginBottom:24,fontSize:14}}>Select the subject you want to practice</p>
        {subjects.map((s, i) => (
          <div key={s._id} onClick={() => navigate(`/chapters/${s._id}`)}
            style={{background:"#fff",borderRadius:16,padding:"20px 24px",marginBottom:12,
              cursor:"pointer",boxShadow:"0 2px 8px rgba(0,0,0,0.08)",
              borderLeft:`4px solid ${colors[i % colors.length]}`}}
            onMouseEnter={el => el.currentTarget.style.transform="translateX(4px)"}
            onMouseLeave={el => el.currentTarget.style.transform="translateX(0)"}>
            <div style={{fontWeight:600,fontSize:17,color:"#1a1a2e"}}>{s.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
