<template>
  <header class="header-desktop ">
    <div class="container h-100">
      <div class="header-content">
        <div class="header-left">
          <div class="khas-logo">
            <img class="w-100" height="40" src="../../../../public/img/icons/khasIcon.png">
          </div>
          <nav class="navbar navbar-expand-lg navbar-light p-0">
            <ul class="navbar-nav p-0">
              <li class="nav-item">
                <a href="/public" class="nav-link">صندوق کارآفرینی امید</a>
              </li>
              <li class="nav-item">
                <a href="/public" class="nav-link">تماس با ما</a>
              </li>
              <li class="nav-item">
                <a href="/public" class="nav-link">راهنما</a>
              </li>
            </ul>
          </nav>
        </div>

        <div class="header-right">
          <div class="sandogh-logo">
            <img class="w-100" height="40" src="../../../../public/img/logo/sandogLogo-black.svg">
          </div>
          <HeaderMenuProfile/>
<!--          <SBButton variant="text" severity="danger" size="large" aria-label="خروج" v-tooltip.bottom="'خروج'" @click="logout">-->
<!--            <template #icon>-->
<!--              <i class="bi bi-box-arrow-down-right"></i>-->
<!--            </template>-->
<!--          </SBButton>-->
        </div>

      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import {inject} from "vue";
import HeaderMenuProfile from "~/layouts/default/components/header/HeaderMenuProfile.vue";

const logoutQuery = inject('logoutQuery')  ;
async function  logout()  {
  const res = await logoutQuery.execute();
  console.log(res)
}
</script>

<style scoped lang="scss">
.header-desktop {
  height: $header-height;
  width: 100%;
  border-bottom: solid 1px $gray-color-05;
  position: fixed;
  align-items: center;
  top: 0;
  .header-content {
    display: flex;
    align-items: center;
    height: 100%;
    //padding: 0.625rem;
    .header-left {
      display: flex;
      width: 50%;
    }
    .header-right {
      display: flex;
      justify-content: end;
      width: 50%;
    }
  }
}
</style>