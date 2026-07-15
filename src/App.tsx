import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AuthContextProvider } from './context/auth'
import { Cadastro } from './pages/Cadastro'
import { Feed } from './pages/Feed'
import { Home } from './pages/Home'
import { Login } from './pages/Login'
import { GlobalStyle } from './styles/global'

function App() {
  return (
    <BrowserRouter>
      <AuthContextProvider>
        <GlobalStyle />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cadastro" element={<Cadastro />} />
          <Route path="/feed" element={<Feed />} />
        </Routes>
      </AuthContextProvider>
    </BrowserRouter>
  )
}

export default App
