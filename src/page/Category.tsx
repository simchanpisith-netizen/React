import { useState } from "react";
import { CategoryForm } from "../components/Categories/CategoryForm";
import { columns, } from "../components/Categories/Columns"
import { DataTable } from "../components/data-table"

import { useCategoryQuery } from "../hooks/useCategoryQuery";
import { Button } from "../components/ui/button";
import type { ICategory } from "../types/caregory";

const Category = () => {

  const {data,isLoading} = useCategoryQuery();
  
  console.log("Category Data", data)
  const [category, setCategory] = useState<ICategory | undefined>(undefined);

  const handleEdit = (category: ICategory) => {
    console.log("category", category)
    setCategory(category);
    setOpen(true);
  }

  const handleClose = (open : boolean) => {
    setCategory(undefined);
    setOpen(open);
  }
  
  const [isOpen, setOpen] = useState(false);
  return (
    <div>
      <div className="mb-4">
        <Button onClick={() => setOpen(true)} >Create Category</Button>
      </div>
      

      <DataTable columns={columns({ onEdit: handleEdit })} data={data?.data || []} />
      <CategoryForm open={isOpen} setOpen={handleClose} category={category} />
    </div>
  )
}

export default Category