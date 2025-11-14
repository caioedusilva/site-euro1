# Troubleshooting - Guia de Solução de Problemas

## 1. Erro 500 no Chatbot

### Sintomas
- Chat mostra "API Error: 500"
- Redireciona para WhatsApp automaticamente

### Causa
O modelo `mixtral-8x7b-32768` do Groq foi descontinuado

### Solução ✅ Implementada
- Migrado para `llama-3.1-70b-versatile`
- Arquivo: `app/api/chat-groq/route.ts`
- Teste: Abra o chat e envie uma mensagem

### Se ainda tiver erro:
\`\`\`bash
# 1. Verificar variáveis de ambiente
echo $GROQ_API_KEY

# 2. Limpar cache
rm -rf .next

# 3. Reiniciar servidor
npm run dev

# 4. Verificar logs no console do navegador (F12)
\`\`\`

## 2. Imagens de Produtos Faltando

### Sintomas
- Produtos sem imagem na homepage
- Placeholders genéricos nos detalhes
- Console mostra: "Invalid image URL"

### Causa
Campo `image_url` vazio ou inválido no banco de dados

### Solução ✅ Implementada
1. **Script de sincronização**: `scripts/sync-product-images.ts`
2. **URLs definidas**: 4 URLs públicas de Blob
3. **Fallback melhorado**: Placeholders descritivos

### Como sincronizar:
\`\`\`bash
# Opção 1: Rodar script (recomendado)
node -r ts-node/register scripts/sync-product-images.ts

# Opção 2: SQL manual no Supabase Dashboard
# Copiar conteúdo de scripts/update-product-images.sql
\`\`\`

### Verificar resultado:
1. Homepage (`/`) - Ver "Produtos em Destaque"
2. Loja (`/shop`) - Grid de produtos
3. Detalhes (`/produtos/[id]`) - Imagem grande

## 3. Produtos sem Tamanhos/Variações

### Sintomas
- Página de produto não mostra seletor de tamanho
- Não consegue adicionar ao carrinho

### Causa
Tabela `product_variants` vazia ou produto sem variações

### Solução
1. Acesse `/admin/products`
2. Selecione um produto
3. Clique "Adicionar Variações"
4. Adicione tamanhos (P, M, G, G1, G2)

## 4. Carrinho não Persiste

### Sintomas
- Itens do carrinho desaparecem ao atualizar

### Causa
LocalStorage pode estar desabilitado

### Solução
1. Verificar console: `F12 > Console`
2. Testar: `localStorage.setItem('test', 'test')`
3. Se erro, ativar localStorage nas configs do navegador

## 5. Login Admin Redirecionando

### Sintomas
- Tenta fazer login admin mas volta para homepage
- Não consegue acessar `/admin`

### Causa
Middleware de autenticação com loop

### Solução ✅ Parcialmente resolvida
- Removido `setTimeout` desnecessário
- Separado `push()` e `refresh()`
- Adicionar logs para diagnosticar

### Para verificar:
1. Console do navegador: `F12 > Console`
2. Procurar por logs `[v0]`
3. Enviar logs para debugging

## 6. Performance Lenta

### Sintomas
- Página leva muito tempo para carregar
- Grid de produtos carrega lentamente

### Solução
1. Verificar Network: `F12 > Network`
2. Procurar requisições lentas (>2s)
3. Verificar tamanho de imagens
4. Limpar cache: `npm run build && npm run dev`

## Comandos Úteis

\`\`\`bash
# Desenvolvimento
npm run dev              # Iniciar servidor local
npm run build           # Build para produção
npm run lint            # Verificar erros

# Database
npm run db:sync         # Sincronizar schema
npm run db:seed         # Popular dados de teste

# Produtos
node -r ts-node/register scripts/sync-product-images.ts  # Sincronizar imagens

# Limpeza
npm run clean           # Limpar cache e dependências
\`\`\`

## Logs Úteis para Debugging

Procure por padrões assim no console:

\`\`\`
[v0] ProductShowcase: Buscando produtos...
[v0] ProductShowcase: Produtos carregados: 4
[v0] Invalid image URL for product: [ID]
[v0] Chat API Error: [ERRO]
\`\`\`

## Contato de Suporte

- WhatsApp: https://wa.me/5514997823040
- Email: suporte@eurotreino.com
- GitHub Issues: [link para repo]

---

**Última atualização**: 14/11/2025
**Versão**: 1.0
