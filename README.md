# Catálogo de Livros — Frontend React

## Objetivo

Interface frontend desenvolvida com **React** e **Vite** que consome a API de livros construída em Python com Flask (Lista de Exercícios 1). A página exibe o título **Catálogo de Livros** e um botão **Buscar Livros**. Ao clicar no botão, a aplicação faz uma requisição `GET /livros` à API e mostra na tela os livros retornados (ID, título, autor e ano).

Atividade da disciplina Programação — Web Coding.

## Tecnologias

- React
- Vite
- JavaScript (`fetch`, `async/await`)
- API Flask (repositório separado)

## Pré-requisitos

- [Node.js](https://nodejs.org/) instalado
- API de livros em execução: https://github.com/RaulBrederode/api-livros-flask

## Instalação

```bash
npm install
```

## Execução

Os dois servidores precisam estar em execução ao mesmo tempo.

**1. API Flask** (no repositório da API, com o ambiente virtual ativado):

```bash
python app.py
```

A API ficará disponível em `http://127.0.0.1:5000`.

**2. Aplicação React** (neste repositório):

```bash
npm run dev
```

Abra no navegador o endereço exibido no terminal (normalmente `http://localhost:5173`).

## Integração com a API (proxy do Vite)

Para evitar o bloqueio por política de origem (CORS) em desenvolvimento, o `vite.config.js` encaminha as requisições iniciadas com `/api` para o servidor Flask:

| Requisição do React | Encaminhada para                  |
|---------------------|-----------------------------------|
| `/api/livros`       | `http://127.0.0.1:5000/livros`    |

Se alterar o `vite.config.js`, reinicie o servidor do Vite.

## Como funciona

1. Ao abrir a página, nenhum dado é solicitado: aparecem apenas o título e o botão.
2. Ao clicar em **Buscar Livros**, a função associada ao `onClick` executa um `fetch()` do tipo GET.
3. A resposta é verificada (`response.ok`) e convertida com `response.json()`.
4. Os livros são armazenados no estado do componente (`useState`).
5. A lista é renderizada com `map()`, usando o `id` do livro como `key`.
6. Durante a consulta, é exibida a mensagem "Carregando livros...". Se ocorrer falha ou a API estiver indisponível, é exibida uma mensagem de erro.

## Testes realizados

- [x] Página abre com título e botão, sem livros na tela
- [x] Clique no botão exibe os três livros retornados pela API
- [x] Mensagem de carregamento durante a consulta
- [x] Mensagem de erro com a API Flask desligada

## Estrutura do projeto

```
frontend_livros/
├── public/
├── src/
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Autor

Raul Brederode — https://github.com/RaulBrederode
