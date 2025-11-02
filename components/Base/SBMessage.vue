<template>
  <Message v-bind="props">
    <slot></slot>
  </Message>
</template>

<script setup lang="ts">
interface Props {
  severity?: 'success' | 'warn' | 'error' | 'info' | 'secondary' | 'contrast';
  variant?: 'outlined' | 'simple';
  icon?:string;
  closable?:boolean;
}

const props = withDefaults(defineProps<Props>(), {})
</script>

<style scoped lang="scss">

</style>