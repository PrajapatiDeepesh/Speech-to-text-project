// src/App.jsx
import Recorder from "./components/Recorder";
import UploadForm from "./components/UploadForm";
import TranscriptionsList from "./components/TranscriptionsList";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto bg-white rounded-xl p-6 shadow">
        <h1 className="text-2xl font-bold mb-4">Speech to Text — Demo</h1>
        <p className="mb-4 text-sm text-gray-600">
          Record using your browser (SpeechRecognition) or upload an audio file.
        </p>

        <div className="space-y-6">
          <Recorder />
          <UploadForm />
          <TranscriptionsList />
        </div>
      </div>
    </div>
  );
}
