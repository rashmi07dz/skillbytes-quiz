import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { getAnalyticsSummary, getPeakHours, getCompletionRate } from "../api";

export default function Dashboard() {
  const navigate = useNavigate();
  const [summary, setSummary] = useState(null);
  const [hours, setHours] = useState([]);
  const [completion, setCompletion] = useState(null);

  useEffect(() => {
    getAnalyticsSummary().then(r => setSummary(r.data)).catch(() => {});
    getPeakHours().then(r => setHours(r.data.peak_hours || [])).catch(() => {});
    getCompletionRate().then(r => setCompletion(r.data)).catch(() => {});
  }, []);

  const cards = summary ? [
    { label: "Total Sessions", value: summary.total_sessions, color: "#6c5ce7" },
    { label: "Completed", value: summary.completed_sessions, color: "#00b894" },
    { label: "Completion Rate", value: summary.completion_rate + "%", color: "#e17055" },
    { label: "Questions Served", value: summary.questions_served, color: "#0984e3" },
    { label: "Weekly Active Users", value: summary.weekly_active_users, color: "#fd79a8" },
  ] : [];

  const pieData = completion ? [
    { name: "Completed", value: completion.completed },
    { name: "Dropped", value: completion.total - completion.completed }
  ] : [];

  return (
    <div style={{minHeight:"100vh",background:"#f5f5f5",padding:"40px 20px"}}>
      <div style={{maxWidth:800,margin:"0 auto"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:32}}>
          <div>
            <h1 style={{fontSize:26,fontWeight:700,color:"#1a1a2e",margin:0}}>Analytics Dashboard</h1>
            <p style={{color:"#888",margin:"4px 0 0",fontSize:14}}>Real-time quiz performance metrics</p>
          </div>
          <button onClick={() => navigate("/")}
            style={{padding:"8px 16px",borderRadius:8,border:"1px solid #6c5ce7",
              color:"#6c5ce7",background:"transparent",cursor:"pointer",fontSize:13,fontWeight:500}}>
            ? Back to Quiz
          </button>
        </div>

        {!summary && <p style={{color:"#888",textAlign:"center"}}>Loading analytics... (is backend running?)</p>}

        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(140px,1fr))",gap:12,marginBottom:32}}>
          {cards.map(c => (
            <div key={c.label} style={{background:"#fff",borderRadius:16,padding:20,
              boxShadow:"0 2px 8px rgba(0,0,0,0.08)",borderTop:`3px solid ${c.color}`}}>
              <div style={{fontSize:28,fontWeight:800,color:c.color}}>{c.value}</div>
              <div style={{fontSize:12,color:"#888",marginTop:4,fontWeight:500}}>{c.label}</div>
            </div>
          ))}
        </div>

        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20,marginBottom:24}}>
          <div style={{background:"#fff",borderRadius:16,padding:24,boxShadow:"0 2px 8px rgba(0,0,0,0.08)"}}>
            <h3 style={{fontSize:15,fontWeight:600,color:"#1a1a2e",marginBottom:16,marginTop:0}}>Peak Activity Hours</h3>
            {hours.length > 0 ? (
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={hours}>
                  <XAxis dataKey="hour" tickFormatter={h => h+":00"} tick={{fontSize:10}}/>
                  <YAxis tick={{fontSize:10}}/>
                  <Tooltip formatter={(v) => [v, "Sessions"]}/>
                  <Bar dataKey="sessions" fill="#6c5ce7" radius={[4,4,0,0]}/>
                </BarChart>
              </ResponsiveContainer>
            ) : <p style={{color:"#ccc",textAlign:"center",fontSize:13}}>No data yet</p>}
          </div>

          <div style={{background:"#fff",borderRadius:16,padding:24,boxShadow:"0 2px 8px rgba(0,0,0,0.08)"}}>
            <h3 style={{fontSize:15,fontWeight:600,color:"#1a1a2e",marginBottom:16,marginTop:0}}>Completion vs Drop-off</h3>
            {pieData.length > 0 && pieData[0].value + pieData[1].value > 0 ? (
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} dataKey="value" label={({name,percent}) => `${name} ${(percent*100).toFixed(0)}%`}>
                    <Cell fill="#6c5ce7"/><Cell fill="#e17055"/>
                  </Pie>
                  <Tooltip/>
                </PieChart>
              </ResponsiveContainer>
            ) : <p style={{color:"#ccc",textAlign:"center",fontSize:13}}>No data yet</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
