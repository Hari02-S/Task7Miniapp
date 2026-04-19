import React, { useState } from "react";
import "./App.css";


const studentsData = [
  { id: 1, name: "Hari", course: "CSE", year: "3rd Year", email: "hari@gmail.com", skills: "React, Java" },
  { id: 2, name: "Boomes", course: "ECE", year: "2nd Year", email: "boomes@gmail.com", skills: "C++, IoT" },
  { id: 3, name: "Sanjai", course: "IT", year: "4th Year", email: "sanjai@gmail.com", skills: "Python, AI" },
  { id: 4, name: "Siva", course: "MECH", year: "3rd Year", email: "siva@gmail.com", skills: "CAD, Design" },
  { id: 5, name: "Devan", course: "CSE", year: "1st Year", email: "devan@gmail.com", skills: "HTML, CSS" },
  { id: 6, name: "Maithesh", course: "ECE", year: "2nd Year", email: "maithesh@gmail.com", skills: "Embedded" },
  { id: 7, name: "Buvanesh", course: "IT", year: "3rd Year", email: "buvanesh@gmail.com", skills: "Node.js" },
  { id: 8, name: "Prakash", course: "CSE", year: "4th Year", email: "prakash@gmail.com", skills: "Full Stack" },
  { id: 9, name: "Srivatshan", course: "ECE", year: "3rd Year", email: "srivatshan@gmail.com", skills: "Robotics" }
];

function App() {
  const [page, setPage] = useState("home");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [dashboardPage, setDashboardPage] = useState("profile");

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <span className={page==="home" ? "active" : ""} onClick={() => {setPage("home"); setSelectedStudent(null);}}>Home</span>
        <span className={page==="students" ? "active" : ""} onClick={() => {setPage("students"); setSelectedStudent(null);}}>Students</span>
        <span className={page==="dashboard" ? "active" : ""} onClick={() => setPage("dashboard")}>Dashboard</span>
      </nav>

      <div className="container">

        
        {page === "home" && (
          <>
            <h1>🎓 Student Dashboard</h1>
            <p>Welcome! Manage student details and explore dashboard insights.</p>
          </>
        )}

        
        {page === "students" && !selectedStudent && (
          <>
            <h2>👨‍🎓 Students List</h2>
            <div className="grid">
              {studentsData.map((s) => (
                <div key={s.id} className="card">
                  <h3>{s.name}</h3>
                  <p>{s.course}</p>
                  <p>{s.year}</p>
                  <button onClick={() => setSelectedStudent(s)}>
                    View Details
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

       
        {selectedStudent && (
          <div className="details">
            <h2>📄 Student Details</h2>
            <h3>{selectedStudent.name}</h3>
            <p><b>Course:</b> {selectedStudent.course}</p>
            <p><b>Year:</b> {selectedStudent.year}</p>
            <p><b>Email:</b> {selectedStudent.email}</p>
            <p><b>Skills:</b> {selectedStudent.skills}</p>

            <button onClick={() => setSelectedStudent(null)}>⬅ Back</button>
          </div>
        )}

        {page === "dashboard" && (
          <>
            <h2>📊 Dashboard</h2>

            <div className="subnav">
              <button onClick={() => setDashboardPage("profile")}>Profile</button>
              <button onClick={() => setDashboardPage("settings")}>Settings</button>
            </div>

            <div className="dashboardBox">
              {dashboardPage === "profile" && (
                <>
                  <h3>👤 Profile</h3>
                  <p>Name: Hari</p>
                  <p>Role: Student</p>
                  <p>Department: CSE</p>
                </>
              )}

              {dashboardPage === "settings" && (
                <>
                  <h3>⚙ Settings</h3>
                  <p>Theme: Light Mode</p>
                  <p>Notifications: Enabled</p>
                </>
              )}
            </div>
          </>
        )}

      </div>
    </div>
  );
}

export default App;