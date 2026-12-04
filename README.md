# Coding AI Chatbot (OpenAI + Node.js)

A simple ChatGPT-style chatbot for coding questions. The frontend is plain HTML, CSS and JavaScript (served with Vite), and a small Express server sends your question to the OpenAI API and returns the answer, which is typed out letter by letter.

## Screenshot

<img src="image1.jpg" width="800" alt="Chat window with a question about reversing a string in JavaScript and the answer below it">

## Features

- Chat-style layout with separate user and bot messages
- "..." loading animation while the answer is on its way
- Answers typed out one character at a time
- Press Enter to send, Shift+Enter for a new line
- Clear messages when the API key is missing or the server can't be reached
- The OpenAI key stays on the server and never reaches the browser

## Tech

- **Frontend:** HTML, CSS, vanilla JavaScript, Vite
- **Backend:** Node.js, Express, OpenAI Node SDK (chat completions)

## Before you start

You need an OpenAI API key from [platform.openai.com/api-keys](https://platform.openai.com/api-keys). Create a `.env` file in the project root:

```bash
cp .env.example .env
```

and put your key in it:

```
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-4o-mini
PORT=5000
```

`OPENAI_MODEL` is optional; it's the model used for answers.

## Option 1: Run locally

You need Node.js 18+.

```bash
git clone https://github.com/balankdharan/openAI-vanilajavascript-node.git
cd openAI-vanilajavascript-node
```

**Backend** (first terminal):

```bash
cd backend
npm install
npm start
```

The API runs on [http://localhost:5000](http://localhost:5000). Use `npm run dev` to restart automatically when you change the code.

**Frontend** (second terminal):

```bash
cd client
npm install
npm run dev
```

Open the address Vite prints (usually [http://localhost:5173](http://localhost:5173)) and ask something.

## Option 2: Run with Docker

With your `.env` file in place:

```bash
docker compose up --build
```

- App: [http://localhost:5173](http://localhost:5173)
- API: [http://localhost:5000](http://localhost:5000)

Stop it with `docker compose down`.

## API

| Method | Path | Body | Returns |
|---|---|---|---|
| GET | `/` | | `{ message: "API is running" }` |
| POST | `/` | `{ prompt: "your question" }` | `{ bot: "the answer" }` or `{ error: "..." }` |

## Project structure

```
backend/app.js       Express server that calls the OpenAI API
client/index.html    Page layout
client/script.js     Sends the question, shows the loader and types the answer
client/style.css     Styling
client/assets/       User, bot and send icons
```
