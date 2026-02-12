/** biome-ignore-all lint/correctness/noChildrenProp: explanation */
import { useForm } from '@tanstack/react-form'
import { Link, useNavigate } from '@tanstack/react-router'
import type { RoleSchema } from '@/features/account/schemas/role-schema'
import { Button } from '@/shared/ui/button'
import { CardContent, CardFooter } from '@/shared/ui/card'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/shared/ui/field'
import { Input } from '@/shared/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select'
import { useRegister } from '../hooks/use-register'
import { registerInputSchema } from '../schemas/register-schema'

export function RegisterForm() {
  const navigate = useNavigate()
  const register = useRegister()

  const fields = [
    {
      name: 'name',
      label: 'Nome',
      placeholder: 'Seu nome',
      type: 'text',
    },
    {
      name: 'email',
      label: 'Email',
      placeholder: 'you@example.com',
      type: 'email',
    },
    {
      name: 'password',
      label: 'Senha',
      placeholder: 'Escreva sua senha',
      type: 'password',
    },
  ] as const

  const form = useForm({
    defaultValues: {
      email: '',
      name: '',
      password: '',
      role: 'USER' as RoleSchema,
    },
    validators: {
      onSubmit: registerInputSchema,
    },
    onSubmit: async ({ value }) => {
      const result = await register.mutateAsync(value)

      if (result.token) {
        await navigate({ to: '/books' })
        return
      }
    },
  })

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault()
        form.handleSubmit()
      }}
    >
      <CardContent className="gap-6 grid">
        <FieldGroup className="gap-4">
          {fields.map((campo) => (
            <form.Field
              children={(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid

                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor={`register-${field.name}`}>
                      {campo.label}
                    </FieldLabel>
                    <Input
                      aria-invalid={isInvalid}
                      id={`register-${field.name}`}
                      name={field.name}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      placeholder={campo.placeholder}
                      type={campo.type}
                      value={field.state.value}
                    />
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                )
              }}
              key={campo.name}
              name={campo.name}
            />
          ))}
          <form.Field
            children={(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid

              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={`register-${field.name}`}>
                    Entrar como
                  </FieldLabel>
                  <Select
                    name={field.name}
                    onValueChange={(role: RoleSchema) =>
                      field.handleChange(role)
                    }
                    value={field.state.value}
                  >
                    <SelectTrigger
                      aria-invalid={isInvalid}
                      id={`register-${field.name}`}
                    >
                      <SelectValue placeholder="USER" />
                    </SelectTrigger>
                    <SelectContent position="item-aligned">
                      <SelectItem value="USER">
                        <i className="text-sm pi pi-user" /> Leitor - Procure e
                        explore livros
                      </SelectItem>
                      <SelectItem value="AUTHOR">
                        <i className="text-sm pi pi-pencil" /> Escritor -
                        Publique seus livros
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
              )
            }}
            name="role"
          />
        </FieldGroup>
      </CardContent>
      <CardFooter className="flex-col space-y-2">
        <Field orientation="horizontal">
          <Button
            className="w-full"
            disabled={form.state.isSubmitting}
            size="lg"
            type="submit"
          >
            {form.state.isSubmitting ? 'Criando conta...' : ' Criar conta'}
          </Button>
        </Field>
        <p className="text-muted-foreground text-sm">
          Já tem uma conta?{' '}
          <Link
            className="font-medium text-primary"
            search={{ tab: 'login' }}
            to="/auth"
          >
            <Button className="px-0" variant="link">
              Entre aqui
            </Button>
          </Link>
        </p>
      </CardFooter>
    </form>
  )
}
