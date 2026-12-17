import { GlobalStyle } from "./styles";

export default function ResidentsLayout({ children }) {
  return (
    <>
      <GlobalStyle />
      {children}
    </>
  );
}
