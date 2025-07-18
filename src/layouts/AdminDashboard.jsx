import { Chart } from "react-google-charts";
import { NavLink } from "react-router";
import { useEffect, useState } from "react";
import useAxiosSecure from "../hooks/useAxiosSecure";


const AdminDashboard = () => {
  const { axiosSecure } = useAxiosSecure();
  const [articleData, setArticleData] = useState([]);

  useEffect(() => {
    const loadArticleStats = async () => {
      const res = await axiosSecure.get("/articles");
      setArticleData(res.data);
    };
    loadArticleStats();
  }, [axiosSecure]);

  // Dynamic Pie Chart Data - Articles per Publisher
  const pieData = [["Publisher", "Number of Articles"]];
  const publisherCounts = {};

  articleData.forEach((article) => {
    const pub = article.publisher || "Unknown";
    publisherCounts[pub] = (publisherCounts[pub] || 0) + 1;
  });

  for (let pub in publisherCounts) {
    pieData.push([pub, publisherCounts[pub]]);
  }

  const pieOptions = {
    title: "Article Distribution by Publisher",
    is3D: true,
  };

  // Static Bar Chart - Articles by Tag (fake static data)
  const barData = [
    ["Tag", "Articles"],
    ["Politics", 6],
    ["Sports", 3],
    ["Tech", 4],
    ["Health", 2],
    ["Entertainment", 5],
  ];

  const barOptions = {
    title: "Articles per Tag",
    legend: { position: "none" },
    hAxis: {
      title: "Number of Articles",
      minValue: 0,
    },
  };

  // Static Area Chart - Monthly Article Submissions (fake)
  const areaData = [
    ["Month", "Articles"],
    ["Jan", 4],
    ["Feb", 6],
    ["Mar", 5],
    ["Apr", 8],
    ["May", 3],
    ["Jun", 7],
  ];

  const areaOptions = {
    title: "Monthly Submissions",
    hAxis: { title: "Month" },
    vAxis: { title: "Articles" },
    legend: "none",
    areaOpacity: 0.4,
  };

  return (
    <div className="flex min-h-screen">
      {/* Main Content */}
      <main className="flex-1 p-6 overflow-auto">
        <h2 className="text-2xl font-bold mb-6">Dashboard Overview</h2>
        {/* Pie Chart */}
        <div className="mb-10">
          <Chart
            chartType="PieChart"
            width="100%"
            height="400px"
            data={pieData}
            options={pieOptions}
          />
        </div>

        {/* Bar Chart */}
        <div className="mb-10">
          <Chart
            chartType="BarChart"
            width="100%"
            height="400px"
            data={barData}
            options={barOptions}
          />
        </div>

        {/* Area Chart */}
        <div>
          <Chart
            chartType="AreaChart"
            width="100%"
            height="400px"
            data={areaData}
            options={areaOptions}
          />
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
