COMO USAR

1. Faça backup da pasta atual do Bloom.
2. Copie os arquivos deste pacote para o projeto.
3. Preserve sua pasta images.
4. Abra index.html.
5. Clique em “Discover My Career Match”.
6. Na página Compass, clique em “Start my reflection”.

CORREÇÃO PRINCIPAL

O botão anteriormente não funcionava porque compass.html ainda carregava
compass.js separadamente, enquanto o código havia sido copiado para script.js.
Além disso, os HTML carregam min/script.min.js.

Este pacote:
- remove a referência a compass.js;
- mantém toda a lógica no script.js;
- cria min/script.min.js atualizado;
- mantém todo o visual no style.css;
- cria min/style.min.css atualizado;
- protege a lógica para rodar apenas em compass.html;
- adiciona Bloom Compass ao menu;
- adiciona a entrada principal na Home.

PASTA IMAGES

As imagens não foram incluídas porque já existem no seu projeto.
