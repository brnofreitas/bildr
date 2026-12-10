// ===== ESTADO =====
let ia = 'Robin';   // nome atual da IA (o usuário pode trocar)
let k = 0;          // em qual passo da simulação estamos
let tim = [];       // guarda os timers para poder reiniciar

const chat = document.querySelector('#chat');
const acoes = document.querySelector('#acoes');

// troca {ia} pelo nome atual
const sub = t => t.replace(/{ia}/g, ia);

// atualiza o nome da IA em todos os lugares do site
function nomes() {
  document.querySelectorAll('.ia').forEach(e => e.textContent = ia);
}

// ===== NAVEGAÇÃO ENTRE TELAS =====
function irPara(t) {
  document.querySelectorAll('.tela').forEach(e => e.classList.toggle('ativa', e.id === t));
  window.scrollTo(0, 0);
  if (t === 'sim') iniciar();
  if (t === 'conversar' && !msgs.children.length) addc(sub('Oi! Eu sou a {ia}. Tente: "que dia é hoje?", "me conta uma piada" ou "quanto é 15% de 240?" 😊'), 'ia');
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-ir]');
  if (b) irPara(b.dataset.ir);
});

// ===== AS CENAS =====
// btn: null = a IA fala sozinha | texto = botão que o usuário aperta
// res: o que a IA responde (texto simples ou cartão {c: texto, m: 1 para dinheiro})
const P = [
  { cena: 'Cena 1: Bom dia', btn: '{ia}, bom dia!',
    res: ['Bom dia! Já deixei tudo pronto pra você ☀️', { c: '☕ Cafeteira ligada' }, { c: '💡 Luz da sala acesa' }] },

  { cena: 'Cena 2: Trânsito', btn: null,
    res: ['Trânsito pesado no seu caminho 🚦', { c: '🚗 Carro ligado e ar-condicionado ajustado' }] },
  { btn: 'Avisa que vou me atrasar 15 minutos',
    res: ['Mensagem enviada ao seu chefe ✅'] },

  { cena: 'Cena 3: Conta de luz', btn: null,
    res: ['A conta de luz de R$ 128 vence hoje 💡'] },
  { btn: 'Paga!',
    res: ['Confirme com a sua digital para liberar o pagamento.'] },
  { btn: 'Confirmar com a digital', dig: true,
    res: [{ c: '💰 R$ 128 pagos: conta de luz', m: 1 }, 'Pagamento feito!'] },

  { cena: 'Cena 4: E-mails', btn: null,
    res: ['Você tem 12 e-mails novos, e só 2 são urgentes 📧', { c: '📅 Reunião de hoje aguardando confirmação' }] },
  { btn: 'Confirma a reunião de hoje',
    res: ['Reunião confirmada ✅'] },

  { cena: 'Cena 5: Pronto', btn: null,
    res: ['Tudo feito! O seu amigo faz tudo. 🐧'] }
];

// ===== MOTOR DA SIMULAÇÃO =====
function iniciar() {
  tim.forEach(clearTimeout);
  tim = [];
  chat.innerHTML = '';
  acoes.innerHTML = '';
  k = 0;
  proximo();
}

function proximo() {
  const s = P[k];
  if (!s) { encerrar(); return; }
  if (s.cena) document.querySelector('#cena').textContent = s.cena;
  if (s.btn === null) {
    falar(s.res, () => { k++; proximo(); });
  } else {
    botao(s.btn, () => {
      msg(sub(s.btn), 'eu');
      falar(s.res, () => { k++; proximo(); });
    }, s.dig);
  }
}

// mostra as respostas da IA uma por vez, com pausa
function falar(lista, fim) {
  let t = 0;
  lista.forEach(x => {
    tim.push(setTimeout(() => pontos(true), t));
    t += 900;
    tim.push(setTimeout(() => {
      pontos(false);
      if (typeof x === 'string') msg(sub(x), 'ia');
      else cartao(x.c, x.m);
    }, t));
  });
  tim.push(setTimeout(fim, t + 600));
}

function botao(texto, aoClicar, dig) {
  acoes.innerHTML = '';
  const b = document.createElement('button');
  b.className = 'acao' + (dig ? ' dig' : '');
  b.textContent = sub(texto);
  b.onclick = () => { acoes.innerHTML = ''; aoClicar(); };
  acoes.append(b);
}

function msg(texto, quem) {
  const d = document.createElement('div');
  d.className = 'msg ' + quem;
  d.textContent = texto;
  add(d);
}

function cartao(texto, dinheiro) {
  const d = document.createElement('div');
  d.className = 'cartao' + (dinheiro ? ' m' : '');
  d.textContent = texto;
  add(d);
}

function add(el) {
  chat.append(el);
  chat.scrollTop = chat.scrollHeight;
}

document.querySelector('#reiniciar').onclick = iniciar;

// ===== TROCAR O NOME DA IA =====
document.querySelector('#salvar').onclick = () => {
  const v = document.querySelector('#campo').value.trim();
  if (!v) {
    document.querySelector('#ok').textContent = 'Digite um nome para continuar.';
    return;
  }
  ia = v;
  nomes();
  document.querySelector('#ok').textContent = 'Pronto! A sua IA agora atende por ' + ia + '.';
};

// ===== "DIGITANDO..." (três bolinhas antes de cada fala) =====
function pontos(ligado) {
  const a = document.querySelector('#pts');
  if (a) a.remove();
  if (!ligado) return;
  const d = document.createElement('div');
  d.id = 'pts';
  d.className = 'msg ia pts';
  d.innerHTML = '<i></i><i></i><i></i>';
  add(d);
}

// ===== FIM DA SIMULAÇÃO: dois botões =====
function encerrar() {
  acoes.innerHTML = '';
  [['Voltar ao início', 'inicio'], ['Conversar com a ' + ia, 'conversar']].forEach(([texto, destino], i) => {
    const b = document.createElement('button');
    b.className = 'acao' + (i ? ' amarelo' : '');
    b.textContent = texto;
    b.onclick = () => irPara(destino);
    acoes.append(b);
  });
}

// ===== CONVERSA LIVRE (respostas automáticas do respostas.js) =====
const msgs = document.querySelector('#msgs');

function addc(texto, quem) {
  const d = document.createElement('div');
  d.className = 'msg ' + quem;
  d.textContent = texto;
  msgs.append(d);
  msgs.scrollTop = msgs.scrollHeight;
  return d;
}

document.querySelector('#form').onsubmit = e => {
  e.preventDefault();
  const campo = document.querySelector('#pergunta');
  const texto = campo.value.trim();
  if (!texto) return;
  campo.value = '';
  addc(texto, 'eu');
  const espera = addc('...', 'ia');
  setTimeout(() => { espera.textContent = sub(responder(texto)); msgs.scrollTop = msgs.scrollHeight; }, 700);
};
