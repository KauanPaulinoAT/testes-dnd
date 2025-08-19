import { styled } from '@mui/material'

export const InputWrapper = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  width: '100%',
}))

export const InputError = styled('span')(({ theme }) => ({
  color: theme.palette.error.main,
  fontSize: '1rem', // 16px
}))
