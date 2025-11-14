# Ordem de Execução dos Scripts SQL - Eurotreino

Execute os scripts SQL **EXATAMENTE** nesta ordem para garantir que todas as dependências sejam criadas corretamente.

## ⚠️ IMPORTANTE
- Execute cada script **UM POR VEZ** na ordem listada abaixo
- Aguarde a confirmação de sucesso antes de executar o próximo
- Se um script falhar, corrija o erro antes de continuar

## 📋 Ordem de Execução

### 1️⃣ SCRIPTS FUNDAMENTAIS (Estrutura Base)

Execute primeiro estes scripts que criam as tabelas principais:

\`\`\`
✅ scripts/001_create_users_tables.sql
   - Cria: profiles, products, orders, order_items
   - Essencial para todo o sistema

✅ scripts/002_seed_products.sql
   - Popula produtos iniciais
   - Depende: products
\`\`\`

### 2️⃣ SCRIPTS DE FUNCIONALIDADES (Ordem Alfabética/Numérica)

Execute estes scripts em ordem:

\`\`\`
✅ scripts/001_create_waitlist_table.sql
   - Cria: waitlist
   - Lista de espera

✅ scripts/002_create_social_proof_tables.sql
   - Cria: social_proof_config, social_proof_logs
   - Pop-ups de prova social

✅ scripts/003_create_categories_system.sql
   - Cria: categories, product_categories
   - Sistema de categorias

✅ scripts/003_update_orders_table_for_stripe.sql
   - Atualiza: orders (adiciona colunas Stripe)
   - Depende: orders

✅ scripts/004_create_admin_tables.sql
   - Cria: admin_users, admin_settings, admin_audit_logs
   - Sistema administrativo

✅ scripts/004_create_video_system.sql
   - Cria: videos
   - Sistema de vídeos

✅ scripts/005_add_shipping_to_orders.sql
   - Atualiza: orders (adiciona colunas de frete)
   - Depende: orders

✅ scripts/005_create_ai_tables.sql
   - Cria: ai_conversations, ai_messages
   - Sistema de IA

✅ scripts/006_create_news_table.sql
   - Cria: news
   - Blog/Notícias

✅ scripts/006_update_products_with_images.sql
   - Atualiza: products (adiciona image_url se não existir)
   - Depende: products

✅ scripts/007_add_products_real_images.sql
   - Atualiza: products com URLs reais de imagens
   - Depende: products

✅ scripts/008_add_mercadopago_to_orders.sql
   - Atualiza: orders (adiciona coluna mercadopago_payment_id)
   - Suporte para pagamentos via Mercado Pago
   - Depende: orders

✅ scripts/009_create_product_variants.sql ⭐ NOVO
   - Cria: product_variants, stock_alerts
   - Adiciona: has_variants em products
   - Sistema completo de variações de produtos
   - Estoque individual por tamanho (PP, P, M, G, GG, XG)
   - Depende: products
\`\`\`

### 3️⃣ SCRIPTS DE TESTE (APENAS EM DESENVOLVIMENTO)

Execute por último, apenas em ambiente de desenvolvimento:

\`\`\`
✅ scripts/005_create_test_users.sql
   - Cria usuários de teste
   - Admin: admin_teste@eurotreino.test / Euro@1234
   - Cliente: cliente_teste@eurotreino.test / Cliente@1234
   
⚠️ REMOVER EM PRODUÇÃO
\`\`\`

## 🎯 Resumo Executivo

### Ordem Simplificada:

1. **Base do Sistema**
   - 001_create_users_tables.sql
   - 002_seed_products.sql

2. **Funcionalidades** (nesta sequência)
   - 001_create_waitlist_table.sql
   - 002_create_social_proof_tables.sql
   - 003_create_categories_system.sql
   - 003_update_orders_table_for_stripe.sql
   - 004_create_admin_tables.sql
   - 004_create_video_system.sql
   - 005_add_shipping_to_orders.sql
   - 005_create_ai_tables.sql
   - 006_create_news_table.sql
   - 006_update_products_with_images.sql
   - 007_add_products_real_images.sql
   - 008_add_mercadopago_to_orders.sql
   - 009_create_product_variants.sql ⭐ NOVO

3. **Testes** (apenas dev)
   - 005_create_test_users.sql

## ✅ Verificação Pós-Execução

Após executar todos os scripts, verifique se existem as seguintes tabelas:

\`\`\`sql
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public'
ORDER BY table_name;
\`\`\`

### Tabelas esperadas:
- admin_audit_logs
- admin_settings
- admin_users
- ai_conversations
- ai_messages
- categories
- news
- order_items
- orders
- product_categories
- products
- profiles
- social_proof_config
- social_proof_logs
- videos
- waitlist
- product_variants
- stock_alerts

## 🔑 Credenciais de Teste

Após executar `005_create_test_users.sql`:

**Administrador:**
- Email: admin_teste@eurotreino.test
- Senha: Euro@1234
- Acesso: /admin

**Cliente:**
- Email: cliente_teste@eurotreino.test
- Senha: Cliente@1234
- Acesso: /dashboard, /workouts, /diets

## 💳 Integração de Pagamento

O sistema está configurado com **Stripe E Mercado Pago**.

### Variáveis de Ambiente Necessárias:

**Stripe:**
\`\`\`
STRIPE_PUBLISHABLE_KEY=pk_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_...
STRIPE_SECRET_KEY=sk_...
\`\`\`
✅ Já configuradas no projeto

**Mercado Pago:**
\`\`\`
MERCADOPAGO_ACCESS_TOKEN=APP_USR-...
NEXT_PUBLIC_APP_URL=http://localhost:3000
\`\`\`
**Em produção:** Altere para seu domínio real (ex: https://eurotreino.com.br)

### Como Funciona o Checkout:

1. Cliente escolhe entre **Stripe** ou **Mercado Pago**
2. **Stripe**: Checkout embedded na página
3. **Mercado Pago**: Redireciona para página segura do MP
4. Após pagamento, cria pedido automaticamente

## 📝 Notas Importantes

- ✅ Todos os scripts usam `IF NOT EXISTS` para evitar erros de duplicação
- ✅ RLS (Row Level Security) está configurado nas tabelas sensíveis
- ✅ Índices estão otimizados para performance
- ⚠️ Remover usuários de teste antes do deploy em produção
