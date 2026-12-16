<template>
  <div class="editorial-container editorial-section space-y-14 sm:space-y-20">
    <!-- Page Header -->
    <header class="space-y-6">
      <h1 class="text-page-title text-ink m-0">
        Contact
      </h1>
      <p class="text-lead text-muted m-0 max-w-xl">
        Available for full-time roles, contract engagements, and technical inquiries.
      </p>
      <hr class="border-0 border-t border-line m-0" />
    </header>

    <!-- 12-Col Split: Minimal Form (Left) + Direct Channels (Right) -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
      <!-- Minimal Form: Name, Email, Message -->
      <section aria-labelledby="form-heading" class="lg:col-span-7">
        <h2 id="form-heading" class="sr-only">Send a message</h2>

        <form @submit.prevent="handleSubmit" novalidate class="space-y-6">
          <div>
            <label for="contact-name" class="block meta-mono text-muted mb-2">
              Name
            </label>
            <input
              id="contact-name"
              v-model.trim="form.name"
              type="text"
              autocomplete="name"
              required
              :aria-invalid="Boolean(errors.name)"
              :aria-describedby="errors.name ? 'contact-name-error' : undefined"
              placeholder="Your name"
              class="w-full px-3.5 py-3 rounded bg-bg border text-ink text-base placeholder:text-muted/60 transition-colors focus:border-ink"
              :class="errors.name ? 'border-accent' : 'border-line-strong'"
            />
            <p
              v-if="errors.name"
              id="contact-name-error"
              class="meta-mono text-accent-text mt-1.5 mb-0"
            >
              {{ errors.name }}
            </p>
          </div>

          <div>
            <label for="contact-email" class="block meta-mono text-muted mb-2">
              Email
            </label>
            <input
              id="contact-email"
              v-model.trim="form.email"
              type="email"
              autocomplete="email"
              required
              :aria-invalid="Boolean(errors.email)"
              :aria-describedby="errors.email ? 'contact-email-error' : undefined"
              placeholder="you@company.com"
              class="w-full px-3.5 py-3 rounded bg-bg border text-ink text-base placeholder:text-muted/60 transition-colors focus:border-ink"
              :class="errors.email ? 'border-accent' : 'border-line-strong'"
            />
            <p
              v-if="errors.email"
              id="contact-email-error"
              class="meta-mono text-accent-text mt-1.5 mb-0"
            >
              {{ errors.email }}
            </p>
          </div>

          <div>
            <label for="contact-message" class="block meta-mono text-muted mb-2">
              Message
            </label>
            <textarea
              id="contact-message"
              v-model.trim="form.message"
              rows="5"
              required
              :aria-invalid="Boolean(errors.message)"
              :aria-describedby="errors.message ? 'contact-message-error' : undefined"
              placeholder="Tell me about the project, role, or timeline..."
              class="w-full px-3.5 py-3 rounded bg-bg border text-ink text-base placeholder:text-muted/60 resize-y transition-colors focus:border-ink"
              :class="errors.message ? 'border-accent' : 'border-line-strong'"
            ></textarea>
            <p
              v-if="errors.message"
              id="contact-message-error"
              class="meta-mono text-accent-text mt-1.5 mb-0"
            >
              {{ errors.message }}
            </p>
          </div>

          <div class="pt-2 flex flex-wrap items-center gap-6">
            <button
              type="submit"
              class="px-5 py-3 rounded bg-ink text-bg hover:bg-accent hover:text-[#121212] transition-colors duration-200 ease-editorial meta-mono font-medium"
            >
              Send message →
            </button>

            <span class="meta-mono text-muted">
              Replies within 24–48 hours
            </span>
          </div>
        </form>

        <!-- Validated Mailto / Copy Confirmation -->
        <div
          v-if="prepared"
          role="status"
          aria-live="polite"
          class="mt-8 pt-6 border-t border-line space-y-4"
        >
          <p class="text-sm text-ink m-0">
            Your message is ready. Open it in your email client or copy the text below to send directly to
            <span class="meta-mono">dadaadeife@gmail.com</span>.
          </p>

          <div class="flex flex-wrap items-center gap-5">
            <a
              :href="prepared.mailtoHref"
              class="meta-mono editorial-link"
            >
              Open in email client ↗
            </a>

            <button
              type="button"
              @click="copyMessage"
              class="meta-mono editorial-link"
            >
              {{ copiedMessage ? 'Copied message' : 'Copy message' }}
            </button>

            <button
              type="button"
              @click="resetForm"
              class="meta-mono text-muted hover:text-ink transition-colors"
            >
              Clear
            </button>
          </div>
        </div>
      </section>

      <!-- Direct Email & Social Links -->
      <aside aria-label="Direct contact channels" class="lg:col-span-4 lg:col-start-9 space-y-8">
        <div class="space-y-2 pb-6 border-b border-line">
          <p class="meta-mono text-muted m-0">Email</p>
          <div class="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <a
              href="mailto:dadaadeife@gmail.com"
              class="text-base text-ink editorial-link break-all"
            >
              dadaadeife@gmail.com
            </a>
            <button
              type="button"
              @click="copyEmail"
              class="meta-mono text-muted hover:text-accent-text transition-colors"
            >
              {{ copiedEmail ? 'Copied' : 'Copy' }}
            </button>
          </div>
        </div>

        <div class="space-y-2 pb-6 border-b border-line">
          <p class="meta-mono text-muted m-0">WhatsApp / Phone</p>
          <a
            href="https://wa.me/2348118671802"
            target="_blank"
            rel="noopener noreferrer"
            class="text-base text-ink editorial-link inline-block"
          >
            +234 811 867 1802 <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div class="space-y-3 pb-6 border-b border-line">
          <p class="meta-mono text-muted m-0">Social</p>
          <ul class="list-none m-0 p-0 space-y-2">
            <li v-for="link in socialLinks" :key="link.label">
              <a
                :href="link.href"
                target="_blank"
                rel="noopener noreferrer"
                class="text-base text-ink editorial-link"
              >
                {{ link.label }} <span aria-hidden="true">↗</span>
              </a>
            </li>
          </ul>
        </div>

        <div class="space-y-1">
          <p class="meta-mono text-ink m-0">Lagos, Nigeria</p>
          <p class="meta-mono text-muted m-0">WAT (UTC+1)</p>
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue';

