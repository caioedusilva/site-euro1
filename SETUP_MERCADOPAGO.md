# Configuração do Mercado Pago - Eurotreino

## Visão Geral

O sistema Eurotreino agora suporta duas formas de pagamento:
- **Stripe** - Cartão de crédito internacional
- **Mercado Pago** - Cartão, Pix, boleto e parcelamento (Brasil)

---

## Passo 1: Criar Conta no Mercado Pago

1. Acesse [https://www.mercadopago.com.br](https://www.mercadopago.com.br)
2. Crie uma conta ou faça login
3. Acesse o **Painel do Desenvolvedor**: [https://www.mercadopago.com.br/developers](https://www.mercadopago.com.br/developers)

---

## Passo 2: Obter Credenciais

### Ambiente de Teste (Development)

1. No painel, vá em **Suas integrações** → **Credenciais**
2. Ative o **Modo de teste**
3. Copie o **Access Token de Teste**

### Ambiente de Produção

1. No painel, vá em **Suas integrações** → **Credenciais**
2. Desative o **Modo de teste**
3. Copie o **Access Token de Produção**

---

## Passo 3: Adicionar Variável de Ambiente

### No V0 (Desenvolvimento)

1. Clique no ícone de **menu lateral** (☰)
2. Vá em **Vars** (Variáveis de Ambiente)
3. Adicione a variável:
   - **Nome**: `MERCADOPAGO_ACCESS_TOKEN`
   - **Valor**: Cole o Access Token obtido no passo 2

### Em Produção (Vercel)

1. Acesse seu projeto no Vercel
2. Vá em **Settings** → **Environment Variables**
3. Adicione:
   - **Key**: `MERCADOPAGO_ACCESS_TOKEN`
   - **Value**: Access Token de produção
   - **Environment**: Production

---

## Passo 4: Configurar URLs de Retorno

No código, as URLs de retorno já estão configuradas:

\`\`\`typescript
back_urls: {
  success: `${process.env.NEXT_PUBLIC_APP_URL}/order-success/mercadopago`,
  failure: `${process.env.NEXT_PUBLIC_APP_URL}/checkout`,
  pending: `${process.env.NEXT_PUBLIC_APP_URL}/checkout`,
}
\`\`\`

Certifique-se de ter a variável `NEXT_PUBLIC_APP_URL` configurada:
- **Desenvolvimento**: `http://localhost:3000`
- **Produção**: Sua URL de produção (ex: `https://eurotreino.com.br`)

---

## Passo 5: Testar a Integração

### Cartões de Teste

Use estes dados para testar pagamentos no ambiente de teste:

**Cartão Aprovado:**
- Número: `5031 4332 1540 6351`
- Nome: `APRO`
- CVV: `123`
- Validade: Qualquer data futura

**Cartão Recusado:**
- Número: `5031 4332 1540 6351`
- Nome: `OTHE`
- CVV: `123`
- Validade: Qualquer data futura

**Pix de Teste:**
- Use seu próprio CPF
- O QR Code será gerado automaticamente
- No ambiente de teste, o pagamento é aprovado automaticamente

### Contas de Teste

Mercado Pago permite criar contas de comprador e vendedor de teste:
[https://www.mercadopago.com.br/developers/panel/test-users](https://www.mercadopago.com.br/developers/panel/test-users)

---

## Como Funciona no Checkout

1. Cliente preenche dados de entrega
2. Calcula frete automaticamente
3. Na etapa de pagamento, escolhe entre:
   - **Cartão de Crédito** (Stripe)
   - **Mercado Pago** (Cartão, Pix, Boleto)
4. Ao clicar em "Pagar com Mercado Pago":
   - É redirecionado para o checkout seguro do MP
   - Escolhe a forma de pagamento
   - Após aprovação, retorna para página de sucesso
5. Pedido é criado automaticamente no banco de dados

---

## Fluxo Técnico

\`\`\`
1. Cliente clica "Pagar com Mercado Pago"
   ↓
2. createMercadoPagoPreference() cria preferência
   ↓
3. Redireciona para init_point do MP
   ↓
4. Cliente finaliza pagamento no MP
   ↓
5. MP redireciona de volta com payment_id
   ↓
6. verifyMercadoPagoPayment() confirma pagamento
   ↓
7. createOrderFromMercadoPago() cria pedido
   ↓
8. Exibe página de sucesso com tracking
\`\`\`

---

## Arquivos Criados/Modificados

### Novos Arquivos

- `lib/mercadopago.ts` - Configuração do SDK
- `app/actions/mercadopago.ts` - Funções server-side
- `components/mercadopago-checkout.tsx` - Componente de checkout
- `app/order-success/mercadopago/page.tsx` - Página de confirmação
- `scripts/008_add_mercadopago_to_orders.sql` - Atualização do banco

### Arquivos Modificados

- `app/checkout/page.tsx` - Adicionado tabs Stripe/Mercado Pago
- `package.json` - Dependência mercadopago já incluída

---

## Recursos do Mercado Pago Implementados

✅ Múltiplas formas de pagamento (Cartão, Pix, Boleto)
✅ Parcelamento em até 12x
✅ Checkout redirect (seguro e hospedado pelo MP)
✅ Webhooks prontos para implementação futura
✅ Suporte a ambiente de teste e produção
✅ Cálculo de frete incluído no pagamento
✅ Dados de entrega salvos na preferência
✅ Criação automática de pedidos após aprovação

---

## Próximos Passos (Opcional)

### Implementar Webhooks

Para receber notificações automáticas de pagamento:

1. Crie um endpoint: `app/api/webhooks/mercadopago/route.ts`
2. Configure a URL no painel do MP
3. Processe os eventos: `payment.created`, `payment.updated`

### Habilitar Checkout Transparente

Para pagamento sem redirecionar:

1. Use o SDK `@mercadopago/sdk-react`
2. Implemente Card Payment Brick
3. Processe pagamento direto na sua página

---

## Troubleshooting

### Erro: "Mercado Pago não está configurado"

**Solução**: Verifique se `MERCADOPAGO_ACCESS_TOKEN` está nas variáveis de ambiente

### Erro: "Invalid access token"

**Solução**: 
- Certifique-se de usar o Access Token, não o Public Key
- Verifique se não há espaços antes/depois do token

### Pagamento aprovado mas pedido não criado

**Solução**: Verifique os logs do console. O metadata da preferência deve conter user_id, shipping_data e cart_items

### Ambiente de teste não funciona

**Solução**: Use contas de teste do Mercado Pago e cartões de teste oficiais

---

## Suporte

- Documentação oficial: [https://www.mercadopago.com.br/developers/pt/docs](https://www.mercadopago.com.br/developers/pt/docs)
- SDKs: [https://www.mercadopago.com.br/developers/pt/docs/sdks-library/landing](https://www.mercadopago.com.br/developers/pt/docs/sdks-library/landing)
- Fórum: [https://www.mercadopago.com.br/developers/pt/support](https://www.mercadopago.com.br/developers/pt/support)

---

## Segurança

- ✅ Access Token nunca é exposto no frontend
- ✅ Todas as operações sensíveis são server-side
- ✅ Checkout hospedado pelo Mercado Pago (PCI Compliant)
- ✅ Verificação de pagamento antes de criar pedido
- ✅ Dados sensíveis não são salvos no banco
