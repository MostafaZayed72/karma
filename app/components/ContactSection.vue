<script setup lang="ts">
import { businessInfo } from '~/data/business'

const form = reactive({
  name: '',
  phone: '',
  service: 'نقل أثاث شامل (فك وتغليف ورفع)',
  location: '',
  notes: '',
})

const serviceOptions = [
  'نقل أثاث شامل (فك وتغليف ورفع)',
  'رفع أو تنزيل بالونش الهيدروليك لأعلى الأدوار',
  'تغليف احترافي للصيني والزجاج والمطبخ',
  'فك وتركيب غرف نوم ومطابخ وتكييفات',
  'نقل موبيليا وبضائع بسيارات مغلقة',
]

function submitToWhatsapp() {
  const lines = [
    `السلام عليكم، أريد الاستفسار / الحجز من موقع ${businessInfo.fullName}:`,
    form.name ? `• الاسم: ${form.name}` : '',
    form.phone ? `• رقم الهاتف: ${form.phone}` : '',
    `• نوع الخدمة: ${form.service}`,
    form.location ? `• المنطقة / المسار: ${form.location}` : '',
    form.notes ? `• تفاصيل إضافية: ${form.notes}` : '',
  ].filter(Boolean)

  const message = encodeURIComponent(lines.join('\n'))
  window.open(`${businessInfo.phones[0].whatsapp}?text=${message}`, '_blank', 'noopener,noreferrer')
}
</script>

<template>
  <section
    id="contact"
    class="border-t border-slate-200/70 bg-slate-100/70 py-16 sm:py-24 dark:border-slate-800/70 dark:bg-navy-900/40"
  >
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center" data-aos="fade-up">
        <span
          class="inline-block rounded-full bg-blue-600/10 px-4 py-1 text-sm font-semibold text-blue-700 dark:bg-red-500/15 dark:text-red-400"
        >
          تواصل وحجز فوري
        </span>
        <h2 class="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
          احجز موعدك أو اطلب تسعيرة الآن
        </h2>
        <p class="mt-3 text-base text-slate-600 dark:text-slate-400">
          خدمة 24 ساعة يومياً — فريق شركة الكارما جاهز للرد على استفساراتكم وحجوزاتكم في أي وقت.
        </p>
      </div>

      <div class="mt-12 grid gap-8 lg:grid-cols-12">
        <!-- Direct Contact Cards -->
        <div class="space-y-4 lg:col-span-5" data-aos="fade-up">
          <div
            v-for="phone in businessInfo.phones"
            :key="phone.display"
            class="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/80"
          >
            <div class="text-xs font-semibold text-blue-700 dark:text-sky-400">
              {{ phone.label }}
            </div>
            <div
              dir="ltr"
              class="mt-1 text-right text-2xl font-bold tracking-wide text-slate-900 dark:text-white"
            >
              {{ phone.display }}
            </div>
            <div class="mt-3.5 flex flex-wrap gap-3">
              <a
                :href="phone.tel"
                class="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-red-500"
              >
                اتصال مباشر
              </a>
              <a
                :href="phone.whatsapp"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-500/20 dark:text-emerald-400"
              >
                واتساب
              </a>
            </div>
          </div>

          <!-- Address Card -->
          <div
            class="flex items-center justify-between rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/80"
          >
            <div>
              <div class="text-sm font-bold text-slate-900 dark:text-white">
                عنوان شركتنا: {{ businessInfo.address }}
              </div>
              <div class="mt-1 text-xs text-slate-500 dark:text-slate-400">
                نغطي جميع أحياء الإسكندرية وجميع المحافظات • {{ businessInfo.availability }}
              </div>
            </div>
            <span
              class="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-red-600/10 text-red-600 dark:text-red-400"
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
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </span>
          </div>
        </div>

        <!-- Quick Quote Form -->
        <div
          class="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900/80"
          data-aos="fade-up"
          data-aos-delay="120"
        >
          <h3 class="text-xl font-bold text-slate-900 dark:text-white">
            نموذج طلب نقل أو استفسار سريع
          </h3>
          <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">
            املأ البيانات وسيتم توجيه رسالتك مباشرة إلى واتساب شركة الكارما للرد الفوري.
          </p>

          <form class="mt-6 grid gap-4 sm:grid-cols-2" @submit.prevent="submitToWhatsapp">
            <div>
              <label for="customer-name" class="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                الاسم
              </label>
              <input
                id="customer-name"
                v-model="form.name"
                type="text"
                placeholder="مثال: أحمد محمد"
                class="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div>
              <label for="customer-phone" class="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                رقم الهاتف
              </label>
              <input
                id="customer-phone"
                v-model="form.phone"
                type="tel"
                dir="ltr"
                placeholder="01xxxxxxxxx"
                class="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-right text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div class="sm:col-span-2">
              <label for="service-type" class="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                نوع الخدمة المطلوبة
              </label>
              <select
                id="service-type"
                v-model="form.service"
                class="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              >
                <option v-for="option in serviceOptions" :key="option" :value="option">
                  {{ option }}
                </option>
              </select>
            </div>

            <div class="sm:col-span-2">
              <label for="location" class="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                المنطقة / عنوان النقل (من وإلى)
              </label>
              <input
                id="location"
                v-model="form.location"
                type="text"
                placeholder="مثال: من السيوف إلى سموحة - الإسكندرية"
                class="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div class="sm:col-span-2">
              <label for="notes" class="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                تفاصيل إضافية (رقم الدور، عدد الغرف، هل يوجد ونش)
              </label>
              <textarea
                id="notes"
                v-model="form.notes"
                rows="3"
                placeholder="اكتب أي تفاصيل تساعدنا في تجهيز العرض المناسب..."
                class="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div class="sm:col-span-2">
              <button
                type="submit"
                class="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-red-600 px-6 py-3.5 text-base font-bold text-white shadow-md shadow-red-600/25 transition hover:bg-red-500"
              >
                <span>إرسال الطلب عبر واتساب الآن</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>
