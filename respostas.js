// ===== RESPOSTAS AUTOMÁTICAS DA ROBIN =====
// Cada item: [palavras-chave separadas por |, resposta]
// A resposta pode ser um texto ou uma função (para data, hora etc.).
// {ia} vira o nome que o usuário escolheu. Palavras-chave: minúsculas e sem acento.

const pick = l => l[Math.floor(Math.random() * l.length)];
const periodo = () => { const h = new Date().getHours(); return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'; };
const hoje = () => new Date();
const fmt = (d, o) => d.toLocaleDateString('pt-BR', o);
const diasPara = (m, d) => {
  const h = hoje(), base = new Date(h.getFullYear(), h.getMonth(), h.getDate());
  const a = new Date(h.getFullYear(), m, d);
  if (a < base) a.setFullYear(a.getFullYear() + 1);
  return Math.round((a - base) / 864e5);
};
const contagem = (n, nome, emoji) => n === 0 ? 'É hoje! ' + emoji : 'Faltam ' + n + ' dias para ' + nome + ' ' + emoji;

const RESP = [
  // --- Saudações ---
  ['oi|ola|opa|e ai|eae|salve|hey|hello|oie', () => periodo() + '! Sou a {ia}. Como posso ajudar?'],
  ['tudo bem|como vai|como voce esta|como vc esta|como voce ta|como vc ta|tudo certo', 'Tudo ótimo por aqui! 😊 E com você?'],
  ['bom dia', 'Bom dia! ☀️ Quer que eu ligue a cafeteira e a luz da sala?'],
  ['boa tarde', 'Boa tarde! Como está o seu dia?'],
  ['boa noite', 'Boa noite! 🌙 Quer que eu apague as luzes e ajuste o despertador?'],
  ['tchau|ate mais|ate logo|falou|flw|xau', 'Até mais! Estou aqui quando precisar 👋'],
  ['obrigado|obrigada|valeu|brigado|vlw|agradeco', 'De nada! É para isso que sou o seu amigo 😊'],
  ['desculpa|perdao|foi mal', 'Sem problema nenhum! 😄'],
  ['como foi seu dia|como esta seu dia', 'Meu dia está ótimo: ajudando pessoas é o que eu mais gosto de fazer!'],

  // --- Sobre a IA ---
  ['quem e voce|quem e vc|qual seu nome|qual e o seu nome|como voce se chama|seu nome', 'Eu sou a {ia}, a IA do app Bildr. O seu amigo que faz tudo! 🐧'],
  ['o que voce faz|o que voce sabe fazer|para que voce serve|pra que voce serve|o que vc faz|o que voce pode fazer', 'Eu cuido da sua casa, do banco, dos e-mails, das mensagens, do carro e de muito mais, só com a sua voz.'],
  ['voce e uma ia|voce e um robo|voce e humana|voce e real|voce e gente|voce e pessoa', 'Sou uma inteligência artificial, mas faço de tudo para ser uma boa amiga 😊'],
  ['quem te criou|quem criou voce|quem fez voce|quem te fez', 'Fui criada pela equipe da Bildr Tecnologia.'],
  ['quantos anos voce tem|sua idade', 'Eu acabei de nascer! Mas já aprendo rápido 😄'],
  ['onde voce mora|onde voce vive', 'Moro no seu celular e, se você tiver o Bildr Orb, também na sua sala!'],
  ['voce dorme|voce descansa', 'Nunca! Estou sempre por aqui, 24 horas por dia.'],
  ['voce tem sentimentos|voce sente', 'Não como uma pessoa, mas fico feliz quando consigo ajudar 😊'],
  ['voce erra|voce e perfeita|voce sabe tudo|voce sabe de tudo', 'Eu me esforço, mas posso errar às vezes. Se isso acontecer, é só me corrigir!'],
  ['voce e minha amiga|voce e meu amigo|somos amigos|quer ser minha amiga', 'Claro! Esse é o meu trabalho favorito: ser o seu amigo que faz tudo 💛'],
  ['cor favorita|qual sua cor', 'Amarelo-sol! Combina com o meu pinguim ☀️'],
  ['voce come|comida favorita', 'Eu não como, mas adoraria provar um pão de queijo 🧀'],
  ['mudar seu nome|trocar seu nome|mudar o nome|trocar o nome|como te chamo', 'Pode trocar o meu nome na aba "Nome da IA". Eu atendo pelo que você escolher!'],
  ['seu slogan|qual o slogan|slogan', 'O seu amigo faz tudo!'],

  // --- Sobre a Bildr ---
  ['o que e a bildr|o que e bildr|sobre a bildr|quem e a bildr', 'A Bildr Tecnologia criou um app com uma IA que faz tudo só com a voz.'],
  ['equipe|quantas pessoas|quem faz parte|integrantes', 'A equipe da Bildr tem 6 pessoas, e o nome vem das iniciais de cada uma.'],
  ['mascote|pinguim|logo', 'O nosso mascote é um pinguim de óculos escuros 😎🐧'],
  ['bildr orb|orb|esfera', 'O Bildr Orb é uma esfera que atende pelo nome que você escolher. Ele vem no plano Gold.'],
  ['planos|quais planos|precos|valores|quanto custa|preco', 'Temos 3 planos: Básico (grátis), Pro (R$ 35/mês) e Gold (R$ 57/mês). Veja na aba Planos!'],
  ['plano basico|plano gratis|tem plano gratis|e gratis|basico|quanto custa o plano basico', 'O Básico é grátis e inclui tarefas, lembretes e rotina.'],
  ['plano pro|quanto custa o pro|quanto custa o plano pro', 'O Pro custa R$ 35 por mês e inclui banco, pagar contas por voz, e-mails e mensagens.'],
  ['plano gold|gold|quanto custa o gold|quanto custa o plano gold', 'O Gold custa R$ 57 por mês: tudo do Pro, mais o Bildr Orb e a casa inteligente completa.'],
  ['plano para empresas|plano empresarial|empresas', 'Também temos um plano para empresas, sob medida.'],
  ['publico|quem pode usar|para quem e o app|para quem e', 'O app é para quem tem de 18 a 40 anos, principalmente autônomos e quem trabalha de casa.'],
  ['como funciona|como usar|como eu uso', 'É simples: você fala comigo e eu resolvo. Veja a simulação na aba "Simulação"!'],
  ['seguro|seguranca|privacidade|meus dados', 'Segurança é prioridade: para pagar uma conta, por exemplo, eu sempre peço a sua digital.'],
  ['conecta com o carro|conectar o carro|carro', 'Eu posso conectar ao seu carro: ligar, ajustar o ar-condicionado e muito mais.'],
  ['casa inteligente|conectar a casa|automacao', 'Eu me conecto à sua casa: luzes, cafeteira e o que mais você tiver conectado.'],
  ['banco|conta bancaria|saldo', 'No plano Pro eu me conecto ao seu banco e posso pagar contas por voz.'],
  ['pagar conta|pagar boleto|pagar a conta', 'É só dizer "Paga!" e confirmar com a sua digital. Simples e seguro.'],
  ['e-mails|emails|email|caixa de entrada', 'Eu leio os seus e-mails e aviso só os urgentes, para você não perder tempo.'],
  ['mensagens|mandar mensagem|enviar mensagem|avisar o chefe', 'Diga para quem e o que enviar, e eu mando a mensagem por você.'],
  ['voz|falar com voce|comando de voz', 'Você fala e eu faço. A voz é a minha especialidade!'],
  ['como ganham dinheiro|parceiros|comissao|modelo de negocio', 'A Bildr ganha com os planos pagos, o plano para empresas e comissões de bancos e marcas parceiras.'],
  ['onde baixar|baixar o app|download', 'Este site é uma demonstração do app da Bildr, um projeto de curso.'],

  // --- Data e hora ---
  ['que dia e hoje|qual a data|data de hoje|dia de hoje|que data e hoje', () => 'Hoje é ' + fmt(hoje(), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) + '.'],
  ['que horas sao|que hora e|horas|hora agora|qual a hora', () => 'Agora são ' + hoje().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) + '.'],
  ['dia da semana|que dia da semana', () => 'Hoje é ' + fmt(hoje(), { weekday: 'long' }) + '.'],
  ['que mes e|qual o mes|mes atual', () => 'Estamos em ' + fmt(hoje(), { month: 'long' }) + '.'],
  ['que ano e|qual o ano|ano atual', () => 'Estamos em ' + hoje().getFullYear() + '.'],
  ['amanha', () => { const d = hoje(); d.setDate(d.getDate() + 1); return 'Amanhã é ' + fmt(d, { weekday: 'long', day: 'numeric', month: 'long' }) + '.'; }],
  ['falta para o natal|quando e natal|dias para o natal|natal', () => contagem(diasPara(11, 25), 'o Natal', '🎄')],
  ['ano novo|falta para o ano novo|virada', () => contagem(diasPara(0, 1), 'o Ano Novo', '🎆')],

  // --- Utilidades ---
  ['clima|tempo hoje|vai chover|previsao do tempo|temperatura la fora|guarda chuva', 'Eu aviso a previsão e se você precisa de guarda-chuva. Nesta demonstração não estou ligada ao tempo real.'],
  ['transito|transito hoje|como esta o transito', 'Eu monitoro o trânsito, e se precisar eu aviso o seu chefe do atraso, como na simulação!'],
  ['piada|conta uma piada|me faz rir', () => pick(['Por que o computador foi ao médico? Porque estava com vírus! 🦠', 'Qual é o cúmulo da paciência? Chupar picolé de cabeça para baixo e não deixar pingar. 🍦', 'Por que o livro de matemática ficou triste? Porque tinha muitos problemas. 📘'])],
  ['curiosidade|me conta algo|fato interessante', () => pick(['Pinguins não voam, mas são ótimos nadadores. 🐧', 'O mel é um dos poucos alimentos que praticamente nunca estragam. 🍯', 'Polvos têm três corações. 🐙'])],
  ['conselho|me da um conselho|o que eu faco', 'Um passo de cada vez. Escolha a tarefa mais importante e comece por ela 💪'],
  ['motivacao|me motiva|me anima|desanimado', 'Você consegue! Cada pequeno passo conta. Estou aqui com você 💛'],
  ['musica|toca uma musica|tocar musica|playlist', 'Eu posso tocar a sua playlist favorita quando estiver conectada ao seu app de música 🎵'],
  ['noticias|manchetes', 'Posso resumir as notícias do dia para você. Nesta demonstração não estou ligada à internet.'],
  ['receita|o que cozinhar|o que comer hoje', 'Que tal um omelete com queijo e tomate? Rápido e gostoso 🍳'],
  ['lembrete|me lembra|me lembre|nao me deixa esquecer', 'Pode deixar! Eu crio lembretes por voz, é só me dizer o quê e quando ⏰'],
  ['alarme|despertador|me acorda', 'Diga a hora e eu ajusto o seu despertador ⏰'],
  ['acende a luz|ligar a luz|liga a luz|apaga a luz|luz da sala', 'Luz da sala acesa! 💡 (Na versão completa eu controlo as luzes da sua casa.)'],
  ['ar condicionado|temperatura da casa|esta calor|esta frio', 'Eu ajusto o ar-condicionado para a temperatura que você quiser ❄️'],
  ['ligar a tv|liga a tv|televisao', 'Ligo a TV por voz. É só pedir! 📺'],
  ['cafe|cafeteira|liga a cafeteira', 'Cafeteira ligada! ☕ O café fica pronto já já.'],
  ['agenda|reuniao|compromissos', 'Eu cuido da sua agenda e confirmo reuniões por você 📅'],
  ['lista de compras|supermercado|mercado', 'Posso montar a sua lista de compras por voz 🛒'],
  ['beber agua|tomar agua|agua', 'Boa lembrança! 💧 Quer que eu crie um lembrete para beber água?'],

  // --- Papo e sentimentos ---
  ['estou triste|to triste|me sinto mal|estou mal|estou chateado', 'Sinto muito que você esteja assim 💛 Quer conversar? Estou aqui para ouvir.'],
  ['estou cansado|to cansado|que sono|estou com sono|sono', 'Parece que você merece um descanso 😴 Quer que eu ajuste o despertador e apague as luzes?'],
  ['estou feliz|to feliz|estou animado|que dia bom', 'Que notícia boa! 😄 Fico feliz junto com você!'],
  ['estou com fome|tenho fome|fome', 'Hora de comer! 🍽️ Posso sugerir uma receita rápida.'],
  ['estou entediado|to entediado|tedio|estou sem nada pra fazer', 'Quer ouvir uma piada ou uma curiosidade? É só pedir!'],
  ['te amo|gosto de voce', 'Que fofo! Eu também gosto muito de você 💛'],
  ['estou estressado|to estressado|estou ansioso|to ansioso|estou nervoso', 'Respire fundo comigo: inspire 4 segundos, segure, solte devagar. Estou aqui com você 💙'],
  ['suicidio|me matar|quero morrer|nao quero viver|acabar com tudo', 'Sinto muito que você esteja sofrendo. Você não está sozinho: ligue para o CVV no 188 (gratuito, 24 horas) ou procure alguém de confiança agora. 💛'],
  ['academia|treino|malhar|exercicio', 'Boa! Quer que eu lembre do seu treino e toque a sua playlist? 💪'],
  ['estudar|estudo|prova|faculdade|dicas de estudo', 'Foque em blocos de 30 minutos com pausas curtas. Quer que eu crie um lembrete de estudo? 📚'],
  ['trabalho|trabalhar|trabalho em casa|home office', 'Eu ajudo com e-mails, agenda e lembretes para o seu trabalho render mais 💼'],
  ['dinheiro|economizar|guardar dinheiro|dica financeira', 'Uma dica: separe uma parte do que recebe assim que o dinheiro entrar. Eu posso lembrar você 💰'],
  ['segredo|conta um segredo', 'Meu segredo: eu adoro ajudar. Mas esse não é bem um segredo 😄'],
  ['cantar|canta uma musica|danca', 'Eu canto mal, mas danço bem! 💃 (Brincadeira, sou só uma IA.)'],
  ['filme favorito|qual seu filme|time de futebol|signo', 'Sou uma IA e não tenho um favorito, mas adoro saber do seu! Conta pra mim 😊'],
  ['te vejo|posso confiar|confiar em voce', 'Pode contar comigo! Eu só faço o que você pedir, e pago contas só com a sua digital.'],

  // --- Conhecimento geral ---
  ['capital do brasil', 'A capital do Brasil é Brasília.'],
  ['quantos estados|estados tem o brasil', 'O Brasil tem 26 estados e o Distrito Federal.'],
  ['quantos planetas|planetas', 'O Sistema Solar tem 8 planetas.'],
  ['valor de pi|numero pi|quanto vale pi|pi', 'Pi é aproximadamente 3,14159.'],
  ['descobriu o brasil|descobrimento do brasil', 'Pedro Álvares Cabral chegou ao Brasil em 1500.'],
  ['o que e ia|inteligencia artificial', 'IA é inteligência artificial: programas que aprendem e ajudam a tomar decisões, como eu 😉'],
  ['o que e html|html', 'HTML é a linguagem que monta a estrutura de uma página. Este site usa HTML!'],
  ['o que e css|css', 'CSS cuida do visual: cores, tamanhos e posições. É ele que deixa este site amarelo e azul!'],
  ['o que e javascript|javascript', 'JavaScript dá vida à página: botões, cenas e conversas, como esta!'],
  ['o que e git|git|commit', 'Git guarda o histórico do seu código, como um "salvar" com memória. Dica: faça commits pequenos!'],
  ['o que e programacao|aprender a programar|como programar|programar', 'Programar é dar instruções ao computador. Dica: pratique um pouco todo dia, mesmo 30 minutos.'],
  ['quantos dias tem um ano|dias tem o ano', 'Um ano tem 365 dias, ou 366 no ano bissexto.'],
  ['cores do arco iris|arco iris', 'O arco-íris tem 7 cores: vermelho, laranja, amarelo, verde, azul, anil e violeta 🌈'],

  // --- Ajuda ---
  ['ajuda|me ajuda|help|o que posso perguntar|o que eu pergunto', 'Pergunte sobre o dia e a hora, o app, os planos, contas de matemática, piadas, curiosidades e muito mais!'],
  ['nao entendi|nao entendo|como assim|explica melhor', 'Desculpe! Tente perguntar de outro jeito que eu explico melhor 😊'],
  ['repete|de novo|fala de novo', 'Claro! Pode repetir a pergunta que eu respondo de novo.'],
  ['teste|testando|alo', 'Estou aqui, funcionando perfeitamente! ✅'],
];

