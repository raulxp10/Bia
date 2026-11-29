# B.I.S. 2.0 — Vercel

## O que esta versão faz
- Interface HTML responsiva.
- Consulta pontual de CNPJ pela BrasilAPI.
- Backend serverless em `api/cnpj.js`.
- Retorna apenas campos cadastrais da empresa; descarta quadro societário e dados pessoais.
- Não salva histórico e não consulta bases vazadas.

## Publicar
1. Extraia o ZIP.
2. Envie a pasta para um repositório GitHub.
3. Entre na Vercel e escolha **Add New → Project**.
4. Importe o repositório. Não precisa configurar variáveis de ambiente.
5. Clique em **Deploy**.
6. Abra o endereço `.vercel.app` gerado e teste com um CNPJ empresarial válido.

## Executar localmente
Requer Node.js e Vercel CLI:
```bash
npm i -g vercel
vercel dev
```

## Observações
- A consulta depende da disponibilidade e das regras de uso da BrasilAPI.
- É uma consulta de dados empresariais, não uma ferramenta de identificação de pessoas.
- A validação feita pela fonte não substitui certidões ou confirmação oficial junto à Receita Federal.
