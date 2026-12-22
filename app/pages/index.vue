<script setup lang="ts">
import { businessInfo } from '~/data/business'

const config = useRuntimeConfig()
const requestUrl = useRequestURL()
const siteOrigin = requestUrl.origin || config.public.siteUrl
const canonicalUrl = `${siteOrigin}/`
const ogImageUrl = `${siteOrigin}/images/logo.jpg`

useSeoMeta({
  title: `${businessInfo.name} | ${businessInfo.subtitle}`,
  description: businessInfo.tagline,
  keywords:
    'نقل موبيليا, نقل عفش الاسكندرية, شركة الكارما لنقل الموبيليا, ونش هيدروليك السيوف, سيارات مغلقة لنقل الاثاث, تغليف عفش, فك وتركيب اثاث',
  ogSiteName: businessInfo.fullName,
  ogLocale: 'ar_AR',
  ogType: 'website',
  ogUrl: canonicalUrl,
  ogTitle: `${businessInfo.name} | ${businessInfo.subtitle}`,
  ogDescription: businessInfo.tagline,
  ogImage: ogImageUrl,
  ogImageWidth: 512,
  ogImageHeight: 512,
  ogImageAlt: businessInfo.fullName,
  twitterCard: 'summary_large_image',
  twitterTitle: `${businessInfo.name} | ${businessInfo.subtitle}`,
  twitterDescription: businessInfo.tagline,
  twitterImage: ogImageUrl,
})

useHead({
  link: [{ rel: 'canonical', href: canonicalUrl }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'MovingCompany',
        name: businessInfo.fullName,
        description: businessInfo.tagline,
        url: canonicalUrl,
        logo: ogImageUrl,
        image: ogImageUrl,
        telephone: ['+201033120461', '+201146988276', '+201227618813'],
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'السيوف',
          addressRegion: 'الإسكندرية',
          addressCountry: 'EG',
        },
        areaServed: {
          '@type': 'City',
          name: 'الإسكندرية',
        },
        openingHours: 'Mo-Su 00:00-23:59',
      }),
    },
  ],
})
</script>

<template>
  <div>
    <HeroSection />
    <ServicesSection />
    <GallerySection />
    <WhyUsSection />
    <ProcessSection />
    <TestimonialsSection />
    <ArticlesSection />
    <ContactSection />
  </div>
</template>
