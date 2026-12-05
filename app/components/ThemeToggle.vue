<script setup lang="ts">
// Premium sliding sun/moon switch — a real toggle, not an emoji button.
const colorMode = useColorMode()
const isDark = computed(() => colorMode.value === 'dark')
function toggle() {
  colorMode.preference = isDark.value ? 'light' : 'dark'
}
</script>

<template>
  <button
    type="button"
    role="switch"
    :aria-checked="isDark"
    :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
    class="theme-switch"
    :class="{ 'is-dark': isDark }"
    @click="toggle"
  >
    <span class="theme-switch__track">
      <!-- ambient stars (dark) -->
      <span class="theme-switch__stars" aria-hidden="true">
        <i /><i /><i />
      </span>
      <!-- knob -->
      <span class="theme-switch__knob">
        <ClientOnly>
          <svg v-if="isDark" viewBox="0 0 24 24" fill="none" class="h-3.5 w-3.5">
            <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" fill="currentColor" />
          </svg>
          <svg v-else viewBox="0 0 24 24" fill="none" class="h-3.5 w-3.5">
            <circle cx="12" cy="12" r="4.2" fill="currentColor" />
            <g stroke="currentColor" stroke-width="1.7" stroke-linecap="round">
              <path d="M12 2.5v2.2M12 19.3v2.2M4.3 4.3l1.6 1.6M18.1 18.1l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.3 19.7l1.6-1.6M18.1 5.9l1.6-1.6" />
            </g>
          </svg>
          <template #fallback>
            <svg viewBox="0 0 24 24" fill="none" class="h-3.5 w-3.5"><circle cx="12" cy="12" r="4.2" fill="currentColor" /></svg>
          </template>
        </ClientOnly>
      </span>
    </span>
  </button>
</template>

<style scoped>
.theme-switch {
  --w: 3.5rem;
  --h: 1.9rem;
  display: inline-flex;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
  border-radius: 999px;
}
.theme-switch:focus-visible {
  outline: 2px solid rgb(var(--c-fg) / 0.4);
  outline-offset: 3px;
}
.theme-switch__track {
  position: relative;
  display: inline-block;
  width: var(--w);
  height: var(--h);
  border-radius: 999px;
  border: 1px solid rgb(var(--c-line));
  background: linear-gradient(135deg, #bfe0ff 0%, #eaf3ff 100%);
  transition: background 0.4s ease, border-color 0.4s ease;
  overflow: hidden;
}
.theme-switch.is-dark .theme-switch__track {
  background: linear-gradient(135deg, #0b1230 0%, #1a2354 100%);
  border-color: rgb(255 255 255 / 0.12);
}
.theme-switch__knob {
  position: absolute;
  top: 50%;
  left: 3px;
  transform: translateY(-50%);
  height: calc(var(--h) - 8px);
  width: calc(var(--h) - 8px);
  display: grid;
  place-items: center;
  border-radius: 999px;
  background: #fff;
  color: #f5a623;
  box-shadow: 0 2px 6px rgb(0 0 0 / 0.25), 0 0 12px -2px rgb(245 166 35 / 0.6);
  transition: transform 0.42s cubic-bezier(0.4, 1.3, 0.5, 1), color 0.3s ease, box-shadow 0.4s ease;
}
.theme-switch.is-dark .theme-switch__knob {
  transform: translateY(-50%) translateX(calc(var(--w) - var(--h) + 1px));
  background: #0e1636;
  color: #cfe0ff;
  box-shadow: 0 2px 6px rgb(0 0 0 / 0.5), 0 0 14px -2px rgb(111 139 255 / 0.7);
}
.theme-switch__stars {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.5s ease;
}
.theme-switch.is-dark .theme-switch__stars { opacity: 1; }
.theme-switch__stars i {
  position: absolute;
  width: 2px;
  height: 2px;
  border-radius: 999px;
  background: #dfe7ff;
}
.theme-switch__stars i:nth-child(1) { top: 6px; left: 10px; }
.theme-switch__stars i:nth-child(2) { top: 12px; left: 18px; opacity: 0.7; }
.theme-switch__stars i:nth-child(3) { top: 8px; left: 24px; opacity: 0.5; }
@media (prefers-reduced-motion: reduce) {
  .theme-switch__knob { transition: none; }
}
</style>
