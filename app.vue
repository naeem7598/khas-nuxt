<template>
  <NuxtLayout/>
  <Toast/>
  <div v-if="needRefresh">
    <span>نسخه جدید در دسترس می باشد </span>
    <SBButton @click="updateServiceWorker">به روز رسانی</SBButton>
  </div>
</template>
<script setup lang="ts">
import {useRegisterSW} from "virtual:pwa-register/vue";

const {needRefresh, updateServiceWorker} = useRegisterSW({immediate: true});
const store = toastStore();
</script>