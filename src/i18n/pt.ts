// Textos da pagina em portugues: exatamente os do mock aprovado.
// Campos com marcacao (strong, links, &nbsp;) entram com set:html; o resto e texto puro.

const baixar = 'https://github.com/ritmelli/ritmelli-releases/releases/latest/download/Ritmelli-setup.exe';

export default {
  lang: 'pt-BR',
  caminho: '/',
  ogLocale: 'pt_BR',
  ogLocaleAlt: 'en_US',
  ogImagem: '/og-pt.png',
  ogImagemAlt: 'A sala em pixel art do Ritmelli, com a vitrola tocando e os amigos reagindo em balões.',
  titulo: 'Ritmelli: toque músicas no seu microfone, no VRChat e no Discord',
  descricao:
    'Player de música e soundboard para VRChat e Discord, grátis para Windows: todos ouvem a música junto com a sua voz, e seus amigos não instalam nada.',
  baixar,

  outraLingua: { href: '/en/', hreflang: 'en', lang: 'en', rotulo: 'English', sigla: 'EN' },

  topo: {
    navAria: 'Principal',
    dj: 'DJ automático',
    voz: 'Voice changer',
    soundboard: 'Soundboard',
    duvidas: 'Dúvidas',
    baixarPc: 'Baixar',
    baixarCel: 'Link para o PC',
    copiado: 'Copiado',
  },

  sala: {
    h1: 'Toque músicas no seu microfone.',
    texto:
      'No VRChat, no Discord e em outros jogos e chamadas no PC, todos ouvem a música, os efeitos na sua voz e o soundboard pelo microfone de sempre. Seus amigos não precisam instalar nada.',
    baixarPc: 'Baixar grátis para Windows',
    baixarCel: 'Enviar o link para o seu PC',
    copiado: 'Link copiado. Abra no PC.',
    ver: 'Veja o que muda na call',
    nota:
      '<span class="so-cel">Grátis, para </span>Windows 10 e 11 de 64 bits, PC Intel ou AMD.<span class="so-pc"> Grátis e de código aberto.</span><br>O app ainda não é assinado; o navegador e o Windows avisam: <a href="#aviso">veja o que fazer</a>.',
    cenaAria:
      'Uma vitrola toca num rack de madeira, com discos, uma luminária laranja e uma planta, e os amigos reagem em balões: lua, que música é essa?; tavin, aumenta!; duda, manda o link depois.',
    baloes: [
      { nome: 'lua', fala: 'que música é essa??' },
      { nome: 'tavin', fala: 'aumenta!!' },
      { nome: 'duda', fala: 'manda o link depois' },
    ],
  },

  atalhos: {
    aria: 'Principais recursos',
    dj: { titulo: 'DJ automático', sub: 'Troca no BPM e fila sem parar' },
    voz: { titulo: 'Voice changer', sub: '12 efeitos e a nova Troca de voz' },
    soundboard: { titulo: 'Soundboard e celular', sub: 'Sons rápidos por cima da música' },
  },

  dj: {
    balao: { nome: 'tavin', fala: 'pera, você virou DJ?? entrou certinho na batida' },
    tocaAlt: 'Toca-discos A no ar, exibindo a música atual, o tempo e 101,0 BPM.',
    visorAlt:
      'Visor no meio da transição no ritmo: a onda laranja da música que sai e a onda azul da que entra, com as batidas alinhadas, No ritmo -1,9% e 101,0/103,0 BPM.',
    syncAria: 'Demonstração visual do alinhamento de batidas entre dois toca-discos',
    syncEstado: 'No compasso: 101,0 e 103,0 BPM alinhados',
    btnVirada: 'Simular virada',
    bpmA: '101,0',
    bpmB: '101,0',
    legenda: ['Andamento ajustado, <b>tom intacto</b>', 'Sem batida próxima: <b>crossfade limpo</b>'],
    h2: 'A próxima música já entra na batida, como se tivesse um DJ na chamada',
    paragrafos: [
      'Busque qualquer música pelo nome no YouTube ou cole um link. Ela começa a tocar na hora, entra na fila <strong>A seguir</strong> e fica guardada na sua <strong>Prateleira</strong>.',
      'Quando as duas faixas têm batida estável e BPM próximo, o Ritmelli ajusta o andamento mantendo o tom intacto e encaixa a próxima no compasso. Quando não combinam no ritmo, ele faz um crossfade suave.',
    ],
    notas: [
      '<strong>Automático ligado de fábrica:</strong> mantém a fila cheia com músicas parecidas, em ordem de andamento, e você desliga na chave do toca-discos quando quiser.',
      '<strong>Volume automático:</strong> nivela faixas altas e baixas para ninguém levar susto na chamada.',
    ],
  },

  voz: {
    balao: { nome: 'lua', fala: 'ué, quem entrou na call com voz de Mina??' },
    pedaisEsqAlt:
      'Primeira pedaleira do Ritmelli com os efeitos Rádio de polícia, Megafone, Locutor FM, Eco, Banheiro e Catedral.',
    pedaisDirAlt:
      'Segunda pedaleira do Ritmelli com os efeitos Robô, Voz grave, Esquilo, Demônio, Troca de voz e Alto-falante estourado.',
    seletorAria: 'Escolher a voz do pedal Troca de voz',
    h2: 'Doze efeitos de voz ao vivo e a troca para outra voz',
    paragrafos: [
      'Pise em um pedal e fale na hora como <strong>Rádio de polícia</strong>, <strong>Megafone</strong>, <strong>Locutor FM</strong>, <strong>Eco</strong>, <strong>Banheiro</strong>, <strong>Catedral</strong>, <strong>Robô</strong>, <strong>Voz grave</strong>, <strong>Esquilo</strong>, <strong>Demônio</strong>, <strong>Alienígena</strong> ou <strong>Alto-falante estourado</strong>.',
      'E o pedal <strong>Troca de voz</strong> troca a sua voz por outra, ao vivo: você fala uma frase para ele medir o seu tom e escolhe a voz da <strong>Mina</strong> ou da <strong>Lira</strong>.',
    ],
    notas: [
      '<strong>Sem exigir placa de vídeo nos 12 efeitos:</strong> todos rodam no processador. Apenas a Troca de voz usa placa de vídeo (o instalador baixa cerca de 325&nbsp;MB de vozes; sem placa de vídeo, fica o pedal Alienígena).',
      '<strong>Teste em segredo:</strong> ligue <strong>Silenciar voz</strong> no topo do app para manter só a música na chamada, e ative <strong>Ouvir minha voz</strong> no controle do celular para escutar o efeito no seu fone.',
    ],
  },

  sb: {
    balao: { nome: 'duda', fala: 'hahaha essa buzina bem na hora do clutch' },
    mixerAlt:
      'Mixer do Ritmelli com os medidores Voz, Disco e Jogo e os controles Disco no jogo, Disco no fone e Voz.',
    padsAlt: 'Grade de Sons rápidos com um pad de buzina pronto para tocar.',
    gatilhosTitulo: 'Teste a reação na chamada (demonstração visual):',
    pads: [
      { rotulo: 'Buzina', tempo: '0:03', fala: 'hahaha essa buzina bem na hora do clutch' },
      { rotulo: 'Meme', tempo: '0:06', fala: 'que corte seco, para tudo kkkk' },
      { rotulo: 'Efeito', tempo: '0:04', fala: 'toca isso de novo quando ele errar' },
    ],
    celularAlt: 'Botão Celular do Ritmelli.',
    celularTexto:
      '<strong>Controle no celular sem dar Alt+Tab:</strong> leia o QR&nbsp;code ou use o código de 6 dígitos na mesma rede do PC. Troque músicas e dispare os Sons rápidos direto do navegador.',
    h2: 'Soundboard por cima da música, no PC ou direto do celular',
    paragrafos: [
      'Os <strong>Sons rápidos</strong> funcionam com qualquer áudio do YouTube: busque buzina, efeito ou meme, e qualquer som de até 15&nbsp;segundos entra nos pads sozinho. Sons mais longos entram pelo menu do disco na Prateleira e tocam até os 2 primeiros minutos.',
      'No mixer ao lado, você regula <strong>Disco no jogo</strong> (o que os outros ouvem) separado de <strong>Disco no fone</strong> (o que você ouve, sem retorno da própria voz).',
    ],
    notas: [
      '<strong>Sem sair do jogo:</strong> abra o controle no navegador do celular para disparar pads e trocar faixas enquanto joga.',
      '<strong>Misturado no microfone:</strong> o som do pad entra por cima da música e chega limpo para quem está na sala ou na chamada.',
    ],
  },

  rack: {
    appAlt:
      'Janela real completa do Ritmelli tocando: busca do YouTube no topo, fila A seguir, Prateleira, dois toca-discos, visor de transição no ritmo, mixer, Sons rápidos e as duas pedaleiras de voz.',
    h2: 'Tudo isso numa única janela, sem cabo virtual',
    texto:
      'Esta é a tela real do Ritmelli. O instalador adiciona um filtro a todos os microfones do seu Windows, sem driver virtual nem configuração de som. Funciona no VRChat, no Discord e em qualquer jogo ou app de chamada no mesmo PC que permita escolher o microfone.',
    nao: 'Se você joga ou faz a chamada em outro aparelho (console, celular ou VRChat direto no Quest, sem PC), a música não chega lá.',
    micAlt: 'Botão Microfone e fone do Ritmelli.',
    idiomas: 'Português e inglês',
  },

  passos: {
    h2: 'Como funciona',
    itens: [
      {
        h3: 'Instale no PC',
        p: 'O instalador coloca o filtro do Ritmelli em todos os microfones do Windows, sem cabo virtual. Instale fora de jogos e chamadas: o som do PC fica mudo por alguns segundos.',
      },
      {
        h3: 'Escolha a música ou o som',
        p: 'Busque no YouTube ou cole um link. Músicas tocam nos toca-discos; sons de até 15&nbsp;segundos vão direto para os Sons rápidos.',
      },
      {
        h3: 'Todos ouvem pelo seu microfone',
        p: 'A música se cala junto com a sua voz ao mutar no jogo ou na chamada, ou ao soltar o <span class="inteiro">push-to-talk</span>. No Discord, em Configurações de usuário, Voz e vídeo, Perfil de entrada, use <strong>Estúdio</strong> (ou Personalizado sem supressão de ruído), pois o perfil Isolamento de Voz corta a música.',
      },
    ],
    nota: 'Atualização automática ao fechar o app. <span class="inteiro">Código aberto no <a href="https://github.com/ritmelli/ritmelli">GitHub</a>.</span>',
  },

  duvidas: {
    h2: 'Dúvidas',
    itens: [
      {
        id: '',
        aberta: true,
        pergunta: 'É um mod? Altera o jogo?',
        resposta:
          '<p>Não. O Ritmelli não altera o VRChat, o Discord nem outros jogos e apps: ele mistura a música, os efeitos de voz e o soundboard no seu microfone, e tudo chega ao jogo ou à chamada pelo mesmo caminho da sua voz.</p>',
      },
      {
        id: '',
        aberta: false,
        pergunta: 'Quanto custa?',
        resposta:
          '<p>Nada. O Ritmelli é grátis, sem limite e de código aberto (licença GPLv3). O único produto pago previsto é a Mina, uma DJ de IA que vai ouvir a chamada no Discord e tocar no seu Ritmelli os pedidos de quem estiver nela. O Ritmelli continua grátis.</p>',
      },
      {
        id: 'aviso',
        aberta: false,
        pergunta: 'O navegador e o Windows avisaram. É seguro?',
        resposta:
          '<p>Baixado por esta página, sim: o instalador vem direto do GitHub do Ritmelli, e o código é aberto para quem quiser conferir. Os avisos aparecem porque o Ritmelli ainda não tem assinatura de código, o selo que mostra ao Windows quem publicou o app. Siga estes passos:</p><ol class="passo-a-passo"><li>No navegador, escolha manter o arquivo. No&nbsp;Edge: <span class="tecla">...</span>, <span class="tecla">Manter</span>, <span class="tecla">Mostrar mais</span>, <span class="tecla">Manter assim mesmo</span>.</li><li>Em “O Windows protegeu o computador”, clique em <span class="tecla">Mais informações</span> e depois em <span class="tecla">Executar assim mesmo</span>.</li><li>Quando o Windows pedir permissão, <span class="inteiro">responda <span class="tecla">Sim</span>.</span></li></ol><p>Se o Windows bloquear sem opção de executar, em geral é o Controle Inteligente de Aplicativos (no app Segurança do Windows, em Controle de aplicativos e do navegador): o Ritmelli só funciona com ele desligado. Desligar vale para todos os apps do PC; num Windows 11 atualizado, você pode religá-lo a qualquer hora, mas ele volta a bloquear o Ritmelli.</p><p>Se o antivírus bloquear ou apagar o Ritmelli baixado por esta página, em geral também é pela falta de assinatura: restaure o arquivo da quarentena e adicione o Ritmelli às exceções.</p>',
      },
      {
        id: '',
        aberta: false,
        pergunta: 'Funciona no meu PC?',
        resposta:
          '<p>Funciona no Windows 10 e 11 de 64 bits, em PC com processador Intel ou AMD (x64), fora do modo S (o modo que só aceita apps da Microsoft Store). Para conferir, abra Configurações, Sistema, Sobre: em Tipo de sistema deve aparecer “Sistema operacional de 64 bits, processador baseado em x64”, e em Edição não deve aparecer “modo S”.</p><p>Em PC com processador ARM (Snapdragon, por exemplo), o instalador avisa e não continua. O app não exige placa de vídeo para funcionar e os doze efeitos de voz rodam no processador; apenas o pedal Troca de voz (Mina e Lira) precisa de placa de vídeo (sem ela, ele não aparece e fica o Alienígena). No Windows 11, se o Controle Inteligente de Aplicativos estiver ligado, ele bloqueia o Ritmelli (<a href="#aviso">veja o que fazer</a>).</p>',
      },
    ],
  },

  rodape: {
    privacidade: 'Privacidade',
    privacidadeHref: 'https://github.com/ritmelli/ritmelli/blob/main/PRIVACIDADE.md',
    assinatura: 'Política de assinatura de código',
    licenca: 'Licença GPLv3',
    codigo: 'Código-fonte',
    aviso:
      'O Ritmelli é software livre, grátis e sem limite. VRChat, Discord e YouTube são marcas de seus respectivos donos, sem vínculo com o Ritmelli. Você é responsável pelo que toca no microfone, inclusive pelos direitos das músicas.',
  },

  // textos que o script da pagina troca na hora
  js: {
    bpmAjustando: '103,0',
    bpmTravado: '101,0',
    alinhando: 'Alinhando deck B (103,0 para 101,0 BPM)...',
    balaoVirada: 'olha a próxima música entrando...',
    travado: 'No compasso: transição limpa no ritmo',
    balaoDj: 'pera, você virou DJ?? entrou certinho na batida',
    falas: {
      mina: 'ué, quem entrou na call com voz de Mina??',
      lira: 'caramba, a voz da Lira ficou natural demais',
    },
    pedalAlt: 'O pedal Troca de voz do Ritmelli, com a voz {voz} no visor.',
    compartilhar: 'Toque músicas no seu microfone. Abra no PC para baixar.',
    abraNoPc: 'Abra {host} no PC',
  },
};
