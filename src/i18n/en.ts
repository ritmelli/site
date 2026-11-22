// Page copy in English (American English, second person).
// Fields with markup (strong, links, &nbsp;) are rendered with set:html; the rest is plain text.
import type pt from './pt';

const download = 'https://github.com/ritmelli/ritmelli-releases/releases/latest/download/Ritmelli-setup.exe';

const en: typeof pt = {
  lang: 'en',
  caminho: '/en/',
  ogLocale: 'en_US',
  ogLocaleAlt: 'pt_BR',
  ogImagem: '/og-en.png',
  ogImagemAlt: "Ritmelli's pixel art room, with the record player spinning and friends reacting in speech bubbles.",
  titulo: 'Ritmelli: play music through your mic in VRChat and Discord',
  descricao:
    "Free music player and soundboard for VRChat and Discord on Windows: everyone hears the music along with your voice, and your friends don't install anything.",
  baixar: download,

  outraLingua: { href: '/', hreflang: 'pt-BR', lang: 'pt-BR', rotulo: 'Português', sigla: 'PT' },

  topo: {
    navAria: 'Main',
    dj: 'Auto DJ',
    voz: 'Voice changer',
    soundboard: 'Soundboard',
    duvidas: 'FAQ',
    baixarPc: 'Download',
    baixarCel: 'Send to PC',
    copiado: 'Copied',
  },

  sala: {
    h1: 'Play music through your mic.',
    texto:
      "In VRChat, Discord, and other games and calls on your PC, everyone hears the music, your voice effects, and the soundboard through your usual mic. Your friends don't need to install anything.",
    baixarPc: 'Download free for Windows',
    baixarCel: 'Send the link to your PC',
    copiado: 'Link copied. Open it on your PC.',
    ver: 'See what changes',
    nota:
      '<span class="so-cel">Free, for </span>64-bit Windows 10 and 11, Intel or AMD PC.<span class="so-pc"> Free and open source.</span><br>The app isn\'t code-signed yet, so your browser and Windows will warn you: <a href="#aviso">see what to do</a>.',
    cenaAria:
      'A record player spins on a wooden rack with records, an orange lamp, and a plant, while friends react in speech bubbles: lua, what song is this?; tavin, turn it up!; duda, send me the link later.',
    baloes: [
      { nome: 'lua', fala: 'what song is this??' },
      { nome: 'tavin', fala: 'turn it up!!' },
      { nome: 'duda', fala: 'send me the link later' },
    ],
  },

  atalhos: {
    aria: 'Main features',
    dj: { titulo: 'Auto DJ', sub: 'Beat-matched mixes and a nonstop queue' },
    voz: { titulo: 'Voice changer', sub: '12 effects plus the new Voice changer' },
    soundboard: { titulo: 'Soundboard and phone', sub: 'Quick sounds over the music' },
  },

  dj: {
    balao: { nome: 'tavin', fala: "wait, you're a DJ now?? that came in right on the beat" },
    tocaAlt: 'Turntable A on air, showing the current song, the time, and 101.0 BPM.',
    visorAlt:
      'Beat-matched transition display mid-mix: the orange wave of the outgoing song and the blue wave of the incoming one, with the beats aligned, SYNC, and 101.0/101.0 BPM.',
    syncAria: 'Visual demo of beat alignment between two turntables',
    syncEstado: 'On the beat: 101.0 and 103.0 BPM aligned',
    btnVirada: 'Simulate a transition',
    bpmA: '101.0',
    bpmB: '101.0',
    legenda: ['Tempo adjusted, <b>pitch intact</b>', 'No matching beat: <b>clean crossfade</b>'],
    h2: "The next song comes in right on the beat, like there's a DJ on the call",
    paragrafos: [
      'Search YouTube for any song by name or paste a link. It starts playing right away, goes into the <strong>Up next</strong> queue, and stays saved on your <strong>Shelf</strong>.',
      "When both tracks have a steady beat and close BPMs, Ritmelli adjusts the tempo while keeping the pitch intact and drops the next one in on the beat. When their rhythms don't match, it does a smooth crossfade.",
    ],
    notas: [
      '<strong>Auto is on by default:</strong> it keeps the queue full of similar songs, ordered by tempo, and you can turn it off anytime with the <strong>Play similar songs</strong> switch on the turntable.',
      '<strong>Automatic volume:</strong> evens out loud and quiet tracks so nobody on the call gets startled.',
    ],
  },

  voz: {
    balao: { nome: 'lua', fala: "wait, who joined the call with Mina's voice??" },
    pedaisEsqAlt:
      "Ritmelli's first pedalboard with the Police radio, Megaphone, FM voice, Echo, Bathroom, and Cathedral effects.",
    pedaisDirAlt:
      "Ritmelli's second pedalboard with the Robot, Deep voice, Chipmunk, Demon, Voice changer, and Blown speaker effects.",
    seletorAria: 'Choose the voice for the Voice changer pedal',
    h2: 'Twelve live voice effects and a whole new voice',
    paragrafos: [
      'Step on a pedal and talk right away with <strong>Police radio</strong>, <strong>Megaphone</strong>, <strong>FM voice</strong>, <strong>Echo</strong>, <strong>Bathroom</strong>, <strong>Cathedral</strong>, <strong>Robot</strong>, <strong>Deep voice</strong>, <strong>Chipmunk</strong>, <strong>Demon</strong>, <strong>Alien</strong>, or <strong>Blown speaker</strong>.',
      'The <strong>Voice changer</strong> pedal swaps your voice for another one, live: you say one sentence so it can measure your pitch, then choose the voice of <strong>Mina</strong> or <strong>Lira</strong>.',
    ],
    notas: [
      '<strong>No graphics card needed for the 12 effects:</strong> they all run on the processor. Only the Voice changer uses a graphics card (the installer downloads about 325&nbsp;MB of voices; without a graphics card, you get the Alien pedal instead).',
      '<strong>Test it in secret:</strong> turn on <strong>Mute voice</strong> at the top of the app to keep only the music on the call, and turn on <strong>Hear my voice</strong> in the phone remote to hear the effect in your headphones.',
    ],
  },

  sb: {
    balao: { nome: 'duda', fala: 'hahaha that air horn right on the clutch' },
    mixerAlt:
      "Ritmelli's mixer with the Voice, Music, and Game meters and the Music in game, Music in headphones, and Voice controls.",
    padsAlt: 'Quick sounds grid with a horn pad ready to play.',
    gatilhosTitulo: 'Try the reaction on the call (visual demo):',
    pads: [
      { rotulo: 'Air horn', tempo: '0:03', fala: 'hahaha that air horn right on the clutch' },
      { rotulo: 'Meme', tempo: '0:06', fala: 'that cut was brutal, stop everything lmao' },
      { rotulo: 'Effect', tempo: '0:04', fala: 'play that again next time he messes up' },
    ],
    celularAlt: "Ritmelli's Phone button.",
    celularTexto:
      '<strong>Control it from your phone, no Alt+Tab:</strong> scan the QR&nbsp;code or use the 6-digit code on the same network as your PC. Change songs and fire off Quick sounds right from the browser.',
    h2: 'A soundboard over the music, on your PC or right from your phone',
    paragrafos: [
      '<strong>Quick sounds</strong> work with any audio from YouTube: search for an air horn, a sound effect, or a meme, and any sound up to 15&nbsp;seconds goes into the pads on its own. Longer sounds go in through the record menu on the Shelf and play up to their first 2 minutes.',
      'On the mixer, you set <strong>Music in game</strong> (what others hear) separately from <strong>Music in headphones</strong> (what you hear, without your own voice coming back).',
    ],
    notas: [
      '<strong>Without leaving the game:</strong> open the remote in your phone\'s browser to fire pads and change tracks while you play.',
      '<strong>Mixed into your mic:</strong> the pad sound plays over the music and comes through clean for everyone in the room or on the call.',
    ],
  },

  rack: {
    appAlt:
      'The full, real Ritmelli window while playing: YouTube search at the top, the Up next queue, the Shelf, two turntables, the beat-matched transition display, the mixer, Quick sounds, and both voice pedalboards.',
    h2: 'All of it in a single window, no virtual cable',
    texto:
      'This is the real Ritmelli screen. The installer adds a filter to every microphone on your Windows PC, with no virtual driver and no sound setup. It works in VRChat, Discord, and any game or calling app on the same PC that lets you choose the microphone.',
    nao: "If you play or take the call on another device (a console, a phone, or VRChat running standalone on Quest, without a PC), the music won't get there.",
    micAlt: "Ritmelli's Mic and headphones button.",
    idiomas: 'English and Portuguese',
  },

  passos: {
    h2: 'How it works',
    itens: [
      {
        h3: 'Install it on your PC',
        p: "The installer puts the Ritmelli filter on every Windows microphone, with no virtual cable. Install it when you're not in a game or call: your PC's sound goes silent for a few seconds.",
      },
      {
        h3: 'Pick the music or sound',
        p: 'Search YouTube or paste a link. Songs play on the turntables; sounds up to 15&nbsp;seconds go straight to Quick sounds.',
      },
      {
        h3: 'Everyone hears it through your mic',
        p: 'The music goes silent along with your voice when you mute in the game or call, or when you release <span class="inteiro">push-to-talk</span>. In Discord, under User Settings, Voice &amp; Video, Input Profile, choose <strong>Studio</strong> (or Custom without noise suppression), because the Voice Isolation profile cuts out the music.',
      },
    ],
    nota: 'Updates automatically when you close the app. <span class="inteiro">Open source on <a href="https://github.com/ritmelli/ritmelli">GitHub</a>.</span>',
  },

  duvidas: {
    h2: 'FAQ',
    itens: [
      {
        id: '',
        aberta: true,
        pergunta: 'Is it a mod? Does it change the game?',
        resposta:
          "<p>No. Ritmelli doesn't modify VRChat, Discord, or any other game or app: it mixes the music, voice effects, and soundboard into your mic, and everything reaches the game or call the same way your voice does.</p>",
      },
      {
        id: '',
        aberta: false,
        pergunta: 'How much does it cost?',
        resposta:
          '<p>Nothing. Ritmelli is free, with no limits, and open source (GPLv3 license). The only paid product planned is Mina, an AI DJ that will listen to your Discord call and play requests from everyone on it in your Ritmelli. Ritmelli stays free.</p>',
      },
      {
        id: 'aviso',
        aberta: false,
        pergunta: 'My browser and Windows showed warnings. Is it safe?',
        resposta:
          "<p>If you downloaded it from this page, yes: the installer comes straight from Ritmelli's GitHub, and the code is open for anyone to check. The warnings appear because Ritmelli isn't code-signed yet; a code signature is the seal that tells Windows who published the app. Follow these steps:</p><ol class=\"passo-a-passo\"><li>In your browser, choose to keep the file. In&nbsp;Edge: <span class=\"tecla\">...</span>, <span class=\"tecla\">Keep</span>, <span class=\"tecla\">Show more</span>, <span class=\"tecla\">Keep anyway</span>.</li><li>On “Windows protected your PC”, click <span class=\"tecla\">More info</span> and then <span class=\"tecla\">Run anyway</span>.</li><li>When Windows asks for permission, <span class=\"inteiro\">answer <span class=\"tecla\">Yes</span>.</span></li></ol><p>If Windows blocks it with no option to run, it's usually Smart App Control (in Windows Security, under App &amp; browser control, Smart App Control settings): Ritmelli only works with it turned off. Turning it off applies to every app on your PC; on an up-to-date Windows 11, you can turn it back on anytime, but it will block Ritmelli again.</p><p>If your antivirus blocks or deletes the Ritmelli you downloaded from this page, it's usually also because of the missing signature: restore the file from quarantine and add Ritmelli to the exclusions.</p>",
      },
      {
        id: '',
        aberta: false,
        pergunta: 'Will it work on my PC?',
        resposta:
          "<p>It works on 64-bit Windows 10 and 11, on a PC with an Intel or AMD processor (x64), outside S mode (the mode that only allows apps from the Microsoft Store). To check, open Settings, System, About: under System type you should see “64-bit operating system, x64-based processor”, and under Edition you shouldn't see “S mode”.</p><p>On a PC with an ARM processor (Snapdragon, for example), the installer warns you and doesn't continue. The app doesn't need a graphics card to work, and the twelve voice effects run on the processor; only the Voice changer pedal (Mina and Lira) needs a graphics card (without one, it doesn't appear and you get the Alien instead). On Windows 11, if Smart App Control is on, it blocks Ritmelli (<a href=\"#aviso\">see what to do</a>).</p>",
      },
    ],
  },

  rodape: {
    privacidade: 'Privacy',
    privacidadeHref: 'https://github.com/ritmelli/ritmelli/blob/main/PRIVACIDADE.md#ritmelli-privacy-policy',
    assinatura: 'Code signing policy',
    licenca: 'GPLv3 license',
    codigo: 'Source code',
    aviso:
      'Ritmelli is free software, free of charge and with no limits. VRChat, Discord, and YouTube are trademarks of their respective owners and are not affiliated with Ritmelli. You are responsible for what you play through your mic, including the rights to the music.',
  },

  js: {
    bpmAjustando: '103.0',
    bpmTravado: '101.0',
    alinhando: 'Aligning deck B (103.0 to 101.0 BPM)...',
    balaoVirada: 'here comes the next song...',
    travado: 'On the beat: clean beat-matched transition',
    balaoDj: "wait, you're a DJ now?? that came in right on the beat",
    falas: {
      mina: "wait, who joined the call with Mina's voice??",
      lira: "whoa, Lira's voice sounds way too natural",
    },
    pedalAlt: "Ritmelli's Voice changer pedal, with the {voz} voice on the display.",
    compartilhar: 'Play music through your mic. Open it on your PC to download.',
    abraNoPc: 'Open {host} on your PC',
  },
};

export default en;
