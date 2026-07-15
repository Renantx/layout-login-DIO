import { useLocation, useNavigate } from 'react-router-dom'
import logo from '../../assets/logo-dio.png'
import { useAuth } from '../../hooks/useAuth'
import { Button } from '../Button'
import {
  BuscarInputContainer,
  Container,
  Input,
  Logo,
  Menu,
  MenuRight,
  Row,
  UserPicture,
  Wrapper,
} from './styles'
import type { IHeader } from './types'

const Header = ({ autenticado }: IHeader) => {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, handleSignOut } = useAuth()
  const isLogged = autenticado || Boolean(user.id)
  const showAuthButtons = !['/login', '/cadastro'].includes(location.pathname)

  return (
    <Wrapper>
      <Container>
        <Row>
          <Logo src={logo} alt="Logo DIO" onClick={() => navigate('/')} />
          {isLogged ? (
            <>
              <BuscarInputContainer>
                <Input placeholder="Buscar..." />
              </BuscarInputContainer>
              <Menu>Live Code</Menu>
              <Menu>Global</Menu>
            </>
          ) : null}
        </Row>
        <Row>
          {isLogged ? (
            <>
              <UserPicture
                src="https://avatars.githubusercontent.com/u/1?v=4"
                alt="Usuário"
              />
              <MenuRight onClick={handleSignOut}>Sair</MenuRight>
            </>
          ) : (
            <>
              <MenuRight onClick={() => navigate('/')}>Home</MenuRight>
              <MenuRight>Catálogo</MenuRight>
              <MenuRight>Planos</MenuRight>
              <MenuRight>Para Empresas</MenuRight>
              {showAuthButtons ? (
                <>
                  <Button title="Entrar" onClick={() => navigate('/login')} />
                  <Button
                    title="Cadastrar"
                    onClick={() => navigate('/cadastro')}
                  />
                </>
              ) : null}
            </>
          )}
        </Row>
      </Container>
    </Wrapper>
  )
}

export { Header }
