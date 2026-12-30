"use client"

import { useForm } from "@tanstack/react-form"
import { toast } from "sonner"
import * as z from "zod"

import { Button } from "@/components/ui/button"

import {
  Field,
  
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog"
import { useCreateCategory, useUpdateCategory } from "../../hooks/useCategoryQuery"
import type { ICategory } from "../../types/caregory"
import { use, useEffect } from "react"

const formSchema = z.object({
  name: z
    .string()
    .min(3, "Category name must be at least 3 characters.")
    
    .regex(
      /^[a-zA-Z0-9_]+$/,
      "Category name can only contain letters, numbers, and underscores."
    ),
})

interface Props  {
  open : boolean;
  setOpen : (open: boolean) => void;
  category?: ICategory;
}

export function CategoryForm({ open, setOpen, category }: Props) {

    

    const {mutate: createCategoryMutation} = useCreateCategory();
    const { mutate: updateCategoryMutation } = useUpdateCategory();


    const form = useForm({
    defaultValues: {
      name: category?.name || "",
    },
    validators: {
      onSubmit: formSchema,
    },
    onSubmit: async ({ value }) => {
      console.log("Form submitted:", value)

      if (category) {
        updateCategoryMutation({id: category.id, request: value}, {
          onSuccess: () => {
            toast.success("Category updated successfully")
            setOpen(false)
            form.reset()
          }
        })
      }else {
        createCategoryMutation(value,{
        onSuccess: () => {
          toast.success("Category created successfully")
          setOpen(false)
          form.reset()
          
        }
      })
      }
      
      
      
    },
    
  })

  useEffect(() => {
  if (open) {
    form.reset({
      name: category?.name ?? "",
    });
  }
  }, [category?.id, category?.name, open]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <form>
        
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>{category ? 'Edit':'Create'} Category</DialogTitle>
            <DialogDescription>
              Enter category information.
            </DialogDescription>
          </DialogHeader>
            <form
          id="category-form"
          onSubmit={(e) => {
            e.preventDefault()
            form.handleSubmit()
          }}
        >
          <FieldGroup>
            <form.Field
              name="name"
              children={(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid
                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor="form-tanstack-input-username">
                      
                    </FieldLabel>
                    <Input
                      id="form-tanstack-input-username"
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      aria-invalid={isInvalid}
                      placeholder="Enter category name"
                      
                    />
                    
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                )
              }}
            />
          </FieldGroup>
        </form>

        
          <DialogFooter>
            <DialogClose render={<Button variant="outline">Cancel</Button>} />
            <Button type="submit" form="category-form">
              {category ? 'Save':'Create'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>


       
  
  )
}
