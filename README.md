# Loja de Skins — atualização das imagens

Esta atualização mantém os sete trajes reais de Fortnite já presentes no catálogo e melhora a apresentação das imagens.

## O que foi alterado

- `src/App.jsx`: consulta a API pública FN Api para obter as artes dos cosméticos. Na página de detalhes, prioriza `images.render`, que é a imagem de corpo inteiro usada no vestiário do Fortnite. No catálogo, prioriza a arte em destaque. Se a API ou uma imagem falhar, o site usa as imagens de reserva já existentes.
- `src/style.css`: ajusta os espaços de imagem para usar `object-fit: contain`, evitando cortar a cabeça ou os pés dos personagens, e melhora a apresentação em telas menores.
- `public/img/hero.svg`: ilustração já utilizada na página inicial, incluída para facilitar a cópia.

## Como aplicar

1. Faça uma cópia de segurança da pasta atual do projeto.
2. Substitua `src/App.jsx` pelo arquivo desta atualização.
3. Substitua `src/style.css` pelo arquivo desta atualização.
4. Mantenha seu `src/main.jsx`, `package.json`, `package-lock.json`, `vercel.json` e os demais arquivos originais.
5. Se o projeto ainda não tiver `public/img/hero.svg`, copie o arquivo desta atualização para essa pasta.
6. Rode `npm run dev` e abra os detalhes de uma skin para testar.
7. Se estiver tudo certo, faça commit e push para o GitHub. O Vercel fará uma nova implantação se estiver conectado ao repositório.

## Importante sobre as imagens

As imagens completas são carregadas pela internet a partir da API pública FN Api. Por isso, precisam de conexão e podem demorar um pouco na primeira consulta. Se o serviço estiver indisponível, o site usa as imagens de reserva do catálogo. O render completo é uma imagem 2D, não um modelo 3D giratório.

O projeto é independente e não é afiliado à Epic Games.
