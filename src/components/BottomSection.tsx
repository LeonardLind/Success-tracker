import PieChart from "./PieChart";
import BarChart from "./BarChart";

const BottomSection = () => {
  return (
    <div className="grid grid-cols-3 gap-2 p-2">

      <div className="border border-black flex items-center justify-center">
        <PieChart green={75} red={25} />
      </div>

      <div className="border border-black flex items-center justify-center">
        <BarChart />
      </div>

      <div className="border border-black flex items-center justify-center">
        <PieChart green={75} red={25} />
      </div>
    </div>
  );
};

export default BottomSection;
