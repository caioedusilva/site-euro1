=============================================================================
GUIA DE EDIÇÃO - EUROTREINO WEBSITE
=============================================================================

Este documento explica exatamente onde editar textos, imagens, preços, cores
e outras configurações do site sem acessar código.

=============================================================================
1. VARIÁVEIS DE CONFIGURAÇÃO
=============================================================================

Arquivo: app/globals.css

Cores da Marca (CSS Variables):
- --primary: #0050FF (Azul Royal - principal)
- --secondary: #2E2E2E (Cinza Médio - backgrounds)
- --background: #000000 (Preto - fundo)
- --foreground: #FFFFFF (Branco - texto)
- --accent: #39FF14 (Verde Neon - destaque)
- --muted-foreground: #888888 (Cinza claro - texto secundário)

Para alterar cores, edite o arquivo app/globals.css na seção @theme inline

=============================================================================
2. CONFIGURAÇÕES DE PRODUTOS
=============================================================================

Arquivo: lib/products.ts

Todos os produtos estão neste arquivo. Para alterar:
- Nome do produto: "name" field
- Descrição: "description" field
- Preço: "priceInCents" (em centavos, ex: 6999 = R$ 69.99)
- Categoria: "category" field (mens, womens, unisex)
- Imagem: "image" field (URL completa)

Exemplo:
{
  id: 'camiseta-oversized-homem',
  name: 'Camiseta Oversized Masculina',  <- Altere aqui
  description: 'Descrição do produto',   <- Altere aqui
  priceInCents: 6999,                    <- Altere preço aqui
  category: 'mens',
  image: 'url-da-imagem',               <- Altere imagem aqui
}

=============================================================================
3. TEXTOS PRINCIPAIS DO SITE
=============================================================================

HOMEPAGE:
Arquivo: app/page.tsx
- Título Hero: procure por "Hero section"
- Subtítulo: próximo ao título
- Botões CTA: procure por "<Button>"

SOBRE:
Arquivo: app/about/page.tsx
- Missão: "Nossa Missão" section
- Visão: "Nossa Visão" section
- Valores: "Nossos Valores" section
- História: "Nossa História" section

CONTATO:
Arquivo: app/contact/page.tsx
- Email: contato@eurotreino.com.br (altere em "Email" field)
- Telefone: (14) 99782-3040 (altere em "Telefone" field)
- Endereço: São Paulo, Brasil (altere em "Endereço" field)
- WhatsApp: https://wa.me/5514997823040 (altere URL)

=============================================================================
4. CONFIGURAÇÕES DO COUNTDOWN PRÉ-LANÇAMENTO
=============================================================================

Arquivo: components/countdown-timer.tsx

Data de lançamento: 25 de novembro às 19h (UTC-3)
Para alterar:
- Procure por "2025-11-25T19:00:00-03:00"
- Substitua pela data desejada no mesmo formato ISO

=============================================================================
5. NOTÍCIAS E BLOG
=============================================================================

Arquivo: Banco de dados Supabase > tabela "news"

Para adicionar notícia:
1. Acesse o Painel Admin: /admin/news
2. Clique em "Novo Artigo"
3. Preencha:
   - Título
   - Slug (URL do artigo, ex: "meu-artigo")
   - Conteúdo
   - Categoria
   - Imagem de destaque (URL completa)
   - Marque "Publicado" para que apareça no site

Campos da notícia:
- title: Título do artigo
- slug: URL única (sem espaços, com hífens)
- content: Conteúdo completo em HTML ou Markdown
- category: Tipo de conteúdo (fitness, saúde, dicas, etc)
- featured_image: URL da imagem de destaque
- published: true/false para publicar ou rascunho

=============================================================================
6. INTEGRAÇÃO DE PAGAMENTOS
=============================================================================

Arquivo: Variáveis de Ambiente

Para alterar gateway de pagamento de Stripe para outro:
1. Acesse as variáveis de ambiente do projeto
2. Altere:
   - STRIPE_SECRET_KEY
   - STRIPE_PUBLISHABLE_KEY
   - NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY

Moeda: Configurada como BRL (Real Brasileiro)
Para alterar, procure por "currency: 'brl'" em app/actions/stripe.ts

=============================================================================
7. CONTATO E SUPORTE
=============================================================================

WhatsApp:
- Atual: https://wa.me/5514997823040
- Para alterar: procure por "5514997823040" em todo o código
- Formato: https://wa.me/[código_país][DDD][número]

