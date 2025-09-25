import React, { useState } from "react";
import axios from "axios";

const KolamAnalyzer = () => {
  const [kolamImage, setKolamImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [showGrid, setShowGrid] = useState(false); // toggle grid overlay

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setKolamImage(file);
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    if (!kolamImage) {
      alert("Please upload a kolam image!");
      return;
    }
    const formData = new FormData();
    formData.append("file", kolamImage);

    try {
      setLoading(true);
      const response = await axios.post(
        "http://localhost:8000/analyze-kolam",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      setResults(response.data);
    } catch (err) {
      console.error(err);
      alert("Failed to analyze kolam. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = (base64, name) => {
    const link = document.createElement("a");
    link.href = `data:image/png;base64,${base64}`;
    link.download = `${name}.png`;
    link.click();
  };

  return (
    <div className="bg-[#FDF6E3] min-h-screen p-6 font-sans text-[#4C290C]">
      <h1 className="text-4xl font-bold text-center mb-8">Kolam Analyzer & Generator</h1>

      {/* Upload Section */}
      <div className="max-w-md mx-auto mb-6 p-6 bg-white rounded-2xl shadow-lg border border-[#A24C1D]">
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#A24C1D] mb-4"
        />
        {preview && (
          <img
            src={preview}
            alt="Kolam Preview"
            className="w-full h-64 object-contain rounded-xl mb-4 border border-gray-300"
          />
        )}
        <button
          onClick={handleSubmit}
          className="w-full bg-[#A24C1D] text-white py-3 rounded-2xl font-semibold hover:bg-[#872f0c] transition"
        >
          {loading ? "Analyzing..." : "Analyze & Generate"}
        </button>
      </div>

      {/* Results Section */}
      {results && (
        <div className="max-w-5xl mx-auto mt-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">Generated Kolams</h2>
            <button
              className="bg-[#A24C1D] text-white px-4 py-2 rounded-xl hover:bg-[#872f0c] transition"
              onClick={() => setShowGrid(!showGrid)}
            >
              {showGrid ? "Hide Grid" : "Show Grid"}
            </button>
          </div>

          {/* Generated Kolams Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-6">
            {results.generated_kolams.map((img, index) => (
              <div
                key={index}
                className="relative overflow-hidden rounded-xl shadow-lg transform hover:scale-105 transition cursor-pointer border border-gray-300"
              >
                <img
                  src={`data:image/png;base64,${img}`}
                  alt={`Generated Kolam ${index + 1}`}
                  className="w-full h-64 object-contain"
                />

                {/* Grid overlay */}
                {showGrid && (
                  <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none"></div>
                )}

                {/* Download button */}
                <button
                  onClick={() => handleDownload(img, `kolam_${index + 1}`)}
                  className="absolute bottom-2 right-2 bg-[#A24C1D] text-white px-3 py-1 rounded-xl hover:bg-[#872f0c] transition text-sm"
                >
                  Download
                </button>
              </div>
            ))}
          </div>

          {/* Design Principles */}
          <h2 className="text-2xl font-bold mb-2">Design Principles</h2>
          <p className="mb-4">{results.design_principles}</p>

          {/* Mathematical Interpretation */}
          <h2 className="text-2xl font-bold mb-2">Mathematical Interpretation</h2>
          <p>{results.mathematical_interpretation}</p>
        </div>
      )}

      {/* Grid overlay CSS */}
      <style>{`
        .bg-grid {
          background-image: linear-gradient(to right, rgba(76,41,12,0.3) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(76,41,12,0.3) 1px, transparent 1px);
          background-size: 20px 20px; /* grid size */
        }
      `}</style>
    </div>
  );
};

export default KolamAnalyzer;
