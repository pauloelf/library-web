import { Link, useSearch } from '@tanstack/react-router'
import { Card, CardDescription, CardHeader, CardTitle } from '@/shared/ui/card'
import {
  Tabs,
  TabsContent,
  TabsContents,
  TabsList,
  TabsTrigger,
} from '@/shared/ui/tabs'
import { LoginForm } from './login-form'
import { RegisterForm } from './register-form'

export function TabsNavigation() {
  const { tab } = useSearch({ from: '/auth/' })

  return (
    <div className="flex flex-col gap-6 mx-auto px-4 py-12 w-full max-w-md">
      <Tabs value={tab || 'login'}>
        <TabsList className="**:cursor-pointer">
          <Link search={{ tab: 'login' }} to="/auth">
            <TabsTrigger value="login">Entrar</TabsTrigger>
          </Link>
          <Link replace search={{ tab: 'register' }} to="/auth">
            <TabsTrigger value="register">Criar conta</TabsTrigger>
          </Link>
        </TabsList>

        <Card className="shadow-none py-0">
          <TabsContents className="py-6">
            <TabsContent className="flex flex-col gap-6" value="login">
              <CardHeader className="text-center">
                <CardTitle className="bg-primary/10 rounded-sm font-[700] text-primary text-2xl">
                  Bem-vindo de volta
                </CardTitle>
                <CardDescription>Entre com sua conta</CardDescription>
              </CardHeader>
              <LoginForm />
            </TabsContent>

            <TabsContent className="flex flex-col gap-6" value="register">
              <CardHeader className="text-center">
                <CardTitle className="bg-primary/10 rounded-sm font-[700] text-primary text-2xl">
                  Crie uma conta
                </CardTitle>
                <CardDescription>Faça parte da comunidade</CardDescription>
              </CardHeader>
              <RegisterForm />
            </TabsContent>
          </TabsContents>
        </Card>
      </Tabs>
    </div>
  )
}
