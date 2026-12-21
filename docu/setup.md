1. Create project and icon library
npx create-next-app@latest
npm install lucide-react

2. Cloudflare and wrangler
npm i next@latest react@latest react-dom@latest
npm i -D eslint-config-next@latest
npm i @opennextjs/cloudflare@latest
npm i -D wrangler@latest
npx opennextjs-cloudflare build
npx opennextjs-cloudflare deploy

3. Observability
npx wrangler tail pkj-xeleritas-designs-prints