# Site da Janaina Silva, síndica profissional (Ponta Grossa, PR)

Landing page institucional em HTML, CSS e JavaScript puros. Sem build, sem dependências, sem framework. Responda e escreva os textos em português do Brasil.

## Rodar

Abra `index.html` no navegador. Para testar como site (recomendado antes de publicar):

```
npx serve .
```

## Arquivos

- `index.html`: todo o conteúdo, uma seção por bloco comentado.
- `css/style.css`: tokens em `:root`, depois base, seções, bloco "Movimento" e telas menores (1060, 840 e 620 px).
- `js/main.js`: menu, elevador, depoimentos e formulário.
- `js/painel-teste.js`: painel de câmera lenta. Só aparece em arquivo local ou localhost. Remover antes de publicar.
- `assets/img`: `logo-ouro.png` e `logo-verde.png` são a logo completa e ainda não estão em uso.
- `assets/fontes`: Bodoni Moda e Jost, licença OFL (manter os arquivos LICENSE).

## Direção visual: "A linha dupla"

A linha dupla dourada do símbolo da logo conduz a página: contorno da capa, cabine do elevador, molduras.

- Fundo preto com ouro (pedido da cliente, substitui o verde); neutros quentes, sem verde; seções claras para leitura. Só a seção de depoimentos é dourada.
- Títulos em Bodoni Moda (classe `titulo`), textos em Jost.
- Cores só pelas variáveis de `:root`. Ouro como texto apenas sobre fundo escuro.
- Evitar: ilustração de prédio (já foi recusada por não parecer profissional), cartões iguais em grade, a mesma composição em seções seguidas.
- Não alterar o rosto nem o corpo da Janaina na foto.

## Movimento

Base: skills de Emil Kowalski (https://github.com/emilkowalski/skills). Se estiverem instaladas, usar `emil-design-eng`, `choreograph` e `improve-animations` ao mexer aqui.

- Uma única entrada no site, na capa. Não criar "aparecer ao rolar" nas outras seções.
- Todo movimento precisa de função: resposta, orientação ou suavizar uma troca. Sem função, não animar.
- Usar só as três curvas de `:root`. Nunca `ease-in` nem `transition: all`.
- Animar `transform` e `opacity`. Exceções existentes: `clip-path` no menu, `background-size` nos links e destaques, blur curto nos depoimentos.
- Interações abaixo de 300 ms. O elevador (600 ms) e a confirmação de envio (400 ms) são exceções intencionais.
- Hover com movimento só dentro de `@media (hover: hover) and (pointer: fine)`.
- Toda animação nova precisa de versão em `prefers-reduced-motion`: manter o fade, tirar o deslocamento.
- As animações de rolagem ficam dentro de `@supports (animation-timeline: view())`. Sem suporte, o conteúdo aparece pronto.

## Regras de conteúdo

- Textos entre [colchetes] são dados que faltam. Nunca inventar: anos de atuação, formação, número de prédios, condomínios, depoimentos, contatos, CNPJ.
- Serviços e diferenciais ainda dependem da confirmação da Janaina.

## Pendências antes de publicar

- [ ] Preencher os dados entre colchetes
- [ ] Colocar depoimentos reais, com autorização
- [ ] Colocar fotos dos condomínios, com autorização
- [ ] Ligar o formulário a um envio de verdade: hoje é demonstração e mostra "Mensagem recebida" sem enviar nada
- [ ] Transformar o WhatsApp e o e-mail da seção de contato em links
- [ ] Remover `js/painel-teste.js` e a tag dele no `index.html`
- [ ] Testar em celulares de verdade

## Conferir depois de mudar

Larguras de 360, 390, 768, 1024, 1440 e 1920 px, sem rolagem horizontal. Navegação por teclado com foco visível. Console sem erros.
