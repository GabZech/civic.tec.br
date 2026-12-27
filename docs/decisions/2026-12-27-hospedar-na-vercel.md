# Hospedar na Vercel, com o banco no Neon

- **Data:** 27/12/2026
- **Decisão:** o site roda na Vercel e o banco de dados, um Postgres, no Neon. Os dois ficam na região de São Paulo e começam no plano grátis.
- **Por quê:** é a opção com site e banco no Brasil, sem servidor para cuidar e sem risco de uma cobrança inesperada.
- **Rejeitado:**
	- **Cloudflare:** se recupera mais rápido ao passar de um limite, mas não garante que o site rode no Brasil.
	- **Fly.io:** está encerrando a região de São Paulo.
	- **Google Cloud:** a configuração é mais trabalhosa, e o custo varia com o uso.
	- **Servidor alugado:** segurança e atualizações ficariam com quem mantém o mapa.
- **Rever quando:** o uso se aproximar dos limites grátis, o site ficar pausado, o projeto passar a ter receita ou uma das empresas deixar São Paulo.
