import styled, { css } from 'styled-components'

interface IButtonStyled {
  $variant?: 'primary' | 'secondary'
}

export const ButtonContainer = styled.button<IButtonStyled>`
  background-color: #565656;
  border-radius: 22px;
  position: relative;
  color: #ffffff;
  padding: 6px 12px;
  min-width: 120px;
  width: 100%;
  border: 0;
  margin-right: 5px;
  cursor: pointer;
  transition: 0.25s;

  &:hover {
    opacity: 0.9;
  }

  ${({ $variant }) =>
    $variant === 'secondary' &&
    css`
      min-width: 167px;
      height: 40px;
      background-color: #e4105d;
      font-size: 15px;
      text-transform: uppercase;
      font-weight: 700;
      margin-top: 13px;

      &:hover {
        box-shadow: 0 0 48px #e4105d;
      }

      &::after {
        content: '';
        position: absolute;
        border: 1px solid #e4105d;
        top: -5px;
        left: -6px;
        width: calc(100% + 10px);
        height: calc(100% + 10px);
        border-radius: 22px;
      }
    `}
`
