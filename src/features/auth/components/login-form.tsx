import { useForm } from '@tanstack/react-form'
import { Link, useNavigate } from '@tanstack/react-router'
import { Button } from '@/shared/ui/button'
import { CardContent, CardFooter } from '@/shared/ui/card'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/shared/ui/field'
import { Input } from '@/shared/ui/input'
import { useLogin } from '../hooks/use-login'
import { loginInputSchema } from '../schemas/login-schema'

export function LoginForm() {
  const navigate = useNavigate()
  const login = useLogin()

  const fields = [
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
      password: '',
    },
    validators: {
      onSubmit: loginInputSchema,
    },
    onSubmit: async ({ value }) => {
      await login.mutateAsync(value)
      await navigate({ to: '/books' })
    },
  })

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault()
        e.stopPropagation()
        void form.handleSubmit()
      }}
    >
      <CardContent className="gap-6 grid">
        <FieldGroup className="gap-4">
          {fields.map((campo) => (
            <form.Field
              // biome-ignore lint/correctness/noChildrenProp: explanation
              children={(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid

                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor={`login-${field.name}`}>
                      {campo.label}
                    </FieldLabel>
                    <Input
                      aria-invalid={isInvalid}
                      id={`login-${field.name}`}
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
            {form.state.isSubmitting ? 'Entrando' : 'Entrar'}
          </Button>
        </Field>
        <p className="text-muted-foreground text-sm">
          Não tem um conta?{' '}
          <Link
            className="font-medium text-primary"
            search={{ tab: 'register' }}
            to="/auth"
          >
            <Button className="px-0" variant="link">
              Crie aqui
            </Button>
          </Link>
        </p>
      </CardFooter>
    </form>
  )
}
