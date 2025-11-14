import Header from '@/components/header'
import Footer from '@/components/footer'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function ReturnsPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 p-6 md:p-10">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-foreground mb-8">Política de Devolução</h1>

          <Card className="border-primary/20 mb-8">
            <CardContent className="p-8 space-y-6 text-muted-foreground">
              <section>
                <h2 className="text-xl font-bold text-foreground mb-3">1. Direito de Arrependimento</h2>
                <p>
                  Você tem direito de devolver qualquer produto dentro de 30 dias após o recebimento, sem necessidade de justificativa. Este é seu direito de consumidor garantido por lei.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-foreground mb-3">2. Condições para Devolução</h2>
                <ul className="list-disc list-inside space-y-2">
                  <li>Produto deve estar em perfeito estado, sem sinais de uso</li>
                  <li>Todas as etiquetas e embalagens originais devem estar intactas</li>
                  <li>Produto deve ser devolvido com nota fiscal</li>
                  <li>Não aceitamos devoluções de itens personalizados</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-bold text-foreground mb-3">3. Processo de Devolução</h2>
                <ol className="list-decimal list-inside space-y-2">
                  <li>Entre em contato conosco para solicitar a devolução</li>
                  <li>Você receberá um código de retorno e endereço de envio</li>
                  <li>Envie o produto para o endereço fornecido (frete por sua conta)</li>
                  <li>Após recebimento e inspeção, processamos o reembolso</li>
                </ol>
              </section>

              <section>
                <h2 className="text-xl font-bold text-foreground mb-3">4. Reembolso</h2>
                <p>
                  Reembolsamos 100% do valor do produto após inspeção. O valor é creditado na sua conta original em até 5-7 dias úteis. Taxas de frete não são reembolsáveis.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-foreground mb-3">5. Produtos Defeituosos</h2>
                <p>
                  Se receber um produto defeituoso ou danificado, avise-nos em até 48 horas. Enviaremos um substituto gratuitamente ou processaremos devolução integral.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-foreground mb-3">6. Trocas</h2>
                <p>
                  Oferecemos trocas gratuitas por tamanho ou cor diferente. Simplesmente solicite a troca junto com sua devolução e enviaremos o novo item imediatamente.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-foreground mb-3">7. Exclusões</h2>
                <p>
                  Não aceitamos devoluções de: produtos personalizados, itens com sinais óbvios de uso, itens sem etiquetas originais, ou devoluções após 30 dias.
                </p>
              </section>

              <p className="text-sm text-muted-foreground border-t border-primary/20 pt-6">
                Última atualização: {new Date().toLocaleDateString('pt-BR')}
              </p>
            </CardContent>
          </Card>

          <Card className="border-primary/20">
            <CardContent className="p-8">
              <h2 className="text-xl font-bold text-foreground mb-4">Precisa de Ajuda?</h2>
              <p className="text-muted-foreground mb-6">
                Entre em contato com nosso time de suporte para iniciar uma devolução ou tirar dúvidas sobre nossa política.
              </p>
              <div className="flex gap-4">
                <a href="https://wa.me/5514997823040" target="_blank" rel="noopener noreferrer">
                  <Button className="bg-green-600 hover:bg-green-700">
                    WhatsApp
                  </Button>
                </a>
                <Link href="/contact">
                  <Button variant="outline">
                    Formulário de Contato
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}
