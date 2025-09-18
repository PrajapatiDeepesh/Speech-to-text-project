// src/components/Recorder.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";

export default function Recorder() {
  const [supported, setSupported] = useState(true);
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [recognition, setRecognition] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSupported(false);
      return;
    }
    const rec = new SpeechRecognition();
    rec.lang = "en-US";
    rec.interimResults = true;
    rec.continuous = true;

    rec.onresult = (e) => {
      let interim = "";
      let final = "";
      for (let i = e.resultIndex; i < e.results.length; ++i) {
        const res = e.results[i];
        if (res.isFinal) final += res[0].transcript;
        else interim += res[0].transcript;
      }
      setTranscript(
        (prev) => prev + " " + (final ? final : interim)
      );
    };

    rec.onerror = (e) => {
      setError("Speech recognition error: " + e.error);
    };

    rec.onend = () => {
      setListening(false);
    };

    setRecognition(rec);
    return () => {
      if (rec) rec.stop();
    };
  }, []);

  const toggleListening = () => {
    if (!recognition) return;
    if (listening) {
      recognition.stop();
      setListening(false);
    } else {
      setTranscript("");
      recognition.start();
      setListening(true);
      setError("");
    }
  };

  const saveTranscript = async () => {
    if (!transcript) {
      setError("Nothing to save.");
      return;
    }

    try {
      setSaving(true);
      await axios.post("http://localhost:4000/api/transcriptions", {
        text: transcript,
      });
      alert("Saved to database");
      setTranscript("");
    } catch (e) {
      console.error(e);
      setError("Failed to save transcript. Check backend server.");
    } finally {
      setSaving(false);
    }
  };

  if (!supported)
    return (
      <div className="p-4 bg-yellow-100 rounded">
        SpeechRecognition not supported in this browser. Use Chrome/Edge on
        desktop.
      </div>
    );

  return (
    <div className="p-4 border rounded">
      <h2 className="font-semibold">Live Recorder (Web Speech API)</h2>

      {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

      <div className="mt-2">
        <button
          onClick={toggleListening}
          className={`px-4 py-2 rounded mr-2 ${
            listening ? "bg-red-500 text-white" : "bg-green-500 text-white"
          }`}
        >
          {listening ? "Stop" : "Start"} Recording
        </button>
        <button
          onClick={saveTranscript}
          disabled={!transcript || saving}
          className="px-3 py-2 rounded bg-blue-600 text-white"
        >
          {saving ? "Saving..." : "Save Transcript"}
        </button>
      </div>

      <textarea
        value={transcript}
        onChange={(e) => setTranscript(e.target.value)}
        rows={6}
        className="w-full mt-3 p-2 border rounded"
        placeholder="Transcription will appear here..."
      />
    </div>
  );
}
