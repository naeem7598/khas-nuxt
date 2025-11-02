<template>
  <div class="app-content">
    <HeaderDesktop class="d-none d-md-block"></HeaderDesktop>
    <HeaderMobile class="d-md-none"></HeaderMobile>
    <SideBar class="d-none d-md-block"/>
    <MobileNavigationBar class="d-md-none"></MobileNavigationBar>
    <main class="main">
      <div class="page">
        <NuxtPage/>
      </div>
    </main>
    <SBLoading/>
  </div>
</template>

<script setup lang="ts">
import SideBar from "./components/SideBar.vue";
import HeaderDesktop from "~/layouts/default/components/header/HeaderDesktop.vue";
import HeaderMobile from "~/layouts/default/components/header/HeaderMobile.vue";
import MobileNavigationBar from "~/layouts/default/components/MobileNavigationBar.vue";


const pageTitle = ref<string>('');
const route = useRoute();
const user = ref<any | null>({});
const isLoading: Ref<boolean> = ref<boolean>(false);


watch(() => route.path, () => {
  pageTitle.value = route.meta.title;
})

onMounted(() => {
  pageTitle.value = route.meta?.title as string;
})
</script>

<style scoped lang="scss">
.app-content {
  display: flex;
  height: 100vh;

  .main {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
    overflow: hidden;
    transition: all 0.35s ease-in-out;
    background-color: rgba(236, 242, 246, 0.4);
    margin-top: $header-height;
    overflow-y: auto;
  }
}

@media (min-width: 768px) {
  .main {
    margin-right: $sidebar-width;
  }
}

</style>
  