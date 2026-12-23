import { DaySection } from '@/components/sections/day'
import { DownloadSection } from '@/components/sections/download'
import { FAQSection } from '@/components/sections/faq'
import { FeaturesSection } from '@/components/sections/features'
import { GallerySection } from '@/components/sections/gallery'
import { HeroSection } from '@/components/sections/hero'
import { StepsSection } from '@/components/sections/steps'

export default function Page() {
  return (
    <>
      <HeroSection />
      <DaySection />
      <FeaturesSection />
      <GallerySection />
      <StepsSection />
      <FAQSection />
      <DownloadSection />
    </>
  )
}
