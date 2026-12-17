import Head from "next/head";
import { GlobalStyle } from "./styles";

export default function ResidentsLayout({ children }) {
  return (
    <>
      <Head>
        <link
          rel="icon"
          href="/residents-incorporated/favicon.ico"
          sizes="16x16 32x32 48x48"
        />
        <link
          rel="icon"
          type="image/png"
          href="/residents-incorporated/favicon-32x32.png"
          sizes="32x32"
        />
        <link
          rel="apple-touch-icon"
          href="/residents-incorporated/apple-touch-icon.png"
          sizes="180x180"
        />
        <title>Residents Incorporated</title>
      </Head>
      <GlobalStyle />
      {children}
    </>
  );
}
