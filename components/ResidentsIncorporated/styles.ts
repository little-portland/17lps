import { createGlobalStyle } from "styled-components";
import reset from "styled-reset";

// Mounted only for the two Residents Incorporated routes.
export const GlobalStyle = createGlobalStyle`
@font-face { font-family: "Residents Space Mono"; src: url("/residents-incorporated/fonts/SpaceMono-Regular.ttf") format("truetype"); font-weight: 400; font-style: normal; font-display: swap; }
@font-face { font-family: "Residents Space Mono"; src: url("/residents-incorporated/fonts/SpaceMono-Bold.ttf") format("truetype"); font-weight: 700; font-style: normal; font-display: swap; }
@font-face { font-family: "Residents Space Mono"; src: url("/residents-incorporated/fonts/SpaceMono-Italic.ttf") format("truetype"); font-weight: 400; font-style: italic; font-display: swap; }
@font-face { font-family: "Residents Space Mono"; src: url("/residents-incorporated/fonts/SpaceMono-BoldItalic.ttf") format("truetype"); font-weight: 700; font-style: italic; font-display: swap; }
html, body { overflow-y: auto !important; }
* { box-sizing: border-box; margin: 0; padding: 0; }
${reset}

html {
  overflow: hidden;
  height: -webkit-fill-available;
}

  body {
    color: #5c2c7c;
    width: 100vw;
    background: #000;
    min-height: 100vh;
    min-height: -webkit-fill-available;
    overflow: auto;
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
    font-family: "Residents Space Mono", sans-serif;
    font-weight: 700;
  }

`;
