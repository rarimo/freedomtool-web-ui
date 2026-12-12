import { Box, Button, Link, Stack, Typography, useTheme } from '@mui/material'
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
  const { palette } = useTheme()
  const { t } = useTranslation()
  const developerLinks = [
    { href: '/about/', label: t('home.recognition.about') },
    { href: '/research/', label: t('home.recognition.research') },
    { href: '/press/', label: t('home.recognition.press') },
    { href: '/developers/', label: t('home.developer-links.portal') },
    { href: '/developers/api/', label: t('home.developer-links.api') },
    { href: '/developers/mcp/', label: t('home.developer-links.mcp') },
    { href: '/developers/sandbox/', label: t('home.developer-links.sandbox') },
    { href: 'https://github.com/rarimo', label: t('home.developer-links.github') },
  ]

  return (
    <Box component='footer' px={{ xs: 4, md: 6 }} py={{ xs: 8, md: 12 }} width={1}>
      <Box
        mx='auto'
        maxWidth={HOME_CONTAINER_WIDTH}
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '1fr minmax(0, 1.6fr) auto' },
          columnGap: { md: 8 },
          rowGap: 6,
        }}
      >
        <Stack spacing={0.5} alignItems='flex-start'>
          <AppLogo />
          <Typography
            variant='body5'
            component='a'
            href={RARIMO_LINK}
            target='_blank'
            rel='noopener'
            color={palette.text.secondary}
          >
            {t('home.powered-by')}
          </Typography>
        </Stack>

        <Box component='nav' aria-labelledby='footer-developers'>
          <Typography component='h2' id='footer-developers' variant='subtitle6'>
            {t('home.developer-links.nav-label')}
          </Typography>
          <Box
            component='ul'
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: 'repeat(auto-fit, minmax(124px, 1fr))',
                sm: 'repeat(3, 1fr)',
                md: 'repeat(2, 1fr)',
              },
              columnGap: 3,
              listStyle: 'none',
              m: 0,
              p: 0,
            }}
          >
            {developerLinks.map(({ href, label }) => (
              <Box component='li' key={href}>
                <Link
                  href={href}
                  variant='body5'
                  color='text.secondary'
                  underline='hover'
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    minHeight: 44,
                    '&:hover': { color: 'text.primary' },
                  }}
                >
                  {label}
                </Link>
              </Box>
            ))}
          </Box>
        </Box>

        <Stack alignItems='flex-start'>
          <Typography variant='subtitle6'>{t('home.footer.reach-out-lbl')}</Typography>
          <Typography
            component='a'
            variant='body5'
            color={palette.text.primary}
            href={`mailto:${FREEDOM_TOOL_EMAIL}`}
          >
            {FREEDOM_TOOL_EMAIL}
          </Typography>
        </Stack>
      </Box>
    </Box>
  )
}
