import localFont from "next/font/local";
import CookieConsent from "./components/CookieConsent";
import ReloadOnHistoryNav from "./components/ReloadOnHistoryNav";
import { PAGE_METADATA, SITE_URL } from "@/lib/seo/config";
import "./globals.css";

// Fontes servidas do próprio pacote (@fontsource-variable), não do Google
// Fonts: o build não depende de rede e a página não espera outro domínio.
// Só o subconjunto `latin` — cobre todo o português (ã, ç, é…).

const geistSans = localFont({
  src: "../../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});

const geistMono = localFont({
  src: "../../node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});

// Grotesca variável com eixo de largura — display das Ambulâncias e da
// Funerária (é a grotesca pesada dos posts e da fachada).
// Itálico entra pela Funerária, que repete o gesto dos posts da marca:
// título pesado em caixa-alta e contralinha leve em itálico.
const archivo = localFont({
  src: [
    { path: "../../node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2", style: "normal", weight: "100 900" },
    { path: "../../node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-italic.woff2", style: "italic", weight: "100 900" },
  ],
  variable: "--font-archivo",
  display: "swap",
});

// Serifada editorial com eixos opsz e SOFT, normal e itálico — luto
// (Funerária, Memorial, Memórias de 4 Patas) e títulos do Plano.
const fraunces = localFont({
  src: [
    { path: "../../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-full-normal.woff2", style: "normal", weight: "100 900" },
    { path: "../../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-full-italic.woff2", style: "italic", weight: "100 900" },
  ],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  ...PAGE_METADATA.home,
  icons: {
    icon: "/logogrupo.png",
    apple: "/logogrupo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="pt-BR"
      charSet="utf-8"
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} ${archivo.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Antes do primeiro paint: quem já respondeu ao aviso de cookies
            ganha `data-cookies` no <html>, e o CSS esconde o aviso que vem
            no HTML do servidor. Sem isso o aviso só aparecia depois da
            hidratação e virava o maior elemento da tela (LCP) no celular. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var c=localStorage.getItem('grupocosta-cookie-consent');if(c==='accepted'||c==='rejected')document.documentElement.setAttribute('data-cookies','')}catch(e){}",
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <ReloadOnHistoryNav />
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
