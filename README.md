# Método Bulhões — Guia Completo

## 🚀 COMO COLOCAR NO AR (Netlify — Grátis)

### Passo 1 — Criar conta
1. Acesse **https://www.netlify.com**
2. Clique em **Sign up**
3. Escolha **Sign up with Google** (mais rápido) ou crie com e-mail

### Passo 2 — Subir o site
1. Depois de logado, você cai no painel (dashboard)
2. Vai ter uma área escrita **"Want to deploy a new site without connecting to Git? Drag and drop your site output folder here"**
3. Abra a pasta **metodo-bulhoes** no seu computador
4. **Arraste a pasta inteira** para dentro daquela área
5. Espere 10-15 segundos
6. Pronto! Seu site está no ar com um link tipo: `amazing-name-123.netlify.app`

### Passo 3 — Conectar domínio próprio (opcional)
1. No painel do seu site na Netlify, clique em **Domain settings**
2. Clique em **Add custom domain**
3. Digite seu domínio (ex: `metodobulhoes.com.br`)
4. A Netlify vai te dar 2 servidores DNS para apontar no seu registrador de domínio (GoDaddy, Registro.br, Hostgator, etc.)
5. No seu registrador, vá em **DNS/Nameservers** e troque para os que a Netlify deu
6. Espere até 24h para propagar (geralmente leva 1-2h)
7. A Netlify gera SSL (https) automático e grátis

### Passo 4 — Atualizar o site depois de editar
1. Edite os arquivos no seu computador
2. No painel da Netlify, vá em **Deploys**
3. Arraste a pasta atualizada de novo
4. Em 10 segundos o site atualiza

---

## ✏️ COMO EDITAR O CONTEÚDO

### Trocar textos e copy
Abra o arquivo **flow.js** em qualquer editor de texto (VS Code, Sublime, ou até o Bloco de Notas).
Todos os textos da página estão ali organizados por seção:
- `HERO_HEADLINE` — título principal
- `HERO_SUBHEADLINE` — subtítulo
- `PAIN_ITEMS` — lista de dores
- `MECHANISM_PILLARS` — os 3 pilares do método
- `BONUSES` — cards de bônus
- `FAQ_ITEMS` — perguntas e respostas
- Altere o texto entre aspas e salve.

### Inserir a VSL (vídeo de vendas)
Abra o arquivo **index.html** e procure por "VSL" (Ctrl+F).
Você vai encontrar 3 opções comentadas:

**Para Vimeo:**
Descomente esta linha e troque SEU_ID_AQUI:
```html
<iframe src="https://player.vimeo.com/video/SEU_ID_AQUI" frameborder="0" allow="autoplay; fullscreen" allowfullscreen></iframe>
```

**Para YouTube:**
```html
<iframe src="https://www.youtube.com/embed/SEU_ID_AQUI" frameborder="0" allow="autoplay; fullscreen" allowfullscreen></iframe>
```

**Para Pandavideo ou outro:**
Cole o código embed completo que a plataforma te dá.

Depois, **apague** o bloco `<div class="vsl-placeholder">...</div>` (o quadrado cinza com o ▶).

### Inserir depoimentos reais
Abra **index.html** e procure por "testimonial-placeholder".
Substitua cada bloco placeholder por uma imagem:
```html
<img src="depoimento1.png" alt="Depoimento de aluna sobre o Método Bulhões" style="border-radius:12px; margin-bottom:12px;">
```
Coloque as imagens (prints de WhatsApp, antes/depois) na mesma pasta dos arquivos.

### Configurar URL do checkout Eduzz
Abra **flow.js** e troque:
```javascript
CHECKOUT_URL: 'https://sun.eduzz.com/XXXXXX',
```
Pela URL real do seu produto no Eduzz. Os parâmetros `?name=&email=&phone=` são adicionados automaticamente.

### Configurar webhook para receber leads
Abra **app.js** e preencha:
```javascript
const LEAD_WEBHOOK = 'https://hooks.zapier.com/seu-hook-aqui';
```
Isso envia nome, e-mail e telefone para o Zapier (ou qualquer outro endpoint) quando alguém preenche o pop-up.

### Configurar tracking (Google Analytics / Meta Pixel)
Abra **app.js** e preencha os IDs:
```javascript
const TRACKING_CONFIG = {
  ga4_id: 'G-XXXXXXXXXX',
  meta_pixel_id: '1234567890',
  custom_webhook: '',
};
```
Se deixar vazio, os eventos são apenas logados no console (sem problema).

---

## 📁 ESTRUTURA DOS ARQUIVOS

```
metodo-bulhoes/
├── index.html      ← Página principal (estrutura, seções, popup)
├── styles.css      ← Visual (cores, fontes, espaçamentos)
├── app.js          ← Motor (timer, popup, validação, tracking)
├── flow.js         ← Todos os textos e configurações
├── logo.png        ← Logo submarca Bulhões
├── fonts/          ← Fontes Fahkwang (4 pesos)
├── preview.html    ← Versão de preview (NÃO usar em produção)
└── README.md       ← Este arquivo
```

**Importante:** O arquivo `preview.html` é só para visualização local. Para colocar no ar, suba a pasta inteira — o site usa o `index.html` como página principal.

---

## 🎨 COMO MUDAR CORES

Abra **styles.css** e altere as variáveis no topo:
```css
:root {
  --color-cream: #CCBCA6;     /* Bege claro */
  --color-gold: #A18B6C;      /* Dourado — cor principal */
  --color-offwhite: #EFEFED;  /* Fundo */
  --color-bg: #EFEFED;        /* Fundo geral */
  --color-white: #FAFAF8;     /* Cards */
  --color-text: #2C2520;      /* Títulos */
  --color-text-body: #4A4039; /* Texto corpo */
}
```

---

## ⚠️ CHECKLIST ANTES DE COLOCAR NO AR

- [ ] URL do checkout Eduzz configurada no `flow.js`
- [ ] VSL inserida no `index.html`
- [ ] Depoimentos reais substituindo os placeholders
- [ ] Webhook de leads configurado no `app.js` (ou deixar vazio se não usar)
- [ ] Tracking configurado no `app.js` (ou deixar vazio)
- [ ] Testar o pop-up (preencher dados e ver se redireciona)
- [ ] Testar no celular (abrir o link da Netlify no celular)
- [ ] Remover o arquivo `preview.html` da pasta antes de subir
