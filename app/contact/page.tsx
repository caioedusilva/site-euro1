import Header from '@/components/header'
import Footer from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react'

export default function ContactPage() {
  const whatsappLink = 'https://wa.me/5514997823040?text=Olá%20EUROTREINO!'

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 p-6 md:p-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">Entre em Contato</h1>
            <p className="text-muted-foreground text-lg">
              Temos uma equipe dedicada pronta para ajudar
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {/* Contact Info */}
            <div className="space-y-6">
              <Card className="border-primary/20">
                <CardContent className="p-6 flex gap-4">
                  <Mail className="h-6 w-6 text-primary flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Email</h3>
                    <p className="text-muted-foreground">contato@eurotreino.com.br</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-primary/20">
                <CardContent className="p-6 flex gap-4">
                  <Phone className="h-6 w-6 text-primary flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Telefone</h3>
                    <p className="text-muted-foreground">(14) 99782-3040</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-primary/20">
                <CardContent className="p-6 flex gap-4">
                  <MapPin className="h-6 w-6 text-primary flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Endereço</h3>
                    <p className="text-muted-foreground">São Paulo, Brasil</p>
                  </div>
                </CardContent>
              </Card>

              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Contatar via WhatsApp
                </Button>
              </a>
            </div>

            {/* Contact Form */}
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle>Envie uma Mensagem</CardTitle>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Nome</Label>
                    <Input
                      id="name"
                      placeholder="Seu nome"
                      className="border-primary/30"
                    />
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="seu@email.com"
                      className="border-primary/30"
                    />
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="subject">Assunto</Label>
                    <Input
                      id="subject"
                      placeholder="Qual é o assunto?"
                      className="border-primary/30"
                    />
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="message">Mensagem</Label>
                    <Textarea
                      id="message"
                      placeholder="Sua mensagem aqui..."
                      className="border-primary/30 min-h-32"
                    />
                  </div>

                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    Enviar Mensagem
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* FAQ */}
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle>Perguntas Frequentes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="font-semibold text-foreground mb-2">Qual é o horário de atendimento?</h4>
                <p className="text-muted-foreground">Estamos disponíveis 24/7 através do WhatsApp e email. Respostas por telefone: seg-sex 09:00-18:00.</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Como faço para rastrear meu pedido?</h4>
                <p className="text-muted-foreground">Acesse sua conta e vá para "Meus Pedidos". Lá você encontrará o código de rastreamento e o status em tempo real.</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Qual é a política de devoluções?</h4>
                <p className="text-muted-foreground">Temos 30 dias de garantia de satisfação. Confira nossos Termos de Uso para mais detalhes.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}
