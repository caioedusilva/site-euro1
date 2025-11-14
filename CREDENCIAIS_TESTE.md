# 🔐 Credenciais de Teste - Eurotreino

## ⚠️ ATENÇÃO
**Estas credenciais são apenas para desenvolvimento e testes.**  
**REMOVER EM PRODUÇÃO!**

---

## 👨‍💼 Admin - Acesso Completo

**Email:** `admin_teste@eurotreino.test`  
**Senha:** `Euro@1234`

**Permissões:**
- Acesso total ao painel administrativo em `/admin`
- Gerenciar produtos, categorias, pedidos
- Configurar pop-ups de prova social
- Gerenciar lista de espera (waitlist)
- Configurar cálculo de frete
- Gerenciar vídeos do site
- Exportar relatórios (CSV/XML)
- Visualizar dashboard com métricas
- Controlar estoque por variação

**URL de Acesso:** `/admin`

---

## 👤 Cliente - Acesso de Usuário

**Email:** `cliente_teste@eurotreino.test`  
**Senha:** `Cliente@1234`

**Permissões:**
- Navegação completa pelo site
- Acesso a Treinos e Dietas (áreas protegidas)
- Adicionar produtos ao carrinho
- Realizar compras
- Visualizar histórico de pedidos
- Gerenciar perfil

**URL de Acesso:** `/auth/login`

---

## 🗂️ Estrutura do Painel Admin

O painel administrativo está organizado nas seguintes seções:

### 📊 Dashboard Principal (`/admin`)
- KPIs: Receita Total, Pedidos, Produtos, Lista de Espera
- Gráficos de vendas dos últimos 7 dias
- Gráfico de pedidos por período

### 🏷️ Gerenciamento de Categorias (`/admin/categories`)
- Criar, editar e excluir categorias
- Associar produtos a múltiplas categorias
- Gerenciar slugs e descrições
- Upload de imagens para categorias

### 📦 Produtos (`/admin/products`)
- Lista completa de produtos
- Editar estoque por variação (tamanho/cor)
- Controlar preços e imagens
- Alertas de estoque baixo

### 🛒 Pedidos (`/admin/orders`)
- Visualizar todos os pedidos
- Filtrar por status
- Ver detalhes de frete
- Exportar relatórios

### 🔔 Pop-ups de Prova Social (`/admin/social-proof`)
- Ativar/desativar sistema
- Configurar frequência de exibição
- Definir duração dos pop-ups
- Escolher produtos e mensagens
- Ver logs de exibições

### 📧 Lista de Espera (`/admin/waitlist`)
- Ver todos os inscritos
- Exportar para CSV/XML
- Buscar e filtrar
- Enviar emails em massa

### 🎥 Vídeos (`/admin/videos`)
- Adicionar vídeos (YouTube, MP4)
- Associar a páginas (Home, Produtos, Blog)
- Gerenciar thumbnails
- Ordenar exibição

### 🚚 Configuração de Frete (`/admin/shipping`)
- Ativar/desativar frete grátis
- Definir valor mínimo para frete grátis
- Integração com API dos Correios
- Histórico de cálculos

### 📑 Exportações (`/admin/exports`)
- Exportar vendas (Excel/XML)
- Exportar clientes
- Exportar waitlist
- Filtros personalizados

---

## 💳 Integrações de Pagamento

### Stripe (Cartão Internacional)

**Cartões de Teste:**

Aprovado:
- Número: `4242 4242 4242 4242`
- CVV: `123`
- Validade: Qualquer data futura

Aprovado (3D Secure):
- Número: `4000 0025 0000 3155`

Recusado:
- Número: `4000 0000 0000 0002`

**Status:** ✅ Configurado e funcional

---

### Mercado Pago (Brasil) - NOVO! 🆕

**Cartões de Teste:**

Aprovado:
- Número: `5031 4332 1540 6351`
- Nome: `APRO`
- CVV: `123`
- Validade: `11/25`

Recusado:
- Número: `5031 4332 1540 6351`
- Nome: `OTHE`
- CVV: `123`
- Validade: `11/25`

Pendente:
- Número: `5031 4332 1540 6351`
- Nome: `PEND`
- CVV: `123`
- Validade: `11/25`

**Pix de Teste:**
- Use qualquer CPF válido
- QR Code é gerado automaticamente
- Aprovação instantânea no ambiente de teste

**Configuração Necessária:**
1. Obtenha Access Token em: https://www.mercadopago.com.br/developers
2. Adicione variável de ambiente: `MERCADOPAGO_ACCESS_TOKEN`
3. Veja instruções completas em: `SETUP_MERCADOPAGO.md`

**Status:** ⚙️ Implementado - Requer configuração

---

## 🔧 Como Remover Usuários de Teste

Quando for colocar o site em produção, execute este SQL:

\`\`\`sql
DELETE FROM auth.users WHERE email LIKE '%eurotreino.test';
\`\`\`

---

## 🎨 Design System Aplicado

O painel admin segue a identidade visual oficial Eurotreino:

- **Preto Absoluto:** `#000000` - Fundo principal
- **Cinza Escuro:** `#1A1A1A` - Cards e containers
- **Cinza Médio:** `#2C2C2C` - Divisores
- **Verde Neon:** `#39FF14` - Destaques e CTAs
- **Azul Royal:** `#0A39FF` - Elementos secundários
- **Branco:** `#FFFFFF` - Texto principal

---

## ✅ Critérios de Aceitação Implementados

- [x] Pop-ups de prova social funcionando
- [x] Sistema de categorias completo
- [x] Cálculo de frete integrado
- [x] Frete grátis configurável
- [x] Rotas protegidas (Treinos/Dietas)
- [x] Waitlist com exportação
- [x] Botão fixo home
- [x] Sistema de vídeos
- [x] Controle de estoque por variação
- [x] Exportações Excel/XML
- [x] Design system aplicado
- [x] Área administrativa completa

---

## 📱 Acesso Rápido

| Página | URL |
|--------|-----|
| Homepage | `/` |
| Login | `/auth/login` |
| Cadastro | `/auth/sign-up` |
| Produtos | `/shop` |
| Checkout | `/checkout` |
| Treinos | `/workouts` (requer login) |
| Dietas | `/diets` (requer login) |
| Painel Admin | `/admin` (requer admin) |

---

**Data de Criação:** 14/11/2025  
**Versão:** 1.0  
**Projeto:** Eurotreino E-commerce
