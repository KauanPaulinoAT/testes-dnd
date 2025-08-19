import { Card, styled } from '@mui/material'

export const PageContainer = styled('div')(({ theme }) => ({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
}))

export const SectionContainer = styled(Card)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',

  width: '350px',
  padding: '32px',
}))

export const SectionHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '16px',

  width: '100%',
  minHeight: '40px',
}))
