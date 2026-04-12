# Goose OS — Deployment

## Netlify (Frontend)
1. `git push origin main`
2. Netlify auto-deploys via `netlify.toml`
3. Build: `npm run build` → `.next`
4. Plugin: `@netlify/plugin-nextjs`

## Local Backend (Session 2)
```bash
cd ~/goose-os-api
uvicorn main:app --reload --port 4001
```

## Ollama (Local LLM)
```bash
ollama run gemma3:4b
ollama run nomic-embed-text
```

## ChromaDB
```bash
chroma run --host localhost --port 8000
```
