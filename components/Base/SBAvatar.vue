<template>
  <Avatar v-bind="props"></Avatar>
</template>

<script setup lang="ts">
interface Props {
  size?: 'large' | 'normal',
  shape?:'square'|'circle',
  label?:string,
  icon?:string,
  image?:string,
}
const props = defineProps<Props>();
</script>

<style scoped lang="scss">

</style>