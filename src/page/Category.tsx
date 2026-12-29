import { useState } from "react";
import { CategoryForm } from "../components/Categories/CategoryForm";
import { columns, } from "../components/Categories/Columns"
import { DataTable } from "../components/data-table"

import { useCategoryQuery, useDeleteCategory } from "../hooks/useCategoryQuery";
import { Button } from "../components/ui/button";
import type { ICategory } from "../types/caregory";
import { toast } from "sonner";


import { Spinner } from "../components/ui/spinner";
import ConfirmDelete from "../components/Categories/ConfirmDelete";




const Category = () => {

  const {data,isLoading} = useCategoryQuery();

  const{mutate: deleteCategoryMutate} = useDeleteCategory();
  
  
  const [category, setCategory] = useState<ICategory | undefined>(undefined);
  const [isDelete, setIsDelete] = useState(false);

  const [isOpen, setOpen] = useState(false);

    // Loading Spinner
  if (isLoading) {
    return (
      <div className="flex items-center justify-center">
        <Spinner className="size-8" />
      </div>
    );
  }
  

  const onDelete = (category: ICategory) => {
    setCategory(category);
    setIsDelete(true);
    
    console.log("category", category)
  }

  const confirmDelete = () => {
    deleteCategoryMutate({id: category?.id},{
      onSuccess: ()=> {
        toast.success("Category Deleted successfully")
        setIsDelete(false);
      }
    })
  }

  const handleEdit = (category: ICategory) => {
    console.log("category", category)
    setCategory(category);
    setOpen(true);
  }

  const handleClose = (open : boolean) => {
    setCategory(undefined);
    setOpen(open);
  }
  
  
  return (
    <div>
      <div className="mb-4 mr-4 flex justify-end">
        <Button onClick={() => setOpen(true)} >Create Category</Button>
      </div>
      

      <DataTable columns={columns({ onEdit: handleEdit,onDelete})} 
      data={data?.data || []} />
      <CategoryForm open={isOpen} setOpen={handleClose} category={category} />

      <ConfirmDelete isDelete={isDelete} setIsDelete={setIsDelete} category={category} confirmDelete={confirmDelete} />


    </div>
  )
}

export default Category