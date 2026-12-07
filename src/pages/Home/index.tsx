import { Link, Stack } from '@mui/material'
import { useTranslation } from 'react-i18next'

import CaseStudiesSection from './components/CaseStudiesSection'
import HeroSection from './components/HeroSection'
import HowItWorksSection from './components/HowItWorksSection'
import RepositoriesSection from './components/RepositoriesSection'

export default function Home() {
  const { t } = useTranslation()

  return (
    <Stack>
      <HeroSection />
      <CaseStudiesSection />
      <HowItWorksSection />
      <RepositoriesSection />
      <Stack
        component='nav'
        aria-label={t('home.developer-links.nav-label')}
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent='center'
        spacing={3}
        sx={{ px: 3, py: 4 }}
      >
        <Link href='/developers/'>{t('home.developer-links.portal')}</Link>
        <Link href='/developers/api/'>{t('home.developer-links.api')}</Link>
        <Link href='/developers/mcp/'>{t('home.developer-links.mcp')}</Link>
        <Link href='https://github.com/rarimo'>{t('home.developer-links.github')}</Link>
      </Stack>
    </Stack>
  )
}
