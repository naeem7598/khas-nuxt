<template>
  <aside id="sidebar">
    <div class="h-100">
      <!-- Sidebar Navigation -->
<!--      <div class="tolbar">-->
<!--        <nuxt-link class="tolbar-item" to="/">-->
<!--          <i class="pi pi-home pi-home-outline"></i>-->
<!--          <h6 class="pe-2">خانه</h6>-->
<!--        </nuxt-link>-->
<!--      </div>-->
      <ul class="sidebar-nav">
<!--        <div class="sidebar-header">خدمات</div>-->
        <li class="sidebar-item" v-for="(item,index) of items" :key="index">
          <nuxt-link :to="item.route" class="sidebar-link collapsed"
                     :class="{'sidebar-link-toggle':(item.items && item.items.length > 0)}"
                     data-bs-toggle="collapse" :data-bs-target="`#pages-${index}`"
                     aria-expanded="false" aria-controls="pages">
            <i class="fs-5 ps-2" :class="[item.icon]"></i>
            <span class="sr-only">{{ item.label }}</span>
          </nuxt-link>
          <template v-if="item.items && item?.items.length > 0">
            <ul v-for="item2 of item.items" :id="`pages-${index}`" class="sidebar-dropdown list-unstyled collapse"
                data-bs-parent="#sidebar">
              <li class="sidebar-item">
                <nuxt-link :to="`${item.route}${item2.route}`" class="sidebar-link">{{ item2.label }}</nuxt-link>
              </li>

            </ul>
          </template>
        </li>
      </ul>
    </div>
  </aside>
</template>

<script setup lang="ts">
import MainMenuConfig from "@/core/data/MainMenuConfig";

const visible = ref(true);
const items = ref(MainMenuConfig)

</script>

<style scoped lang="scss">
.sidebar {
  width: $sidebar-width;
  border: solid 1px currentColor;
  overflow-y: auto;
}

#sidebar {
  max-width: $sidebar-width;
  min-width: $sidebar-width;
  height: 100vh;
  margin-top: 20px;
  transition: all 0.35s ease-in-out;
  border-left: solid 1px $gray-color-05;
  //box-shadow: 0 0 35px 0 rgba(49, 57, 66, 0.5);
  z-index: 1111;
  top: $header-height;
  position: fixed;
  right: 0;
}

/* Sidebar collapse */

#sidebar.collapsed {
  margin-left: -264px;
}

.tolbar {
  display: flex;
  padding: .625rem 1.625rem;

  .tolbar-item {
    display: flex;
    width: 100%;
    padding: .625rem 1.625rem;
  }
}

.sidebar-logo {
  padding: 1.15rem 1.5rem;
}

.sidebar-logo a {
  color: #e9ecef;
  font-size: 1.25rem;
  font-weight: 600;
}

.sidebar-nav {
  padding: 0;
}

.sidebar-header {
  //color: #e9ecef;
  font-size: 1.2rem;
  padding: 1rem 1rem .375rem;
}

a.sidebar-link {
  padding: .625rem 1.625rem;
  //color: #e9ecef;
  position: relative;
  display: block;
  font-size: 1rem;
}

.sidebar-link-toggle[data-bs-toggle="collapse"]::after {
  border: solid;
  border-width: 0 .075rem .075rem 0;
  content: "";
  display: inline-block;
  padding: 2px;
  position: absolute;
  left: 1.5rem;
  top: 1.4rem;
  transform: rotate(-135deg);
  transition: all .2s ease-out;
}

.sidebar-link-toggle[data-bs-toggle="collapse"].collapsed::after {
  transform: rotate(45deg);
  transition: all .2s ease-out;
}

.router-link-active {
  background-color: $primary-color-500;
  color: #ffff;
  border-radius: 8px;
}

.sidebar-dropdown {
  padding: 0.625rem 1.625rem;
}
</style>