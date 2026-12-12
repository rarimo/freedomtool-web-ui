import { Link, Stack, Typography } from '@mui/material'
import { useTranslation } from 'react-i18next'

import { HOME_CONTAINER_WIDTH } from '../constants'

const REPORT =
  'https://pse.dev/articles/state-of-private-voting-2026/state-of-private-voting-2026-v2.pdf#page=68'

export default function RecognitionSection() {
  const { t } = useTranslation()
  return (
    <Stack component='section' aria-labelledby='research-heading' px={{ xs: 4, md: 6 }}>
      <Stack
        width={1}
        maxWidth={HOME_CONTAINER_WIDTH}
        mx='auto'
        py={{ xs: 10, md: 16 }}
        direction={{ xs: 'column', md: 'row' }}
        spacing={{ xs: 5, md: 12 }}
      >
        <Stack spacing={3} flex={1}>
          <Typography variant='body5' fontWeight={600}>
            {t('home.recognition.source')}
          </Typography>
          <Typography component='h2' id='research-heading' typography={{ xs: 'h4', md: 'h3' }}>
            {t('home.recognition.title')}
          </Typography>
        </Stack>
        <Stack flex={1} spacing={4} justifyContent='center'>
          <Typography color='text.secondary'>{t('home.recognition.description')}</Typography>
          <Stack direction='row' gap={4} flexWrap='wrap'>
            <Link href={REPORT} color='text.primary'>
              {t('home.recognition.report')}
            </Link>
            <Link href='/learning-hub/state-of-private-voting-2026/' color='text.primary'>
              {t('home.recognition.article')}
            </Link>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  )
}
