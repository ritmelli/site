// Page copy in English (American English, second person), checked against the README and the texts of the app at 1.1.0.
// Fields with markup (strong, links, &nbsp;) are rendered with set:html; the rest is plain text.
// The headings read like the name of a song: the track and, in parentheses, the version.
import type pt from './pt';

const download = 'https://github.com/ritmelli/ritmelli-releases/releases/latest/download/Ritmelli-setup.exe';

const en: typeof pt = {
  lang: 'en',
  caminho: '/en/',
  ogLocale: 'en_US',
  ogLocaleAlt: 'pt_BR',
  ogImagem: '/og-en.png',
  ogImagemAlt: 'Play music through your mic (feat. your voice), next to the Ritmelli window in the colors of the cover that is playing.',
  titulo: 'Ritmelli: play music through your mic in VRChat and Discord',
  descricao:
    "Free Windows app that plays music, voice effects, and quick sounds through your mic in VRChat, Discord, and other games and calls. Your friends don't install anything.",
  baixar: download,

  outraLingua: { href: '/', hreflang: 'pt-BR', lang: 'pt-BR', rotulo: 'Português' },

  topo: { navAria: 'Main', faz: 'What it does', instalar: 'How to install', duvidas: 'FAQ', pular: 'Skip to content' },

  botao: {
    pc: 'Download for Windows',
    pcCurto: 'Download',
    cel: 'Send the link to your PC',
    celCurto: 'Send to PC',
    copiado: 'Link copied. Open it on your PC.',
  },

  inicio: {
    h1: 'Play music through your mic',
    versao: '(feat. your voice)',
    texto:
      "In VRChat, Discord, and other games and calls on your PC, everyone hears the music along with your voice. Your friends don't install anything.",
    nota: 'Free and open source.<br>Windows 10 and 11, 64-bit.',
    chamada: {
      titulo: 'In the call',
      voce: 'You',
      ondaAlt: 'The waveform of the music and of your voice, going out together through the mic.',
      amigos: [
        { nome: 'lua', fala: 'what song is this??' },
        { nome: 'tavin', fala: 'turn it up!!' },
        { nome: 'duda', fala: 'send me the link later' },
      ],
    },
    janelaTitulo: 'Demo of the Ritmelli window, with no sound',
    janelaAlt:
      'Ritmelli window: the cover and the waveform of the song that is playing, the YouTube search, the Shelf with its records, the next song and, on the right, Mix, Quick sounds, Voice effects, and Voice changer.',
    janelaPular: 'Skip the demo',
    legenda: "This is the app's own screen, here with no sound and made-up songs. Click a cover: the window takes on its colors.",
    legendaImagem: 'The window takes on the colors of the cover that is playing.',
  },

  passagem: {
    h2: 'One song rolls into the next',
    versao: '(on the beat)',
    paragrafos: [
      "When both have a steady beat and close tempos, the next one comes in on the beat: Ritmelli adjusts its tempo and leaves the key untouched. When they don't match, the volumes cross.",
      'Search YouTube or paste a link: the song starts right away and stays on your <strong>Shelf</strong>. With <strong>Autoplay</strong> on, the queue fills up with songs like the one you chose, in tempo order.',
    ],
    palcoAria: 'One song mixing into the next, as the app shows it',
    deNovo: 'See the next mix',
  },

  microfone: {
    h2: 'All through your usual mic',
    versao: '(live)',
    paragrafos: [
      'Ritmelli mixes the music into your real microphone, inside Windows, with no virtual cable. The game keeps using the same mic, and the music goes out with your voice: mute yourself in the game, and it stops too.',
      'The volumes are separate: in <strong>Mix</strong>, <strong>Game</strong> is how loud others hear the music and <strong>Headphones</strong> is how loud you hear it, without hearing yourself.',
    ],
    pistaAlt: 'On the right, the waveform of the music on top and of your voice below. They pass through the mic, in the center, and go out to the call together.',
    ouvem: 'What everyone hears',
    musica: 'The music',
    voz: 'Your voice',
    sons: 'Quick sounds, on top of it all',
    sonsTexto:
      "Save a YouTube sound of up to 15&nbsp;seconds and it becomes a <strong>Quick sound</strong> on its own. They're silent here: click one and watch it enter the waveform.",
    nomes: ['Fanfare', 'Applause', 'Drum roll', 'Bell', 'Victory', 'Laughter'],
  },

  voz: {
    h2: 'Your voice',
    versao: '(12 remixes)',
    paragrafos: [
      'Pick an effect and talk: everyone hears it right away. <strong>Mute voice</strong> silences only your voice, and the music keeps playing.',
    ],
    pistaAlt: 'On the right, the waveform of your natural voice. Past the mic, the same voice with the effect you picked.',
    natural: 'Your voice',
    ouvem: 'They hear:',
    escolha: 'Voice effect',
    troca: { titulo: 'Voice changer', texto: 'Say a sentence so Ritmelli can measure your pitch, then swap your voice, live, for <strong>Mina</strong> or <strong>Lira</strong>. It needs a compatible graphics card and delays your voice a little; the 12 effects work without one.' },
  },

  celular: {
    h2: 'From your phone, without leaving the game',
    versao: '(remote control)',
    paragrafos: [
      "Scan the QR&nbsp;code with your camera and you're set: the remote opens in your phone's browser, with nothing to install on it. Change songs, see the queue, set the volumes, mute your voice, and fire off Quick sounds.",
      'Your phone must be on Wi-Fi, on the same network as the computer.',
    ],
    altTocando: 'The phone remote: cover, song time, game and headphones volumes, Quick sounds, and the Mute voice, Effects, Queue, and Shelf buttons.',
    altPassagem: 'The phone remote during a mix: the two covers side by side and the waveforms lined up on the beat.',
  },

  instalar: {
    h2: 'Download and install',
    versao: '(Windows will complain)',
    texto:
      "Ritmelli isn't code-signed yet; a code signature is the seal that tells Windows who published an app. That's why your browser and Windows warn you. The installer comes straight from the project's GitHub, and the code is open for anyone to check.",
    passos: [
      {
        h3: 'Download it and keep the file',
        p: "If your browser says the file isn't commonly downloaded, choose to keep it. In Edge:",
        caixa: { titulo: 'Ritmelli-setup.exe', texto: '', teclas: ['...', 'Keep', 'Show more', 'Keep anyway'] },
      },
      {
        h3: 'Open it and go ahead',
        p: 'When this blue screen shows up, the right button is hidden:',
        caixa: { titulo: 'Windows protected your PC', texto: '', teclas: ['More info', 'Run anyway'] },
      },
      {
        h3: 'Allow it and start',
        p: "The installer sets up your microphones, and the computer's sound stops for a few seconds. Install it when you aren't in a game or call.",
        caixa: { titulo: 'Allow changes to your device?', texto: '', teclas: ['Yes'] },
      },
    ],
    discord:
      '<strong>In Discord,</strong> under User Settings, Voice &amp; Video, choose <strong>Studio</strong> as the Input Profile. Voice Isolation cuts the music out. In other games and calls, turn off noise suppression.',
    nota: 'Updates itself when you close the app.',
  },

  duvidas: {
    h2: 'FAQ',
    itens: [
      {
        id: '',
        pergunta: 'Is it a mod? Does it change the game?',
        resposta:
          "<p>No. Ritmelli doesn't modify VRChat, Discord, or any other game or app. It mixes the music, the effects, and the sounds into your mic, and everything reaches the game the same way your voice does.</p>",
      },
      {
        id: '',
        pergunta: 'How much does it cost?',
        resposta: '<p>Nothing. Ritmelli is free and open source, under the GPLv3 license.</p>',
      },
      {
        id: 'bloqueio',
        pergunta: 'Windows or my antivirus blocked it for good. Now what?',
        resposta:
          '<p>If there\'s no “Run anyway”, it\'s usually Smart App Control, in Windows 11. It blocks unsigned apps it doesn\'t recognize, and you can\'t allow just one. If that\'s what blocked it, Ritmelli only installs and runs with it turned off: Windows Security, App &amp; browser control, Smart App Control settings. That setting covers every app on your PC. On an up-to-date Windows 11 you can turn it back on later, but then it may block Ritmelli again.</p><p>If it was your antivirus, restore the file from quarantine and add an exception for Ritmelli. If you can, <a href="https://github.com/ritmelli/ritmelli/issues">tell us</a> which antivirus it was and what it said.</p>',
      },
      {
        id: '',
        pergunta: 'Will it work on my PC?',
        resposta:
          "<p>It works on 64-bit Windows 10 and 11, with an Intel or AMD processor, outside S mode (the one that only allows apps from the Microsoft Store). To check, open Settings, System, About: System type must say “64-bit operating system, x64-based processor”, and Edition must not say “S mode”. On a PC with an ARM processor, such as Snapdragon, the installer tells you and stops.</p><p>You don't need a graphics card. Only the Voice changer uses one.</p>",
      },
      {
        id: '',
        pergunta: 'Does it work on a console, a phone, or Quest?',
        resposta:
          "<p>The game or call must run on the same computer as Ritmelli and let you choose a microphone. On a console, on a phone, or in VRChat running on Quest without a PC, the music doesn't get there.</p>",
      },
      {
        id: '',
        pergunta: 'Nobody hears the music. What do I check?',
        resposta:
          "<p>The microphone chosen in the game and the call must be the one in Ritmelli: click the headset icon at the top of the window to see which it is. Also check that you aren't muted and, if you use push-to-talk, that you're holding the key. If the music comes out choppy, it's the noise suppression of the game or the call: turn it off.</p>",
      },
    ],
  },

  doca: {
    aria: 'Download and navigate',
    aSeguir: 'Up next:',
    pausar: 'Pause the animations',
    tocar: 'Resume the animations',
  },

  rodape: {
    privacidade: 'Privacy',
    privacidadeHref: 'https://github.com/ritmelli/ritmelli/blob/main/PRIVACIDADE.md#ritmelli-privacy-policy',
    assinatura: 'Code signing policy',
    licenca: 'GPLv3 license',
    codigo: 'Source code',
    novidades: "What's new",
    aviso:
      'VRChat, Discord, YouTube, and Windows are trademarks of their owners and are not affiliated with Ritmelli. The songs and covers on this page are made up. You are responsible for what you play through your mic, including the rights to the music.',
  },

  js: {
    recusa: 'This is a demo. Download Ritmelli to use it for real.',
    compartilhar: 'Play music through your mic. Open it on your PC to download.',
    abraNoPc: 'Open {host} on your PC',
  },
};

export default en;
