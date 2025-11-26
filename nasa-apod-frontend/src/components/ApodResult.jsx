{/*
import { useLocation, useNavigate } from "react-router-dom";

export default function ApodResult() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const apod = state?.apod;

  if (!apod) return <p className="text-white p-10">No Data Found</p>;

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <button onClick={() => navigate(-1)}>← Back</button>
      <h1>{apod.title}</h1>
      {apod.media_type === "video" ? (
        <iframe src={apod.url} title={apod.title} allowFullScreen></iframe>
      ) : (
        <img src={apod.url} alt={apod.title} />
      )}
      <p>{apod.explanation}</p>
    </div>
  );
}
*/}
import { useLocation, useNavigate } from "react-router-dom";

export default function ApodResult() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const apod = state?.apod;

  if (!apod)
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-black via-gray-900 to-blue-950 text-white">
        <p className="text-xl font-semibold">🚀 No Data Found</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-blue-950 text-white p-6 md:p-12">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="mb-6 px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 transition-colors duration-300 text-sm font-medium shadow-md"
      >
        ← Back
      </button>

      {/* Media with Title Overlay */}
      <div className="relative flex justify-center mb-10">
        {apod.media_type === "video" ? (
          <iframe
            src={apod.url}
            title={apod.title}
            allowFullScreen
            className="w-full md:w-4/5 aspect-video rounded-xl shadow-2xl border border-blue-500/50"
          ></iframe>
        ) : (
          <div className="relative w-full md:w-4/5">
            <img
              src={apod.url}
              alt={apod.title}
              className="w-full max-h-[90vh] object-cover rounded-xl shadow-2xl border border-blue-500/50 transform hover:scale-105 hover:shadow-[0_0_45px_rgba(59,130,246,0.9)] transition duration-500 ease-in-out"
            />
            {/* Title Overlay */}
            <h2 className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center text-2xl md:text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 drop-shadow-[0_0_25px_rgba(147,51,234,0.8)]">
              {apod.title}
            </h2>
          </div>
        )}
      </div>

      {/* Explanation */}
      <div className="max-w-4xl mx-auto bg-black/60 p-8 rounded-xl shadow-lg backdrop-blur-md border border-blue-600/40">
        <p className="text-base md:text-lg leading-relaxed text-gray-200">
          {apod.explanation}
        </p>
      </div>

      {/* Footer */}
      <footer className="mt-12 text-center text-sm text-gray-400">
        Powered by NASA APOD • Styled by Ashutosh 🚀
      </footer>
    </div>
  );
}