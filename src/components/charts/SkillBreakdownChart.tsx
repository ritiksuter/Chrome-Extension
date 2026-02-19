import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

interface Props {
  matched: number;
  missing: number;
  partial: number;
}

const SkillBreakdownChart = ({ matched, missing, partial }: Props) => {
  const data = {
    labels: ["Matched", "Partial", "Missing"],
    datasets: [
      {
        label: "Skills",
        data: [matched, partial, missing],
        backgroundColor: ["#4CAF50", "#FFC107", "#F44336"]
      }
    ]
  };

  return (
    <div>
      <Bar data={data} />
    </div>
  );
};

export default SkillBreakdownChart;
