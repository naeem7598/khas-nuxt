<template>
  <div class="row">
    <div class="col-12 col-md-3" v-for="item of loanList">
      <LoanCard :item="item" />
    </div>
  </div>
</template>

<script setup lang="ts">
import {inject} from "vue";
import type {IVLoan} from "~/core/application/viewModels/loans/IVLoan";

const loanServer = inject('loansQuery');
const loanList = ref<Array<IVLoan>>();

const getDepositList = async () => {
  const {data, loader} = await useDynamicData<IVLoan>().fetchData(loanServer);
  loanList.value = data;
}

onMounted(() => {
  getDepositList();
})
</script>


<style scoped lang="scss">

</style>