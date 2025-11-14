import Header from '@/components/header'
import Footer from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import Link from 'next/link'
import { Zap, Target, Heart, Users } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-b from-primary/10 to-background p-6 md:p-10">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h1 className="text-5xl font-bold text-foreground mb-4">Sobre a EUROTREINO</h1>
            <p className="text-xl text-muted-foreground">
              Impulsionando transformações através de fitness, inovação e comunidade
            </p>
          </div>
        </section>

        {/* Mission, Vision, Values */}
        <section className="p-6 md:p-10">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              <Card className="border-primary/20">
                <CardContent className="p-8 text-center">
                  <Target className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-foreground mb-3">Nossa Missão</h3>
                  <p className="text-muted-foreground">
                    Tornar o fitness acessível, personalizado e transformador para todos, através de tecnologia inovadora e comunidade engajada.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-primary/20">
                <CardContent className="p-8 text-center">
                  <Zap className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-foreground mb-3">Nossa Visão</h3>
                  <p className="text-muted-foreground">
                    Ser a marca número um em fitness e bem-estar para atletas e entusiastas que buscam excelência e resultados reais.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-primary/20">
                <CardContent className="p-8 text-center">
                  <Heart className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-foreground mb-3">Nossos Valores</h3>
                  <p className="text-muted-foreground">
                    Qualidade, inovação, integridade e paixão pelo fitness. Acreditamos em resultados comprovados e comunidade autêntica.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* History */}
            <Card className="border-primary/20 mb-12">
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold text-foreground mb-4">Nossa História</h2>
                <p className="text-muted-foreground mb-4">
                  A EUROTREINO foi fundada com uma missão simples: democratizar o acesso a treinamento de qualidade e nutrição personalizada. Começamos como um pequeno projeto de paixão por fitness e evoluímos para uma comunidade global de entusiastas.
                </p>
                <p className="text-muted-foreground mb-4">
                  Hoje, com tecnologia de IA de ponta, oferecemos treinos e dietas personalizados, um e-commerce de vestuário premium, e uma comunidade supportiva de atletas em todo o mundo.
                </p>
                <p className="text-muted-foreground">
                  Cada dia, trabalhamos para superar expectativas, inovar continuamente e inspirar milhares de pessoas a alcançarem seu melhor potencial físico e mental.
                </p>
              </CardContent>
            </Card>

            {/* Team Values */}
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="border-primary/20">
                <CardContent className="p-8">
                  <Users className="h-8 w-8 text-primary mb-3" />
                  <h3 className="text-lg font-bold text-foreground mb-2">Comunidade em Primeiro Lugar</h3>
                  <p className="text-muted-foreground text-sm">
                    Valorizamos a conexão humana, o suporte mútuo e a celebração coletiva de vitórias grandes e pequenas.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-primary/20">
                <CardContent className="p-8">
                  <Zap className="h-8 w-8 text-primary mb-3" />
                  <h3 className="text-lg font-bold text-foreground mb-2">Inovação Constante</h3>
                  <p className="text-muted-foreground text-sm">
                    Investimos em IA, tecnologia e pesquisa para oferecer as melhores soluções de fitness disponíveis.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-primary/10 p-6 md:p-10">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">Junte-se à Comunidade EUROTREINO</h2>
            <p className="text-muted-foreground mb-6">
              Comece sua jornada de transformação hoje com treinos de IA, dietas personalizadas e comunidade de suporte.
            </p>
            <Link href="/shop">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 px-8">
                Explorar Produtos
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
