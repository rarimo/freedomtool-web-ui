import { Stack } from '@mui/material'

import CaseStudiesSection from './components/CaseStudiesSection'
import HeroSection from './components/HeroSection'
import HowItWorksSection from './components/HowItWorksSection'
import RecognitionSection from './components/RecognitionSection'
import RepositoriesSection from './components/RepositoriesSection'

export default function Home() {
  return (
    <Stack>
      <HeroSection />
      <RecognitionSection />
      <CaseStudiesSection />
      <HowItWorksSection />
      <RepositoriesSection />
    </Stack>
  )
}
