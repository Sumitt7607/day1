const StudentList = ({ students, onDelete }) => {
  if (students.length === 0) return <p style={{ textAlign: "center", color: "#888" }}>No students found.</p>;

  return (
    <div>
      {students.map((s) => (
        <div key={s.id} style={styles.card}>
          <div>
            <strong>{s.name}</strong> — Age: {s.age}, Course: {s.course}
          </div>
          <button onClick={() => { console.log("Delete:", s.id); onDelete(s.id); }} style={styles.del}>Delete</button>
        </div>
      ))}
    </div>
  );
};

const styles = {
  card: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 16px", marginBottom: 8, background: "#fff", borderRadius: 8, border: "1px solid #e0e0e0" },
  del: { padding: "6px 14px", borderRadius: 6, border: "none", background: "#e74c3c", color: "#fff", cursor: "pointer", fontSize: 13 },
};

export default StudentList;
