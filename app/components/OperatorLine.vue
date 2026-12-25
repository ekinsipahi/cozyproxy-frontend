<script setup lang="ts">
/**
 * Who operates the service, inside the signed-in panels only (owner decision):
 * the public and legal pages speak of "the company named in your account
 * dashboard" and mean this line. The words come from useOperator().
 */
const { data: operator } = useOperator()
</script>

<template>
  <p v-if="operator" class="px-4 pt-1 text-[11px] leading-relaxed text-muted">
    Operated by {{ operator.name }} · {{ operator.registry }} · {{ operator.address }}
  </p>
</template>
