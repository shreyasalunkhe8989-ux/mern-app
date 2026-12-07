import { useEffect, useState } from "react";

const API = "http://localhost:5000/api/students";

export default function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [branch, setBranch] = useState("");

  const load = () =>
    fetch(API).then(r => r.json()).then(setStudents);

  useEffect(() => { load(); }, []);

  const add = async (e) => {
    e.preventDefault();
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, branch }),
    });
    setName(""); setBranch("");
    load();
  };

  return (
    <div style={{ padding: 30, fontFamily: "sans-serif" }}>
      <h2>Students</h2>
      <form onSubmit={add}>
        <input value={name} onChange={e => setName(e.target.value)}
          placeholder="Name" required />
        <input value={branch} onChange={e => setBranch(e.target.value)}
          placeholder="Branch" />
        <button>Add</button>
      </form>
      <ul>
        {students.map(s => <li key={s._id}>{s.name} - {s.branch}</li>)}
      </ul>
    </div>
  );
}