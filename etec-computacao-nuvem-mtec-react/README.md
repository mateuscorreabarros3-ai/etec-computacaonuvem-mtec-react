# 📮 Consulta CEP

Site em **React + Vite** que consulta a API pública [ViaCEP](https://viacep.com.br/): a pessoa digita um CEP e vê o endereço completo.

**Funcionalidades:**
- Máscara automática no CEP (`01310-100`) e validação dos 8 números
- Busca na ViaCEP com mensagens claras para CEP inexistente e falta de internet
- Cartão com rua, bairro, cidade, estado, DDD e código IBGE
- Botões para **copiar o endereço** e **ver no mapa**
- Histórico das 5 últimas buscas, salvo no navegador
- Tema claro e escuro automático, de acordo com o aparelho

## Como rodar

Precisa do Node.js 20.19+ ou 22.12+ (confira com `node -v`).

```bash
npm install     # baixa as dependências (React, Vite...)
npm run dev     # abre em http://localhost:5173
```

Para gerar a versão final do site (pasta `dist`):

```bash
npm run build
npm run preview # opcional: testa a versão final
```

## Estrutura

```
consulta-cep/
├── index.html                  → página base (o React é montado no <div id="root">)
├── vite.config.js              → configuração do Vite
├── public/favicon.svg          → ícone da aba
└── src/
    ├── main.jsx                → ponto de entrada: liga o React ao HTML
    ├── App.jsx                 → componente principal: guarda os estados e faz a busca
    ├── App.css / index.css     → estilos
    ├── services/viacep.js      → funções que falam com a API ViaCEP
    └── components/
        ├── FormularioCep.jsx   → campo do CEP + botão Buscar
        ├── CartaoEndereco.jsx  → mostra o endereço encontrado
        └── Historico.jsx       → últimas buscas
```

## Como a API é consumida

A chamada fica em `src/services/viacep.js`:

```js
const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`)
const dados = await resposta.json()
```

Exemplo de resposta para `01310100`:

```json
{
  "cep": "01310-100",
  "logradouro": "Avenida Paulista",
  "bairro": "Bela Vista",
  "localidade": "São Paulo",
  "uf": "SP",
  "ddd": "11"
}
```

Quando o CEP não existe, a ViaCEP responde `{ "erro": true }`, e o site mostra "CEP não encontrado".

## Deploy no Render

Crie um **Static Site** ligado a este repositório, com:

| Campo | Valor |
|---|---|
| Root Directory | vazio (ou o nome da pasta, se o projeto estiver numa subpasta) |
| Build Command | `npm install && npm run build` |
| Publish Directory | `dist` |

O `vite.config.js` usa `base: './'`, então o site também funciona em subpastas, como no GitHub Pages.
