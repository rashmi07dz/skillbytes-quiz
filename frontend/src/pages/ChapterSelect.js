import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getChapters } from "../api";

export default function ChapterSelect() {
  const { subjectId } = useParams();
  const [chapters, setChapters] = useState([]);
  const navigate = useNavigate();

  useEffect(() => { getChapters(subjectId).then(r => setChapters(r.data)); }, [subjectId]);

  return (
    <div style={{minHeight:"100vh",background:"#f5f5f5",padding:"40px 20px"}}>
      <div style={{maxWidth:500,margin:"0 auto"}}>
        <button onClick={() => navigate(-1)}
          style={{marginBottom:24,background:"none",border:"none",cursor:"pointer",
            color:"#6c5ce7",fontSize:14,fontWeight:500,padding:0}}>
          ? Back
        </button>
        <h2 style={{fontSize:24,fontWeight:700,color:"#1a1a2e",marginBottom:8}}>Choose a Chapter</h2>
        <p style={{color:"#888",marginBottom:24,fontSize:14}}>Pick a chapter to start the quiz</p>
        {chapters.map((c, i) => (
          <div key={c._id} onClick={() => navigate(`/quiz/${c._id}`)}
            style={{background:"#fff",borderRadius:16,padding:"20px 24px",marginBottom:12,
              cursor:"pointer",boxShadow:"0 2px 8px rgba(0,0,0,0.08)",
              borderLeft:"4px solid #00b894"}}
            onMouseEnter={el => el.currentTarget.style.transform="translateX(4px)"}
            onMouseLeave={el => el.currentTarget.style.transform="translateX(0)"}>
            <div style={{fontWeight:600,fontSize:17,color:"#1a1a2e"}}>{c.name}</div>
            <div style={{color:"#aaa",fontSize:12,marginTop:4}}>Chapter {i + 1}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
