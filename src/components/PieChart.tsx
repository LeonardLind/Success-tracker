import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

interface PieChartProps {
  green: number;
  red: number;
}

const PieChart: React.FC<PieChartProps> = ({ green, red }) => {
  const data = {
    labels: ["Green", "Red"],
    datasets: [
      {
        data: [green, red],
        backgroundColor: ["#22c55e", "#ef4444"], 
        borderColor: ["#16a34a", "#b91c1c"],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    plugins: {
      legend: { display: false },
    },
    maintainAspectRatio: false,
  };

  return (
    <div className="w-32 h-32">
      <Pie data={data} options={options} />
    </div>
  );
};

export default PieChart;
