import { useState } from "react";
import StudentForm from "@/components/StudentForm";
import StudentList from "@/components/StudentList";

const Index = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [totalAdds, setTotalAdds] = useState(0);
  const [search, setSearch] = useState("");
  const [filterAdults, setFilterAdults] = useState(false);

  const handleAddStudent = (data) => {
    setLoading(true);
    console.log("Simulating API call...");
    new Promise((resolve) => setTimeout(resolve, 1000)).then(() => {
      const newStudent = { ...data, id: Date.now() };
      setStudents((prev) => [...prev, newStudent]);
      setTotalAdds((c) => c + 1);
      setLoading(false);
      console.log("Added:", newStudent);
    });
  };

  const handleDelete = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  // Derived filtered list
  let displayed = students;
  if (search) displayed = displayed.filter((s) => s.name.toLowerCase().includes(search.toLowerCase()));
  if (filterAdults) displayed = displayed.filter((s) => s.age > 18);

  return (
    <div style={styles.wrap}>
      <h1 style={styles.title}>🎓 Student Manager</h1>

      <StudentForm onAddStudent={handleAddStudent} loading={loading} />

      <p style={styles.counter}><strong>Total Adds: {totalAdds}</strong></p>

      <h2 style={styles.section}>📋 Student Records</h2>

      <div style={styles.controls}>
        <input
          style={styles.search}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name..."
        />
        <button
          onClick={() => setFilterAdults((f) => !f)}
          style={{ ...styles.filterBtn, background: filterAdults ? "#0056b3" : "#007bff" }}
        >
          {filterAdults ? "Show All" : "Only Age > 18"}
        </button>
      </div>

      <StudentList students={displayed} onDelete={handleDelete} />
    </div>
  );
};

const styles = {
  wrap: { maxWidth: 700, margin: "40px auto", padding: 24, fontFamily: "sans-serif", background: "#f0f2f5", minHeight: "100vh" },
  title: { textAlign: "center", fontSize: 32, marginBottom: 24, color: "#333" },
  counter: { textAlign: "center", fontSize: 16, margin: "12px 0" },
  section: { textAlign: "center", fontSize: 22, margin: "20px 0 12px" },
  controls: { display: "flex", gap: 12, justifyContent: "center", marginBottom: 16 },
  search: { padding: "10px 14px", borderRadius: 8, border: "1px solid #ccc", fontSize: 15, width: 240, outline: "none" },
  filterBtn: { padding: "10px 18px", borderRadius: 8, border: "none", color: "#fff", fontSize: 14, cursor: "pointer", fontWeight: 600 },
};

export default Index;
