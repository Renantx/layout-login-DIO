import { yupResolver } from '@hookform/resolvers/yup'
import { useForm } from 'react-hook-form'
import { MdEmail, MdLock } from 'react-icons/md'
import { useNavigate } from 'react-router-dom'
import * as yup from 'yup'
import { Button } from '../../components/Button'
import { Header } from '../../components/Header'
import { Input } from '../../components/Input'
import { useAuth } from '../../hooks/useAuth'
import {
  Column,
  Container,
  CriarText,
  Divider,
  EsqueciText,
  Row,
  SubTitleLogin,
  Title,
  TitleLogin,
  Wrapper,
} from './styles'
import type { IFormData } from './types'

const schema = yup
  .object({
    email: yup.string().email('E-mail inválido.').required('Campo obrigatório.'),
    password: yup
      .string()
      .min(8, 'No mínimo 8 caracteres.')
      .required('Campo obrigatório.'),
  })
  .required()

const Login = () => {
  const navigate = useNavigate()
  const { handleLogin } = useAuth()

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<IFormData>({
    resolver: yupResolver(schema),
    mode: 'onChange',
  })

  const onSubmit = (formData: IFormData) => {
    handleLogin(formData)
  }

  return (
    <>
      <Header />
      <Container>
        <Column>
          <Divider />
          <Title>
            A plataforma para você aprender com experts, dominar as principais
            tecnologias e entrar mais rápido nas empresas mais desejadas.
          </Title>
        </Column>
        <Column>
          <Wrapper>
            <Divider />
            <TitleLogin>Faça seu login</TitleLogin>
            <SubTitleLogin>Faça seu login e make the change._</SubTitleLogin>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Input
                name="email"
                control={control}
                placeholder="E-mail"
                leftIcon={<MdEmail />}
                errorMessage={errors.email?.message}
              />
              <Input
                name="password"
                control={control}
                placeholder="Senha"
                type="password"
                leftIcon={<MdLock />}
                errorMessage={errors.password?.message}
              />
              <Button title="Entrar" variant="secondary" type="submit" />
            </form>
            <Row>
              <EsqueciText>Esqueci minha senha</EsqueciText>
              <CriarText onClick={() => navigate('/cadastro')}>
                Criar conta
              </CriarText>
            </Row>
          </Wrapper>
        </Column>
      </Container>
    </>
  )
}

export { Login }
