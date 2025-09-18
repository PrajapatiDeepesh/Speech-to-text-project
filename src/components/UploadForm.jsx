// src/components/UploadForm.jsx
import React, { useState } from "react";
import axios from "axios";

export default function UploadForm() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!file) {
      setError("Please select a file before uploading.");
      return;
    }

    // simple validation for audio files
    if (!file.type.startsWith("audio/")) {
      setError("Invalid file type. Please upload an audio file.");
      return;
    }

    const fd = new FormData();
    fd.append("audio", file);

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:4000/api/upload", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("Uploaded: " + (res.data?.transcription?.text || "OK"));
      setFile(null);
    } catch (err) {
      console.error(err);
      setError("Upload failed. Please check if backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="p-4 border rounded">
      <h2 className="font-semibold mb-2">Upload Audio File</h2>
      <input
        type="file"
        accept="audio/*"
        onChange={(e) => setFile(e.target.files[0])}
      />

      {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

      <div className="mt-3">
        <button
          type="submit"
          disabled={loading}
          className="px-3 py-2 bg-indigo-600 text-white rounded"
        >
          {loading ? "Uploading..." : "Upload"}
        </button>
      </div>
    </form>
  );
}
