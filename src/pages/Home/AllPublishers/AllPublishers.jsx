import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../../hooks/useAxiosSecure";


const AllPublishers = () => {
  const {axiosSecure} = useAxiosSecure();

  const { data: publishers = [] } = useQuery({
    queryKey: ["publishers"],
    queryFn: async () => {
      const res = await axiosSecure.get("/publishers");
      return res.data;
    },
  });

  return (
    <div className="my-10 max-w-7xl mx-auto px-4">
      <h2 className="text-2xl font-bold mb-4">All Publishers</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {publishers.map((pub) => (
          <div key={pub._id} className="card bg-base-100 p-4 shadow">
            <img src={pub.logo} className="w-16 h-16 mx-auto" alt={pub.name} />
            <h3 className="text-center mt-2">{pub.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllPublishers;
