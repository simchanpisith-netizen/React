import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  
} from "../ui/alert-dialog"
import { Trash2Icon } from "lucide-react";
import { AlertDialogMedia } from "../ui/alert-dialog";
import type { ICategory } from "../../types/caregory";

interface Props {
    isDelete: boolean;
    setIsDelete: (isDelete: boolean) => void;
    category?: ICategory;
    confirmDelete: () => void;
}

const ConfirmDelete = ({ isDelete, setIsDelete, category, confirmDelete }: Props) => {
  return (
    <AlertDialog open={isDelete} onOpenChange={setIsDelete}>
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
            <Trash2Icon />
          </AlertDialogMedia>
          <AlertDialogTitle>Are you sure to delete {category?.name}?</AlertDialogTitle>
          <AlertDialogDescription>
            This will permanently delete this category.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel variant="outline">Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={() => confirmDelete()}>
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export default ConfirmDelete