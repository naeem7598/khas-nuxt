<template>
  <FloatLabel>
    <Password :id="inputId" v-model="model"   mask="(9999) - 9999999" :toggleMask="toggleMask"/>
    <label :for="inputId">{{label}}</label>
  </FloatLabel>
</template>

<script setup lang="ts">
import type {IBaseTextInputProps} from "~/components/Base/interfaces/input";
interface Props extends IBaseTextInputProps{
  toggleMask?:boolean;
}
const props = withDefaults(defineProps<Props>(),{
  label:'پسوورد',
  inputId:'password',
});
const model = defineModel<undefined | string>();
</script>


<style scoped lang="scss">

</style>