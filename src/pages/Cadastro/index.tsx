import { yupResolver } from '@hookform/resolvers/yup'
import { useForm } from 'react-hook-form'
import { MdAccountCircle, MdEmail, MdLock } from 'react-icons/md'
import { useNavigate } from 'react-router-dom'
import * as yup from 'yup'
import { Button } from '../../components/Button'
import { Header } from '../../components/Header'
import { Input } from '../../components/Input'
import {
  AvisoText,
  Column,
  Container,
  Divider,
  LoginText,
  SubTitleCadastro,
  Title,
  TitleCadastro,
  Wrapper,
} from './styles'
import type { IFormData } from './types'

const schema = yup.object({
  name: yup.string().required('Campo obrigatório.'),
  email: yup.string().email('E-mail inválido.').required('Campo obrigatório.'),
  password: yup
    .string()
    .min(8, 'No mínimo 8 caracteres.')
    .required('Campo obrigatório.'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password')], 'As senhas não correspondem')
    .required('Campo obrigatório.'),
})

const Cadastro = () => {
  const navigate = useNavigate()

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<IFormData>({
    resolver: yupResolver(schema),
    mode: 'onChange',
  })

  const onSubmit = () => {
    alert('Conta criada com sucesso!')
    navigate('/login')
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
            <TitleCadastro>Comece agora grátis</TitleCadastro>
            <SubTitleCadastro>
              Crie sua conta e make the change._
            </SubTitleCadastro>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Input
                name="name"
                control={control}
                placeholder="Nome completo"
                leftIcon={<MdAccountCircle />}
                errorMessage={errors.name?.message}
              />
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
              <Input
                name="confirmPassword"
                control={control}
                placeholder="Confirmar senha"
                type="password"
                leftIcon={<MdLock />}
                errorMessage={errors.confirmPassword?.message}
              />
              <Button
                title="Criar minha conta"
                variant="secondary"
                type="submit"
              />
            </form>
            <AvisoText>
              Ao clicar em &quot;criar minha conta grátis&quot;, declaro que
              aceito as Políticas de Privacidade e os Termos de Uso da DIO.
            </AvisoText>
            <LoginText>
              Já tenho conta.{' '}
              <span onClick={() => navigate('/login')}>Fazer login</span>
            </LoginText>
          </Wrapper>
        </Column>
      </Container>
    </>
  )
}

export { Cadastro }
