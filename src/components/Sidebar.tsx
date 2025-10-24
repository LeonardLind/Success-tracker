import { useState } from "react";
import mapImage from "../assets/map.png";

const Sidebar = () => {
  const [selectedCell, setSelectedCell] = useState<number | null>(null);

  const gridCols = 3;
  const gridRows = 3;
  const totalCells = gridCols * gridRows;
  const gridCells = Array.from({ length: totalCells }, (_, i) => i + 1);

  const getBackgroundPosition = (cell: number) => {
    const row = Math.floor((cell - 1) / gridCols);
    const col = (cell - 1) % gridCols;

    const xPercent = (col / (gridCols - 1)) * 100;
    const yPercent = (row / (gridRows - 1)) * 100;

    return `${xPercent}% ${yPercent}%`;
  };

  return (
    <div className="flex flex-col h-full space-y-2">
      <div className="flex-1 border border-gray-600  p-2 relative overflow-hidden">
        <div className="relative w-full aspect-square">
          <img
            src={mapImage}
            alt="Map"
            className="w-full h-full object-cover rounded"
          />

          <div className="absolute inset-0 grid grid-cols-3 grid-rows-3">
            {gridCells.map((cell) => (
              <div
                key={cell}
                onClick={() => setSelectedCell(cell)}
                onMouseEnter={() => setSelectedCell(cell)}
                className={`border border-white/20 cursor-pointer transition
                  ${
                    selectedCell === cell
                      ? "bg-blue-500/40"
                      : "hover:bg-white/10"
                  }`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="h-1/3 border border-gray-600 p-2 bg-[#2f2d2d] flex flex-col items-center justify-center overflow-hidden">
        <h3 className="mb-2 font-medium">Zoomed View</h3>
        {selectedCell ? (
          <div
            className="w-40 h-40 rounded border border-gray-500"
            style={{
              backgroundImage: `url(${mapImage})`,
              backgroundRepeat: "no-repeat",
              backgroundSize: `${gridCols * 100}% ${gridRows * 100}%`,
              backgroundPosition: getBackgroundPosition(selectedCell),
            }}
          />
        ) : (
          <p className="text-gray-400 text-sm">Hover or click a grid section above</p>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
