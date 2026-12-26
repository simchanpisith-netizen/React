import { useMutation, useQueryClient } from "@tanstack/react-query"
import { createProduct } from "../services/product.service"



export const useCreateProduct = () => {
  const queryClient = useQueryClient();

  return useMutation ({
    mutationFn: createProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] })
    },
    onError:(error: any) => {
      console.log("Error to create product", error)
    }
})
}
