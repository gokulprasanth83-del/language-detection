import React, { useState } from "react";

function LanguageForm() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch("http://127.0.0.1:5000/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });

    const data = await response.json();
    setResult(data.language);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-300 hover:shadow-2xl">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white">
          <div className="flex items-center space-x-3">
            <div className="text-3xl">🌍</div>
            <h1 className="text-2xl font-bold">Language Detection</h1>
          </div>
          <p className="text-blue-100 mt-2">Discover the language of any text instantly</p>
        </div>
        
        <div className="p-6 space-y-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Enter your text below</label>
              <textarea
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none bg-gray-50 hover:bg-white"
                rows="5"
                placeholder="Type or paste text in any language here..."
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
            </div>
            
            <button
              type="submit"
              disabled={!text.trim()}
              className={`w-full py-3 px-4 rounded-xl font-semibold transition-all duration-200 transform hover:scale-[1.02] ${
                text.trim() 
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg" 
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              🔍 Detect Language
            </button>
          </form>

          {result && (
            <div className="animate-fade-in">
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Predicted Language</p>
                    <p className="text-2xl font-bold text-green-700 mt-1">{result}</p>
                  </div>
                  <div className="text-3xl">🎯</div>
                </div>
                <div className="mt-3 w-full bg-green-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full animate-pulse"></div>
                </div>
              </div>
            </div>
          )}
        </div>
        
        <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
          <p className="text-xs text-gray-500 text-center">
            Supports 100+ languages with advanced AI detection
          </p>
        </div>
      </div>
    </div>
  );
}

export default LanguageForm;