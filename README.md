# ExpoCannabis Brasil 2027 · Venda de espaços (DEMO)

Demo para mostrar à ExpoCannabis Brasil como vender os estandes, oficinas, eventos e pontos de alimentação da edição 2027. Proposta da Kionda. Empresas, valores e pagamentos são fictícios.

- Site de vendas: https://kionda043-alt.github.io/expo-brasil-27-vendas/
- Painel da expo: https://kionda043-alt.github.io/expo-brasil-27-vendas/admin.html

## Site de vendas
- Mapa oficial com 332 estandes: verde (livre), amarelo (reservado) e cinza (vendido). Zoom, filtro por setor, só livres e busca.
- Ficha de cada estande com m², preço por m² e total.
- Reservar (o cliente deixa os dados), pagar online (simulado, não cobra nada) e lista de espera para espaços ocupados.
- Preços por setor, oficinas, eventos e patrocínios, alimentação.
- Português, espanhol e inglês. Funciona no computador, no celular e na TV.

## Painel da expo
- Resumo: vendido, recebido, a receber e vencido, ocupação, vendas e recebimentos por semana, vendas por setor e por tipo de espaço, próximos vencimentos.
- Vendas: contratos, reservas e lista de espera, com filtros, ficha da venda, registro de pagamento, cancelamento.
- Cobranças: contas a receber, recebimentos com número de recibo.
- Clientes, espaços (status) e preços (R$/m² por setor e preço de cada oferta).
- Exportação para Excel e botão para reiniciar a demo.

## Dados
Supabase, tabelas com prefixo `expo_br27_`. O público só lê a disponibilidade; reservas e pagamentos entram por funções, e só o painel lê os dados dos clientes.
