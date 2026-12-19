<script setup lang="ts">
const props = defineProps<{
  count: number;
  type?: string;
  note?: string;
}>();

function formatStars(count: number): string {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}k`;
  }
  return String(count);
}
</script>

<template>
  <span
    class="star-badge"
    :class="{ commercial: props.type === 'commercial' }"
    :title="props.note || (props.type === 'commercial' ? 'Commercial product — star count reflects its public SDK/cookbook repo' : 'GitHub stars')"
    v-if="count > 0"
  >
    <template v-if="props.type === 'commercial'">
      ⭐ {{ formatStars(count) }} <span class="badge-sub">repo stars</span>
    </template>
    <template v-else>
      ⭐ {{ formatStars(count) }} stars
    </template>
  </span>
</template>

<style scoped>
.star-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 10px;
  border-radius: 12px;
  background: var(--vp-c-yellow-soft);
  color: var(--vp-c-yellow-1);
  font-size: 0.85em;
  font-weight: 600;
}

.star-badge.commercial {
  background: var(--vp-c-default-soft);
  color: var(--vp-c-text-2);
}

.badge-sub {
  font-weight: 400;
  font-size: 0.88em;
  opacity: 0.85;
}
</style>
