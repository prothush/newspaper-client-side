import React, { use } from 'react';
import { AuthContext } from '../Contexts/AuthContext/AuthProvider';
import useAxiosSecure from './useAxiosSecure';
import { useQuery } from '@tanstack/react-query';

const useUserRole = () => {

    const {user, loading}= use(AuthContext)
    const {axiosSecure}= useAxiosSecure()

    const {data: role="", isLoading: roleLoading} = useQuery({
        enabled: !!user?.email && !loading,
        queryKey: ["userRole", user?.email],
        queryFn: async()=>{
            const res= await axiosSecure.get(`/users/role?email=${user.email}`)
            return res.data?.role || "user"
        }
    })


    return {role, roleLoading}
};

export default useUserRole;