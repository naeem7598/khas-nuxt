<template>
  <Carousel :value="valueItem" :responsiveOptions="responsiveOptions"
            :showNavigators="false">
    <slot/>
  </Carousel>
</template>

<script setup lang="ts">
interface Props {
  valueItem: Array<any>;
}

const props = defineProps<Props>();

const responsiveOptions = ref([
  {
    breakpoint: '1400px',
    numVisible: 2,
    numScroll: 1
  },
  {
    breakpoint: '1199px',
    numVisible: 3,
    numScroll: 1
  },
  {
    breakpoint: '767px',
    numVisible: 2,
    numScroll: 1
  },
  {
    breakpoint: '575px',
    numVisible: 1,
    numScroll: 1
  },
])
</script>

<style scoped lang="scss">

</style>