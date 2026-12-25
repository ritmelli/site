// Textos da pagina em portugues, conferidos com o README e com os textos do app na versao 1.1.0.
// Campos com marcacao (strong, links, &nbsp;) entram com set:html; o resto e texto puro.
// Os titulos seguem o jeito do nome de uma musica: a faixa e, entre parenteses, a versao.

const baixar = 'https://github.com/ritmelli/ritmelli-releases/releases/latest/download/Ritmelli-setup.exe';

export default {
  lang: 'pt-BR',
  caminho: '/',
  ogLocale: 'pt_BR',
  ogLocaleAlt: 'en_US',
  ogImagem: '/og-pt.png',
  ogImagemAlt: 'Toque músicas no seu microfone (feat. sua voz), ao lado da janela do Ritmelli com as cores da capa que está tocando.',
  titulo: 'Ritmelli: toque músicas no seu microfone, no VRChat e no Discord',
  descricao:
    'App grátis para Windows que toca músicas, efeitos de voz e sons rápidos pelo seu microfone, no VRChat, no Discord e em outros jogos e chamadas. Seus amigos não instalam nada.',
  baixar,

  outraLingua: { href: '/en/', hreflang: 'en', lang: 'en', rotulo: 'English' },

  topo: { navAria: 'Principal', faz: 'O que ele faz', instalar: 'Como instalar', duvidas: 'Dúvidas', pular: 'Pular para o conteúdo' },

  botao: {
    pc: 'Baixar para Windows',
    pcCurto: 'Baixar',
    cel: 'Enviar o link para o seu PC',
    celCurto: 'Enviar ao PC',
    copiado: 'Link copiado. Abra no PC.',
  },

  inicio: {
    h1: 'Toque músicas no seu microfone',
    versao: '(feat. sua voz)',
    texto:
      'No VRChat, no Discord e em outros jogos e chamadas no PC, todo mundo ouve a música junto com a sua voz. Seus amigos não instalam nada.',
    nota: 'Grátis e de código aberto.<br>Windows 10 e 11, 64 bits.',
    chamada: {
      titulo: 'Na chamada',
      voce: 'Você',
      ondaAlt: 'A onda da música e da sua voz, saindo juntas pelo microfone.',
      amigos: [
        { nome: 'lua', fala: 'que música é essa??' },
        { nome: 'tavin', fala: 'aumenta!!' },
        { nome: 'duda', fala: 'manda o link depois' },
      ],
    },
    janelaTitulo: 'Demonstração da janela do Ritmelli, sem som',
    janelaAlt:
      'Janela do Ritmelli: a capa e a onda da música que toca, a busca do YouTube, a Prateleira com os discos, a próxima música e, à direita, Mixagem, Sons rápidos, Efeitos de voz e Troca de voz.',
    janelaPular: 'Pular a demonstração',
    legenda: 'Esta é a tela do app, aqui sem som e com músicas inventadas. Clique numa capa: a janela pega as cores dela.',
    legendaImagem: 'A janela pega as cores da capa da música que toca.',
  },

  passagem: {
    h2: 'Uma música entra na outra',
    versao: '(na batida)',
    paragrafos: [
      'Quando as duas têm batida firme e andamento parecido, a próxima entra no compasso: o Ritmelli ajusta o andamento dela e deixa o tom intacto. Quando não combinam, os volumes se cruzam.',
      'Busque no YouTube ou cole um link: a música começa na hora e fica guardada na sua <strong>Prateleira</strong>. Com <strong>Parecidas</strong> ligado, a fila se completa com músicas parecidas com a que você escolheu, em ordem de andamento.',
    ],
    palcoAria: 'A passagem de uma música para a outra, como o app mostra',
    deNovo: 'Ver a próxima passagem',
  },

  microfone: {
    h2: 'Tudo pelo microfone de sempre',
    versao: '(ao vivo)',
    paragrafos: [
      'O Ritmelli mistura a música no seu microfone de verdade, dentro do Windows, sem cabo virtual. O jogo continua usando o mesmo microfone, e a música sai com a sua voz: se você se muta no jogo, ela para junto.',
      'Os volumes são separados: em <strong>Mixagem</strong>, <strong>Jogo</strong> é o quanto os outros ouvem e <strong>Fone</strong> é o quanto você ouve, sem ouvir a própria voz.',
    ],
    pistaAlt: 'À direita, a onda da música em cima e a da sua voz embaixo. Elas passam pelo microfone, no centro, e saem juntas para a chamada.',
    ouvem: 'O que todo mundo ouve',
    musica: 'A música',
    voz: 'A sua voz',
    sons: 'Sons rápidos, por cima de tudo',
    sonsTexto:
      'Salve um som do YouTube com até 15&nbsp;segundos e ele vira um <strong>Som rápido</strong> sozinho. Aqui eles não fazem barulho: clique e veja o som entrar na onda.',
    nomes: ['Corneta', 'Palmas', 'Tambor', 'Sino', 'Vitória', 'Risada'],
  },

  voz: {
    h2: 'A sua voz',
    versao: '(12 remixes)',
    paragrafos: [
      'Escolha um efeito e fale: todo mundo ouve na hora. <strong>Cortar voz</strong> silencia só a sua voz, e a música continua.',
    ],
    pistaAlt: 'À direita, a onda da sua voz natural. Depois do microfone, a mesma voz com o efeito escolhido.',
    natural: 'A sua voz',
    ouvem: 'Eles ouvem:',
    escolha: 'Efeito de voz',
    troca: { titulo: 'Troca de voz', texto: 'Fale uma frase para o Ritmelli medir o seu tom e troque a sua voz, ao vivo, pela da <strong>Mina</strong> ou da <strong>Lira</strong>. Precisa de uma placa de vídeo compatível e atrasa um pouco a voz; os 12 efeitos funcionam sem placa.' },
  },

  celular: {
    h2: 'Do celular, sem sair do jogo',
    versao: '(controle remoto)',
    paragrafos: [
      'Leia o QR&nbsp;code com a câmera e pronto: o controle abre no navegador do celular, sem instalar nada nele. Troque de música, veja a fila, mude os volumes, corte a voz e solte os Sons rápidos.',
      'O celular precisa estar no Wi-Fi da mesma rede do computador.',
    ],
    altTocando: 'O controle no celular: capa, tempo da música, volumes do jogo e do fone, Sons rápidos e os botões Cortar voz, Efeitos, Fila e Prateleira.',
    altPassagem: 'O controle no celular durante a passagem: as duas capas lado a lado e as ondas alinhadas na batida.',
  },

  instalar: {
    h2: 'Baixe e instale',
    versao: '(o Windows vai reclamar)',
    texto:
      'O Ritmelli ainda não tem assinatura de código, o selo que diz ao Windows quem publicou o app. Por isso o navegador e o Windows avisam. O instalador vem direto do GitHub do projeto, e o código é aberto para quem quiser conferir.',
    passos: [
      {
        h3: 'Baixe e mantenha o arquivo',
        p: 'Se o navegador disser que o arquivo não é baixado com frequência, escolha manter. No Edge:',
        caixa: { titulo: 'Ritmelli-setup.exe', texto: '', teclas: ['...', 'Manter', 'Mostrar mais', 'Manter assim mesmo'] },
      },
      {
        h3: 'Abra e siga em frente',
        p: 'Quando esta tela azul aparecer, o botão certo fica escondido:',
        caixa: { titulo: 'O Windows protegeu o computador', texto: '', teclas: ['Mais informações', 'Executar assim mesmo'] },
      },
      {
        h3: 'Permita e comece',
        p: 'O instalador prepara os seus microfones, e o som do PC para por alguns segundos. Instale fora de jogos e chamadas.',
        caixa: { titulo: 'Permitir alterações no dispositivo?', texto: '', teclas: ['Sim'] },
      },
    ],
    discord:
      '<strong>No Discord,</strong> em Configurações de usuário, Voz e vídeo, escolha <strong>Estúdio</strong> em Perfil de entrada. O Isolamento de voz corta a música. Em outros jogos e chamadas, desligue a supressão de ruído.',
    nota: 'Atualiza sozinho quando você fecha o app.',
  },

  duvidas: {
    h2: 'Dúvidas',
    itens: [
      {
        id: '',
        pergunta: 'É um mod? Mexe no jogo?',
        resposta:
          '<p>Não. O Ritmelli não altera o VRChat, o Discord nem nenhum outro jogo ou app. Ele mistura a música, os efeitos e os sons no seu microfone, e tudo chega ao jogo pelo mesmo caminho da sua voz.</p>',
      },
      {
        id: '',
        pergunta: 'Quanto custa?',
        resposta: '<p>Nada. O Ritmelli é grátis e de código aberto, com a licença GPLv3.</p>',
      },
      {
        id: 'bloqueio',
        pergunta: 'O Windows ou o antivírus bloqueou de vez. E agora?',
        resposta:
          '<p>Se não aparece “Executar assim mesmo”, em geral é o Controle Inteligente de Aplicativos, do Windows 11. Ele bloqueia apps sem assinatura que não reconhece e não deixa liberar um só. Se foi ele que bloqueou, o Ritmelli só instala e funciona com ele desligado: Segurança do Windows, Controle de aplicativos e do navegador, Configurações do Controle Inteligente de Aplicativos. Desligar vale para todos os apps do PC. Num Windows 11 atualizado dá para religar depois, mas aí ele pode bloquear o Ritmelli de novo.</p><p>Se foi o antivírus, restaure o arquivo da quarentena e adicione o Ritmelli às exceções. Se puder, <a href="https://github.com/ritmelli/ritmelli/issues">conte para nós</a> qual antivírus foi e o que ele disse.</p>',
      },
      {
        id: '',
        pergunta: 'Funciona no meu PC?',
        resposta:
          '<p>Funciona no Windows 10 e no 11 de 64 bits, com processador Intel ou AMD, fora do modo S (o que só aceita apps da Microsoft Store). Para conferir, abra Configurações, Sistema, Sobre: em Tipo de sistema deve aparecer “Sistema operacional de 64 bits, processador baseado em x64”, e em Edição não deve aparecer “modo S”. Em PC com processador ARM, como o Snapdragon, o instalador avisa e para.</p><p>Não precisa de placa de vídeo. Só a Troca de voz usa uma.</p>',
      },
      {
        id: '',
        pergunta: 'Funciona no console, no celular ou no Quest?',
        resposta:
          '<p>O jogo ou a chamada precisa rodar no mesmo computador que o Ritmelli e deixar escolher o microfone. Num console, num celular ou no VRChat direto no Quest, sem PC, a música não chega.</p>',
      },
      {
        id: '',
        pergunta: 'Ninguém ouve a música. O que eu olho?',
        resposta:
          '<p>O microfone escolhido no jogo e na chamada precisa ser o mesmo do Ritmelli: clique no ícone do headset, no topo da janela, para ver qual é. Confira também se você não está mutado e, se usa push-to-talk, se a tecla está pressionada. Se a música sai cortada, é a supressão de ruído do jogo ou da chamada: desligue.</p>',
      },
    ],
  },

  doca: {
    aria: 'Baixar e navegar',
    aSeguir: 'A seguir:',
    pausar: 'Pausar as animações',
    tocar: 'Retomar as animações',
  },

  rodape: {
    privacidade: 'Privacidade',
    privacidadeHref: 'https://github.com/ritmelli/ritmelli/blob/main/PRIVACIDADE.md',
    assinatura: 'Política de assinatura de código',
    licenca: 'Licença GPLv3',
    codigo: 'Código-fonte',
    novidades: 'Novidades da versão',
    aviso:
      'VRChat, Discord, YouTube e Windows são marcas de seus donos, sem vínculo com o Ritmelli. As músicas e as capas desta página são inventadas. Você é responsável pelo que toca no microfone, inclusive pelos direitos das músicas.',
  },

  // textos que o script da pagina usa
  js: {
    recusa: 'Isto é uma demonstração. Baixe o Ritmelli para usar de verdade.',
    compartilhar: 'Toque músicas no seu microfone. Abra no PC para baixar.',
    abraNoPc: 'Abra {host} no PC',
  },
};
