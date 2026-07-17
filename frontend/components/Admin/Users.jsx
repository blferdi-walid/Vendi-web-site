import React, { useEffect, useState } from "react";
import axios from "axios";

function Users() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");


  const  handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      axios.delete(`http://localhost:3000/api/users/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        withCredentials: true, // ✅ send cookies
      })
      .then(() => {
        setUsers((prevUsers) => prevUsers.filter((u) => u._id !== id));
      })
      .catch((error) => {
        setError(error.response?.data?.message || "Failed to delete user");
      });
  }
}

  async function getUser() {
    try {
      const response = await axios.get("http://localhost:3000/api/users", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        withCredentials: true, // ✅ send cookies
      });
      
      setUsers(response.data);
    } catch (error) {
      setError(error.response?.data?.message || "Unauthorized");
    }
  }

  useEffect(() => {
    getUser();
  }, []);

  return (
    <div>
      <h1>Users</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #ddd", padding: "8px" }}>ID</th>
            <th style={{ border: "1px solid #ddd", padding: "8px" }}>Username</th>
            <th style={{ border: "1px solid #ddd", padding: "8px" }}>Email</th>
            <th style={{ border: "1px solid #ddd", padding: "8px" }}>Role</th>
            <th style={{ border: "1px solid #ddd", padding: "8px" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u._id}>
              <td style={{ border: "1px solid #ddd", padding: "8px" }}>{u._id}</td>
              <td style={{ border: "1px solid #ddd", padding: "8px" }}>{u.name}</td>
              <td style={{ border: "1px solid #ddd", padding: "8px" }}>{u.email}</td>
              <td style={{ border: "1px solid #ddd", padding: "8px" }}>{u.role}</td>
              <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                <button 
                  onClick={() => handleDelete(u._id)}
                  style={{ 
                    backgroundColor: "#dc3545", 
                    color: "white", 
                    border: "none", 
                    padding: "5px 10px", 
                    cursor: "pointer" 
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Users;
