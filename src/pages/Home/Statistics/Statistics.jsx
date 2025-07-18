import CountUp from "react-countup";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const Statistics = () => {
  const {axiosSecure}= useAxiosSecure();

  const { data: stats = {} } = useQuery({
    queryKey: ["statistics"],
    queryFn: async () => {
      const res = await axiosSecure.get("/stats/users");
      return res.data;
    }
  });

  return (
    <div className="my-10 max-w-7xl mx-auto px-4">
      <h2 className="text-2xl font-bold mb-4">Platform Statistics</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
        <div className="stat bg-base-200 p-6 rounded">
          <p className="text-xl font-bold">Total Users</p>
          <CountUp end={stats.totalUsers || 0} duration={10} className="text-3xl" />
        </div>
        <div className="stat bg-base-200 p-6 rounded">
          <p className="text-xl font-bold">Normal Users</p>
          <CountUp end={stats.normalUsers || 0} duration={10} className="text-3xl" />
        </div>
        <div className="stat bg-base-200 p-6 rounded">
          <p className="text-xl font-bold">Premium Users</p>
          <CountUp end={stats.premiumUsers || 0} duration={10} className="text-3xl" />
        </div>
      </div>
    </div>
  );
};

export default Statistics;
