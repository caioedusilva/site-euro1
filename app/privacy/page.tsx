import Header from '@/components/header'
import Footer from '@/components/footer'
import { Card, CardContent } from '@/components/ui/card'

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 p-6 md:p-10">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-foreground mb-8">Política de Privacidade</h1>

          <Card className="border-primary/20">
            <CardContent className="p-8 space-y-6 text-muted-foreground">
              <section>
                <h2 className="text-xl font-bold text-foreground mb-3">1. Coleta de Dados</h2>
                <p>
                  EUROTREINO coleta informações pessoais que você fornece voluntariamente, como nome, email, endereço e informações de pagamento. Também coletamos dados automaticamente sobre seu uso do site através de cookies e análise.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-foreground mb-3">2. Uso de Dados</h2>
                <p>
                  Utilizamos suas informações para processar pedidos, enviar comunicações, melhorar nossos serviços e personalizar sua experiência. Seus dados são protegidos com criptografia moderna.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-foreground mb-3">3. Compartilhamento de Dados</h2>
                <p>
                  Não compartilhamos seus dados pessoais com terceiros, exceto quando necessário para processar pagamentos ou cumprir exigências legais. Todos os parceiros assinam acordos de confidencialidade.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-foreground mb-3">4. Cookies</h2>
                <p>
                  Utilizamos cookies para melhorar sua experiência no site. Você pode desabilitar cookies nas configurações do seu navegador, mas isso pode afetar a funcionalidade do site.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-foreground mb-3">5. Seus Direitos (LGPD)</h2>
                <p>
                  De acordo com a Lei Geral de Proteção de Dados (LGPD), você tem o direito de acessar, corrigir, deletar e exportar seus dados pessoais. Para exercer esses direitos, entre em contato conosco.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-foreground mb-3">6. Segurança</h2>
                <p>
                  Implementamos medidas de segurança rigorosas, incluindo criptografia SSL, proteção contra XSS/CSRF e validação de inputs para proteger suas informações.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-foreground mb-3">7. Retenção de Dados</h2>
                <p>
                  Retemos seus dados pessoais apenas pelo tempo necessário para cumprir os fins para os quais foram coletados, a menos que exigido por lei.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-foreground mb-3">8. Contato</h2>
                <p>
                  Para questões sobre privacidade, entre em contato conosco através de contato@eurotreino.com.br ou via WhatsApp: (14) 99782-3040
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
