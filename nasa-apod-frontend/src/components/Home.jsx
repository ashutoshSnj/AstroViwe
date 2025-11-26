import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { getTodayAPOD, getAPODByDate } from "../api/apodApi";
import Loader from "./Loader";

export default function Home() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);

  const loadToday = async () => {
    setLoading(true);
    const data = await getTodayAPOD();
    setLoading(false);
    navigate("/result", { state: { apod: data } });
  };

  const loadByDate = async (date) => {
    setLoading(true);
    const data = await getAPODByDate(date);
    setLoading(false);
    navigate("/result", { state: { apod: data } });
  };

  return (
    <div
      className="min-h-screen w-full bg-cover bg-center bg-no-repeat flex flex-col items-center justify-center px-6 relative"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1920&q=80')",
      }}
    >
      {/* Transparent overlay for readability */}
      <div className="absolute inset-0 bg-black/40 z-0"></div>

      {/* Main Card */}
      <div className="relative z-10 bg-black/50 backdrop-blur-sm p-10 rounded-3xl shadow-[0_0_60px_rgba(0,0,0,0.8)] border border-blue-500/30 max-w-2xl w-full text-center">
        {/* Project Name */}
        <h1
  className="text-5xl md:text-6xl font-extrabold mb-6 tracking-wide 
             text-transparent bg-clip-text 
             bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 
             drop-shadow-[0_0_25px_rgba(147,51,234,0.8)] 
             hover:drop-shadow-[0_0_35px_rgba(147,51,234,1)] 
             transition-all duration-300"
>
  AstroView
</h1>

        {/* Purpose */}
        <p className="text-gray-200 text-lg mb-10 tracking-wide leading-relaxed">
          Explore stunning space images, learn about celestial phenomena, and understand the science behind NASA’s Astronomy Picture of the Day.
        </p>

        {/* Buttons */}
        <div className="flex flex-col gap-6">
          <button
            onClick={loadToday}
            className="px-6 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold text-lg rounded-2xl shadow-lg hover:scale-105 hover:shadow-xl transition-transform duration-300"
          >
            🔭 View Today’s APOD
          </button>

          <button
            onClick={() => setShowCalendar(!showCalendar)}
            className="px-6 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold text-lg rounded-2xl shadow-lg hover:scale-105 hover:shadow-xl transition-transform duration-300"
          >
            📅 Search by Date
          </button>
        </div>

        {/* Calendar Input */}
        {showCalendar && (
          <input
            type="date"
            className="mt-6 px-4 py-3 bg-white/20 text-white rounded-xl border border-white/40 focus:outline-none focus:ring-2 focus:ring-blue-400 transition duration-200"
            onChange={(e) => loadByDate(e.target.value)}
          />
        )}

        {/* Loader */}
        {loading && <Loader />}
      </div>

      {/* Footer fixed bottom-right */}
      <footer className="absolute bottom-4 right-6 z-10">
        <a
          href="/about"
          className="font-bold text-lg md:text-xl transition-colors duration-300 
                     text-transparent bg-clip-text 
                     bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 
                     drop-shadow-[0_0_20px_rgba(147,51,234,0.7)]"
        >
           about AstroView →
        </a>
      </footer>
    </div>
  );
}