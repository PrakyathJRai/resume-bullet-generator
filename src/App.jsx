import { useState } from "react";
import "./App.css";

function App() {
  const [role, setRole] = useState("");
  const [task, setTask] = useState("");
  const [output, setOutput] = useState([]);

  const generateBullets = () => {
    if (!role || !task) {
      alert("Please fill all fields");
      return;
    }

    setOutput([
      `Developed and contributed as a ${role} while working on ${task}.`,
      `Implemented efficient solutions and improved workflow productivity.`,
      `Collaborated with team members to deliver high-quality outcomes.`,
      `Applied problem-solving skills and industry best practices.`,
    ]);
  };

  return (
    <div className="container">
      <h1>Resume Bullet Generator 🚀</h1>

      <p className="subtitle">
        Generate professional resume bullet points instantly.
      </p>

      <input
        type="text"
        placeholder="Enter Role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />

      <textarea
        placeholder="Enter Project / Task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={generateBullets}>
        Generate Resume Bullets
      </button>

      {output.length > 0 && (
        <div className="output">
          <h2>Generated Bullets</h2>

          {output.map((item, index) => (
            <div key={index} className="bullet-card">
  • {item}
</div>
          ))}
        </div>
      )}

      <hr />

      <h3>Prakyath J Rai</h3>

      <p>prakyathjrai@gmail.com</p>

      <a
        href="https://digitalheroesco.com"
        target="_blank"
        rel="noreferrer"
      >
        <button className="dh-button">
          Built for Digital Heroes
        </button>
      </a>
    </div>
  );
}

export default App;