<template>
  <header class="header-mobile">
    <div class="header-mobile-content">
      <div class="logo-sandogh">
        <img  src="/img/logo/sandogh-logo-3.png" >
      </div>
      <div class=""></div>
      <div class="p-2">
        <MobilMenuNav/>
      </div>
    </div>
  </header>
</template>
<script setup lang="ts">
import MobilMenuNav from "~/layouts/default/components/header/MobilMenuNav.vue";

</script>


<style scoped lang="scss">
.header-mobile {
  height: $header-height;
  width: 100%;
  position: fixed;
  top: 0;
  z-index: 10;
  border-bottom: 1px solid rgba(0,0,0,.1);
  background-color: white;
  .logo-sandogh {
    margin-right: 5px;
    display: flex;
    align-items: center;
    img{
      max-height: 50px;
    }
  }
  .header-mobile-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}
</style>