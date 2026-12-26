<script setup lang="ts">
/**
 * One post office with two windows, for /socks5-proxy: letters (web pages) go to HTTP, parcels
 * (anything else a program sends) to SOCKS5. Same hand and colors as LetterArt.
 */
</script>

<template>
  <figure class="office">
    <svg viewBox="0 0 520 372" fill="none" role="img" aria-label="A post office with two windows. A letter lies at the one marked HTTP, a parcel at the one marked SOCKS5.">
      <rect width="520" height="372" rx="22" fill="#D57455" />
      <path d="M0 296h520v54a22 22 0 0 1-22 22H22a22 22 0 0 1-22-22z" fill="#A8482A" />
      <rect x="234" y="16" width="52" height="52" rx="13" fill="#0D1117" />
      <path d="M247 32l10 10-10 10M261 42h5" stroke="#D57455" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round" /><circle cx="273.500" cy="42" r="6" fill="#D57455" />
      <g v-for="(x, i) in [34, 274]" :key="x">
        <rect :x="x" y="86" width="212" height="46" rx="12" fill="#0D1117" />
        <text :x="x + 106" y="118" text-anchor="middle" fill="#fff" font-size="27" font-weight="700" letter-spacing="-0.6">{{ i ? 'SOCKS5' : 'HTTP' }}</text>
        <path :d="`M${x + 12} 144h188v124h-188z`" fill="#223044" />
        <path :d="`M${x + 60} 268c0-44 20-56 46-56s46 12 46 56z`" fill="#2F6FB3" />
        <circle :cx="x + 106" cy="186" r="24" fill="#F0C9A8" />
        <path :d="`M${x + 80} 182c0-20 12-30 26-30s26 10 26 30c-8-10-14-12-26-12s-18 2-26 12z`" :fill="i ? '#5B2A17' : '#0D1117'" />
        <rect :x="x" y="266" width="212" height="16" rx="5" fill="#0D1117" />
      </g>
      <g>
        <path d="M70 300h140v52H70z" fill="#F3F6F9" /><path d="M70 300l70 32 70-32" stroke="#0D1117" stroke-width="3" />
        <path d="M70 352h140v6H70z" fill="#2F6FB3" /><path d="M94 352h24v6H94zM142 352h24v6h-24zM190 352h20v6h-20z" fill="#F3F6F9" /><path d="M106 352h12v6h-12zM154 352h12v6h-12z" fill="#D57455" />
      </g>
      <g>
        <path d="M326 292h108v66H326z" fill="#C98F5E" /><path d="M326 292h108v14H326z" fill="#A96F42" />
        <path d="M370 292h20v66h-20z" fill="#F3F6F9" /><path d="M338 330h22M338 342h14" stroke="#5B2A17" stroke-width="4" stroke-linecap="round" />
      </g>
    </svg>
    <figcaption>
      <span><b>Letters</b> Web pages, from every browser</span>
      <span><b>Parcels</b> Whatever a program hands over</span>
    </figcaption>
  </figure>
</template>

<style scoped>
.office { display: grid; gap: 14px; }
.office svg { display: block; width: 100%; height: auto; }
figcaption { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; font-size: 17px; line-height: 1.45; color: var(--soft); }
figcaption b { display: block; font-size: 20px; font-weight: 700; color: #fff; }
</style>
