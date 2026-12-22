<script setup lang="ts">
import { businessInfo } from '~/data/business'
</script>

<template>
  <footer class="border-t border-slate-200 bg-white py-12 dark:border-slate-800 dark:bg-navy-950">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col items-center justify-between gap-8 md:flex-row">
        <div class="flex items-center gap-4">
          <BrandLogo size="md" />
          <div>
            <div class="text-base font-bold text-slate-900 dark:text-white">
              {{ businessInfo.fullName }}
            </div>
            <p class="mt-1 max-w-md text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {{ businessInfo.slogan }} — {{ businessInfo.address }}
            </p>
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-center gap-4 text-sm">
          <template v-for="(phone, idx) in businessInfo.phones" :key="phone.display">
            <a
              :href="phone.tel"
              dir="ltr"
              class="font-semibold text-slate-700 transition hover:text-blue-700 dark:text-slate-300 dark:hover:text-red-400"
            >
              {{ phone.display }}
            </a>
            <span v-if="idx < businessInfo.phones.length - 1" class="text-slate-300 dark:text-slate-700">|</span>
          </template>
        </div>
      </div>

      <div
        class="mt-8 flex flex-col items-center justify-between gap-4 border-t border-slate-200/80 pt-6 text-xs text-slate-500 sm:flex-row dark:border-slate-800/80 dark:text-slate-400"
      >
        <p>
          جميع الحقوق محفوظة © {{ new Date().getFullYear() }} {{ businessInfo.fullName }}
        </p>

        <span class="font-medium text-blue-700 dark:text-sky-400">
          {{ businessInfo.address }} • {{ businessInfo.availability }}
        </span>
      </div>
    </div>
  </footer>
</template>
