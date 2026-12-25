<script setup lang="ts">
/**
 * The drawings of the site, all in one hand: a house, a post office and a shop window for the
 * way of a request (300 x 200), and a street, a phone and a server rack for the three kinds of
 * address (360 x 170). With `label` a drawing is announced, without it it is decoration.
 * `flag` is the inside of the little flag on the shop (data/letter.ts).
 */
defineProps<{ name: 'house' | 'post' | 'shop' | 'home' | 'phone' | 'rack'; label?: string; flag?: string }>()
const RACKS = [28, 136, 244]
const UNITS = [0, 1, 2, 3, 4, 5]
const ours = (rack: number, unit: number) => rack === 1 && unit === 2
</script>

<template>
  <svg
    :viewBox="['house', 'post', 'shop'].includes(name) ? '0 0 300 200' : '0 0 360 170'" fill="none"
    :role="label ? 'img' : undefined" :aria-label="label" :aria-hidden="label ? undefined : 'true'"
  >
    <g v-if="name === 'house'">
      <rect width="300" height="200" fill="#E9967A" />
      <circle cx="246" cy="44" r="20" fill="#FFE3B3" />
      <rect y="166" width="300" height="34" fill="#A8482A" />
      <path d="M190 64V30h18v50z" fill="#262D38" />
      <path d="M56 166V92h126v74z" fill="#F3F6F9" />
      <path d="M182 166V92h44v74z" fill="#BCC6D0" />
      <path d="M42 96 96 44h90l54 52z" fill="#0D1117" />
      <path d="M96 44h90l7 7H89z" fill="#3D4754" />
      <path d="M74 120h30v46H74z" fill="#A8482A" />
      <circle cx="98" cy="145" r="2.4" fill="#FFE3B3" />
      <path d="M120 108h48v36h-48z" fill="#FFD27F" />
      <path d="M130 144c0-12 6-15 14-15s14 3 14 15z" fill="#0D1117" />
      <circle cx="144" cy="121" r="7.5" fill="#0D1117" />
      <path d="M120 108h48v36h-48zM144 108v5" stroke="#0D1117" stroke-width="4" fill="none" />
      <path d="M196 112h18v24h-18z" fill="#FFD27F" />
      <path d="M262 132h7v36h-7z" fill="#5B2A17" />
      <circle cx="265" cy="114" r="25" fill="#2F6B57" />
      <path d="M265 89a25 25 0 0 1 0 50c9-14 9-36 0-50z" fill="#214D3F" />
      <path d="M26 146h5v22h-5z" fill="#0D1117" />
      <path d="M14 146v-9a9 9 0 0 1 9-9h15a9 9 0 0 1 9 9v9z" fill="#2F6FB3" />
      <path d="M35 129v-18h13v8h-9v10z" fill="#0D1117" />
    </g>
    <g v-else-if="name === 'post'">
      <rect width="300" height="200" fill="#E9967A" />
      <rect y="166" width="300" height="34" fill="#A8482A" />
      <path d="M44 166V76h164v90z" fill="#F3F6F9" />
      <path d="M208 166V76h50v90z" fill="#BCC6D0" />
      <path d="M34 64h232v14H34z" fill="#0D1117" />
      <path d="M34 64h232v5H34z" fill="#3D4754" />
      <rect x="100" y="8" width="52" height="52" rx="13" fill="#0D1117" />
      <path d="M113 24l10 10-10 10M127 34h5" stroke="#D57455" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round" fill="none" />
      <circle cx="139.5" cy="34" r="6" fill="#D57455" />
      <path d="M60 112h132v32H60z" fill="#FFD27F" />
      <path d="M110 144c0-14 7-18 16-18s16 4 16 18z" fill="#2F6FB3" />
      <circle cx="126" cy="118" r="8.5" fill="#0D1117" />
      <path d="M52 88h148v10l-9 14H61l-9-14z" fill="#A8482A" />
      <path d="M73 88h21l-1 24H78l-5-14zM115 88h21v24h-20zM158 88h21l-6 24h-15z" fill="#F3F6F9" />
      <path d="M52 144h148v8H52z" fill="#0D1117" />
      <path d="M74 126h30v18H74z" fill="#fff" />
      <path d="M74 126l15 10 15-10" stroke="#0D1117" stroke-width="2.4" fill="none" />
      <path d="M222 100h24v66h-24z" fill="#3D4754" />
      <path d="M236 64V26" stroke="#0D1117" stroke-width="4" />
      <circle cx="236" cy="24" r="5" fill="#0D1117" />
      <path d="M225 13a15 15 0 0 0 0 22M247 13a15 15 0 0 1 0 22" stroke="#0D1117" stroke-width="3.4" fill="none" stroke-linecap="round" />
    </g>
    <g v-else-if="name === 'shop'">
      <rect width="300" height="200" fill="#E9967A" />
      <rect y="166" width="300" height="34" fill="#A8482A" />
      <path d="M232 34V6" stroke="#0D1117" stroke-width="4" />
      <svg x="176" y="6" width="54" height="26" viewBox="0 0 60 40" preserveAspectRatio="none" v-html="flag" />
      <rect x="34" y="34" width="232" height="140" rx="13" fill="#F3F6F9" />
      <path d="M34 58V47a13 13 0 0 1 13-13h206a13 13 0 0 1 13 13v11z" fill="#0D1117" />
      <circle cx="50" cy="46" r="4.5" fill="#D57455" />
      <circle cx="64" cy="46" r="4.5" fill="#FFD27F" />
      <circle cx="78" cy="46" r="4.5" fill="#3FB950" />
      <rect x="94" y="40" width="150" height="12" rx="6" fill="#3D4754" />
      <path d="M52 70h196v10l-8 14H60l-8-14z" fill="#2F6FB3" />
      <path d="M80 70h28v24H84l-4-14zM136 70h28v24h-28zM192 70h28v10l-4 14h-24z" fill="#fff" />
      <path d="M60 150h180v6H60z" fill="#0D1117" />
      <path d="M78 118h32v32H78z" fill="#D57455" />
      <path d="M78 118h32v9H78z" fill="#A8482A" />
      <path d="M134 150v-24a15 15 0 0 1 30 0v24z" fill="#0D1117" />
      <path d="M140 150v-22a9 9 0 0 1 9-9v31z" fill="#3D4754" />
      <path d="M188 122h36v28h-36z" fill="#2F6B57" />
      <path d="M206 122h18v28h-18z" fill="#214D3F" />
      <path d="M204 108h4v42h-4z" fill="#FFD27F" />
    </g>
    <g v-else-if="name === 'home'">
      <rect width="360" height="170" fill="#223044" />
      <circle cx="300" cy="36" r="17" fill="#E6EDF3" />
      <circle cx="307" cy="31" r="15" fill="#223044" />
      <path d="M0 138h360v32H0z" fill="#141B26" />
      <path d="M20 138V88h72v50z" fill="#4A5563" />
      <path d="M12 90 56 56l44 34z" fill="#0D1117" />
      <path d="M34 104h16v16H34zM62 104h16v16H62z" fill="#0D1117" />
      <path d="M132 138V74h84v64z" fill="#D57455" />
      <path d="M216 138V74h22v64z" fill="#A8482A" />
      <path d="M122 77 168 38h50l30 39z" fill="#0D1117" />
      <path d="M146 90h22v20h-22zM180 90h22v20h-22z" fill="#FFD27F" />
      <path d="M164 116h20v22h-20z" fill="#5B2A17" />
      <path d="M270 138V92h66v46z" fill="#4A5563" />
      <path d="M262 94l41-32 41 32z" fill="#0D1117" />
      <path d="M284 106h14v14h-14z" fill="#0D1117" />
      <path d="M308 106h14v14h-14z" fill="#FFD27F" />
    </g>
    <g v-else-if="name === 'phone'">
      <rect width="360" height="170" fill="#223044" />
      <path d="M0 138h360v32H0z" fill="#141B26" />
      <path d="M76 138 100 46l24 92M86 106h28M92 80h16" stroke="#98A2AD" stroke-width="5" fill="none" stroke-linejoin="round" />
      <circle cx="100" cy="42" r="7" fill="#D57455" />
      <path d="M80 24a28 28 0 0 0 0 36M120 24a28 28 0 0 1 0 36M65 12a46 46 0 0 0 0 60M135 12a46 46 0 0 1 0 60" stroke="#D57455" stroke-width="4.5" fill="none" stroke-linecap="round" />
      <rect x="204" y="16" width="88" height="170" rx="16" fill="#0D1117" />
      <path d="M208 32a12 12 0 0 1 12-12h4v166h-16z" fill="#3D4754" />
      <rect x="212" y="28" width="72" height="150" rx="8" fill="#D57455" />
      <path d="M248 28h28a8 8 0 0 1 8 8v142h-36z" fill="#C4623F" />
      <rect x="222" y="44" width="52" height="28" rx="6" fill="#F3F6F9" />
      <rect x="222" y="80" width="52" height="8" rx="4" fill="#F3F6F9" />
      <rect x="222" y="94" width="36" height="8" rx="4" fill="#F3F6F9" />
      <circle cx="235" cy="58" r="6" fill="#0D1117" />
      <path d="M246 58h20" stroke="#0D1117" stroke-width="5" stroke-linecap="round" />
    </g>
    <g v-else>
      <rect width="360" height="170" fill="#223044" /><path d="M0 146h360v24H0z" fill="#141B26" />
      <g v-for="(x, i) in RACKS" :key="x">
        <path :d="`M${x} 20h72v128h-72z`" fill="#0D1117" /><path :d="`M${x + 72} 20l16 9v110l-16 9z`" fill="#070A0F" />
        <g v-for="j in UNITS" :key="j">
          <rect :x="x + 7" :y="28 + j * 19" width="58" height="13" rx="3" :fill="ours(i, j) ? '#D57455' : '#30363D'" />
          <circle :cx="x + 15" :cy="34.5 + j * 19" r="2.8" :fill="(i + j) % 3 ? '#3FB950' : '#FFD27F'" />
          <path :d="`M${x + 30} ${34.5 + j * 19}h27`" :stroke="ours(i, j) ? '#5B2A17' : '#59636E'" stroke-width="3" stroke-dasharray="5 4" />
        </g>
      </g>
    </g>
  </svg>
</template>
