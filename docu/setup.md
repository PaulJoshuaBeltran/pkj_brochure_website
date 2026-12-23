1. Create project and icon library
npx create-next-app@latest
npm install lucide-react

2. Cloudflare and wrangler
npm i -D wrangler@latest
npm run build
npx wrangler deploy

3. Frontend design, scaling, and responsiveness
- Google Chrome > DevTools: test website in different device
- Ctrl + 0: reset zoom

4. Observability
npx wrangler tail pkj-xeleritas-designs-prints (not working currently)