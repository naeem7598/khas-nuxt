<template>
  <FloatLabel>
<!--    <InputMask :id="inputId" v-model="model"   mask="(9999) - 9999999"/>-->
    <InputText :id="inputId" v-model="model" v-bind="props"></InputText>
    <label :for="inputId">{{label}}</label>
  </FloatLabel>
</template>

<script setup lang="ts">
import type {IBaseTextInputProps} from "~/components/Base/interfaces/input";
interface Props extends IBaseTextInputProps{}
const props = withDefaults(defineProps<Props>(),{
  label:'تلفن همراه',
  maxlength:11,
  minlength:11,
  inputId:'mobile'
});
const model = defineModel<undefined | string>();
</script>


<style scoped lang="scss">

</style>