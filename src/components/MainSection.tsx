

const Main = () => {
  return (
    <main className="relative w-full h-full p-10 text-gray-200 bg-[#2f2d2d] overflow-y-auto">
      {/* Page Title */}
      <h1 className="absolute left-10 top-10 text-5xl font-bold text-blue-400 select-none">
        Extent
      </h1>

      {/* Content wrapper */}
      <div className="flex flex-col items-center justify-start h-full pt-24 space-y-10">

        {/* Overview */}
        <article className="border border-gray-600 rounded-xl p-6 w-full max-w-2xl bg-[#3b3939]">
          <section>
            <h2 className="text-xl font-semibold mb-3 text-center">Overview</h2>
            <ul className="list-disc pl-6 space-y-1 text-center list-inside">
              <li>
                Tracks <strong>area, volume, biomass</strong>, and{" "}
                <strong>biovolume</strong>.
              </li>
              <li>
                Focus: monitor <strong>losses & gains</strong> over time.
              </li>
              <li>
                Core to <strong>NPI</strong> and <strong>TNFD</strong> frameworks.
              </li>
            </ul>
          </section>
        </article>

        {/* Key Results */}
        <article className="border border-gray-600 rounded-xl p-6 w-full max-w-2xl bg-[#3b3939] shadow-sm hover:shadow-md transition">
          <section>
            <h2 className="text-xl font-semibold mb-3 text-center">Key Results</h2>
            <ul className="list-disc pl-6 space-y-1 text-center list-inside">
              <li>
                <strong>23.2%</strong> revegetated & mining (2025)
              </li>
              <li>
                <strong>94.7%</strong> intact & restoration area (2025)
              </li>
              <li>
                <strong>76% → 97%</strong> increase in intact area (2020–2025)
              </li>
              <li>
                <strong>2.95M m²</strong> scanned via LiDAR (TLS)
              </li>
            </ul>
          </section>
        </article>

        {/* Biovolume & Biomass */}
        <article className="border border-gray-600 rounded-xl p-6 w-full max-w-2xl bg-[#3b3939] shadow-sm hover:shadow-md transition">
          <section>
            <h2 className="text-xl font-semibold mb-3 text-center">
              Biovolume & Biomass
            </h2>
            <ul className="list-disc pl-6 space-y-1 text-center list-inside">
              <li>
                ~<strong>8M</strong> LiDAR points captured
              </li>
              <li>
                <strong>319 m³</strong> peak biovolume
              </li>
              <li>
                <strong>153 m³</strong> minimum site volume
              </li>
              <li>
                <strong>25×25 cm</strong> voxel segmentation
              </li>
            </ul>
          </section>
        </article>

        {/* Accuracy & Methodology */}
        <article className="border border-gray-600 rounded-xl p-6 w-full max-w-2xl bg-[#3b3939] shadow-sm hover:shadow-md transition">
          <section>
            <h2 className="text-xl font-semibold mb-3 text-center">
              Accuracy & Methodology
            </h2>
            <ul className="list-disc pl-6 space-y-1 text-center list-inside">
              <li>
                AI workflow: <strong>TreeSeg</strong> + LiDAR
              </li>
              <li>
                Accuracy ≤ <strong>0.8</strong> accredited, up to ≤{" "}
                <strong>0.9</strong>
              </li>
              <li>
                Paired datasets: <strong>degraded vs intact</strong>
              </li>
              <li>
                Measures: <strong>DBH</strong> & <strong>biovolume</strong>
              </li>
            </ul>
          </section>
        </article>

        {/* Reporting Alignment */}
        <article className="border border-gray-600 rounded-xl p-6 w-full max-w-2xl bg-[#3b3939] shadow-sm hover:shadow-md transition">
          <section>
            <h2 className="text-xl font-semibold mb-3 text-center">
              Reporting Alignment
            </h2>
            <ul className="list-disc pl-6 space-y-1 text-center list-inside">
              <li>
                <strong>NPI</strong> — ecosystem integrity & resilience
              </li>
              <li>
                <strong>TNFD</strong> — deforestation & recovery metrics
              </li>
              <li>
                <strong>GRI 304</strong> — biodiversity disclosure
              </li>
              <li>
                Targets: <strong>No Net Loss 2030</strong>,{" "}
                <strong>Full Recovery 2050</strong>
              </li>
            </ul>
          </section>
        </article>
      </div>
    </main>
  );
};

export default Main;
