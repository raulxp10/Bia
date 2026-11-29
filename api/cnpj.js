export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");

  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Método não permitido." });
  }

  const raw = String(req.query.numero || "");
  const cnpj = raw.replace(/\D/g, "");
  if (cnpj.length !== 14) {
    return res.status(400).json({ error: "Informe um CNPJ com 14 dígitos." });
  }

  try {
    const upstream = await fetch(
      `https://brasilapi.com.br/api/cnpj/v1/${encodeURIComponent(cnpj)}`,
      { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(8000) }
    );

    if (!upstream.ok) {
      if (upstream.status === 404) {
        return res.status(404).json({ error: "CNPJ não encontrado na fonte consultada." });
      }
      return res.status(502).json({ error: "A fonte pública está indisponível no momento." });
    }

    const d = await upstream.json();

    // Allowlist: somente informações cadastrais da pessoa jurídica.
    // Não repassar quadro societário, CPF, contatos pessoais ou outros dados de pessoas físicas.
    const safe = {
      cnpj: d.cnpj ?? null,
      razao_social: d.razao_social ?? null,
      nome_fantasia: d.nome_fantasia ?? null,
      descricao_situacao_cadastral: d.descricao_situacao_cadastral ?? null,
      data_situacao_cadastral: d.data_situacao_cadastral ?? null,
      natureza_juridica: d.natureza_juridica ?? null,
      porte: d.porte ?? null,
      cnae_fiscal_descricao: d.cnae_fiscal_descricao ?? null,
      municipio: d.municipio ?? null,
      uf: d.uf ?? null,
      cep: d.cep ?? null,
      fonte: "BrasilAPI / Minha Receita"
    };
    return res.status(200).json(safe);
  } catch {
    return res.status(502).json({ error: "Falha de conexão com a fonte pública. Tente novamente." });
  }
}
