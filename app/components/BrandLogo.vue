<script setup lang="ts">
interface Props {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  decorative?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  decorative: false,
})

const sizeClasses: Record<NonNullable<Props['size']>, string> = {
  sm: 'h-12 w-12 ring-2',
  md: 'h-14 w-14 sm:h-16 sm:w-16 ring-2',
  lg: 'h-48 w-48 sm:h-56 sm:w-56 ring-4',
  xl: 'h-64 w-64 sm:h-80 sm:w-80 lg:h-[360px] lg:w-[360px] ring-4',
}
</script>

<template>
  <div class="relative inline-flex items-center justify-center">
    <div
      v-if="decorative"
      aria-hidden="true"
      class="absolute -inset-3 rounded-full bg-gradient-to-tr from-blue-600/30 via-red-500/20 to-sky-400/20 blur-xl dark:from-blue-500/30 dark:via-red-500/25 dark:to-sky-400/15"
    />
    <div
      :class="[
        sizeClasses[props.size],
        'relative overflow-hidden rounded-full bg-white ring-blue-700/85 shadow-lg shadow-blue-950/20 transition-all duration-300 dark:ring-red-500/90 dark:shadow-blue-500/20',
      ]"
    >
      <img
        src="/images/logo.jpg"
        alt="شعار شركة الكارما لنقل ورفع الموبيليا"
        class="h-full w-full scale-[1.03] rounded-full object-cover object-center"
        loading="eager"
      />
    </div>
  </div>
</template>
