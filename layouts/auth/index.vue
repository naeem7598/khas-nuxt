<template>
  <div class="auth">
    <HeaderMobile class="d-md-none"/>
    <NuxtPage/>
  </div>
</template>
<script setup lang="ts">

import HeaderMobile from "~/layouts/default/components/header/HeaderMobile.vue";
</script>


<style scoped lang="scss">
.auth{
  background-color: #ffff;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  margin: 0;
}
</style>