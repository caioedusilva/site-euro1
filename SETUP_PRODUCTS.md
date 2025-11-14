# Configuração de Produtos e Imagens

## Problema Identificado
Os produtos no banco de dados não tinham URLs de imagem preenchidas, causando:
- Imagens não carregarem na homepage, shop e página de detalhes
- Fallback para placeholders genéricos

## Solução Implementada

### 1. Chatbot Corrigido
- **Problema**: Modelo `mixtral-8x7b-32768` foi descontinuado pelo Groq
- **Solução**: Migrado para `llama-3.1-70b-versatile` (modelo ativo do Groq)
- **Localização**: `app/api/chat-groq/route.ts`
- **Status**: ✅ Chatbot funcionando normalmente

### 2. Imagens de Produtos

#### URLs de Imagens Disponíveis
\`\`\`
Camiseta Oversized:
/images/img-20251113-142720.png

Top Feminino:
/images/1763052946258.png

Macaquinho Feminino:
/images/1763052205805.png

Camiseta Oversized Feminina:
/images/1763053067113.png
\`\`\`

#### Como Sincronizar Imagens

**Opção 1: Executar Script Node (Recomendado)**
\`\`\`bash
node -r ts-node/register scripts/sync-product-images.ts
\`\`\`

**Opção 2: Executar SQL Diretamente no Supabase**
1. Acesse Supabase Dashboard
2. Vá para SQL Editor
3. Execute o conteúdo de `scripts/update-product-images.sql`

**Opção 3: Manual (Pelo Admin)**
1. Acesse `/admin/products`
2. Selecione cada produto
3. Clique em "Editar" e adicione a URL de imagem correspondente
4. Salve as alterações

### 3. Estrutura de Produtos

#### Homepage (ProductShowcase)
- Exibe os 4 primeiros produtos
- Cada produto é um atalho para a página de detalhes
- Imagens carregam de `products.image_url`

#### Loja (Shop)
- Grid de todos os produtos por categoria
- Suporta filtros por categoria
- Imagens com fallback para placeholders

#### Página de Detalhes (produtos/[id])
- Exibe produto completo
- Suporta variações de tamanho (P, M, G, G1, G2)
- Carrinho de compras integrado

### 4. Tratamento de Imagens

#### Validação
- URL é validada antes de usar
- Se inválida, cai para placeholder genérico
- Placeholders incluem nome do produto na query

#### Fallbacks
\`\`\`
1. URL do banco de dados (image_url)
2. Placeholder com query descritiva
   /placeholder.svg?height=400&width=400&query=Camiseta+fitness
3. Placeholder genérico como último recurso
\`\`\`

## Próximos Passos

1. **Executar script de sincronização**: `npm run sync-products`
2. **Verificar homepage**: Imagens devem aparecer em "Produtos em Destaque"
3. **Testar loja**: Filtros e detalhes de produtos devem exibir imagens
4. **Verificar admin**: `/admin/products` deve listar todos os produtos com estoque

## Troubleshooting

### Imagens ainda não aparecem?
1. Verificar logs: `npm run dev` mostrará erros
2. Confirmar URLs públicas estão acessíveis
3. Executar script de sincronização novamente

### Chatbot ainda com erro?
1. Verificar status do Groq API
2. Conferir GROQ_API_KEY está configurada
3. Testar com modelo `llama-3.1-70b-versatile`
