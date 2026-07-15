import type { InputHTMLAttributes, ReactNode } from 'react'
import type { Control, FieldValues, Path } from 'react-hook-form'

export interface IInput<T extends FieldValues = FieldValues>
  extends InputHTMLAttributes<HTMLInputElement> {
  leftIcon?: ReactNode
  name: Path<T>
  control: Control<T>
  errorMessage?: string
}
