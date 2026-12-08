<template>
  <div>
    <HomeHero />
    <BentoGrid />
    <TheApproach />
    <WhoSheWorksWith />
    <StrategicNavigation />
    <CredibilityStrip />
    <HomepageCTA />
  </div>
</template>

<script setup>
import HomeHero from '@/components/sections/HomeHero.vue';
import BentoGrid from '@/components/sections/BentoGrid.vue';
import TheApproach from '@/components/sections/TheApproach.vue';
import WhoSheWorksWith from '@/components/sections/WhoSheWorksWith.vue';
import StrategicNavigation from '@/components/sections/StrategicNavigation.vue';
import CredibilityStrip from '@/components/sections/CredibilityStrip.vue';
import HomepageCTA from '@/components/sections/HomepageCTA.vue';
import { usePageHead } from '@/seo.js';

usePageHead({
  title: 'Kayla Vatalaro | Executive Coach & Leadership Advisor',
  description: 'Executive coaching and leadership advisory for founders, executives, and ambitious professionals, from a former Asana executive and neuroscience researcher.',
  path: '/',
  jsonLd: {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://vatalarocoaching.com/#kayla",
      "name": "Kayla Vatalaro",
      "jobTitle": "Executive Coach and Leadership Advisor",
      "award": "Named one of the Most Influential C-Suite Coaches in the USA, 2024",
      "url": "https://vatalarocoaching.com/",
      "image": "https://vatalarocoaching.com/images/headshot.jpg",
      "knowsAbout": [
        "Executive coaching",
        "Leadership development",
        "Career strategy",
        "Compensation negotiation",
        "Organizational design",
        "Neuroscience-informed performance",
        "First-generation professionals",
        "Investing",
        "Autism research"
      ],
      "sameAs": [
        "https://www.joinleland.com/coach/kayla-v"
      ]
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://vatalarocoaching.com/#business",
      "name": "Vatalaro Coaching",
      "url": "https://vatalarocoaching.com/",
      "image": "https://vatalarocoaching.com/images/headshot.jpg",
      "description": "Executive coaching, career strategy, leadership team coaching, and fractional people leadership.",
      "founder": {
        "@id": "https://vatalarocoaching.com/#kayla"
      },
      "serviceType": [
        "Executive coaching",
        "Career strategy coaching",
        "Leadership team coaching",
        "Fractional people leadership",
        "Leadership workshops",
        "Panel moderation, fireside chats, and speaking"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://vatalarocoaching.com/#website",
      "url": "https://vatalarocoaching.com/",
      "name": "Vatalaro Coaching",
      "publisher": {
        "@id": "https://vatalarocoaching.com/#business"
      }
    }
  ]
},
});
</script>
