<template>

</template>
<script setup lang="ts">
import {inject} from "vue";
import type {IVTransferReport} from "~/core/application/viewModels/report/IVTransferReport";
import type {IVTransferReportFilter} from "~/core/application/viewModels/report/IVTransferReportFilter";

const reportServer = inject('reportTransferListQuery');
const reportTransferList = ref<Array<IVTransferReport>>();
const filter = {} as IVTransferReportFilter;
const getReportTransfer = async () => {
  const {data, loader} = await useDynamicData<IVTransferReport>().fetchData(reportServer, filter);
  reportTransferList.value = data;
}
onMounted(() => {
  filter.page = 1;
  filter.type = 1;
  getReportTransfer();
});
</script>


<style scoped lang="scss">

</style>