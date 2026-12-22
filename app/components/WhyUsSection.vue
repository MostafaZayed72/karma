<script setup lang="ts">
import { businessInfo } from '~/data/business'
</script>

<template>
  <section
    id="why-us"
    class="border-y border-slate-200/70 bg-slate-100/70 py-16 sm:py-24 dark:border-slate-800/70 dark:bg-navy-900/40"
  >
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <!-- 3 Pillars -->
      <div class="mx-auto max-w-2xl text-center" data-aos="fade-up">
        <span
          class="inline-block rounded-full bg-blue-600/10 px-4 py-1 text-sm font-semibold text-blue-700 dark:bg-red-500/15 dark:text-red-400"
        >
          لماذا شركة الكارما؟
        </span>
        <h2 class="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
          اختار الكارما .. لأن عفشك يستاهل الأفضل
        </h2>
      </div>

      <div class="mt-12 grid gap-6 md:grid-cols-3">
        <div
          v-for="(pillar, idx) in businessInfo.pillars"
          :key="pillar.title"
          class="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm transition hover:border-blue-600/40 dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-red-500/40"
          data-aos="fade-up"
          :data-aos-delay="idx * 100"
        >
          <div
            class="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-600/10 text-xl font-bold text-blue-700 ring-2 ring-blue-600/30 dark:bg-red-500/15 dark:text-red-400 dark:ring-red-500/30"
          >
            {{ idx + 1 }}
          </div>
          <h3 class="mt-5 text-2xl font-bold text-slate-900 dark:text-white">
            {{ pillar.title }}
          </h3>
          <p class="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {{ pillar.description }}
          </p>
        </div>
      </div>

      <!-- Safety Guarantee Banner -->
      <div
        class="mt-12 overflow-hidden rounded-3xl border border-blue-700/30 bg-gradient-to-l from-navy-900 via-[#0d2d62] to-slate-900 p-8 text-white shadow-xl sm:p-10 dark:border-red-500/30 dark:from-navy-900 dark:to-slate-950"
        data-aos="fade-up"
      >
        <div class="grid items-center gap-8 lg:grid-cols-12">
          <div class="lg:col-span-8">
            <span
              class="inline-block rounded-full bg-red-600/25 px-3.5 py-1 text-xs font-semibold text-red-300"
            >
              الأمان أولاً • خدمة 24 ساعة
            </span>
            <h3 class="mt-3 text-2xl font-bold sm:text-3xl">
              نقل عفشك بأمان 100% بدون خدوش أو تلفيات
            </h3>
            <p class="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              في شركة الكارما بالسيوف — الإسكندرية، راحة بالك هي هدفنا الأساسي في كل خطوة:
            </p>
            <ul class="mt-5 grid gap-2.5 sm:grid-cols-2">
              <li
                v-for="item in businessInfo.whyUs"
                :key="item"
                class="flex items-center gap-2 text-sm text-slate-200"
              >
                <span class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white">
                  ✓
                </span>
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>

          <div class="flex flex-col gap-3 lg:col-span-4 lg:items-end">
            <a
              :href="businessInfo.phones[0].whatsapp"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-red-600 px-6 py-3.5 text-center text-sm font-bold text-white shadow-lg shadow-red-600/25 transition hover:bg-red-500 lg:w-auto"
            >
              احجز معاينتك عبر واتساب الآن
            </a>
            <a
              :href="businessInfo.phones[1].tel"
              class="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-white/20 lg:w-auto"
            >
              <span>اتصل على:</span>
              <span dir="ltr">{{ businessInfo.phones[1].display }}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
