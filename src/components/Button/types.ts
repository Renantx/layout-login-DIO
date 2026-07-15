import type { ButtonHTMLAttributes } from 'react'

export interface IButton extends ButtonHTMLAttributes<HTMLButtonElement> {
  title: string
  variant?: 'primary' | 'secondary'
}
