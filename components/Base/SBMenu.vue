<template>
  <Menu ref="menuRef" :id="menuId" :model="items" :popup="popup"/>
</template>

<script setup lang="ts">

import type {SBMenuItem} from "~/components/Base/interfaces/SBMenuItem";
import {Menu} from "primevue";

interface Props {
  items: SBMenuItem[],
  popup?: boolean,
  menuId?: string,
  ref: string
}

const props = defineProps<Props>();
const menuRef = ref<InstanceType<typeof Menu> | null>(null);

function openMenu(event: MouseEvent) {
  menuRef.value?.toggle(event);
}

defineExpose({
  openMenu
})
</script>


<style scoped lang="scss">

</style>