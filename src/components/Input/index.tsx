import { Controller, type FieldValues } from 'react-hook-form'
import { ErrorText, IconContainer, InputContainer, InputText } from './styles'
import type { IInput } from './types'

const Input = <T extends FieldValues>({
  leftIcon,
  name,
  control,
  errorMessage,
  ...rest
}: IInput<T>) => {
  return (
    <>
      <InputContainer>
        {leftIcon ? <IconContainer>{leftIcon}</IconContainer> : null}
        <Controller
          name={name}
          control={control}
          render={({ field }) => <InputText {...field} {...rest} />}
        />
        {errorMessage ? <ErrorText>{errorMessage}</ErrorText> : null}
      </InputContainer>
    </>
  )
}

export { Input }
