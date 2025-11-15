import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import UploadForm from "./pages/UploadForm";
import Assignments from "./pages/Assignments";

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <header>
        <h1>AssignMate Prototype</h1>
        <nav style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
          <Link to="/">Upload</Link>
          <Link to="/assignments">Assignments</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<UploadForm />} />
        <Route path="/assignments" element={<Assignments />} />
      </Routes>
    </div>
  );
}
