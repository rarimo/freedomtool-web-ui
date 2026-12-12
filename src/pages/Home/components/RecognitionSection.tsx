import { Box, Link, Stack, Typography } from '@mui/material'
import { useTranslation } from 'react-i18next'

import { HOME_CONTAINER_WIDTH } from '../constants'

const REPORT =
  'https://pse.dev/articles/state-of-private-voting-2026/state-of-private-voting-2026-v2.pdf#page=68'

function Laurel() {
  return (
    <Box
      component='svg'
      viewBox='0 0 240 216'
      aria-hidden='true'
      sx={{ width: { xs: 152, sm: 200, md: 248 }, flexShrink: 0, fill: '#f5d88c' }}
    >
      <circle cx='120' cy='108' r='103' fill='none' stroke='#f5d88c' opacity='.22' />
      <circle
        cx='120'
        cy='108'
        r='98'
        fill='none'
        stroke='#f5d88c'
        strokeDasharray='1 5'
        opacity='.45'
      />
      <path d='M120 23l3.2 9 9.5.3-7.6 5.8 2.7 9.2-7.8-5.4-7.8 5.4 2.7-9.2-7.6-5.8 9.5-.3z' />
      {[false, true].map(mirror => (
        <g key={String(mirror)} transform={mirror ? 'translate(240 0) scale(-1 1)' : undefined}>
          <path
            d='M132 190 Q119 183 106 181 A74 74 0 0 1 64 60'
            fill='none'
            stroke='#f5d88c'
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
        y='137'
        textAnchor='middle'
        fontFamily='Georgia,serif'
        fontWeight='bold'
        fontSize='86'
      >
        1
      </text>
      <path d='M107 153h26' stroke='#f5d88c' strokeWidth='2' />
    </Box>
  )
}

export default function RecognitionSection() {
  const { t } = useTranslation()
  return (
    <Box component='section' aria-labelledby='research-heading' px={4} py={{ xs: 6, md: 12 }}>
      <Stack
        maxWidth={HOME_CONTAINER_WIDTH}
        mx='auto'
        alignItems='center'
        direction={{ xs: 'column', md: 'row' }}
        gap={{ xs: 4, md: 12 }}
        sx={{
          borderRadius: '28px',
          px: { xs: 5, sm: 10, md: 14 },
          py: { xs: 7, md: 11 },
          background: 'radial-gradient(ellipse at 12% 0%, #245d48, transparent 65%), #0b3026',
          color: '#fffdf5',
          textAlign: { xs: 'center', md: 'left' },
          '& a:focus-visible': { outline: '3px solid #ffdc83', outlineOffset: 5 },
        }}
      >
        <Laurel />
        <Stack alignItems={{ xs: 'center', md: 'flex-start' }} gap={4}>
          <Typography
            component='p'
            sx={{
              fontSize: 12,
              fontWeight: 700,
              color: '#f5d88c',
              letterSpacing: '.14em',
              textTransform: 'uppercase',
            }}
          >
            {t('home.recognition.source')}
          </Typography>
          <Typography
            component='h2'
            id='research-heading'
            variant='h2'
            sx={{
              fontSize: { xs: 25, md: 34 },
              lineHeight: 1.15,
              textWrap: 'balance',
              color: 'inherit',
            }}
          >
            {t('home.recognition.title')}
          </Typography>
          <Typography sx={{ fontSize: 17, lineHeight: 1.55, color: '#def0e6', maxWidth: 640 }}>
            {t('home.recognition.description')}
          </Typography>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            alignItems='center'
            gap={{ xs: 2, sm: 6 }}
            mt={2}
          >
            <Link
              href='/learning-hub/state-of-private-voting-2026/'
              underline='none'
              sx={{
                bgcolor: '#f5d88c',
                color: '#102e23',
                borderRadius: '26px',
                px: 5,
                py: 3,
                fontSize: 15,
                fontWeight: 700,
                lineHeight: 1.4,
                '&:hover': { bgcolor: '#ffebba', color: '#102e23' },
              }}
            >
              {t('home.recognition.article')} <span aria-hidden='true'>→</span>
            </Link>
            <Link
              href={REPORT}
              underline='hover'
              sx={{
                fontSize: 15,
                fontWeight: 600,
                py: 3,
                color: '#fffdf5',
                '&:hover': { color: '#f5d88c' },
              }}
            >
              {t('home.recognition.report')} <span aria-hidden='true'>↗</span>
            </Link>
          </Stack>
        </Stack>
      </Stack>
    </Box>
  )
}
