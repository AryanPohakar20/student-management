import { useEffect, useState } from "react";
import axios from "axios";
import Signup from "./signup";
import Login from "./login";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [view, setView] = useState("signup");

  // Form states
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [major, setMajor] = useState("");
  const [email, setEmail] = useState("");
  const [type, setType] = useState("");
  const [college, setCollege] = useState("");

  // Filter state
  const [filter, setFilter] = useState("all");

  // Used for Update
  const [editId, setEditId] = useState(null);

  // -----------------------------
  // Fetch Students
  // -----------------------------

  const fetchStudents = async () => {
    try {
      const response = await axios.get(
        `http://localhost:5001/students?type=${filter}`,
      );

      setStudents(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  // Runs only once when page loads

  useEffect(() => {
    fetchStudents();
  }, [filter]);

  // -----------------------------
  // Add Student
  // -----------------------------

  const addStudent = async () => {
    if (!name || !age || !major || !email) {
      alert("Please fill all fields");

      return;
    }

    try {
      await axios.post("http://localhost:5001/students", {
        name,
        age,
        major,
        email,
        type,
        college,
      });

      alert("Student Added Successfully");

      setName("");
      setAge("");
      setMajor("");
      setEmail("");
      setType("");
      setCollege("");

      fetchStudents();
    } catch (error) {
      console.log(error);
    }
  };

  // -----------------------------
  // Delete Student
  // -----------------------------

  const deleteStudent = async (id) => {
    try {
      await axios.delete(`http://localhost:5001/students/${id}`);

      alert("Student Deleted");

      fetchStudents();
    } catch (error) {
      console.log(error);
    }
  };

  // -----------------------------
  // Fill Form for Editing
  // -----------------------------

  const editStudent = (student) => {
    setEditId(student._id);

    setName(student.name);

    setAge(student.age);

    setMajor(student.major);

    setEmail(student.email);
    setType(student.type || "");
    setCollege(student.college || "");
  };

  // -----------------------------
  // Update Student
  // -----------------------------

  const updateStudent = async () => {
    try {
      await axios.put(
        `http://localhost:5001/students/${editId}`,

        {
          name,
          age,
          major,
          email,
          type,
          college,
        },
      );

      alert("Student Updated Successfully");

      setEditId(null);

      setName("");
      setAge("");
      setMajor("");
      setEmail("");
      setType("");
      setCollege("");

      fetchStudents();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Student Management System</h1>

      <hr />

      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => setView("signup")}>Signup</button>
        &nbsp;
        <button onClick={() => setView("login")}>Login</button>
      </div>

      {view === "signup" ? (
        <Signup onSwitchToLogin={() => setView("login")} />
      ) : (
        <Login onSwitchToSignup={() => setView("signup")} />
      )}

      <hr />

      <h2>Add Student</h2>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br />
      <br />

      <input
        type="number"
        placeholder="Enter Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      <br />
      <br />

      <input
        type="text"
        placeholder="Enter Major"
        value={major}
        onChange={(e) => setMajor(e.target.value)}
      />

      <br />
      <br />

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br />
      <br />

      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="">Select Type (Optional)</option>
        <option value="enterprise">Enterprise</option>
        <option value="institute">Institute</option>
        <option value="candidate">Candidate</option>
      </select>

      <br />
      <br />

      <input
        type="text"
        placeholder="Enter College/Tenant"
        value={college}
        onChange={(e) => setCollege(e.target.value)}
      />

      <br />
      <br />

      {editId ? (
        <button onClick={updateStudent}>Update Student</button>
      ) : (
        <button onClick={addStudent}>Add Student</button>
      )}

      <hr />

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2>All Students</h2>
        <div>
          <strong>Filter by: </strong>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            style={{ padding: "5px" }}
          >
            <option value="all">All</option>
            <option value="enterprise">Enterprise</option>
            <option value="institute">Institute</option>
            <option value="candidate">Candidate</option>
          </select>
        </div>
      </div>

      {students.map((student) => (
        <div
          key={student._id}
          style={{
            border: "1px solid black",
            marginBottom: "20px",
            padding: "15px",
          }}
        >
          <h3>Name : {student.name}</h3>
          <p>Age : {student.age}</p>
          <p>Major : {student.major}</p>
          <p>Email : {student.email}</p>
          {student.type && <p>Type : {student.type}</p>}
          {student.college && <p>College/Tenant : {student.college}</p>}
          <button onClick={() => editStudent(student)}>Edit</button>
          &nbsp;
          <button onClick={() => deleteStudent(student._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default App;
