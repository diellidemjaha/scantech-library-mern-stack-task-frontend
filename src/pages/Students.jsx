import { useEffect, useState } from "react";
import { api } from "../api/client";

function Students() {
  const [students, setStudents] = useState([]);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");

  async function loadStudents() {
    const res = await api.get("/students");
    setStudents(res.data);
  }

  useEffect(() => {
    loadStudents();
  }, []);

  async function addStudent(e) {
    e.preventDefault();
    await api.post("/students", { fullName, email });
    setFullName("");
    setEmail("");
    loadStudents();
  }

  async function deleteStudent(id) {
    await api.delete(`/students/${id}`);
    loadStudents();
  }

  return (
    <div>
      <h2>Students</h2>

      <form onSubmit={addStudent}>
        <input
          placeholder="Full name"
          value={fullName}
          onChange={e => setFullName(e.target.value)}
        />
        {" "}
        <input
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        {" "}
        <button>Add</button>
      </form>

      <ul>
        {students.map(s => (
          <li key={s._id}>
            {s.fullName} ({s.email})
            {" "}
            <button onClick={() => deleteStudent(s._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Students;
