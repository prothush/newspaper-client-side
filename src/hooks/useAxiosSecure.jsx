import axios from 'axios';
import React from 'react';

const axiosSecure= axios.create({
    baseURL: `http://localhost:3000`
})

const useAxiosSecure = () => {

    axios.interceptors.request.use(config=>{
        return config
    }, error=>{
        Promise.reject.error(error)
    })


    return {axiosSecure};
};

export default useAxiosSecure;