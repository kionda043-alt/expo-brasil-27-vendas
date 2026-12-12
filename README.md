# ExpoCannabis Brasil 2027 · Venda de espaços (DEMO)

Demo para mostrar à ExpoCannabis Brasil como vender os estandes, oficinas e eventos da 5ª edição (2027) com o mesmo app de 2026. Proposta da Kionda. Todos os preços são fictícios.

- App público: https://kionda043-alt.github.io/expo-brasil-27-vendas/
- Painel da expo: https://kionda043-alt.github.io/expo-brasil-27-vendas/#admin

## O que tem
- Mapa oficial de 2026 (332 estandes) com cada estande em verde (livre), amarelo (reservado) ou cinza (vendido). Ao tocar: m², preço por m² e total.
- Oficinas, eventos/patrocínios e pontos de alimentação, cada um com preço e status.
- Reservar: o cliente deixa os dados e o espaço fica reservado.
- Pagar online: pagamento simulado, não cobra nada e não pede cartão.
- Painel: reservas, status dos estandes, preço por m² de cada setor, preço e status de oficinas e eventos, e reiniciar a demo. As mudanças aparecem ao vivo em todas as telas.
- Idiomas: português, espanhol e inglês. Funciona em pé e deitado (TV 16:9).

## Dados
Supabase (tabelas com prefixo `expo_br27_`). O público só lê a disponibilidade; reservas e pagamentos entram por funções e só o painel lê os dados dos clientes. Não usa nada das tabelas do app de 2026.
