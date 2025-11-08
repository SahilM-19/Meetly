import React from 'react'
import { useQuery } from '@tanstack/react-query';
import { getAuthUser } from '../lib/api';

const useAuthUser = () => {
  //tanstack query 
  const authUser= useQuery({
    queryKey: ["authUser"], 
    queryFn: getAuthUser,
    retry: false //to prevent infinite retries on failure
  }
  );

  return {isLoading: authUser.isLoading, authUser: authUser.data?.user};
};

export default useAuthUser
