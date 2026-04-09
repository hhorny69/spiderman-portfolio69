import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="ru">
      <Head>
        <meta charSet="utf-8" />
        <meta name="description" content="Портфолио Бадамшиной Сабины — веб-разработчик, студент 4 курса" />
        <meta name="keywords" content="портфолио, разработчик, JavaScript, React, HTML, CSS" />
        <meta property="og:title" content="Сабина Бадамшина | Portfolio" />
        <meta property="og:description" content="Веб-разработчик, студент 4 курса" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🕷️</text></svg>" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
