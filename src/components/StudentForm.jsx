import { useState } from "react";

const StudentForm = ({ onAddStudent, loading }) => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !age || !course) {
      setError("All fields are required.");
      return;
    }
    if (Number(age) <= 18) {
      setError("Age must be greater than 18.");
      return;
    }
    setError("");
    console.log("Submitting:", { name, age, course });
    onAddStudent({ name, age: Number(age), course });
    setName("");
    setAge("");
    setCourse("");
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input style={styles.input} value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter Name" />
      <input style={styles.input} type="number" value={age} onChange={(e) => setAge(e.target.value)} placeholder="Enter Age" />
      <input style={styles.input} value={course} onChange={(e) => setCourse(e.target.value)} placeholder="Enter Course" />
      <button type="submit" disabled={loading} style={styles.btn}>
        {loading ? "Adding..." : "Add Student"}
      </button>
      {error && <p style={styles.error}>{error}</p>}
    </form>
  );
};

const styles = {
  form: { display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center", marginBottom: 8 },
  input: { padding: "10px 14px", borderRadius: 8, border: "1px solid #ccc", fontSize: 15, width: 180, outline: "none" },
  btn: { padding: "10px 22px", borderRadius: 8, border: "none", background: "#007bff", color: "#fff", fontSize: 15, cursor: "pointer", fontWeight: 600 },
  error: { width: "100%", textAlign: "center", color: "red", margin: "6px 0 0" },
};

export default StudentForm;
