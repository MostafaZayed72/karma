<script setup lang="ts">
import { businessInfo } from '~/data/business'

const heroSlides = [
  {
    src: '/images/gallery-winch.jpg',
    alt: 'ونش هيدروليك لرفع الموبيليا لأعلى الأدوار - شركة الكارما',
  },
  {
    src: '/images/gallery-truck.jpg',
    alt: 'سيارات نقل عفش مغلقة ومجهزة - شركة الكارما',
  },
  {
    src: '/images/gallery-crane.jpg',
    alt: 'معدات حديثة لتنزيل ورفع الأثاث بأمان - شركة الكارما',
  },
  {
    src: '/images/gallery-packing.jpg',
    alt: 'تغليف احترافي للأثاث والزجاج - شركة الكارما',
  },
  {
    src: '/images/gallery-team.jpg',
    alt: 'عمالة مدربة على أعلى مستوى لنقل الموبيليا - شركة الكارما',
  },
]

const activeSlide = ref(0)
let slideTimer: ReturnType<typeof setInterval> | null = null

function goToSlide(index: number) {
  activeSlide.value = index
}

onMounted(() => {
  slideTimer = setInterval(() => {
    activeSlide.value = (activeSlide.value + 1) % heroSlides.length
  }, 4500)
})

onUnmounted(() => {
  if (slideTimer) {
    clearInterval(slideTimer)
  }
})
</script>

<template>
  <section
    id="hero"
    class="relative flex min-h-[calc(100svh-4.5rem)] w-full items-center overflow-hidden bg-navy-950 py-12 sm:py-20"
  >
    <!-- Responsive Full-bleed Moving & Winch Carousel (All Screens: Mobile to Desktop) -->
    <div aria-hidden="true" class="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        v-for="(slide, index) in heroSlides"
        :key="slide.src"
        class="absolute inset-0 transition-opacity duration-1000 ease-in-out"
        :class="activeSlide === index ? 'opacity-100' : 'opacity-0'"
      >
        <img
          :src="slide.src"
          :alt="slide.alt"
          class="h-full w-full object-cover object-center transition-transform duration-[6000ms] ease-out"
          :class="activeSlide === index ? 'scale-105 sm:scale-110' : 'scale-100'"
          :loading="index === 0 ? 'eager' : 'lazy'"
        />
      </div>
    </div>

    <!-- Adaptive Contrast Overlay (Mobile & Desktop) -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy-950/88 via-navy-950/78 to-navy-950/92 lg:bg-gradient-to-l lg:from-navy-950/92 lg:via-navy-950/76 lg:to-navy-950/58"
    />

    <!-- Brand Blue & Red Ambient Glows -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute -top-24 right-1/4 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl"
    />
    <div
      aria-hidden="true"
      class="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-red-600/15 blur-3xl"
    />

    <div class="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
        <!-- Text Content -->
        <div class="text-center lg:col-span-7 lg:text-right" data-aos="fade-up">
          <div
            class="inline-flex items-center gap-2 rounded-full border border-sky-400/40 bg-blue-600/25 px-4 py-1.5 text-xs font-semibold text-sky-100 backdrop-blur-sm sm:text-sm"
          >
            <span class="h-2 w-2 animate-pulse rounded-full bg-red-500" />
            <span>{{ businessInfo.area }} • {{ businessInfo.availability }}</span>
          </div>

          <h1
            class="mt-6 text-4xl font-bold leading-snug text-white sm:text-5xl sm:leading-tight lg:text-[52px]"
          >
            {{ businessInfo.name }}
            <span class="block text-red-500">
              {{ businessInfo.subtitle }}
            </span>
          </h1>

          <p class="mx-auto mt-5 max-w-2xl text-base font-medium leading-relaxed text-slate-100 sm:text-lg lg:mx-0">
            {{ businessInfo.tagline }}
          </p>

          <!-- CTAs -->
          <div class="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a
              :href="businessInfo.phones[0].tel"
              class="inline-flex items-center gap-2.5 rounded-2xl bg-red-600 px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-red-600/30 transition hover:-translate-y-0.5 hover:bg-red-500"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path
                  d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                />
              </svg>
              <span>اتصل الآن</span>
              <span dir="ltr" class="font-bold">{{ businessInfo.phones[0].display }}</span>
            </a>

            <a
              :href="businessInfo.phones[0].whatsapp"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2.5 rounded-2xl border border-white/25 bg-white/10 px-6 py-3.5 text-base font-semibold text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:border-emerald-400 hover:bg-emerald-500/20"
            >
              <WhatsappIcon class="h-5 w-5 text-[#25D366]" />
              <span>تواصل عبر واتساب</span>
            </a>
          </div>

          <!-- Highlights Strip -->
          <div class="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            <div
              v-for="item in businessInfo.highlights"
              :key="item.label"
              class="rounded-2xl border border-white/15 bg-white/10 p-3.5 text-center backdrop-blur-md"
            >
              <div class="text-lg font-bold text-sky-300 sm:text-xl">
                {{ item.value }}
              </div>
              <div class="mt-0.5 text-xs font-semibold text-slate-100 sm:text-sm">
                {{ item.label }}
              </div>
            </div>
          </div>
        </div>

        <!-- Circular Emblem Showcase -->
        <div
          class="flex flex-col items-center justify-center lg:col-span-5"
          data-aos="fade-up"
          data-aos-delay="150"
        >
          <div class="relative flex items-center justify-center p-4">
            <BrandLogo size="xl" decorative />

            <!-- Floating badge 1 -->
            <div
              class="absolute -bottom-1 right-0 rounded-2xl border border-white/15 bg-navy-950/90 px-4 py-2.5 shadow-xl backdrop-blur-md sm:right-2"
            >
              <div class="flex items-center gap-2">
                <span class="flex h-7 w-7 items-center justify-center rounded-full bg-red-500/20 text-red-400">
                  ✓
                </span>
                <div class="text-right">
                  <div class="text-sm font-bold text-white">أوناش هيدروليك</div>
                  <div class="text-xs font-medium text-slate-200">لأعلى الأدوار بدون خدش</div>
                </div>
              </div>
            </div>

            <!-- Floating badge 2 -->
            <div
              class="absolute -top-1 left-0 rounded-2xl border border-white/15 bg-navy-950/90 px-4 py-2.5 shadow-xl backdrop-blur-md sm:left-2"
            >
              <div class="flex items-center gap-2">
                <span class="flex h-7 w-7 items-center justify-center rounded-full bg-sky-400/20 text-sky-300">
                  ★
                </span>
                <div class="text-right">
                  <div class="text-sm font-bold text-white">سيارات مغلقة</div>
                  <div class="text-xs font-medium text-slate-200">أمان كامل 100%</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Carousel Indicators -->
      <div class="mt-8 flex items-center justify-center gap-2" aria-label="التحكم في صور الخلفية">
        <button
          v-for="(slide, idx) in heroSlides"
          :key="slide.src"
          type="button"
          :aria-label="`عرض الصورة ${idx + 1}`"
          class="h-2 rounded-full transition-all duration-300"
          :class="activeSlide === idx ? 'w-8 bg-red-500' : 'w-2.5 bg-white/40 hover:bg-white/70'"
          @click="goToSlide(idx)"
        />
      </div>
    </div>
  </section>
</template>