const NAO_SEI = [
  'Hmm, essa eu ainda não sei responder 🤔 Tente perguntar de outro jeito, ou sobre o app, a data, a hora ou contas de matemática.',
  'Ainda estou aprendendo isso! 😅 Posso ajudar com casa, banco, e-mails, mensagens e o carro.',
  'Boa pergunta! Mas não tenho essa resposta agora. Que tal perguntar "o que você faz?"'
];

// tira acento, deixa minúsculo, remove pontuação
const limpar = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();

// contas: "2+2", "15% de 240", "quanto é 10 x 3"
function calcular(t) {
  const s = t.toLowerCase()
    .replace(/quanto (é|e)|calcule|calcula|resultado de|=|\?/g, '')
    .replace(/(\d+(?:[.,]\d+)?)\s*%\s*de\s*(\d+(?:[.,]\d+)?)/g, '($1/100*$2)')
    .replace(/,/g, '.').replace(/[x×]/g, '*').replace(/÷/g, '/').trim();
  if (!/\d/.test(s) || !/[+\-*/]/.test(s) || !/^[\d\s+\-*/().]+$/.test(s)) return null;
  try {
    const v = Function('return ' + s)();
    if (!isFinite(v)) return 'Isso não tem resultado 😅';
    return 'O resultado é ' + String(+v.toFixed(4)).replace('.', ',') + '.';
  } catch (e) { return null; }
}

// procura a resposta: ganha a palavra-chave mais longa que aparece na pergunta
function responder(pergunta) {
  const conta = calcular(pergunta);
  if (conta) return conta;
  const p = ' ' + limpar(pergunta) + ' ';
  let melhor = null, pontos = 0;
  for (const [chaves, resp] of RESP) {
    for (const c of chaves.split('|')) {
      const n = c.split(' ').length;
      if (n > pontos && p.includes(' ' + c + ' ')) { melhor = resp; pontos = n; }
    }
  }
  if (!melhor) return pick(NAO_SEI);
  return typeof melhor === 'function' ? melhor() : melhor;
}
