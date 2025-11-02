<template>
  <div class="page">

  </div>
</template>
<script setup lang="ts">
import {inject} from "vue";
const depositServer = inject('depositListQuery') ;

const getDepositList = async () => {
  // const res = await depositServer.execute();
  // console.log(res);
}

onMounted(() => {
  getDepositList();
})
</script>


<style scoped lang="scss">

</style>