# Goose OS — Deployment

## Frontend — Netlify

- **Live URL**: https://goose-os.netlify.app
- **Repo**: https://github.com/Syndnet-CRE/goose-os.git
- Auto-deploys on push to `main`
- Build command: `npm run build`
- Publish directory: `.next`
- Plugin: `@netlify/plugin-nextjs` (configured in `netlify.toml`)

```bash
git push origin main
# → Netlify builds and deploys automatically
```

## Local Dev

```bash
npm install
npm run dev -- --port 4000
# → http://localhost:4000
# (port 3000 is reserved for Parcyl)
```

## Environment Variables

Copy `.env.example` to `.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:4001
NEXT_PUBLIC_APP_NAME=Goose OS
```

## Backend — FastAPI (Session 2, local only)

Runs on Brady's Mac Mini M4. Not deployed to cloud.

```bash
cd ~/goose-os-api
uvicorn main:app --reload --port 4001
```

## Local Services (Session 2+)

```bash
# Ollama (local LLM)
ollama run gemma3:4b
ollama run nomic-embed-text

# ChromaDB (vector store)
chroma run --host localhost --port 8000
```

## Build Verification

```bash
npm run build
# Must exit 0 with 14/14 static pages before every push
```
