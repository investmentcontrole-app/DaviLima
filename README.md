# Davi Lima · iGreen Energy — versão 6

Website estático em HTML, CSS e JavaScript. Todos os arquivos ficam na raiz para facilitar o upload pelo navegador do GitHub. Não há instalação, servidor de aplicação ou serviço pago.

## Publicação no GitHub Pages

1. Guarde uma cópia do repositório atual.
2. Extraia o ZIP no computador.
3. Abra o repositório e selecione **Add file → Upload files**.
4. Selecione os arquivos extraídos e envie-os à raiz, substituindo os arquivos de mesmo nome. Os arquivos antigos que sobrarem podem permanecer sem afetar a página.
5. Confirme em **Commit changes**. Em **Settings → Pages**, mantenha a branch e a raiz do repositório selecionadas.
6. Após a publicação, confira o endereço do Pages e abra a seção Soluções para verificar as imagens.

O pacote não exige upload de pastas. As imagens e a fonte são arquivos locais com nomes relativos. O CSS principal é exclusivamente `styles.css`.

## Contato

Os botões abrem uma conversa no WhatsApp de Davi, pelo número +55 (81) 99316-1746. Para alterar o número ou a mensagem, edite `config.js`.

## SEO

Se desejar configurar a URL canônica e o sitemap, execute localmente com Node.js:

```sh
node configure-seo.cjs https://usuario.github.io/repositorio/
```

Envie os arquivos gerados ao repositório. A configuração é opcional para o funcionamento do site.

## Arquivos modificados

- `index.html` — nova composição, conteúdo semântico e imagens externas ao HTML.
- `styles.css` — sistema visual responsivo, abertura e animações.
- `app.js` — abertura, navegação, abas, trajetória, observação de movimento e simulador.
- `config.js` — configuração centralizada de contato preservada.
- `privacidade.html` — apresentação alinhada à nova identidade.
- Imagens WebP — retrato preservado, fotografias ilustrativas e marca institucional.
- `manrope-400.woff2, manrope-500.woff2, manrope-700.woff2 e manrope-800.woff2` e `OFL-Manrope.txt` — fonte local e licença.
- `README.md`, `TESTES.md`, `configure-seo.cjs`, `robots.txt`, `.nojekyll` — documentação e hospedagem.

## Fontes e direitos

- [iGreen Energy](https://igreenenergy.com.br/) — trajetória e modalidades. Condições e disponibilidade dependem de consulta comercial.
- [Apresentação institucional publicada em igreenenergyconect.com.br](https://igreenenergyconect.com.br/APN_Junho_2026.pdf), página 60 — assinatura visual extraída da apresentação, preservada em branco. Confirme a autorização de uso da marca com a iGreen antes da publicação.
- [ANEEL](https://www.gov.br/aneel/pt-br/assuntos/geracao/geracao-distribuida) — geração distribuída.
- Fotografias ilustrativas provenientes de images.unsplash.com, sob a [licença Unsplash](https://unsplash.com/license). Identificadores de origem constam no relatório.
- Retrato de Davi fornecido pelo proprietário, preservado sem regeneração.
- [Manrope](https://github.com/google/fonts/tree/main/ofl/manrope) sob SIL Open Font License.

## Limitações

A conclusão de adesão ocorre na plataforma externa da iGreen. A autorização de uso da marca deve ser confirmada pelo proprietário. Não houve publicação em produção.

O relatório NOTAS-V3.md descreve os cenários e o refinamento do retrato.


## Capa de compartilhamento

A imagem capa-compartilhamento-v6.jpg e os metadados Open Graph estão configurados para https://investmentcontrole-app.github.io/DaviLima/. Envie todos os arquivos à raiz do repositório. Se o endereço mudar, execute node configure-seo.cjs https://seu-endereco/ e envie os arquivos atualizados. A prévia depende da plataforma e do cache. O Instagram pode não exibir prévias de links em todos os contextos.
