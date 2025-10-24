import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const BarChart = () => {
  const data = {
    labels: ["A", "B"],
    datasets: [
      {
        label: "Progress",
        data: [75, 50], 
        backgroundColor: ["#3b82f6", "#f59e0b"], 
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: {
        min: 0,
        max: 100,
        ticks: {
          stepSize: 25,
        },
      },
    },
    maintainAspectRatio: false,
  };

  return (
    <div className="w-48 h-40">
      <Bar data={data} options={options} />
    </div>
  );
};

export default BarChart;
