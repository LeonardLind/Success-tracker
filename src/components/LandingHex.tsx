import { motion } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router";
import mapImage from "../assets/map.png";

const LandingHex = () => {
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleClickHex = () => {
    setExpanded((prev) => !prev);
    if (expanded) setSelected(null);
  };

  const handleDiveDeeper = () => {
    if (!selected) return;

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
    <div className="relative flex items-center justify-center gap-20">
      {/* Left menu */}
      <motion.div
        className="text-blue-300 max-w-sm text-left select-none"
        initial={{ opacity: 0, x: -60 }}
        animate={{
          opacity: expanded ? 1 : 0,
          x: expanded ? 0 : -60,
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
          animate={{ opacity: expanded ? 1 : 0 }}
          transition={{ delay: 0.4, duration: 0.4 }}
        >
          {selected ? "Dive deeper" : "Select a topic"}
        </motion.button>
      </motion.div>

      {/* Center Hexagon */}
      <motion.div
        onClick={handleClickHex}
        className="relative w-[40rem] h-[40rem] cursor-pointer select-none"
        animate={{ scale: expanded ? 1.4 : 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
      >
        <div
          className="absolute inset-0 bg-blue-500"
          style={{
            clipPath:
              "polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)",
          }}
        />
        <motion.div
          className="absolute inset-[8px] overflow-hidden"
          style={{
            clipPath:
              "polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)",
            backgroundColor: expanded ? "transparent" : "#1a1a1a",
            backgroundImage: expanded ? `url(${mapImage})` : "none",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          animate={{ opacity: expanded ? 1 : 1 }}
          transition={{ duration: 0.4 }}
        />
        <motion.div
          className="absolute inset-0 flex items-center justify-center text-blue-400 font-bold text-lg select-none"
          animate={{ opacity: expanded ? 0 : 1 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="absolute top-[-5%] left-1/2 -translate-x-1/2 -translate-y-1/2">
            Extent
          </h1>
          <h1 className="absolute top-[25%] right-[-20%] -translate-y-1/2">
            Water resources
          </h1>
          <h1 className="absolute bottom-[25%] right-[-10%] translate-y-1/2">
            Pollution
          </h1>
          <h1 className="absolute bottom-[-5%] left-1/2 translate-x-[-50%] translate-y-1/2">
            State of communities
          </h1>
          <h1 className="absolute bottom-[25%] left-[-18%] translate-y-1/2">
            State of species
          </h1>
          <h1 className="absolute top-[25%] left-[-10%] -translate-y-1/2">
            Condition
          </h1>
        </motion.div>
      </motion.div>

      {/* Right Info Panel */}
      <motion.div
        className="text-blue-900 max-w-lg w-[28rem] h-[32rem] text-left bg-[#bfc8d1] p-8 rounded-2xl border border-blue-800/40 shadow-[0_0_25px_rgba(0,0,0,0.4)]"
        initial={{ opacity: 0, x: 80 }}
        animate={{
          opacity: expanded ? 1 : 0,
          x: expanded ? 0 : 80,
        }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
      >
        {selected === "Extent" && (
          <>
            <h1 className="text-3xl font-bold text-blue-800 mb-3">
              Extent Data Overview
            </h1>
            <p className="text-sm mb-6 text-blue-900/90 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin
              euismod turpis non elit egestas, ut ultrices sem lacinia. Sed
              egestas augue non leo viverra consequat.
            </p>

            <div className="mb-6">
              <label className="flex items-center gap-2 mb-2">
                <input type="checkbox" className="accent-blue-700" />
                Include vegetation zones
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-blue-700" />
                Show historical boundaries
              </label>
            </div>

            <div className="mb-6">
              <label className="block mb-1 text-sm font-semibold text-blue-800">
                View Detail Level
              </label>
              <select className="bg-[#e5e9ef] border border-blue-400 text-blue-800 rounded-md px-2 py-1 w-full">
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>

            <div className="bg-[#e0e5ec] border border-blue-300 rounded-md p-3 shadow-inner">
              <p className="text-sm text-blue-800/90">
                “Extent” data captures spatial coverage and temporal changes in
                vegetation or surface metrics.
              </p>
            </div>
          </>
        )}

        {selected === "Condition" && (
          <>
            <h1 className="text-3xl font-bold text-blue-800 mb-3">
              Condition Metrics
            </h1>
            <p className="text-sm mb-6 text-blue-900/90 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris
              vehicula lacus nec lorem aliquam convallis. Integer vel eros nec
              justo commodo accumsan.
            </p>

            <div className="mb-6">
              <label className="flex items-center gap-2 mb-2">
                <input type="radio" name="condition" className="accent-blue-700" />
                Canopy Coverage
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" name="condition" className="accent-blue-700" />
                Soil Quality
              </label>
            </div>

            <div className="bg-[#e0e5ec] border border-blue-300 rounded-md p-3 shadow-inner">
              <p className="text-sm text-blue-800/90">
                This panel highlights key indicators like canopy density, soil
                health, and vegetation regeneration potential.
              </p>
            </div>
          </>
        )}

        {!selected && (
          <div className="flex flex-col items-center justify-center h-full text-center text-blue-800/60 italic">
            Select a topic to view details
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default LandingHex;
