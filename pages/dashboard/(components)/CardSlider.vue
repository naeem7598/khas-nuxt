<template>
  <Carousel :value="depositList" :responsiveOptions="responsiveOptions"
            :showNavigators="false">

    <template #item="slotProps">
      <DepositCard :item="slotProps.data"></DepositCard>
    </template>

  </Carousel>
</template>

<script setup lang="ts">
import {inject} from "vue";
import type {IVDepositList} from "~/core/application/viewModels/deposit/IVDepositList";

const depositServer = inject('depositListQuery');
const depositList = ref<Array<IVDepositList>>();

const getDepositList = async () => {
  const {data, loader} = await useDynamicData<IVDepositList>().fetchData(depositServer);
  depositList.value = data;
}
onMounted(() => {
  getDepositList();
})
const responsiveOptions = ref([
  {
    breakpoint: '1800px',
    numVisible: 3,
    numScroll: 1
  },
  {
    breakpoint: '1400px',
    numVisible: 3,
    numScroll: 1
  },
  {
    breakpoint: '1199px',
    numVisible: 2,
    numScroll: 1
  },
  // {
  //   breakpoint: '767px',
  //   numVisible: 2,
  //   numScroll: 1
  // },
  {
    breakpoint: '575px',
    numVisible: 1,
    numScroll: 1
  }
]);

</script>


<style scoped lang="scss">

</style>