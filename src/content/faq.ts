export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQ: FaqItem[] = [
  {
    q: "Como funciona o IPTV Premiere para assistir jogos ao vivo?",
    a: "O IPTV Premiere entrega mais de 35.000 canais ao vivo — incluindo grade completa de esportes, futebol nacional e internacional, filmes e séries — em 4K, Full HD 60fps, HD e SD. Você solicita o acesso pelo WhatsApp, insere a lista no player da sua Smart TV, celular ou TV Box e começa a assistir em poucos minutos.",
  },
  {
    q: "O sinal tem muito atraso (delay) nos gols durante clássicos?",
    a: "Não. Nossa infraestrutura utiliza CDN dedicada no Brasil, rotas de baixa latência e compressão H265 (HEVC), reduzindo drasticamente o atraso em comparação a listas comuns. Assim você comemora cada gol quase em tempo real, sem levar spoiler do vizinho ou das notificações no celular.",
  },
  {
    q: "O IPTV Premiere trava em horários de pico ou rodadas simultâneas?",
    a: "Não trava. Nossos servidores são dimensionados especificamente para suportar finais de campeonato, clássicos de domingo e rodadas cheias do Brasileirão e Copa do Brasil, mantendo a taxa estável em 60fps mesmo com milhares de torcedores conectados ao mesmo tempo.",
  },
  {
    q: "Qual a diferença dos canais esportivos em 60fps?",
    a: "Transmissões esportivas em 60 quadros por segundo (60fps) eliminam o rastro da bola em lances rápidos, cruzamentos e replays. A fluidez fica idêntica à TV por assinatura tradicional — com nitidez superior em 4K e Full HD.",
  },
  {
    q: "Posso fazer um teste grátis antes do próximo jogo?",
    a: "Sim! Liberamos teste grátis pelo WhatsApp sem pedir cartão de crédito. Você pode testar os canais de esportes, conferir o baixo delay na sua Smart TV ou celular e validar a estabilidade antes de escolher qualquer plano.",
  },
  {
    q: "Em quais aparelhos posso assistir o IPTV Premiere?",
    a: "Funciona em Smart TVs Samsung (Tizen), LG (webOS), Android TV, Google TV, Roku, TV Box Android, Amazon Fire TV Stick, celulares Android e iPhone, computadores e receptores MAG — com suporte total a M3U, HLS, MPEGTS e RTMP.",
  },
];

export const FULL_FAQ: FaqItem[] = [
  ...HOME_FAQ,
  {
    q: "Além de futebol, quais outros esportes e conteúdos estão incluídos?",
    a: "Além de Brasileirão Séries A e B, Copa do Brasil, estaduais, Libertadores, Sul-Americana e ligas europeias, a grade inclui UFC e lutas pay-per-view, Fórmula 1, NBA, NFL, tênis, vôlei, além de milhares de filmes, séries, desenhos infantis e categoria Adulto (+18) com bloqueio por senha.",
  },
  {
    q: "Qual velocidade de internet é recomendada para jogos em 4K 60fps?",
    a: "Para transmissões em HD e Full HD 60fps, recomendamos a partir de 15 Mbps estáveis. Para canais em 4K H265 sem engasgos, 30 Mbps ou mais garantem máxima folga. Na Smart TV, usar cabo Ethernet ou Wi-Fi 5 GHz melhora ainda mais a estabilidade.",
  },
  {
    q: "Posso assistir em mais de uma tela ao mesmo tempo?",
    a: "Cada assinatura padrão contempla uma conexão simultânea ativa, permitindo instalar o app em vários dispositivos e alternar entre TV da sala e celular. Se quiser assistir dois jogos simultaneamente em telas diferentes, basta solicitar ponto adicional no nosso WhatsApp.",
  },
  {
    q: "Como funciona o pagamento e a renovação dos planos?",
    a: "Você escolhe entre Mensal (R$35), Trimestral (R$100), Semestral (R$170) ou Anual (R$300), paga de forma segura via Pix, cartão ou boleto pelo link oficial e recebe a ativação em minutos. Não há cobrança automática no cartão — você renova quando desejar mantendo seus canais favoritos.",
  },
];
