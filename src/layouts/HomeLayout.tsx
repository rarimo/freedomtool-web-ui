import GitHubIcon from '@mui/icons-material/GitHub'
import { Box, Button, Link, Stack, useTheme } from '@mui/material'
import zIndex from '@mui/material/styles/zIndex'
import { PropsWithChildren } from 'react'
import { useTranslation } from 'react-i18next'

import AppLogo from '@/common/AppLogo'
import { DESKTOP_HEADER_HEIGHT, MOBILE_HEADER_HEIGHT } from '@/constants'
import { Icons } from '@/enums'
import { getCreatePollLinkProps } from '@/helpers'
import { FREEDOM_TOOL_EMAIL, HOME_CONTAINER_WIDTH } from '@/pages/Home/constants'
import { vh } from '@/theme/helpers'
import { UiIcon } from '@/ui'

const RARIMO_LINK = 'https://rarimo.com'

export default function HomeLayout({ children }: PropsWithChildren) {
  return (
    <Stack
      width={1}
      height={vh(100)}
      position='relative'
      sx={{
        backgroundColor: theme => theme.palette.background.default,
        overflowX: 'hidden',
      }}
    >
      <HomeHeader />
      {children}
      <HomeFooter />
    </Stack>
  )
}

function HomeHeader() {
  const { palette } = useTheme()
  const { t } = useTranslation()

  return (
    <Stack
      py={6}
      px={4}
      alignItems='center'
      justifyContent='center'
      height={{ xs: MOBILE_HEADER_HEIGHT, md: DESKTOP_HEADER_HEIGHT }}
      bgcolor={palette.background.paper}
      sx={{
        borderBottomRightRadius: 16,
        borderBottomLeftRadius: 16,
        position: 'sticky',
        top: 0,
        zIndex: zIndex.appBar,
      }}
    >
      <Stack
        maxWidth={HOME_CONTAINER_WIDTH}
        mx='auto'
        width={1}
        direction='row'
        spacing={2}
        justifyContent='space-between'
        alignItems='center'
      >
        <AppLogo />
        <Stack spacing={{ xs: 1, sm: 3 }} direction='row' alignItems='center'>
          <Link href='/learning-hub/' variant='body5' color='text.primary' underline='hover'>
            {t('home.header.learning-hub')}
          </Link>
          <Button
            {...getCreatePollLinkProps()}
            size='small'
            startIcon={<UiIcon size={4} name={Icons.Plus} />}
          >
            {t('home.header.create-poll-btn')}
          </Button>
          {/* <AppThemeButton /> */}
        </Stack>
      </Stack>
    </Stack>
  )
}

function HomeFooter() {
  const { t } = useTranslation()

  return (
    <Box
      component='footer'
      px={{ xs: 4, md: 6 }}
      py={{ xs: 6, md: 9 }}
      width={1}
      sx={{ borderTop: 1, borderColor: 'divider', bgcolor: 'background.default' }}
    >
      <Stack
        mx='auto'
        maxWidth={HOME_CONTAINER_WIDTH}
        direction={{ xs: 'column', sm: 'row' }}
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        justifyContent='space-between'
        gap={4}
      >
        <Stack spacing={1.5} alignItems='flex-start'>
          <AppLogo />
          <Link
            variant='body5'
            href={RARIMO_LINK}
            target='_blank'
            rel='noopener'
            color='text.secondary'
            underline='hover'
          >
            {t('home.powered-by')}
          </Link>
        </Stack>

        <Stack
          component='nav'
          aria-label={t('home.developer-links.nav-label')}
          direction='row'
          alignItems='center'
          justifyContent='space-between'
          width={{ xs: 1, sm: 'auto' }}
          sx={{
            flexWrap: 'wrap',
            columnGap: { xs: 1, sm: 4, md: 16 },
            '& a': {
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: 44,
              fontSize: { xs: 14, md: 16 },
              textUnderlineOffset: '4px',
              '&:focus-visible': { outline: '2px solid currentColor', outlineOffset: 2 },
            },
          }}
        >
          <Link
            href='/developers/'
            color='text.primary'
            underline='hover'
            sx={{ fontWeight: 700, gap: 1.5 }}
          >
            {t('home.developer-links.portal')} <span aria-hidden='true'>↗</span>
          </Link>
          <Link
            href='https://github.com/rarimo'
            aria-label={t('home.developer-links.github')}
            color='text.primary'
            underline='none'
            sx={{ minWidth: 44, '&:hover': { opacity: 0.7 } }}
          >
            <GitHubIcon />
          </Link>
          <Link href={`mailto:${FREEDOM_TOOL_EMAIL}`} color='text.primary' underline='hover'>
            {FREEDOM_TOOL_EMAIL}
          </Link>
        </Stack>
      </Stack>
    </Box>
  )
}
