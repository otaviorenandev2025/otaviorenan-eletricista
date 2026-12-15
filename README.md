Otávio Renan — Eletricista Predial Profissional
Landing page com seção de orçamentos.

COMO RODAR LOCAL
Abra index.html no navegador, ou rode: python -m http.server 8000

COMO PUBLICAR NO GITHUB + VERCEL

1) GitHub (no terminal, dentro da pasta do projeto):
git init
git add .
git commit -m "Landing Otavio Renan Eletricista"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/SEU-REPO.git
git push -u origin main

2) Vercel:
- Acesse https://vercel.com/new
- Importe o repositorio do GitHub
- Framework: Other / Static (nao precisa build)
- Root Directory: ./
- Clique em Deploy

Pronto, a Vercel gera um link https://seu-projeto.vercel.app

3) Atualizar depois:
git add .
git commit -m "atualizacao"
git push
A Vercel atualiza sozinha a cada push.

PERSONALIZAR
- WhatsApp: troque 5535997073648 em index.html e script.js
- Precos da calculadora: edite base em script.js
- Textos: edite index.html