Email:
- Atual: contato@eurotreino.com.br
- Para alterar: procure por "contato@eurotreino.com.br"

Telefone:
- Atual: (14) 99782-3040
- Para alterar: procure por "99782-3040"

=============================================================================
8. REDES SOCIAIS
=============================================================================

Links em Footer (components/footer.tsx):
- Instagram: https://instagram.com
- WhatsApp: https://wa.me/5514997823040
- Email: contato@eurotreino.com.br

Para alterar: procure pelos URLs e substitua pelos links corretos

=============================================================================
9. METADADOS DO SITE
=============================================================================

Arquivo: app/layout.tsx

SEO e Metadados:
- Title: "EUROTREINO - Fitness & Vestuário de Alta Performance"
- Description: "Descrição curta para search engines"
- Icons: Logos do site

Para alterar:
export const metadata: Metadata = {
  title: 'Seu novo título aqui',
  description: 'Sua nova descrição aqui',
  ...
}

=============================================================================
10. SISTEMA DE PONTOS
=============================================================================

Taxa de Conversão Padrão: R$ 0,10 por ponto

Para alterar taxa:
1. Acesse Painel Admin: /admin/points
2. Altere a taxa (encontrada em lib/admin/ ou database)

Nota: Cada R$ 0,10 gasto = 1 ponto

=============================================================================
11. PROMOÇÕES E CUPONS
=============================================================================

Para criar promoção via Admin:
1. Acesse /admin/promotions
2. Clique em "Nova Promoção"
3. Configure:
   - Título da promoção
   - Descrição
   - Tipo de desconto (porcentagem % ou valor fixo R$)
   - Valor do desconto
   - Código (ex: DESCONTO10)
   - Data de início e fim
   - Limite de usos (deixe vazio para ilimitado)

=============================================================================
12. IMAGENS DO SITE
=============================================================================

Onde adicionar/alterar imagens:

Homepage:
- Procure por "/placeholder.svg?height=..."
- Substitua pela URL da sua imagem

Produtos:
Arquivo: lib/products.ts
- Campo "image" em cada produto

Blog/Notícias:
- Campo "featured_image" na tabela news

Para hospedar imagens:
1. Use Vercel Blob (integrado)
2. Faça upload via admin
3. Copie URL e coloque nos campos

=============================================================================
13. TREINOS E DIETAS IA
=============================================================================

Modelo de IA Usado: OpenAI GPT-4

Para alterar para outro modelo:
Arquivo: app/actions/ai.ts
- Procure por: model: 'openai/gpt-4-turbo'
- Altere para outro modelo disponível (ex: 'anthropic/claude-sonnet')

Personalizações de geração:
- Prompts em português (busque por "Crie um treino personalizado")
- Altere os prompts para customizar a saída da IA

=============================================================================
14. BANCO DE DADOS - INFORMAÇÕES IMPORTANTES
=============================================================================

O site usa Supabase (PostgreSQL):

Tabelas principais:
- profiles: Dados dos usuários
- products: Catálogo de produtos
- orders: Pedidos dos clientes
- order_items: Itens dentro de pedidos
- user_workouts: Treinos salvos
- user_diets: Dietas salvas
- news: Artigos do blog
- promotions: Promoções e cupons
- customer_points: Pontos dos clientes

Para acessar dados:
1. Vá para Painel Admin (/admin)
2. Ou acesse diretamente Supabase Dashboard

Backup recomendado: Semanal

=============================================================================
15. CHECKLIST DE CUSTOMIZAÇÃO INICIAL
=============================================================================

□ Alterar cores em app/globals.css
□ Adicionar produtos em lib/products.ts
□ Configurar números de contato (WhatsApp, Email, Telefone)
□ Adicionar redes sociais em components/footer.tsx
□ Criar primeiras notícias via /admin/news
□ Adicionar promoções via /admin/promotions
□ Configurar títulos e descrições em app/layout.tsx
□ Testar checkout com Stripe
□ Verificar links em todas as páginas
□ Publicar site em produção

=============================================================================
16. SUPORTE E MANUTENÇÃO
=============================================================================

Para problemas técnicos: contato@eurotreino.com.br
WhatsApp: (14) 99782-3040

Logs do site:
- Vercel Analytics: Integrado
- Erros: Verifique console do navegador (F12)

Atualizações recomendadas:
- Manter dependências atualizadas
- Backup semanal do banco de dados
- Monitoramento de tráfego

=============================================================================
Última atualização: 13 de Novembro de 2025
Versão: 1.0 EUROTREINO
=============================================================================
