export default function Home() {
  return (
    <div className="pt-24">
      <section className="bg-hero-gradient text-white py-32 px-6">
        <div className="max-w-5xl mx-auto text-center">

          {/* Brand Title */}
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight text-accent drop-shadow-xl">
            UrbanRoute
          </h1>

          {/* Subtitle */}
          <p className="mt-5 text-xl text-purple-200">
            Smart Transport • AI Carpool Matching • Intelligent Routes
          </p>

          {/* Description */}
          <p className="mt-4 text-gray-300 max-w-3xl mx-auto">
            Experience the future of urban commuting with real-time optimization, 
            eco-friendly ride-sharing, and intelligent travel planning — all in one place.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex justify-center gap-4">
            <a href="/signup" className="btn-primary">
              Get Started
            </a>

            <a href="/carpool" className="btn-outline">
              Try Carpool
            </a>
          </div>

        </div>
      </section>
    </div>
  );
}

