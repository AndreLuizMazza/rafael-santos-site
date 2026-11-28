# Rafael Santos — V3.1

Implementação React + Vite da proposta V3.1 para homologação. A identidade, os textos e as fotografias foram portados do mockup aprovado para rotas reais e componentes React. Não há formulário, rastreamento ou envio de dados pelo site; os links de contato abrem canais externos.

## Executar localmente

```bash
npm ci
npm run dev -- --host 127.0.0.1
```

Abra `http://127.0.0.1:5173/`. Para conferir a versão de produção local, execute `npm run build` e `npm run preview`.

## Estrutura

- `src/App.tsx`: rotas, seções, áreas expansíveis, contatos e diálogos.
- `src/components/ThemeProvider.tsx`: temas claro, escuro e sistema; preferência persistida em `rs-v3-theme`.
- `src/v31.css`: tokens, estilos compartilhados, responsividade e estados interativos.
- `src/assets/v31/`: imagens originais do mockup e versão WebP otimizada da estátua da Justiça.
- `captures/v3.1/`: capturas reais do Chromium e resultado da validação.

## Validação visual automatizada

O projeto não possuía suíte de testes ou lint configurados. Para repetir a validação no Chromium:

```bash
python -m pip install playwright
python -m playwright install chromium
python scripts/qa_v31.py
python scripts/capture_v31.py
```

Execute os scripts com o servidor Vite ativo em `127.0.0.1:5173`. `qa_v31.py` percorre 10 larguras, dois temas e nove rotas, além de testar menu, expansão e preferências. `capture_v31.py` produz capturas desktop e mobile e verifica console, teclado e movimento reduzido.

Os textos legais permanecem minutas para homologação jurídica. A antiga rota `/depoimentos` redireciona para `/sobre`, pois os depoimentos foram removidos da V3.1.
