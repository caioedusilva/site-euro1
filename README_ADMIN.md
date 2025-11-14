# 🎯 Guia do Painel Administrativo - Eurotreino

## 🚀 Como Acessar

1. Acesse: `https://seusite.com/admin`
2. Faça login com credenciais de administrador
3. Você será redirecionado para o dashboard principal

---

## 📊 Funcionalidades Principais

### 1. Dashboard Principal
- Visualize métricas em tempo real
- Receita total, número de pedidos, produtos cadastrados
- Gráficos de vendas dos últimos 7 dias
- Contador de lista de espera

### 2. Gerenciamento de Produtos
- Adicionar novos produtos
- Editar informações (nome, descrição, preço)
- Controlar estoque por variação (P, M, G, GG)
- Upload de imagens dos produtos
- Associar produtos a categorias

### 3. Sistema de Categorias
- Criar categorias personalizadas (ex: Jaquetas, Camisetas)
- Associar produtos a múltiplas categorias
- Gerenciar páginas de categoria no frontend
- Upload de imagem de capa da categoria

### 4. Pop-ups de Prova Social
**O que faz:** Exibe notificações como "João acabou de comprar X"

**Como configurar:**
- Ativar/desativar o sistema
- Definir frequência (segundos entre exibições)
- Escolher duração de cada pop-up
- Configurar mensagens personalizadas
- Selecionar produtos reais do catálogo
- Nomes aleatórios gerados automaticamente

**Logs:** Cada exibição é registrada para análise

### 5. Lista de Espera (Waitlist)
- Ver todos os inscritos
- Informações: nome, email, telefone, data
- Buscar por email ou nome
- Exportar para CSV ou XML
- Enviar emails em massa

### 6. Configuração de Frete
- Integração com API dos Correios
- Cálculo automático por CEP
- Opções: PAC e SEDEX
- Ativar frete grátis acima de valor mínimo
- Exemplo: "Frete grátis acima de R$ 200"

### 7. Sistema de Vídeos
**Onde aplicar:**
- Página inicial (Home)
- Páginas de produtos
- Blog

**Formatos aceitos:**
- Links do YouTube
- URLs de vídeos MP4
- Upload direto (se habilitado)

**Recursos:**
- Thumbnail personalizada
- Ordenação de exibição
- Ativar/desativar por vídeo

### 8. Controle de Estoque
- Estoque separado por tamanho e cor
- Redução automática após compra
- Alertas de estoque baixo
- Configurar limite mínimo

### 9. Exportação de Dados
**Formatos disponíveis:**
- Excel (.xlsx)
- XML

**O que pode exportar:**
- Relatório de vendas (todos os pedidos)
- Lista de clientes
- Lista de espera (waitlist)
- Produtos e estoque

### 10. Gerenciamento de Pedidos
- Visualizar todos os pedidos
- Filtrar por status (pendente, pago, enviado)
- Ver detalhes do frete
- Informações do cliente
- Produtos comprados

---

## 🎨 Interface do Admin

O painel segue o design system oficial Eurotreino:
- Fundo preto (#000000) para profissionalismo
- Elementos em verde neon (#39FF14) para destaques
- Azul royal (#0A39FF) para ações secundárias
- Cards em cinza escuro (#1A1A1A) para organização
- Tipografia forte e moderna

---

## 🔒 Segurança

- Apenas usuários com role "admin" podem acessar
- Proteção de rotas no backend
- Sessões seguras com Supabase Auth
- RLS (Row Level Security) ativo no banco

---

## 🛠️ Manutenção

### Adicionar Novo Administrador
1. Criar usuário normal via `/auth/sign-up`
2. No banco, adicionar registro em `admin_users`:
\`\`\`sql
INSERT INTO admin_users (id, role)
VALUES ('uuid_do_usuario', 'admin');
\`\`\`

### Remover Usuários de Teste
\`\`\`sql
DELETE FROM auth.users WHERE email LIKE '%eurotreino.test';
\`\`\`

---

## 📞 Suporte

Em caso de problemas técnicos:
1. Verificar logs do navegador (F12 > Console)
2. Verificar conexão com Supabase
3. Verificar variáveis de ambiente
4. Contatar suporte técnico

---

**Última Atualização:** 14/11/2025
