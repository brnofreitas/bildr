// Servidor simples: entrega o site e responde ao chat usando a API da Anthropic.
// A chave fica numa variável de ambiente, nunca dentro do código.
const http = require('http'), fs = require('fs'), path = require('path');
const KEY = process.env.ANTHROPIC_API_KEY;
const PORT = 3000;
const tipos = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png' };

http.createServer(async (req, res) => {
  const json = (s, o) => { res.writeHead(s, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(o)); };

  if (req.method === 'POST' && req.url === '/chat') {
    let corpo = '';
    for await (const c of req) {
      corpo += c;
      if (corpo.length > 20000) return json(413, { erro: 'Mensagem grande demais' });
    }
    try {
      if (!KEY) return json(500, { erro: 'Falta a chave da API' });
      const { nome, msgs } = JSON.parse(corpo);
      const r = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'x-api-key': KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-haiku-5-5',
          max_tokens: 400,
          system: `Você é ${String(nome).slice(0, 20)}, a assistente por voz do app Bildr ("O seu amigo faz tudo"). Converse em português do Brasil, de forma simpática, curta e clara, e responda qualquer pergunta com honestidade.`,
          messages: msgs.slice(-10)
        })
      });
      const d = await r.json();
      if (!r.ok) return json(500, { erro: d.error?.message || 'Erro na API' });
      json(200, { texto: d.content.map(b => b.text || '').join('') });
    } catch (e) {
      json(500, { erro: 'Erro no servidor' });
    }
    return;
  }

  // arquivos do site
  const arq = path.join(__dirname, req.url === '/' ? 'index.html' : req.url.split('?')[0]);
  if (!arq.startsWith(__dirname) || arq.endsWith('server.js') || !tipos[path.extname(arq)]) {
    res.writeHead(404); return res.end('Não encontrado');
  }
  fs.readFile(arq, (e, d) => {
    if (e) { res.writeHead(404); return res.end('Não encontrado'); }
    res.writeHead(200, { 'Content-Type': tipos[path.extname(arq)] });
    res.end(d);
  });
}).listen(PORT, () => console.log('Site no ar: http://localhost:' + PORT));
