<template>
  <div class="row">
    <div class="col-12 col-md-3" v-for="item of depositList">
      <DepositCard :item="item" />
    </div>
  </div>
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
</script>

<style scoped lang="scss">

</style>