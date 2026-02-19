import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

interface Props {
  score: number;
}

const MatchScoreChart = ({ score }: Props) => {
  const data = {
    labels: ["Matched", "Remaining"],
    datasets: [
      {
        data: [score, 100 - score],
        backgroundColor: ["#4CAF50", "#E0E0E0"],
        borderWidth: 0
      }
    ]
  };

  return (
    <div style={{ width: "160px", margin: "0 auto" }}>
      <Doughnut data={data} />
      <p style={{ textAlign: "center", marginTop: "6px" }}>
        <b>{score}% Match</b>
      </p>
    </div>
  );
};

export default MatchScoreChart;
