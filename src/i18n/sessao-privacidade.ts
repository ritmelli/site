// Textos da pagina de privacidade do servico das sessoes, nas duas linguas. Os paragrafos entram com set:html.
// Os prazos que a politica de privacidade do app tambem diz mudam nos dois lugares.

const politica = 'https://github.com/ritmelli/ritmelli/blob/main/PRIVACIDADE.md';

const pt = {
  caminho: '/sessao/privacidade/',
  titulo: 'Ritmelli: privacidade nas sessões do Discord',
  descricao:
    'O que o serviço das sessões do Ritmelli recebe numa chamada do Discord, quais empresas contratamos, o que guardamos e até quando, e como sair.',
  h1: 'Privacidade',
  versao: '(nas sessões do Discord)',
  abertura: [
    'O que o nosso serviço recebe numa sessão, quais empresas contratamos, o que guardamos e como sair. Vale para todas as pessoas da chamada, e não só para quem abriu a sessão.',
    `O que o app faz no seu computador está na <a href="${politica}">política de privacidade do Ritmelli</a>.`,
  ],

  secoes: [
    {
      h2: 'Se você está na chamada',
      paragrafos: [
        'O nosso serviço participa da chamada e recebe a voz de cada pessoa. O Discord também passa a ele a conta e o nome de cada uma no servidor, os comandos e botões usados e, mesmo sem sessão, quem está em cada canal de voz dos servidores em que ele funciona.',
        'A fala vai para o nosso servidor, no Brasil, e para empresas contratadas fora do Brasil, que a transformam em texto e geram as respostas. A lista está <a href="#empresas">mais abaixo</a>. A voz de quem abriu a sessão segue outra regra, na parte “Se você abriu a sessão”.',
        'O serviço atende pelo nome de Lucy. Só quando você chama a Lucy, enquanto espera a resposta dela e até logo depois, o texto do que você diz segue para as empresas que geram as respostas.',
        'Fora desses momentos, o que você diz também vira texto, mas só para o serviço saber se você chamou a Lucy e reconhecer um comando de música, como “pula”. Depois a fala é descartada, sem ir às empresas que geram as respostas. O comando vai ao computador de quem abriu a sessão, que também busca as músicas pedidas.',
      ],
    },
    {
      h2: 'Como sair',
      paragrafos: [
        '<strong>Para não ser ouvido:</strong> clique em <strong>Não me ouça</strong>, na mensagem que o nosso serviço mantém no canal. Daí em diante a sua voz não vira texto, em nenhum servidor, até você clicar em <strong>Pode me ouvir</strong>. O som dela ainda chega ao nosso servidor, que não o guarda nem o envia a outra empresa.',
        '<strong>Para acabar com a sessão:</strong> qualquer pessoa da chamada pode clicar em <strong>Parar</strong>, na mesma mensagem, e o serviço sai da chamada.',
        `Para saber o que temos sobre você, corrigir ou apagar, use o canal de <a href="${politica}#controlador-dos-dados">Controlador dos dados</a>, na política de privacidade do Ritmelli.`,
      ],
    },
    {
      h2: 'Se você abriu a sessão',
      paragrafos: [
        'Esta parte vale para as versões do Ritmelli que têm as sessões do Discord. Elas vêm prontas para usar, mas nada acontece sozinho: o Ritmelli só se conecta ao servidor das sessões quando você abre um convite.',
        '<strong>O que ele envia:</strong> o convite, a versão do Ritmelli, os dados da música que toca e das músicas da fila (título, canal, álbum, duração, andamento, capa, identificador, ou o endereço, quando você colou um link, e, numa sugestão, a música que a originou), a posição, o volume e a resposta de cada comando. Como em qualquer conexão, o servidor vê o seu endereço IP.',
        'O Ritmelli não envia a esse serviço a música em si, os seus arquivos, a sua prateleira nem os nomes dos seus aparelhos. A música vai para a chamada pelo seu microfone, como sempre. O serviço também participa da chamada e recebe o som dela: o seu chega ali com a música misturada, mesmo com o microfone da sessão desligado, e só serve para conferir se a música está saindo. Esse som não vira texto.',
        '<strong>O seu microfone:</strong> só nas versões em que a sessão tem essa opção, e só com a sua escolha, feita no aceite ou durante a sessão. O som dele, sem a música e sem os efeitos de voz, vai para o nosso serviço, que entende os pedidos e responde na chamada. O envio para quando você corta a voz no Ritmelli, se silencia no Discord, desliga o microfone da sessão ou encerra a sessão. O aviso de que você se silenciou no Discord passa pelo nosso serviço e pode demorar: até ele chegar, um trecho da sua voz ainda pode ser enviado e virar texto. Para parar na hora, corte a voz no Ritmelli ou desligue o microfone da sessão. Um programa que já roda no seu computador, na sua conta do Windows ou em outra aberta ao mesmo tempo, pode ouvir ou imitar o seu microfone, com ou sem uma sessão.',
        'A base é o seu consentimento, que você dá ao abrir e aceitar um convite e retira quando quiser: basta encerrar a sessão. Quem tem menos de 18 anos precisa da autorização de um responsável.',
      ],
    },
  ],

  empresas: {
    h2: 'As empresas e o que cada uma recebe',
    ondeFica: 'Onde fica:',
    itens: [
      {
        nome: 'Discord',
        recebe:
          'A chamada: a voz de cada pessoa, os comandos e os botões. As mensagens que o nosso serviço escreve no canal, com o nome de quem abriu a sessão e as músicas, também ficam lá.',
        onde: 'Estados Unidos e outros países.',
        links: [['Política de privacidade do Discord', 'https://discord.com/privacy']],
      },
      {
        nome: 'Microsoft (Azure)',
        recebe:
          'A voz de quem fala na chamada, sem o nome, para virar texto. A de quem abriu a sessão só vai com o microfone da sessão ligado. A Microsoft não guarda o áudio nem o texto depois de responder.',
        onde: 'fora do Brasil.',
        links: [
          ['Declaração de privacidade da Microsoft', 'https://www.microsoft.com/pt-br/privacy/privacystatement'],
          ['O que ela faz com o áudio', 'https://learn.microsoft.com/pt-br/azure/foundry/responsible-ai/speech-service/speech-to-text/data-privacy-security'],
        ],
      },
      {
        nome: 'OpenRouter, e o fornecedor do modelo de IA que ela escolhe',
        recebe:
          'O que você diz à Lucy, o seu nome no servidor, a música que toca e as próximas, para gerar a resposta. A OpenRouter escolhe o fornecedor a cada pedido, e o nosso pedido só aceita quem, segundo a OpenRouter, não usa esse texto para treinar IA.',
        onde: 'Estados Unidos e outros países.',
        links: [
          ['Política de privacidade da OpenRouter', 'https://openrouter.ai/privacy'],
          ['A política de cada fornecedor', 'https://openrouter.ai/docs/guides/privacy/provider-logging'],
        ],
      },
      {
        nome: 'ElevenLabs',
        recebe:
          'O texto da resposta, que pode citar o seu nome, para virar voz. Pela política dela, a ElevenLabs pode guardar esse texto e usá-lo para treinar os modelos dela.',
        onde: 'Estados Unidos e outros países.',
        links: [['Política de privacidade da ElevenLabs', 'https://elevenlabs.io/privacy-policy']],
      },
      {
        nome: 'Vultr',
        recebe: 'Hospeda o nosso servidor. Tudo o que o serviço recebe passa por ele, e o que guardamos fica nele.',
        onde: 'São Paulo, Brasil.',
        links: [['Política de privacidade da Vultr', 'https://www.vultr.com/legal/privacy/']],
      },
    ],
  },

  prazos: {
    h2: 'O que guardamos e até quando',
    colunas: ['O quê', 'Até quando'],
    linhas: [
      ['A data, a duração, o motivo do fim, o uso e o custo de cada sessão', 'Até 90 dias'],
      ['A conta do Discord que abriu a sessão', 'Até 30 dias, ou menos, se a pessoa pedir para apagar'],
      ['Os erros, sem o que foi dito e sem o nome de ninguém', 'Até 30 dias, no nosso servidor'],
      ['A conta de quem pede para não ser ouvido', 'Até a pessoa voltar atrás, e sai das nossas cópias em até um dia'],
      ['A lista dos servidores do Discord em que o serviço funciona, e nunca quem está neles', 'Enquanto ele funcionar neles'],
      ['Quem está em cada canal de voz', 'Só na memória, até a pessoa sair do canal ou o serviço reiniciar'],
      ['Os convites, os códigos de acesso e quem abriu a tela da sessão no Discord', 'Só na memória, até a sessão acabar, o código vencer ou o serviço reiniciar'],
      ['O som, o texto do que foi dito, os nomes, o lugar da sessão e os títulos das músicas', 'Só na memória, nunca em disco nem em registro'],
    ],
    nota: 'Os prazos valem também nas nossas cópias. Não guardamos o áudio nem o texto do que foi dito.',
  },
};

