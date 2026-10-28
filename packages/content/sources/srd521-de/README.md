# SRD 5.2.1 – offizielle deutsche Fassung (Regelversion 2024)

`srd521-de.md` ist der Text des offiziellen **Systemreferenzdokuments 5.2.1 (deutsch)** von Wizards of the Coast,
lizenziert unter CC-BY-4.0 (Pflichthinweis in der App unter `/legal/attribution`).

```bash
curl -L -o /tmp/DE_SRD_CC_v5.2.1.pdf https://media.dndbeyond.com/compendium-images/srd/5.2/DE_SRD_CC_v5.2.1.pdf
pnpm content:extract /tmp/DE_SRD_CC_v5.2.1.pdf packages/content/sources/srd521-de/srd521-de.md
pnpm content:generate
```

Das Format entspricht `../srd51-de/README.md`; die Parser stehen in `packages/content/src/srd521`.
