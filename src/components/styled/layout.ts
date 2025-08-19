import { Box, Card, styled } from '@mui/material'

export const Column = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
}))

export const Row = styled('div')(({ theme }) => ({
  display: 'flex',
  gap: '12px',
  flexWrap: 'wrap',
  width: '100%',

  [theme.breakpoints.down('sm')]: {
    flexDirection: 'column',
  },
}))

export const RowItem = styled('div')(({ theme }) => ({
  display: 'flex',
  flex: 1,
  width: '100%',
}))

export const ModalFooter = styled('footer')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',

  width: '100%',
}))

export const Grid = styled('div')(({ theme }) => ({
  display: 'grid',

  gridTemplateColumns: 'repeat(12, 1fr)',

  gridGap: '12px',
  gap: '12px',
}))

interface GridItemProps {
  fillOnMobile?: boolean
}

export const GridItem = styled('div')<GridItemProps>(
  ({ theme, fillOnMobile = true }) => ({
    display: 'flex',

    [theme.breakpoints.down('sm')]: {
      ...(fillOnMobile && { gridColumn: 'span 12' }),
    },
  }),
)

export const ModalContainer = styled(Card)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',

  width: '564px',
  padding: '32px',

  [theme.breakpoints.down('sm')]: {
    width: '326px',
    maxWidth: '80vw',
  },
}))
