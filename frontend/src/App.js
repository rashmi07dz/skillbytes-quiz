import { BrowserRouter, Routes, Route } from "react-router-dom";
import ExamSelect from "./pages/ExamSelect";
import SubjectSelect from "./pages/SubjectSelect";
import ChapterSelect from "./pages/ChapterSelect";
import Quiz from "./pages/Quiz";
import Results from "./pages/Results";
import Dashboard from "./pages/Dashboard";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ExamSelect />} />
        <Route path="/subjects/:examId" element={<SubjectSelect />} />
        <Route path="/chapters/:subjectId" element={<ChapterSelect />} />
        <Route path="/quiz/:chapterId" element={<Quiz />} />
        <Route path="/results" element={<Results />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}
