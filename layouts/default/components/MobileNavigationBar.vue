<template>

  <div class="navigation-container">
    <nav class="nav-tabs ">

      <div class="nav-item khas-nav-item">
        <nuxt-link class="nav-link khas-nav-link" to="/deposit">
          <i class="bi bi-card-checklist"></i>
          <span>سپرده</span>
        </nuxt-link>
        <nuxt-link class="nav-link khas-nav-link" to="/cards">
          <i class="bi bi-credit-card"></i>
          <span>کارت</span>
        </nuxt-link>
      </div>


      <div class="kas-logo-container">
<!--        <div class="circle" ></div>-->
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="position-absolute inset-0 h-100 w-100"><path d="
        M 0 0
        v 100
        h 100
        v -100
        h -5
        C 96 95 4 95 5 0
        " class="fill-card"></path></svg>
      </div>


      <div class="nav-item khas-nav-item">
        <nuxt-link class="nav-link khas-nav-link" to="/services">
          <i class="bi bi-list"></i>
          <span>خدمات</span>
        </nuxt-link>
        <nuxt-link class="nav-link khas-nav-link" to="/profile">
          <i class="bi bi-person"></i>
          <span>پروفایل</span>
        </nuxt-link>
      </div>

    </nav>
    <!--    <TabMenu :model="items">-->
    <!--      <template #item="{ item, props }">-->
    <!--        <nuxt-link v-ripple v-bind="props.action" class="flex flex-column align-items-center ">-->
    <!--          <i class="bi " :class="[item.icon]" style="font-size: 18px;"/>-->
    <!--          <span class="font-bold">{{ item.name }}</span>-->
    <!--        </nuxt-link>-->
    <!--      </template>-->
    <!--    </TabMenu>-->
  </div>

</template>

<script setup lang="ts">
const items = ref([
  {name: 'سپرده', icon: 'bi-card-checklist'},
  {name: 'کارت', icon: 'bi-credit-card'},
  {name: 'خدمات', icon: 'bi-list'},
  {name: 'پروفایل', icon: 'bi-person'},
]);

</script>


<style scoped lang="scss">
.navigation-container {
  position: fixed;
  width: 100%;
  bottom: 0;
  display: flex;
  z-index: 10;
  color: $gray-color-01;
  font-size: 0.8rem;
  background-color: transparent;

  .nav-tabs {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;

    .khas-nav-item {
      display: flex;
      cursor: pointer;
      flex: 1 1 0%;
      height: 100%;
      --tw-bg-opacity: 1;
      align-items: flex-start;
      background-color: rgb(255, 255, 255, 1);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.16);
    }

    .nav-link {
      padding: 0.5rem 0.8rem;
      border-radius: unset;
      border: none;
      border-top: 1px solid transparent;

      i {
        font-size: 1.2rem;
        margin: 0;
      }
    }

    .khas-nav-link {
      display: flex;
      flex: 1 1 0%;
      flex-direction: column;
      align-items: center;
      padding-top: .25rem;
      padding-bottom: .25rem;

    }

    .kas-logo-container {
      position: relative;
      height: 100%;
      max-width: 83px;
      flex: 1 1 0%;
      display: flex;
      align-items: center;
      justify-content: center;
      //background-color: #ffff;
      .fill-card {
        fill: #ffff;
      }

      .circle {
        width: 100px;
        height: 100px;
        border-radius: 50%;
        //background-color: transparent;
        //backdrop-filter: blur(100px);
        position: absolute;
        //top: -50px;
        left: 50%;
        transform: translate(-50%, -50%);
      }
    }

    .router-link-active {
      color: $primary-color-500;
      border-color: $primary-color-500;
      transition: color 0.5s ease-in-out, border-top-color 0.5s ease-in-out;
    }
  }

}



</style>