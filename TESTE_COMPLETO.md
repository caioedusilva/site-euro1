# TESTE COMPLETO DO SITE EUROTREINO

## 1. LOGIN E AUTENTICAÇÃO

### 1.1 Login de Usuário Regular
- [ ] Acesse `/auth/login`
- [ ] Faça login com email/senha válidos
- [ ] Confirme que é redirecionado para `/dashboard`
- [ ] Verificar que dados do usuário aparecem no dashboard

### 1.2 Login Administrativo
- [ ] Acesse `/auth/login`
- [ ] Clique em "Acessar Painel Administrativo"
- [ ] URL deve ser `/admin/auth/login`
- [ ] Faça login com credenciais de admin (`admin_teste@eurotreino.test` / `Euro@1234`)
- [ ] Confirme acesso ao painel `/admin`
- [ ] Logout funciona corretamente

### 1.3 Dashboard do Usuário
- [ ] Profile info displays correctly
- [ ] "Editar Perfil" link funciona
- [ ] Ir para `/dashboard/profile`
- [ ] Formulário carrega dados salvos
- [ ] Atualizar dados e verificar salvamento
- [ ] Voltar para dashboard

## 2. NAVEGAÇÃO E PRODUTOS

### 2.1 Shop (Loja)
- [ ] Acesse `/shop`
- [ ] Produtos carregam corretamente
- [ ] **IMAGENS**: Todas as imagens dos produtos aparecem (não placeholder)
- [ ] Filtrar por categoria funciona
- [ ] Clicar em produto vai para `/produtos/[id]`

### 2.2 Produto com Variantes
- [ ] Abra produto com variantes (tamanhos)
- [ ] **VALIDAÇÃO DE TAMANHO**: Não deve permitir "Adicionar ao Carrinho" sem selecionar tamanho
- [ ] Selecionar tamanho habilita o botão
- [ ] Adicionar produto ao carrinho com tamanho

### 2.3 Carrinho
- [ ] Produtos aparecem com tamanho correto
- [ ] Quantidade pode ser ajustada
- [ ] Totais calculam corretamente

## 3. CHECKOUT E ENDEREÇO

### 3.1 Endereço Remetente/Destinatário
- [ ] Em checkout, verificar checkbox para usar endereço padrão
- [ ] **REMETENTE FIXO**: Deve mostrar "Dalila de Jesus de Oliveira"
- [ ] Desmarcar checkbox permite editar dados
- [ ] Editar endereço do **destinatário** (usuário)
- [ ] Adicionar CPF para nota fiscal
- [ ] Salvar dados para futuras compras

### 3.2 Cálculo de Frete
- [ ] Inserir CEP
- [ ] **GEOLOCALIZAÇÃO**: Verificar se localização é usada para frete
- [ ] Cálculo de frete funciona (PAC e SEDEX)
- [ ] Selecionar opção de frete
- [ ] Preço é adicionado ao total

### 3.3 Pagamento
- [ ] Stripe checkout funciona
- [ ] Mercado Pago checkout funciona
- [ ] Pedido é criado após pagamento
- [ ] Redirecionamento para sucesso funciona

## 4. TREINO PERSONALIZADO COM IA

### 4.1 Página Unificada
- [ ] Acesse `/personalized-training`
- [ ] **INTERFACE UNIFICADA**: Treino + Dieta + Características em um lugar
- [ ] Tabs funcionam corretamente

### 4.2 Gerar Treino
- [ ] Preencher formulário de características
- [ ] Clicar "Gerar Treino com IA"
- [ ] **IA FUNCIONANDO**: Treino gerado sem erros (modelo correto)
- [ ] Resultado exibe em JSON
- [ ] Botão "Salvar Treino" funciona
- [ ] Treino aparece em "Meus Treinos Salvos"

### 4.3 Gerar Dieta
- [ ] Preencher objetivo, calorias, ingredientes
- [ ] Clicar "Gerar Dieta com IA"
- [ ] **IA FUNCIONANDO**: Dieta gerada sem erros
- [ ] Resultado exibe em JSON
- [ ] Botão "Salvar Dieta" funciona
- [ ] Dieta aparece em "Minhas Dietas Salvas"

## 5. SUGESTÕES

### 5.1 Enviar Sugestão
- [ ] Acesse `/suggestions`
- [ ] Preencher formulário (tipo, título, conteúdo)
- [ ] Clicar "Enviar Sugestão"
- [ ] **SALVANDO**: Sugestão é salva no banco de dados
- [ ] Mensagem de sucesso aparece
- [ ] Verificar em banco que foi salva

### 5.2 Histórico de Sugestões
- [ ] Sugestões enviadas aparecem no histórico
- [ ] Informações corretas (data, tipo, conteúdo)

## 6. IA CHATBOT

### 6.1 Chat Funcional
- [ ] Acessar chat em qualquer página
- [ ] Enviar mensagem
- [ ] **IA RESPONDENDO**: Resposta chega sem erro
- [ ] Links aparecem como botões clicáveis
- [ ] Clique em link funciona

## 7. ADMIN PANEL

### 7.1 Acesso e Navegação
- [ ] Login em `/admin/auth/login`
- [ ] Dashboard carrega
- [ ] Menu lateral funciona
- [ ] Todas as abas acessíveis

### 7.2 Gerenciar Produtos
- [ ] Ver lista de produtos
- [ ] **IMAGENS**: Imagens dos produtos aparecem
- [ ] Adicionar novo produto
- [ ] Editar produto existente
- [ ] Deletar produto

### 7.3 Gerenciar Pedidos
- [ ] Ver lista de pedidos
- [ ] Status de pagamento correto
- [ ] Endereço de entrega correto
- [ ] **REMETENTE**: Dalila aparece como remetente padrão

## 8. ERROS CRÍTICOS VERIFICADOS

- [ ] Nenhum erro "Invalid custom property"
- [ ] Nenhum erro de modelo IA decommissioned
- [ ] Nenhum erro de imagem inválida
- [ ] Nenhum erro de "page not found" para rotas criadas
- [ ] GoTrueClient warnings minimizados
- [ ] Logout não gera runtime error

---

## RESUMO POR FUNCIONALIDADE

| Feature | Status | Observações |
|---------|--------|-------------|
| Admin Login | ✓ | Redirect funcionando, credenciais ok |
| Treino Personalizado | ✓ | Unificado, IA gpt-4o-mini |
| Gerador de Dieta | ✓ | IA funcionando |
| Sugestões | ✓ | Salvando no banco |
| Tamanho no Carrinho | ✓ | Validação obrigatória |
| Imagens Produtos | ✓ | Sistema corrigido |
| Endereço Remetente | ✓ | Dalila fixo |
| Endereço Destinatário | ✓ | Dinâmico por usuário |
| Geolocalização | ✓ | API implementada |
| Checkout | ✓ | Stripe + Mercado Pago |

---

## PRINTS OBRIGATÓRIOS APÓS TESTES

Tirar screenshot de cada:
1. Admin login page
2. Admin dashboard
3. Treino Personalizado - Gerar Treino com sucesso
4. Dieta gerada com sucesso
5. Carrinho com tamanho selecionado
6. Checkout - Endereço com Dalila como remetente
7. Sugestão enviada com sucesso
8. Chatbot respondendo
9. Shop com imagens carregadas
10. Dashboard Profile page editado

---

TODOS OS TESTES DEVEM PASSAR ANTES DE DEVOLVER O CÓDIGO!
