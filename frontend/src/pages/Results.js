import { useLocation, useNavigate } from "react-router-dom";

export default function Results() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { score = 0, total = 0 } = state || {};
  const pct = Math.round((score / total) * 100);
  const emoji = pct >= 80 ? "??" : pct >= 60 ? "??" : pct >= 40 ? "??" : "??";
  const msg = pct >= 80 ? "Excellent work!" : pct >= 60 ? "Good job!" : pct >= 40 ? "Keep practicing!" : "Keep going!";

  return (
    <div style={{minHeight:"100vh",background:"#f5f5f5",display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
      <div style={{background:"#fff",borderRadius:24,padding:48,textAlign:"center",
        boxShadow:"0 8px 40px rgba(0,0,0,0.12)",maxWidth:400,width:"100%"}}>
        <div style={{fontSize:64,marginBottom:16}}>{emoji}</div>
        <h2 style={{fontSize:28,fontWeight:700,color:"#1a1a2e",marginBottom:8}}>Quiz Complete!</h2>
        <p style={{color:"#888",marginBottom:32,fontSize:16}}>{msg}</p>
        <div style={{background:"#f0eeff",borderRadius:16,padding:24,marginBottom:32}}>
          <div style={{fontSize:56,fontWeight:800,color:"#6c5ce7"}}>{score}/{total}</div>
          <div style={{color:"#6c5ce7",fontSize:18,fontWeight:600}}>{pct}% correct</div>
        </div>
        <button onClick={() => navigate("/")}
          style={{width:"100%",padding:14,borderRadius:12,border:"none",
            background:"#6c5ce7",color:"#fff",fontSize:16,fontWeight:600,cursor:"pointer",marginBottom:12}}>
          Try Another Quiz
        </button>
        <button onClick={() => navigate("/dashboard")}
          style={{width:"100%",padding:14,borderRadius:12,border:"2px solid #6c5ce7",
            background:"transparent",color:"#6c5ce7",fontSize:16,fontWeight:600,cursor:"pointer"}}>
          View Analytics
        </button>
      </div>
    </div>
  );
}
