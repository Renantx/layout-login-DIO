import { Card } from '../../components/Card'
import { Header } from '../../components/Header'
import { UserInfo } from '../../components/UserInfo'
import { Column, Container, Title, TitleHighlight } from './styles'

const ranking = [
  {
    nome: 'Fernando Levi Oliveira',
    image: 'https://avatars.githubusercontent.com/u/55150428?v=4',
    percentual: 80,
  },
  {
    nome: 'Rosa Tereza',
    image: 'https://avatars.githubusercontent.com/u/2?v=4',
    percentual: 65,
  },
  {
    nome: 'Bárbara Alícia',
    image: 'https://avatars.githubusercontent.com/u/3?v=4',
    percentual: 50,
  },
  {
    nome: 'Leonardo Caio Souza',
    image: 'https://avatars.githubusercontent.com/u/4?v=4',
    percentual: 40,
  },
  {
    nome: 'Gael Francisco',
    image: 'https://avatars.githubusercontent.com/u/5?v=4',
    percentual: 25,
  },
]

const Feed = () => {
  return (
    <>
      <Header autenticado />
      <Container>
        <Column $flex={3}>
          <Title>Feed</Title>
          <Card />
          <Card />
        </Column>
        <Column $flex={1}>
          <TitleHighlight># RANKING DA SEMANA</TitleHighlight>
          {ranking.map((user) => (
            <UserInfo
              key={user.nome}
              nome={user.nome}
              image={user.image}
              percentual={user.percentual}
            />
          ))}
        </Column>
      </Container>
    </>
  )
}

export { Feed }
