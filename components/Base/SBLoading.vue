<template>
  <div class="loader-container" v-if="loading">
    <div class="spinner-border text-primary" role="status" style="width: 3rem;height: 3rem;">
      <span class="visually-hidden">Loading...</span>
    </div>
  </div>
</template>

<script setup lang="ts">
const loading = ref<boolean>(false);
const loadingStore = LoadingStore();
watch(() => loadingStore.isLoading, (newValue,oldValue) => {
  loading.value = newValue;
})
</script>

<style scoped lang="scss">
.loader-container {
  position: fixed;
  height: 100vh;
  width: 100%;
  background-color: rgba(0,0,0,.5);
  z-index: 9999;
  display: flex;
  justify-content: center;
  align-items: center;

}
</style>