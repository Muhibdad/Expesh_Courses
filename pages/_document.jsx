import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html>
        <Head>
            <meta property="og:title" content="Expesh - Start your coding Adventure" key="title"/>
            <meta property="og:description" content="Expesh provides you resources related to your favourite programming language to learn " key="description"/>
            <meta property="og:image" content="/imgs/expeshbanner.png" />
            <meta name="twitter:card" content="summary_large_image"></meta>
            <link rel="icon" href="/imgs/logo.png" />
            <meta name="google-adsense-account" content="ca-pub-1419484813538677"></meta>
            <meta name="google-site-verification" 
            content="PRXvfKZf37mKGyh8ivuW6i6lR_achueufOs3N1CQBRQ" />
            <script dangerouslySetInnerHTML={{
                __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
              `,
              }}
             />
             <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8912765630208041" crossOrigin="anonymous"></script>
     
       </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}