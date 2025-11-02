<template>
<div class="position-fixed bottom-0">
  <TabMenu :model="items" >
    <template #item="{ item, props }">
      <a v-ripple v-bind="props.action" class="flex flex-column justify-content-center align-items-center gap-2">
        <img :alt="item.name" :src="`https://primefaces.org/cdn/primevue/images/avatar/${item.image}`" style="width: 32px" />
        <span class="font-bold">{{ item.name }}</span>
      </a>
    </template>
  </TabMenu>
</div>
</template>
<script setup lang="ts">

const position = ref('bottom');
const items = ref([
  { name: 'Amy Elsner', image: 'amyelsner.png' },
  { name: 'Anna Fali', image: 'annafali.png' },
  { name: 'Asiya Javayant', image: 'asiyajavayant.png' }
]);
</script>
<style scoped lang="scss">

</style>