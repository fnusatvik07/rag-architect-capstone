import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Landing from "./pages/Landing";
import ProjectDetail from "./pages/ProjectDetail";
import Rubric from "./pages/Rubric";
import Enterprise from "./pages/Enterprise";
import Architecture from "./pages/Architecture";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/project/:id" element={<ProjectDetail />} />
        <Route path="/rubric" element={<Rubric />} />
        <Route path="/enterprise" element={<Enterprise />} />
        <Route path="/architecture" element={<Architecture />} />
      </Routes>
    </Layout>
  );
}

export default App;
