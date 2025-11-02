<template>
  <SBButton @click="openMenu" variant="text">
    <template #icon>
      <i class="bi bi-three-dots-vertical fs-5"/>
    </template>
  </SBButton>
  <SBMenu ref="menuRef" :items="menuItems" popup></SBMenu>
</template>

<script setup lang="ts">

import type SBMenu from "~/components/Base/SBMenu.vue";
import type {SBMenuItem} from "~/components/Base/interfaces/SBMenuItem";
const menuRef = ref<InstanceType<typeof SBMenu> | null>(null);

const menuItems = ref<SBMenuItem[]>([
  {label: "صندوق کارآفرینی امید", icon: "home"},
  {label: "تماس با ما", icon: "home"},
  {label: "راهنما", icon: "home"},
]);
function openMenu(event: MouseEvent) {
  menuRef.value?.openMenu(event);
}
</script>

<style scoped lang="scss">

</style>