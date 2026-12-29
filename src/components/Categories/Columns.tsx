"use client"


import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,

} from "../ui/dropdown-menu";
import { Button } from "../ui/button";
import { MoreHorizontal, SquarePen, Trash2 } from "lucide-react";
import { format } from "date-fns";
import type { ICategory } from "../../types/caregory";
import type Category from "../../page/Category";



// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.

interface Props {
  onEdit: (category: ICategory) => void;
  onDelete: (category: ICategory) => void;
}

// Use `accessor` for data columns and `display` for columns without one.

export const columns =({ onEdit, onDelete }: Props) : ColumnDef<Category>[] => [
  {
    accessorKey: "id",
    header: "ID",
  },
  {
    header: "Category Name",
    cell: ({ row }) => <div>{row.original.name}</div>
  },
  {
    header: "Created At",
    cell: ({ row }) => <div>{format(new Date(row.original.createdAt), "hh:mm a dd-MM-yyyy")}</div>
  },
  {
    header: "Actions",
    cell: ({ row }) => {
      
       return (
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<Button variant="ghost" className="h-8 w-8 p-0" />}
          >
            <span className="sr-only">Open menu</span>
            <MoreHorizontal className="h-4 w-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => onEdit(row.original)}><SquarePen />Edit</DropdownMenuItem>
              <DropdownMenuItem variant="destructive" onClick={()=> onDelete(row.original)}> 
                <Trash2 />
              Delete
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        )
      },
    
  }
   
  
]