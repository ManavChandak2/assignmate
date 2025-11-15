import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Assignments() {
  const [list, setList] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/api/assignments")
      .then(res => setList(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Assignments List</h2>
      {list.length === 0 ? <p>No assignments yet.</p> : null}

      <ul>
        {list.map(a => (
          <li key={a.id}>
            <strong>{a.title}</strong> — {a.description}
            <div>
              File: {a.fileName}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
