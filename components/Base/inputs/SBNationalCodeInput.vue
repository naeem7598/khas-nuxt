<template>
    <FloatLabel>
      <InputText :id="inputId" v-model="model" @keyup="handleInput" :maxlength="maxlength" :minlength="minlength"/>
      <label :for="inputId">{{label}}</label>
    </FloatLabel>
</template>
<script setup lang="ts">
import type {IBaseTextInputProps} from "~/components/Base/interfaces/input";

interface Props extends IBaseTextInputProps{}

const props = withDefaults(defineProps<Props>(),{
  label:'کد ملی',
  maxlength:10,
  minlength:10,
  inputId:'nationalCode'
});
const model = defineModel<null | string>();
function handleInput(e) {
  const input = e.target.value
  const filtered = input.replace(/[^0-9]/g, '') // Only digits
  model.value = filtered
}


</script>


<style scoped lang="scss">

</style>