import { FiThumbsUp } from 'react-icons/fi'
import postImage from '../../assets/post-image.png'
import {
  CardContainer,
  Content,
  HasInfo,
  ImageBackground,
  PostInfo,
  UserInfo,
  UserPicture,
} from './styles'

const Card = () => {
  return (
    <CardContainer>
      <ImageBackground src={postImage} alt="Imagem do post" />
      <Content>
        <UserInfo>
          <UserPicture
            src="https://avatars.githubusercontent.com/u/55150428?v=4"
            alt="Autor"
          />
          <div>
            <h4>Lorem Ipsum</h4>
            <p>Há 2 minutos</p>
          </div>
        </UserInfo>
        <PostInfo>
          <h4>Lorem ipsum dolor, sit amet consectetur adipisicing elit.</h4>
          <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Sequi
            perferendis sunt modi saepe! Dolores dolorem quisquam deleniti,
            iusto beatae voluptatibus ab harum quos tenetur...{' '}
            <strong>Saiba mais</strong>
          </p>
        </PostInfo>
        <HasInfo>
          <h4>#HTML #CSS #JavaScript</h4>
          <p>
            <FiThumbsUp /> 13
          </p>
        </HasInfo>
      </Content>
    </CardContainer>
  )
}

export { Card }
