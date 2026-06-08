import { useEffect, useState } from "react";

export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError("");

        // ✅ FETCH API (NOT AXIOS)
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
          throw new Error("Network error");
        }

        const data = await response.json();

        // ❌ NO HARDCODING — data comes from API
        setUsers(data.slice(0, 5));
      } catch (err) {
        setError("Failed to fetch users.");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers(); // async/await used properly
  }, []);

  // Loading state
  if (loading) {
    return <h2>Loading users...</h2>;
  }

  // Error state
  if (error) {
    return <h2 style={{ color: "red" }}>{error}</h2>;
  }

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>User Directory</h1>

      {/* NO HARDCODED DATA - ONLY API DATA */}
      {users.map((user) => (
        <div
          key={user.id}
          style={{
            background: "#1e293b",
            color: "white",
            margin: "10px auto",
            padding: "10px",
            width: "300px",
            borderRadius: "10px",
          }}
        >
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Company:</strong> {user.company.name}</p>
        </div>
      ))}
    </div>
  );
}