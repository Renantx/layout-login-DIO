import styled from 'styled-components'

export const CardContainer = styled.div`
  width: 100%;
  background-color: #3b4651;
  position: relative;
  margin-bottom: 24px;
`

export const ImageBackground = styled.img`
  width: 100%;
  height: 180px;
  object-fit: cover;
`

export const Content = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  padding: 12px;
`

export const UserInfo = styled.div`
  display: flex;
  flex-direction: row;
  margin-bottom: 12px;

  div {
    margin-left: 12px;
  }

  h4 {
    font-weight: 700;
    font-size: 16px;
    line-height: 25px;
    color: #ffffff;
  }

  p {
    font-weight: 400;
    font-size: 12px;
    line-height: 16px;
    color: #ffffff;
  }
`

export const UserPicture = styled.img`
  width: 32px;
  height: 32px;
  border-radius: 22px;
  border: 3px solid #ffffff;
`

export const PostInfo = styled.div`
  margin-bottom: 12px;

  h4 {
    font-weight: 700;
    font-size: 18px;
    line-height: 25px;
    color: #ffffff;
    margin-bottom: 8px;
  }

  p {
    font-weight: 400;
    font-size: 12px;
    line-height: 16px;
    color: #ffffff;

    strong {
      cursor: pointer;
    }
  }
`

export const HasInfo = styled.div`
  margin-top: 12px;

  h4 {
    font-weight: 700;
    font-size: 14px;
    line-height: 25px;
    color: #ffffff;
  }

  p {
    font-weight: 400;
    font-size: 12px;
    line-height: 16px;
    color: #ffffff;
    display: flex;
    align-items: center;
    gap: 6px;
    margin-top: 4px;
  }
`
