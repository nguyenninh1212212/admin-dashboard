import { useMutation, useQuery } from "@tanstack/react-query";

/* ------------------------------
   useData — GET data
--------------------------------*/
interface UseDataProps {
  api: (id?: string | number) => Promise<any>;
  queryKey: string;
  id?: string | number;
}

export const useData = ({ api, queryKey, id }: UseDataProps) => {
  const { data, isLoading, error } = useQuery({
    queryKey: id ? [queryKey, id] : [queryKey],

    queryFn: () => api(id),

    gcTime: 5 * 60 * 1000,
  });

  if (error) console.error("Error fetching data:", error);

  return { data, isLoading, error };
};

/* ------------------------------
   usePostData — POST/PUT/DELETE
--------------------------------*/
interface UsePostProps<T> {
  api: (payload: T) => Promise<any>;
  queryKey: string;
  onSuccess?: (data: any) => void;
  onError?: (error: any) => void;
}

export const usePostData = <T,>({
  api,
  onSuccess,
  onError,
}: UsePostProps<T>) => {
  return useMutation({
    mutationFn: (payload: T) => api(payload),
    onSuccess,
    onError,
  });
};
