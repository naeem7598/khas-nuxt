<template>
  <CardSlider/>
</template>

<script setup lang="ts">
import CardSlider from "~/pages/dashboard/(components)/CardSlider.vue";
import {inject} from "vue";
import type {IVDepositList} from "~/core/application/viewModels/deposit/IVDepositList";

const commonServer = inject('generalInfoQuery');


const getDepositList = async () => {
  const {data, loader} = await useDynamicData<any>().fetchData(commonServer);
  console.log(data);
}
onMounted(() => {
  // getDepositList();
})
</script>


<style scoped lang="scss">

</style>