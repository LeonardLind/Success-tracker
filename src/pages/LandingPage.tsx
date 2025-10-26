import { motion } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router";
import mapImage from "../assets/map.png";
import LogoSVG from "../assets/hexagon.svg";

const LandingHex = () => {
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [location, setLocation] = useState<"Horto Alegria" | "Gaio">("Horto Alegria");
  const [transitioning, setTransitioning] = useState(false);
  const navigate = useNavigate();

  const handleClickHex = () => {
    if (transitioning) return; // prevent clicks during transition
    setExpanded((prev) => !prev);
    if (expanded) setSelected(null);
  };

  const handleDiveDeeper = () => {
    if (!selected) return;

    // Trigger zoom + fade transition
    setTransitioning(true);

    // Navigate after the animation finishes
    setTimeout(() => {
      switch (selected) {
        case "Extent":
          navigate("/dashboard");
          break;
        case "Condition":
          navigate("/condition");
          break;
        default:
          alert(`No page yet for ${selected}`);
      }
    }, 1200); // matches transition animation duration
  };

  // Location-based data for Extent
  const locationData = {
    "Horto Alegria": {
      area: "1,665",
      breakdown: [
        { name: "Rural Bare Ground", value: "7.95%" },
        { name: "Grass", value: "17.59%" },
        { name: "Medium Forest", value: "5.56%" },
        { name: "Forest", value: "23.38%" },
        { name: "Deep Forest", value: "45.52%" },
      ],
    },
    Gaio: {
      area: "778",
      breakdown: [
        { name: "Rural Bare Ground", value: "10.11%" },
        { name: "Grass", value: "14.80%" },
        { name: "Medium Forest", value: "29.11%" },
        { name: "Forest", value: "26.33%" },
        { name: "Deep Forest", value: "19.63%" },
      ],
    },
  };

  const topics = [
    "Extent",
    "Water resources",
    "Pollution",
    "State of communities",
    "State of species",
    "Condition",
  ];

  return (
    <div className="relative w-full min-h-screen overflow-hidden bg-[#1e1e1e] text-white">
      {/* === LOCATION SELECTOR === */}
      <div className="absolute top-8 left-10 z-30 flex items-center gap-4">
        <label htmlFor="location" className="text-blue-200 text-4xl font-semibold">
          Location:
        </label>
        <select
          id="location"
          value={location}
          onChange={(e) => setLocation(e.target.value as "Horto Alegria" | "Gaio")}
          className="text-blue-100 rounded-lg px-4 py-2 text-4xl cursor-pointer bg-[#2a2a2a] border border-blue-400"
        >
          <option value="Horto Alegria">Horto Alegria</option>
          <option value="Gaio">Gaio</option>
        </select>
      </div>

      {/* === FULLSCREEN LABEL LAYER === */}
      <motion.div
        className="absolute inset-0 pointer-events-none flex items-center justify-center"
        animate={{ opacity: expanded || transitioning ? 0 : 1 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        <div className="relative w-full h-full max-w-[90vw] max-h-[90vh]">
          <p className="absolute top-[10%] left-1/2 -translate-x-1/2 text-white text-xl font-semibold">
            Extent
          </p>
          <p className="absolute top-[30%] right-[24%] text-white text-xl">
            Water Resources
          </p>
          <p className="absolute bottom-[31%] right-[28%] text-white text-xl">
            Pollution
          </p>
          <p className="absolute bottom-[10%] left-1/2 -translate-x-1/2 text-white text-xl">
            State of Communities
          </p>
          <p className="absolute bottom-[31%] left-[25%] text-white text-xl">
            State of Species
          </p>
          <p className="absolute top-[30%] left-[28%] text-white text-xl">
            Condition
          </p>

          <h1 className="absolute top-[45%] left-[10%] -translate-y-1/2 text-green-400 text-4xl font-semibold">
            State of Nature
          </h1>
          <h1 className="absolute top-[45%] right-[2%] -translate-y-1/2 text-green-400 text-4xl font-semibold">
            Pressure /impact drivers
          </h1>
        </div>
      </motion.div>

      {/* === LEFT MENU === */}
      <motion.div
        className="absolute left-[10%] top-1/2 -translate-y-1/2 text-blue-300 max-w-sm text-left select-none z-10"
        initial={{ opacity: 0, x: -60 }}
        animate={{
          opacity: expanded && !transitioning ? 1 : 0,
          x: expanded && !transitioning ? 0 : -60,
        }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
      >
        <div className="space-y-3 text-2xl mb-6">
          {topics.map((topic) => (
            <p
              key={topic}
              onClick={() => setSelected(topic)}
              className={`cursor-pointer transition-colors ${
                selected === topic
                  ? "text-blue-400 font-semibold"
                  : "text-blue-200 hover:text-blue-300"
              }`}
            >
              {topic}
            </p>
          ))}
        </div>

        <motion.button
          onClick={handleDiveDeeper}
          disabled={!selected}
          className={`font-semibold px-5 py-4 rounded-md shadow-lg border transition-all ${
            selected
              ? "bg-blue-600 hover:bg-blue-500 text-white border-blue-300 cursor-pointer"
              : "bg-gray-600 text-gray-300 border-gray-500 cursor-not-allowed"
          }`}
          initial={{ opacity: 0 }}
          animate={{ opacity: expanded && !transitioning ? 1 : 0 }}
          transition={{ delay: 0.4, duration: 0.4 }}
        >
          {selected ? "Dive deeper" : "Select a topic"}
        </motion.button>
      </motion.div>

      {/* === CENTER HEXAGON === */}
      <motion.div
        onClick={handleClickHex}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer select-none w-[40rem] h-[40rem] z-20"
        animate={{
          scale: transitioning ? 4 : expanded ? 1.3 : 1,
          opacity: transitioning ? 0 : 1,
        }}
        transition={{
          duration: transitioning ? 1.2 : 0.5,
          ease: "easeInOut",
        }}
      >
        <img src={LogoSVG} alt="hexagon" className="w-full h-full" />

        <motion.div
          className="absolute inset-[8px] overflow-hidden rounded-xl"
          style={{
            backgroundImage: expanded ? `url(${mapImage})` : "none",
            backgroundSize: "cover",
            backgroundPosition: "center",
            clipPath:
              "polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)",
          }}
          animate={{ opacity: expanded ? 1 : 0 }}
          transition={{ duration: 0.6 }}
        />
      </motion.div>

      {/* === RIGHT INFO PANEL === */}
      <motion.div
        className="absolute right-[4%] top-1/2 -translate-y-1/2 text-blue-100 max-w-lg w-[36rem] h-[40rem] text-left 
             bg-[#2b2b2b] p-8 rounded-2xl border border-blue-500/40 
             shadow-[0_0_40px_rgba(0,153,255,0.3)] z-10 flex flex-col justify-between overflow-hidden"
        initial={{ opacity: 0, x: 80 }}
        animate={{
          opacity: expanded && !transitioning ? 1 : 0,
          x: expanded && !transitioning ? 0 : 80,
        }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
      >
        {!selected && (
          <div className="flex flex-col items-center justify-center h-full text-center text-blue-300/70 italic">
            Select a topic to view details
          </div>
        )}

        {/* === EXTENT PANEL === */}
        {selected === "Extent" && (
          <div className="flex flex-col justify-between h-full">
            <div>
              <h1 className="text-3xl font-extrabold text-blue-300 mb-4 tracking-wide">
                Extent Data Overview – {location}
              </h1>
              <p className="text-sm mb-6 text-blue-200/90 leading-relaxed">
                Total coverage and spatial data for the active mine and surrounding
                landscape. Provides insights into land occupation, vegetation distribution,
                and terrain composition.
              </p>

              <div className="bg-[#1f1f1f] border border-blue-600/40 rounded-lg p-4 mb-6 shadow-inner">
                <h2 className="text-lg font-semibold text-blue-300 mb-2">
                  Total Land Area
                </h2>
                <p className="text-4xl font-bold text-blue-400">
                  {locationData[location].area}
                  <span className="text-base font-light text-blue-200/80 ml-1">
                    hectares
                  </span>
                </p>
              </div>

              <div className="bg-[#1f1f1f] border border-blue-600/40 rounded-lg p-4 shadow-inner">
                <h2 className="text-lg font-semibold text-blue-300 mb-3">
                  Land Use Distribution
                </h2>

                <div className="grid grid-cols-2 gap-y-2 text-blue-100 text-sm">
                  {locationData[location].breakdown.map((item) => (
                    <div
                      key={item.name}
                      className="flex justify-between border-b border-blue-900/40 pb-1"
                    >
                      <span>{item.name}</span>
                      <span className="font-medium text-blue-400">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 bg-[#1a1a1a] border border-blue-700/30 rounded-lg p-4 shadow-inner flex items-center justify-between">
              <div>
                <p className="text-xs text-blue-400/80">
                  Updated: <span className="text-blue-300">2025-10-24</span>
                </p>
                <p className="text-xs italic text-blue-400/70">
                  Data verified by remote sensing imagery.
                </p>
              </div>
              <div className="flex gap-2">
                <span className="text-green-400 text-xl">⬤</span>
                <span className="text-blue-400 text-xl">⬤</span>
                <span className="text-red-400 text-xl">⬤</span>
              </div>
            </div>
          </div>
        )}

        {/* === CONDITION PANEL === */}
        {selected === "Condition" && (
          <div className="flex flex-col justify-between h-full">
            <div>
              <h1 className="text-3xl font-extrabold text-blue-300 mb-4 tracking-wide">
                Condition Metrics
              </h1>

              <div className="bg-[#1f1f1f] border border-blue-600/40 rounded-lg p-4 mb-6 shadow-inner">
                <h2 className="text-lg font-semibold text-blue-300 mb-2">
                  Land Disturbed vs. Rehabilitated
                </h2>
                <p className="text-4xl font-bold text-green-400 mb-1">5.36%</p>
                <p className="text-sm text-green-300 font-semibold mb-1">
                  IMPROVEMENT (2020–2025)
                </p>
                <p className="text-sm text-blue-200">Threshold = 30%</p>
              </div>

              <div className="bg-[#1f1f1f] border border-blue-600/40 rounded-lg p-4 mb-6 shadow-inner">
                <p className="text-sm text-blue-100/90 leading-relaxed">
                  The analysis is based on the difference between two NDVI condition
                  assessments, considering only points where the difference exceeds
                  30% of the total variation.
                </p>

                <div className="flex justify-between mt-4 text-sm font-semibold">
                  <span className="text-green-400">🟩 Green = Improvement</span>
                  <span className="text-red-400">🟥 Red = Degradation</span>
                </div>
              </div>
            </div>

            <div className="bg-[#1a1a1a] border border-blue-700/30 rounded-lg p-4 shadow-inner">
              <h2 className="text-lg font-semibold text-blue-300 mb-3">
                Change Detection
              </h2>

              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="changeDetection" className="accent-blue-500" />
                  <span className="text-blue-100">True Color – Real imagery</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="changeDetection" className="accent-blue-500" />
                  <span className="text-blue-100">NDVI – Forest condition</span>
                </label>
              </div>

              <div className="mt-4 flex justify-end text-xs text-blue-300/70 italic">
                Satellite comparison interval: 2020 → 2025
              </div>
            </div>
          </div>
        )}
      </motion.div>

    </div>
  );
};

export default LandingHex;