const EMAIL_ADDRESS = 'dadaadeife@gmail.com';

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/adeife16' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/opeyemi-dada-b52b46155/' },
  { label: 'X / Twitter', href: 'https://twitter.com/adecoder' },
];

const form = reactive({
  name: '',
  email: '',
  message: '',
});

const errors = reactive({
  name: '',
  email: '',
  message: '',
});

const prepared = ref(null);
const copiedMessage = ref(false);
const copiedEmail = ref(false);

function validate() {
  errors.name = form.name.length >= 2 ? '' : 'Please enter your name.';
  errors.email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    ? ''
    : 'Please enter a valid email address.';
  errors.message =
    form.message.length >= 10
      ? ''
      : 'Please enter a message of at least 10 characters.';

  return !errors.name && !errors.email && !errors.message;
}

function handleSubmit() {
  copiedMessage.value = false;

  if (!validate()) {
    const firstErrorId = errors.name
      ? 'contact-name'
      : errors.email
        ? 'contact-email'
        : 'contact-message';
    document.getElementById(firstErrorId)?.focus();
    return;
  }

  const subject = `Inquiry from ${form.name}`;
  const bodyText = `From: ${form.name} <${form.email}>\n\n${form.message}`;
  const mailtoHref = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;

  prepared.value = { bodyText, mailtoHref };
}

async function copyMessage() {
  if (!prepared.value) return;
  try {
    await navigator.clipboard.writeText(prepared.value.bodyText);
    copiedMessage.value = true;
  } catch {
    copiedMessage.value = false;
  }
}

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(EMAIL_ADDRESS);
    copiedEmail.value = true;
    setTimeout(() => {
      copiedEmail.value = false;
    }, 2000);
  } catch {
    copiedEmail.value = false;
  }
}

function resetForm() {
  form.name = '';
  form.email = '';
  form.message = '';
  errors.name = '';
  errors.email = '';
  errors.message = '';
  prepared.value = null;
  copiedMessage.value = false;
}
</script>
