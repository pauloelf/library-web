import { Link } from '@tanstack/react-router'
import { Button } from '@/shared/ui/button'
import { cn } from '@/shared/utils/cn'

const features = [
  {
    title: 'Junte-se como leitor',
    description:
      'Navegue pela biblioteca, marque livros como lidos e crie sua lista de desejos pessoal para leituras futuras.',
    iconClass: 'pi pi-users',
  },
  {
    title: 'Publique como autor',
    description:
      'Compartilhe seu trabalho com a comunidade. Os autores podem publicar livros e gerenciar seu catálogo.',
    iconClass: 'pi pi-pencil',
  },
  {
    title: 'Acompanhe o progresso',
    description:
      'Acompanhe os livros que você leu e os que deseja ler em seu perfil personalizado.',
    iconClass: 'pi pi-chart-pie',
  },
  {
    title: 'Crie sua conta',
    description:
      'Cadastre-se gratuitamente para acessar todas as funcionalidades e começar sua jornada de leitura.',
    iconClass: 'pi pi-user',
  },
]

export function HeroSection() {
  return (
    <section className="flex-1 justify-start items-start gap-10 grid lg:grid-cols-[2fr_5fr] mx-auto px-4 py-6 md:py-10 container">
      <div className="space-y-2 max-lg:order-1 bg-muted/70 shadow p-4 border border-border rounded-sm">
        {features.map((feature) => (
          <div className="pb-2 last:border-0 border-b" key={feature.title}>
            <div className="flex items-center gap-2">
              <div className="flex justify-center items-center bg-primary/10 rounded-full size-10">
                <i className={cn('text-primary text-xl', feature.iconClass)} />
              </div>
              <h3 className="mb-2 font-semibold text-foreground text-lg">
                {feature.title}
              </h3>
            </div>
            <p className="ml-12 font-light text-muted-foreground text-base">
              {feature.description}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-col max-w-3xl">
        <h1 className="mb-6 font-bold text-primary text-4xl md:text-5xl lg:text-6xl capitalize text-balance tracking-tight">
          biblioteca digital pessoal
        </h1>
        <p className="mb-8 max-w-2xl text-muted-foreground text-lg md:text-xl text-pretty">
          Descubra novos livros, acompanhe seu progresso de leitura e
          compartilhe sua jornada literária com nossa comunidade de leitores e
          autores.
        </p>

        <div className="bg-card shadow p-8 border rounded-sm max-w-2xl text-center">
          <h2 className="mb-4 font-bold text-foreground text-2xl">
            Pronto para começar sua jornada de leitura?
          </h2>
          <p className="mb-6 text-muted-foreground">
            Junte-se a milhares de leitores e autores em nossa crescente
            comunidade.
          </p>
          <Link search={{ tab: 'register' }} to="/auth">
            <Button size="lg">Começar agora</Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
