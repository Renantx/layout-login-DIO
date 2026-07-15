import styled from 'styled-components'

export const Wrapper = styled.div`
  background-color: #151515;
  width: 100%;
  height: 60px;
  display: flex;
  justify-content: center;
  align-items: center;
`

export const Container = styled.div`
  width: 100%;
  max-width: 80%;
  height: 60px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`

export const Row = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
`

export const BuscarInputContainer = styled.div`
  width: 275px;
  height: 36px;
  background-color: #2d2d37;
  border-radius: 8px;
  padding: 2px 12px;
  margin: 0 12px;
  display: flex;
  align-items: center;
`

export const Menu = styled.a`
  font-family: 'Open Sans', sans-serif;
  font-size: 16px;
  line-height: 25px;
  color: #ffffff;
  margin-right: 12px;
  cursor: pointer;

  &:hover {
    color: #e4105d;
    transition: 0.3s;
  }
`

export const MenuRight = styled.a`
  font-family: 'Open Sans', sans-serif;
  font-size: 16px;
  line-height: 25px;
  color: #ffffff;
  margin-right: 12px;
  white-space: nowrap;
  cursor: pointer;

  &:hover {
    color: #e4105d;
    transition: 0.3s;
  }
`

export const UserPicture = styled.img`
  width: 32px;
  height: 32px;
  border-radius: 22px;
  border: 2px solid #ffffff;
`

export const Input = styled.input`
  background-color: transparent;
  flex: 1;
  border: 0;
  color: #ffffff;
  outline: none;
  font-size: 15px;

  &::placeholder {
    color: #ffffff80;
  }
`

export const Logo = styled.img`
  height: 28px;
  cursor: pointer;
`
