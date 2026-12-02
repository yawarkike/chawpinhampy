import { chakana } from './layout.mjs';

export default () => `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Página no encontrada · Chawpin Hampy</title>
<meta name="robots" content="noindex">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600&family=Mulish:wght@400;700&display=swap">
<link rel="stylesheet" href="/assets/css/site.css">
</head>
<body class="notfound">
<main class="wrap center">
  ${chakana('chakana big')}
  <h1>Este camino no existe</h1>
  <p>La página que buscas no está aquí. <a href="/">Volver al inicio</a></p>
  <p lang="en">This path does not exist. <a href="/en/">Back to home</a></p>
</main>
</body>
</html>
`;
