import { useForm } from '@tanstack/react-form'
import { Button } from '@/shared/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/shared/ui/dialog'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/shared/ui/field'
import { Input } from '@/shared/ui/input'
import { useAddBook } from '../hooks/use-add-book'
import { useListMyBooks } from '../hooks/use-books'
import { addBookInputSchema } from '../schemas/add-book-schema'

type DialogAddBookProps = {
  setIsDialogOpen: (value: boolean) => void
  isDialogOpen: boolean
  authorId: string
}

export function DialogAddBook({
  isDialogOpen,
  setIsDialogOpen,
  authorId,
}: DialogAddBookProps) {
  const { data, isLoading } = useListMyBooks(authorId)
  const addBook = useAddBook()

  const form = useForm({
    defaultValues: {
      title: '',
    },
    validators: {
      onSubmit: addBookInputSchema,
    },
    onSubmit: async ({ value }) => {
      const result = await addBook.mutateAsync(value)

      if (result.id) {
        setIsDialogOpen(false)
        return
      }
    },
  })

  if (isLoading) return
  if (!data || data.data.length === 0) return

  const books = data.data

  return (
    <Dialog
      onOpenChange={(e) => {
        form.reset()
        setIsDialogOpen(e)
      }}
      open={isDialogOpen}
    >
      <DialogTrigger asChild>
        <Button
          className="bg-primary hover:bg-primary/90 text-primary-foreground"
          disabled={(books?.length || 0) >= 10}
        >
          <i className="text-base pi pi-plus" />
          Adicionar
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="font-semibold">
            Adicionar novo livro
          </DialogTitle>
          <DialogDescription>
            Você publicou {books?.length}/10 livros.
          </DialogDescription>
        </DialogHeader>
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault()
            form.handleSubmit()
          }}
        >
          <FieldGroup className="gap-4">
            <form.Field
              // biome-ignore lint/correctness/noChildrenProp: explanation
              children={(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid

                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor="title">Titulo do livro</FieldLabel>
                    <Input
                      aria-invalid={isInvalid}
                      id="title"
                      name={field.name}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      placeholder="Escreva o titulo do livro"
                      type="text"
                      value={field.state.value}
                    />
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                )
              }}
              key="title"
              name="title"
            />
          </FieldGroup>
          <DialogFooter>
            <Button
              onClick={() => setIsDialogOpen(false)}
              type="button"
              variant="outline"
            >
              Cancelar
            </Button>
            <Button
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
              disabled={form.state.isSubmitting}
              size="lg"
              type="submit"
            >
              {form.state.isSubmitting
                ? ' Publicando livro...'
                : '  Publicar livro'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
