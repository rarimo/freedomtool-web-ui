import { Box, Link, Stack, Typography } from '@mui/material'
import { useTranslation } from 'react-i18next'

import { HOME_CONTAINER_WIDTH } from '../constants'

const REPORT =
  'https://pse.dev/articles/state-of-private-voting-2026/state-of-private-voting-2026-v2.pdf#page=68'

function Laurel() {
  return (
    <Box
      component='svg'
      viewBox='26 36 188 158'
      aria-hidden='true'
      sx={{ width: { xs: 46, sm: 62, lg: 72 }, fill: 'currentColor' }}
    >
      {[false, true].map(mirror => (
        <g key={String(mirror)} transform={mirror ? 'translate(240 0) scale(-1 1)' : undefined}>
          <path
            d='M132 190 Q119 183 106 181 A74 74 0 0 1 64 60'
            fill='none'
            stroke='currentColor'
            strokeWidth='2'
          />
          {Array.from({ length: 9 }, (_, i) => (
            <g key={i} transform={`rotate(${-75 + i * 14} 120 108) translate(46 108)`}>
              <path d='M0 1Q-12 -4 -14 -23Q-1 -15 0 1' />
              <path d='M1 1Q0 -12 13 -21Q13 -7 1 1' opacity='.82' />
            </g>
          ))}
          <path d='M65 60Q69 43 89 40Q80 55 65 60' />
        </g>
      ))}
      <text
        x='120'
        y='143'
        textAnchor='middle'
        fontFamily='Georgia,serif'
        fontWeight='bold'
        fontSize='96'
      >
        1
      </text>
    </Box>
  )
}

export default function RecognitionSection() {
  const { t } = useTranslation()
  return (
    <Box
      component='section'
      aria-labelledby='research-heading'
      sx={{ bgcolor: '#f3f3f3', color: '#101010', borderBlock: '1px solid #c8c8c8', px: 4 }}
    >
      <Box
        sx={{
          maxWidth: HOME_CONTAINER_WIDTH,
          mx: 'auto',
          py: { xs: 4, md: 3 },
          display: 'grid',
          alignItems: 'center',
          gridTemplateColumns: { xs: 'auto minmax(0,1fr)', md: 'auto minmax(0,1fr) auto' },
          columnGap: { xs: 3, sm: 6, lg: 7 },
          rowGap: 2,
        }}
      >
        <Laurel />
        <Stack gap={1.5}>
          <Typography
            component='h2'
            id='research-heading'
            variant='h3'
            sx={{
              color: 'inherit',
              fontSize: { xs: 18, sm: 21, lg: 25 },
              lineHeight: 1.22,
              textWrap: 'balance',
            }}
          >
            {t('home.recognition.title')}
          </Typography>
          <Typography
            component='p'
            sx={{ fontSize: { xs: 13, sm: 15 }, lineHeight: 1.4, color: '#494949' }}
          >
            {t('home.recognition.source')}
          </Typography>
        </Stack>
        <Stack
          sx={{
            gridColumn: { xs: '1 / -1', sm: '2', md: '3' },
            alignItems: 'flex-start',
            flexDirection: { xs: 'column', sm: 'row', md: 'column' },
            columnGap: 6,
            '& a': {
              color: 'inherit',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1.5,
              fontSize: { xs: 14, lg: 16 },
              fontWeight: 500,
              minHeight: { xs: 40, md: 32 },
              textUnderlineOffset: '4px',
              '&:focus-visible': { outline: '2px solid currentColor', outlineOffset: 2 },
            },
          }}
        >
          <Link href='/learning-hub/state-of-private-voting-2026/' underline='hover'>
            {t('home.recognition.article')} <span aria-hidden='true'>→</span>
          </Link>
          <Link href={REPORT} underline='hover'>
            {t('home.recognition.report')} <span aria-hidden='true'>↗</span>
          </Link>
        </Stack>
      </Box>
    </Box>
  )
}
