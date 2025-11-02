<template>
  <div class="me-3">

    <SBAvatar :shape="'circle'" :image="userPic" @click="openMenu"/>

    <SBMenu ref="menuRef" :items="menuItems" popup></SBMenu>
  </div>
</template>

<script setup lang="ts">


import type {SBMenuItem} from "~/components/Base/interfaces/SBMenuItem";
import {inject} from "vue";
import type {IEUser} from "~/core/domain/entities/security/IEUser";
import type SBMenu from "~/components/Base/SBMenu.vue";

const menuRef = ref<InstanceType<typeof SBMenu> | null>(null);
const userInfo = ref<IEUser>({} as IEUser);
const userPic = computed(() => {
  if (userInfo.value.picture) {
    return 'data:image/jpeg;base64,' + userInfo.value.picture;
  }
  return 'media/svg/avatars/blank.svg';
});

const menuItems = ref<SBMenuItem[]>([
  {label: "پروفایل من", icon: "home"},
  {label: "تغییر رمز عبور", icon: "home"},
  {label: "خروج", icon: "home"},
]);
const userQuery = inject('getLoggedUserQuery');

async function getUserInfo() {
  userInfo.value = await userQuery.execute();
  // userPic.value = userInfo.picture;
}

function openMenu(event: MouseEvent) {
  menuRef.value?.openMenu(event);
}

onMounted(() => {
  getUserInfo();
})
</script>


<style scoped lang="scss">

</style>