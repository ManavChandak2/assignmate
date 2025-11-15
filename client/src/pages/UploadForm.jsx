import React, { useState } from "react";
import axios from "axios";

export default function UploadForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");

  async function submit(e) {
    e.preventDefault();
    if (!file) return alert("Select a file");

    const form = new FormData();
    form.append("title", title);
    form.append("description", description);
    form.append("file", file);

    try {
      const res = await axios.post("http://localhost:8080/api/upload", form, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setStatus("Uploaded! id=" + res.data.id);
    } catch (err) {
      console.error(err);
      setStatus("Error: " + err.message);
    }
  }

  return (
    <div>
      <h2>Upload Assignment</h2>
      <form onSubmit={submit}>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input type="file" onChange={(e) => setFile(e.target.files[0])} />
        <button>Upload</button>
      </form>
      <div>{status}</div>
    </div>
  );
}
