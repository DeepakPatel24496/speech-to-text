import React, { useState, useRef } from "react";

export default function TranscriptionApp() {
  const [recording, setRecording] = useState(false);
  const [transcriptions, setTranscriptions] = useState([]);
  const [audioUrl, setAudioUrl] = useState(null);
  const mediaRecorderRef = useRef(null);
  const audioChunks = useRef([]);

  //Simulate transcription
  const handleFakeTranscription = (text) => {
    setTranscriptions((prev) => [text, ...prev]);
  };

  //Start Recording
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);

      mediaRecorderRef.current.ondataavailable = (e) => {
        if (e.data.size > 0) {
          audioChunks.current.push(e.data);
        }
      };

      mediaRecorderRef.current.start();
      setRecording(true);
    } catch (err) {
      console.error("Microphone access denied:", err);
    }
  };

  //Stop Recording and Transcribe
  const stopRecording = async () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setRecording(false);

      mediaRecorderRef.current.onstop = async () => {
        const audioBlob = new Blob(audioChunks.current, { type: "audio/wav" });
        const url = URL.createObjectURL(audioBlob);
        setAudioUrl(url);
        audioChunks.current = [];

        //transcription with Deepgram API
        try {
          const apiKey = "3cf42bb7bdc15e59b4e591a86422e661874be62b";

          const response = await fetch(
            "https://api.deepgram.com/v1/listen?model=nova-2&smart_format=true",
            {
              method: "POST",
              headers: {
                Authorization: `Token ${apiKey}`,
              },
              body: audioBlob,
            }
          );

          const data = await response.json();
          console.log("Deepgram Response:", data);

          const transcript =
            data.results?.channels?.[0]?.alternatives?.[0]?.transcript ||
            "No transcription found.";

          setTranscriptions((prev) => [transcript, ...prev]);
        } catch (error) {
          console.error("Transcription error:", error);
        }
      };
    }
  };

  // 📤 Upload Audio File
  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const apiKey = "3cf42bb7bdc15e59b4e591a86422e661874be62b";

      const response = await fetch(
        "https://api.deepgram.com/v1/listen?model=nova-2&smart_format=true",
        {
          method: "POST",
          headers: {
            Authorization: `Token ${apiKey}`,
          },
          body: file,
        }
      );

      const data = await response.json();
      console.log("Transcription Response:", data);

      const transcript =
        data.results?.channels?.[0]?.alternatives?.[0]?.transcript ||
        "No transcript found.";

      setTranscriptions((prev) => [transcript, ...prev]);
    } catch (error) {
      console.error("Error uploading or transcribing:", error);
    }
  };

  //ui (Frontend)
  return (
    <div className="min-h-screen bg-[#0D1321] flex flex-col items-center p-8 space-y-6">
      <h1 className="text-3xl font-bold text-[#F0EBD8]">
        Audio Transcription App
      </h1>

      {/* Upload Section */}
      <div className="bg-[#F0EBD8] shadow-lg p-6 rounded-2xl w-full max-w-md text-center">
        <h2 className="text-lg font-semibold mb-4">Upload Audio File</h2>
        <input
          type="file"
          accept="audio/*"
          onChange={handleFileUpload}
          className="block w-full text-sm text-[#0D1321] border border-gray-400 rounded-md cursor-pointer bg-gray-50 p-2"
        />
      </div>

      {/* Record Section */}
      <div className="bg-[#F0EBD8] shadow-lg p-6 rounded-2xl w-full max-w-md text-center">
        <h2 className="text-lg font-semibold mb-4">Record Audio</h2>
        <button
          onClick={recording ? stopRecording : startRecording}
          className={`px-6 py-2 text-white font-semibold rounded-md ${
            recording
              ? "bg-red-500 hover:bg-red-600"
              : "bg-blue-500 hover:bg-blue-600"
          }`}
        >
          {recording ? "Stop Recording" : "Start Recording"}
        </button>

        {audioUrl && (
          <div className="mt-4">
            <audio controls src={audioUrl} className="w-full" />
          </div>
        )}
      </div>

      {/* Transcriptions Section */}
      <div className="bg-white shadow-lg p-6 rounded-2xl w-full max-w-md">
        <h2 className="text-lg font-semibold mb-4 text-center">
          Transcriptions
        </h2>
        {transcriptions.length === 0 ? (
          <p className="text-[#0D1321] text-center">
            No transcriptions yet.
            </p>
          ) : (
          <ul className="space-y-2">
            {transcriptions.map((t, i) => (
              <li key={i} className="bg-gray-50 border p-3 rounded-md text-gray-800">{t}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
