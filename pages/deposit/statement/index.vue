<template>
<span>گزارش انتقال وجه</span>
</template>

<script setup lang="ts">
import {inject} from "vue";
import {DepositStatementQuery} from "~/core/application/queries/deposit/DepositStatementQuery";
import type {IVTransferReport} from "~/core/application/viewModels/report/IVTransferReport";

const reportServer = inject('depositStatementQuery');
const getDepositStatement = async () => {
  const {data, loader} = await useDynamicData<IVTransferReport>().fetchData(reportServer, filter);

}
</script>


<style scoped lang="scss">

</style>