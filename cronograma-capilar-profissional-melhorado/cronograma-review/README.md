# Cronograma Capilar Profissional — MF Cosméticos

Projeto Next.js para apresentar o kit profissional e gerar contatos comerciais pelo WhatsApp.

## Executar localmente

1. Instale Node.js (versão LTS).
2. No diretório do projeto, execute `npm install`.
3. Execute `npm run dev`.
4. Abra `http://localhost:3000`.

Este projeto não precisa de chave Gemini para renderizar a página atual.

## Antes de publicar — validações comerciais obrigatórias

O conteúdo foi revisado para reduzir promessas de resultado e cálculos financeiros apresentados como garantidos. Antes de publicar, confirme com o fabricante/distribuidor:

- Nome comercial exato, composição, modo de uso e indicação de cada produto.
- Alegações técnicas permitidas, inclusive proteção térmica e temperatura máxima.
- Rendimento real por atendimento e protocolo recomendado.
- Preço, frete, nota fiscal, disponibilidade e condições de distribuição.
- Regras do benefício de site: elegibilidade, prazo de entrega, hospedagem, domínio, manutenção, suporte e eventuais custos.
- Autorização e comprovação para quaisquer depoimentos, fotos de clientes ou resultados que venham a ser adicionados.

O simulador exibe **faturamento bruto ilustrativo**. Não calcula lucro, não desconta custos e não promete vendas, agenda ou resultados.

## Contato comercial

WhatsApp configurado em `lib/constants.ts`: (19) 9.8359-6993.

## Estrutura

- `app/`: layout, metadados e página inicial.
- `components/`: seções da página e componentes de contato.
- `lib/constants.ts`: dados do kit e configuração de WhatsApp.
- `public/images/`: imagens utilizadas na página.
