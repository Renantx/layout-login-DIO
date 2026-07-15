import { createGlobalStyle } from 'styled-components'

export const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    background-color: #1e192c;
    color: #ffffff;
    font-family: 'Open Sans', sans-serif;
    min-height: 100vh;
  }

  a {
    text-decoration: none;
  }

  button {
    font-family: inherit;
  }
`
