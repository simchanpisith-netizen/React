import type { ProductSchema } from "../components/products/ProductForm";

export const fetchProduct = async (search?: string)=> {
      const res = await fetch(`http://localhost:3000/api/v1/products?search=${search}`);

      const data = await res.json()
      
      console.log("Data", data)
      return data;
};
export const createProduct = async (requestBody: ProductSchema)=> {
  const res = await fetch(`http://localhost:3000/api/v1/products`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(requestBody)
  });
  const data = await res.json();
  console.log("Created Product", data);
  return data;
}