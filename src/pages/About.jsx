export default function About() {
  return (
    <div className="pt-32 pb-16 px-6 min-h-screen bg-secondary text-white">
      <div className="max-w-6xl mx-auto">

        {/* HERO SECTION */}
        <section className="mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-primary mb-4">
            About <span className="text-accent">UrbanRoute</span>
          </h1>

          <p className="text-gray-300 text-lg leading-relaxed max-w-3xl">
            UrbanRoute is a Smart Transport and Carpool Automation System
            designed to transform daily commuting. Our platform intelligently
            matches riders and drivers by analysing proximity, routes,
            and timings. Additionally, we provide automated scheduling for
            institutional buses—making transportation smoother, greener,
            and more efficient.
          </p>
        </section>

        {/* MISSION & VISION */}
        <section className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-black/40 border border-primary/30 rounded-2xl p-6">
            <h2 className="text-2xl font-bold text-accent mb-3">Our Mission</h2>
            <p className="text-gray-300">
              To reduce travel inefficiencies, minimize carbon emissions,
              and simplify commuting for individuals and institutions through
              intelligent routing, sharing, and automation.
            </p>
          </div>

          <div className="bg-black/40 border border-primary/30 rounded-2xl p-6">
            <h2 className="text-2xl font-bold text-accent mb-3">Our Vision</h2>
            <p className="text-gray-300">
              We envision smarter cities where transportation is shared,
              optimized, and sustainable—powered by seamless coordination
              between drivers, passengers, and institutions.
            </p>
          </div>
        </section>

        {/* KEY FEATURES */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-primary mb-6">
            What UrbanRoute Solves
          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            <div className="bg-black/40 border border-primary/30 rounded-2xl p-5">
              <h3 className="text-xl font-semibold text-accent mb-2">
                Smart Carpool Matching
              </h3>
              <p className="text-gray-300 text-sm">
                Matches users based on location, direction, and time—making
                carpools reliable and efficient.
              </p>
            </div>

            <div className="bg-black/40 border border-primary/30 rounded-2xl p-5">
              <h3 className="text-xl font-semibold text-accent mb-2">
                Automated Bus Scheduling
              </h3>
              <p className="text-gray-300 text-sm">
                Allows institutions to schedule and manage buses, while
                passengers view and track these routes effortlessly.
              </p>
            </div>

            <div className="bg-black/40 border border-primary/30 rounded-2xl p-5">
              <h3 className="text-xl font-semibold text-accent mb-2">
                Real-Time Coordination
              </h3>
              <p className="text-gray-300 text-sm">
                Route previews, optimized paths, and live coordination help
                reduce confusion and unnecessary travel.
              </p>
            </div>

          </div>
        </section>

        {/* IMPACT SECTION */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-primary mb-4">
            Why UrbanRoute Matters
          </h2>

          <p className="text-gray-300 mb-4 max-w-3xl">
            Every day, countless cars carry empty seats while congestion and
            pollution continue to rise. UrbanRoute solves this by:
          </p>

          <ul className="list-disc ml-6 text-gray-300 space-y-2">
            <li>Reducing redundant trips through optimized carpooling</li>
            <li>Making institutional transport more organized and predictable</li>
            <li>Lowering carbon footprint through shared mobility</li>
            <li>Improving daily convenience with clear schedules and route visibility</li>
          </ul>
        </section>

        {/* FOOTNOTE / CREDIT */}
        <section className="bg-black/40 border border-primary/30 rounded-2xl p-6">
          <h2 className="text-xl font-bold text-accent mb-2">
            Built with Purpose
          </h2>
          <p className="text-gray-300 mb-2">
            UrbanRoute was developed as a hackathon project aimed at solving
            real-world mobility challenges using modern UI, smart algorithms,
            and a full-stack architecture.
          </p>
          <p className="text-gray-400 text-sm">
            Features like dashboards, OTP authentication, carpool matching, and
            automated bus scheduling are designed to be scalable and adaptable
            for educational institutes, corporate campuses, and urban communities.
          </p>
        </section>

      </div>
    </div>
  );
}

