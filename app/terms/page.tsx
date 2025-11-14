import Header from '@/components/header'
import Footer from '@/components/footer'
import { Card, CardContent } from '@/components/ui/card'

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 p-6 md:p-10">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-foreground mb-8">Termos de Uso</h1>

          <Card className="border-primary/20">
            <CardContent className="p-8 space-y-6 text-muted-foreground">
              <section>
                <h2 className="text-xl font-bold text-foreground mb-3">1. Aceitação dos Termos</h2>
                <p>
                  Ao acessar e utilizar o site EUROTREINO, você concorda em cumprir estes termos e condições. Se você não concordar com qualquer parte destes termos, não utilize o site.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-foreground mb-3">2. Licença de Uso</h2>
                <p>
                  Concedemos a você uma licença limitada, revogável e não-exclusiva para acessar e usar o site exclusivamente para fins pessoais e não comerciais.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-foreground mb-3">3. Direitos Autorais</h2>
                <p>
                  Todo o conteúdo no site, incluindo textos, gráficos, logos e imagens, é propriedade da EUROTREINO ou de seus fornecedores de conteúdo e é protegido por leis internacionais de direitos autorais.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-foreground mb-3">4. Produtos e Serviços</h2>
                <p>
                  EUROTREINO fornece produtos de vestuário fitness, treinos IA personalizados e dietas personalizadas. Todos os produtos estão sujeitos à disponibilidade. Reservamos o direito de recusar qualquer pedido.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-foreground mb-3">5. Preços e Disponibilidade</h2>
                <p>
                  Os preços estão sujeitos a mudanças sem aviso prévio. Reservamos o direito de limitar quantidades. Os preços mostrados no site são válidos apenas para compras pelo site.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-foreground mb-3">6. Pagamentos</h2>
                <p>
                  Os pagamentos são processados de forma segura através de Stripe. Você é responsável por fornecer informações de pagamento precisas e atualizadas.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-foreground mb-3">7. Limitação de Responsabilidade</h2>
                <p>
                  EUROTREINO não será responsável por danos indiretos, incidentais, especiais ou consequentes resultantes do uso ou impossibilidade de usar o site ou serviços.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-foreground mb-3">8. Modificações</h2>
                <p>
                  Reservamos o direito de modificar estes termos a qualquer momento. Mudanças significativas serão notificadas por email.
                </p>
              </section>

              <p className="text-sm text-muted-foreground border-t border-primary/20 pt-6">
                Última atualização: {new Date().toLocaleDateString('pt-BR')}
              </p>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}
