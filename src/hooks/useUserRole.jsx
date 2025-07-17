import { use } from 'react';
import { AuthContext } from '../Contexts/AuthContext/AuthProvider';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from './useAxiosSecure';

// const useUserRole = () => {
//   const { user, loading } = use(AuthContext);
//   const {axiosSecure} = useAxiosSecure();

//   const { data = {}, isLoading: roleLoading, refetch} = useQuery({
//     enabled: !!user?.email && !loading,
//     queryKey: ["userRole", user?.email],
//     queryFn: async () => {
//       const res = await axiosSecure.get(`/users/role?email=${user.email}`);
//       const userData = res.data;

//       // Check premium status
//       const now = new Date();
//       const premiumTaken = userData?.premiumTaken;
//       const isPremium = premiumTaken && new Date(premiumTaken) > now;

//       return {
//         role: userData.role || "user",
//         isPremium,
//       };
//     },
//   });

//   return {
//     role: data.role || "user",
//     isPremium: data.isPremium || false,
//     roleLoading,
//     refetch
//   };
// };

// export default useUserRole;
const useUserRole = () => {
  const { user, loading } = use(AuthContext);
  const { axiosSecure } = useAxiosSecure();

  const { data = { role: "user", isPremium: false }, isLoading: roleLoading, refetch } = useQuery({
    enabled: !!user && !!user.email && !loading,
    queryKey: ["userRole", user?.email],
    queryFn: async () => {
      if (!user?.email) return { role: "user", isPremium: false };

      const res = await axiosSecure.get(`/users/role?email=${user.email}`);
      const userData = res.data;

      const now = new Date();
      const premiumTaken = userData?.premiumTaken;
      const isPremium = premiumTaken && new Date(premiumTaken) > now;

      return {
        role: userData.role || "user",
        isPremium,
      };
    },
  });

  return {
    role: data.role,
    isPremium: data.isPremium,
    roleLoading,
    refetch,
  };
};
export default useUserRole;