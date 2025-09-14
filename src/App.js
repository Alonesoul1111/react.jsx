import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import CourseViewer from "./pages/CourseViewer.jsx";
import CollegeFinder from "./pages/CollegeFinder.jsx";
import Assets from "./pages/Assets.jsx";
import Courses from "./pages/Courses.jsx";
import LiveSessions from "./pages/LiveSessions.jsx";
import TestPapers from "./pages/TestPapers.jsx";

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/college-finder" element={<CollegeFinder />} />
            <Route path="/assets" element={<Assets />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/course/:id" element={<CourseViewer />} />
            <Route path="/live-sessions" element={<LiveSessions />} />
            <Route path="/test-papers" element={<TestPapers />} />
          </Routes>
        </Layout>
      </Router>
    </div>
  );
}

export default App;
