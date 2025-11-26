export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-blue-950 text-white p-8 md:p-16 flex flex-col items-center">
      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 drop-shadow-lg">
        About AstroView
      </h1>

      {/* Content Card */}
      <div className="max-w-4xl bg-black/60 backdrop-blur-md p-8 rounded-2xl shadow-lg border border-blue-500/40">
        <p className="text-gray-200 text-lg md:text-xl leading-relaxed mb-4">
          AstroView is a project designed for astronomy enthusiasts who want to
          explore the universe from their screens. Here, you can view the{" "}
          <strong>NASA Astronomy Picture of the Day (APOD)</strong> images and
          videos, along with detailed explanations.
        </p>

        <p className="text-gray-200 text-lg md:text-xl leading-relaxed mb-4">
          Every day, NASA astronomers capture stunning images and videos of
          celestial events — planets, stars, galaxies, and more. These
          observations help scientists study our universe, understand cosmic
          phenomena, and inspire people around the world.
        </p>

        <p className="text-gray-200 text-lg md:text-xl leading-relaxed">
          AstroView brings this data to you in a modern, interactive interface.
          You can browse today’s APOD, search by past dates, and learn more
          about each astronomical event.
        </p>
      </div>

      {/* Back Button */}
      <button
        onClick={() => window.history.back()}
        className="mt-8 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 rounded-xl shadow-lg text-white font-medium transition-transform duration-300 hover:scale-105"
      >
        ← Back
      </button>
    </div>
  );
}