const en: typeof pt = {
  caminho: '/en/session/privacy/',
  titulo: 'Ritmelli: privacy in Discord sessions',
  descricao:
    "What Ritmelli's session service receives in a Discord call, which companies we hire, what we keep and for how long, and how to opt out.",
  h1: 'Privacy',
  versao: '(in Discord sessions)',
  abertura: [
    'What our service receives in a session, which companies we hire, what we keep and how to opt out. It applies to everyone in the call, not only to whoever opened the session.',
    `What the app does on your computer is in <a href="${politica}#ritmelli-privacy-policy">Ritmelli's privacy policy</a>.`,
  ],

  secoes: [
    {
      h2: 'If you are in the call',
      paragrafos: [
        "Our service is in the call and receives each person's voice. Discord also gives it each person's account and name on the server, the commands and buttons used and, even without a session, who is in each voice channel of the servers where it works.",
        'The speech goes to our server in Brazil and to companies we hire outside Brazil, which turn it into text and generate the answers. The list is <a href="#empresas">below</a>. The voice of whoever opened the session follows another rule, under “If you opened the session”.',
        'The service answers to the name Lucy. Only when you call Lucy, while you wait for her answer and until just after it, does the text of what you say go on to the companies that generate the answers.',
        'Outside those moments, what you say is also turned into text, but only so the service can tell whether you called Lucy and recognize a music command, such as “skip”. The speech is then discarded, without going to the companies that generate the answers. The command goes to the computer of whoever opened the session, which also searches for the requested songs.',
      ],
    },
    {
      h2: 'How to opt out',
      paragrafos: [
        `<strong>To stop being heard:</strong> click <strong lang="pt-BR">Não me ouça</strong> (“Don't listen to me”) in the message our service keeps in the channel. From then on your voice is not turned into text, on any server, until you click <strong lang="pt-BR">Pode me ouvir</strong> (“You can hear me”). Its sound still reaches our server, which doesn't keep it or send it to any other company.`,
        '<strong>To end the session:</strong> anyone in the call can click <strong lang="pt-BR">Parar</strong> (“Stop”) in the same message, and the service leaves the call.',
        `To see, correct or delete what we have about you, use the contact under <a href="${politica}#data-controller">Data controller</a>, in Ritmelli's privacy policy.`,
      ],
    },
    {
      h2: 'If you opened the session',
      paragrafos: [
        'This part applies to versions of Ritmelli that have Discord sessions. They come ready to use, but nothing happens on its own: Ritmelli only connects to the session server when you open an invite.',
        '<strong>What it sends:</strong> the invite, the Ritmelli version, the details of the song that is playing and of the songs in the queue (title, channel, album, length, tempo, cover, ID, or the address, when you pasted a link, and, for a suggestion, the song it came from), the position, the volume and the reply to each command. As with any connection, the server sees your IP address.',
        "Ritmelli doesn't send that service the music itself, your files, your shelf or the names of your devices. The music goes to the call through your microphone, as always. The service is also in the call and receives its sound: yours arrives there mixed with the music, even with the session's microphone off, and is only used to check that the music is coming through. That sound is not turned into text.",
        "<strong>Your microphone:</strong> only in versions where the session has this option, and only if you choose to, when you accept or during the session. Its sound, without the music and without the voice effects, goes to our service, which understands the requests and answers in the call. It stops when you mute your voice in Ritmelli, mute yourself in Discord, turn off the session's microphone or end the session. The notice that you muted yourself in Discord comes through our service and can take a moment: until it arrives, part of your voice can still be sent and turned into text. To stop at once, mute your voice in Ritmelli or turn off the session's microphone. A program that already runs on your computer, in your Windows account or in another one open at the same time, can listen to or imitate your microphone, with or without a session.",
        'The legal basis is your consent, which you give when you open and accept an invite and can withdraw at any time by ending the session. Anyone under 18 needs permission from a parent or guardian.',
      ],
    },
  ],

  empresas: {
    h2: 'The companies and what each one receives',
    ondeFica: 'Where it is:',
    itens: [
      {
        nome: 'Discord',
        recebe:
          "The call: each person's voice, the commands and the buttons. The messages our service writes in the channel, with the name of whoever opened the session and the songs, also stay there.",
        onde: 'United States and other countries.',
        links: [["Discord's privacy policy", 'https://discord.com/privacy']],
      },
      {
        nome: 'Microsoft (Azure)',
        recebe:
          "The voice of whoever speaks in the call, without the name, to turn it into text. The voice of whoever opened the session only goes with the session's microphone on. Microsoft doesn't store the audio or the text after it responds.",
        onde: 'outside Brazil.',
        links: [
          ['Microsoft privacy statement', 'https://www.microsoft.com/en-us/privacy/privacystatement'],
          ['What it does with the audio', 'https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/speech-service/speech-to-text/data-privacy-security'],
        ],
      },
      {
        nome: 'OpenRouter, and the AI model provider it chooses',
        recebe:
          "What you say to Lucy, your name on the server, the song that is playing and the next ones, to generate the answer. OpenRouter chooses the provider for each request, and our request only accepts one that, according to OpenRouter, doesn't use this text to train AI.",
        onde: 'United States and other countries.',
        links: [
          ["OpenRouter's privacy policy", 'https://openrouter.ai/privacy'],
          ["Each provider's policy", 'https://openrouter.ai/docs/guides/privacy/provider-logging'],
        ],
      },
      {
        nome: 'ElevenLabs',
        recebe:
          'The text of the answer, which may mention your name, to turn it into speech. Under its policy, ElevenLabs may keep this text and use it to train its models.',
        onde: 'United States and other countries.',
        links: [["ElevenLabs' privacy policy", 'https://elevenlabs.io/privacy-policy']],
      },
      {
        nome: 'Vultr',
        recebe: 'Hosts our server. Everything the service receives goes through it, and what we keep stays on it.',
        onde: 'São Paulo, Brazil.',
        links: [["Vultr's privacy policy", 'https://www.vultr.com/legal/privacy/']],
      },
    ],
  },

  prazos: {
    h2: 'What we keep and for how long',
    colunas: ['What', 'For how long'],
    linhas: [
      ['The date, length, reason it ended, usage and cost of each session', 'Up to 90 days'],
      ['The Discord account that opened the session', 'Up to 30 days, or less if the person asks us to delete it'],
      ["The errors, without what was said and without anyone's name", 'Up to 30 days, on our server'],
      ['The account of anyone who asks not to be heard', 'Until they change their mind, and it leaves our backups within a day'],
      ['The list of Discord servers where the service works, and never who is in them', 'While it works on them'],
      ['Who is in each voice channel', 'Only in memory, until the person leaves the channel or the service restarts'],
      ['The invites, the access codes and who opened the session screen in Discord', 'Only in memory, until the session ends, the code expires or the service restarts'],
      ['The sound, the text of what was said, the names, where the session is and the song titles', 'Only in memory, never on disk or in logs'],
    ],
    nota: "The same limits apply to our backups. We don't keep the audio or the text of what was said.",
  },
};

export default { pt, en };
