import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getExams } from "../api";

export default function ExamSelect() {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getExams().then(r => { setExams(r.data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  return (
    <div style={{minHeight:"100vh",background:"#f5f5f5",padding:"40px 20px"}}>
      <div style={{maxWidth:500,margin:"0 auto"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:32}}>
          <div>
            <h1 style={{fontSize:28,fontWeight:700,color:"#1a1a2e",margin:0}}>SkillBytes</h1>
            <p style={{color:"#888",margin:"4px 0 0",fontSize:14}}>Choose an exam to begin</p>
          </div>
          <button onClick={() => navigate("/dashboard")}
            style={{padding:"8px 16px",borderRadius:8,border:"1px solid #6c5ce7",
              color:"#6c5ce7",background:"transparent",cursor:"pointer",fontSize:13,fontWeight:500}}>
            ?? Analytics
          </button>
        </div>
        {loading && <p style={{color:"#888",textAlign:"center"}}>Loading exams...</p>}
        {exams.map(e => (
          <div key={e._id} onClick={() => navigate(`/subjects/${e._id}`)}
            style={{background:"#fff",borderRadius:16,padding:"20px 24px",marginBottom:12,
              cursor:"pointer",boxShadow:"0 2px 8px rgba(0,0,0,0.08)",
              borderLeft:"4px solid #6c5ce7",transition:"transform 0.1s"}}
            onMouseEnter={el => el.currentTarget.style.transform="translateX(4px)"}
            onMouseLeave={el => el.currentTarget.style.transform="translateX(0)"}>
            <div style={{fontWeight:600,fontSize:17,color:"#1a1a2e"}}>{e.name}</div>
            <div style={{color:"#888",fontSize:13,marginTop:4}}>{e.description}</div>
          </div>
        ))}
        {!loading && exams.length === 0 &&
          <div style={{textAlign:"center",padding:40,color:"#888"}}>
            <p>No exams found. Is the backend running?</p>
            <code style={{fontSize:12}}>uvicorn main:app --reload</code>
          </div>}
      </div>
    </div>
  );
}
