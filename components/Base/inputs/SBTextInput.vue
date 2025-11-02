<template>
  <FloatLabel>
    <InputText :id="inputId" v-model="model" />
    <label :for="inputId">{{label}}</label>
  </FloatLabel>
</template>
<script setup lang="ts">
import type {IBaseTextInputProps} from "~/components/Base/interfaces/input";

interface Props extends IBaseTextInputProps{}
const props = defineProps<Props>();
const model = defineModel<undefined | string>();
</script>


<style scoped lang="scss">

</style>