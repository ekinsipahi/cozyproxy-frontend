<script setup lang="ts">
/**
 * Who operates the service. Shown only inside the signed-in panels (the
 * dashboard and the reseller panel), by the owner's decision: the public
 * pages and the legal pages refer to "the company named in your account
 * dashboard" and point here.
 */
const OPERATOR = {
  name: 'Sterr Technologies OÜ',
  registry: 'Registry code 17591465',
  address: 'Tornimäe tn 5, 10145 Tallinn, Estonia',
}
</script>

<template>
  <p class="px-4 pt-1 text-[11px] leading-relaxed text-muted">
    Operated by {{ OPERATOR.name }} · {{ OPERATOR.registry }} · {{ OPERATOR.address }}
  </p>
</template>
