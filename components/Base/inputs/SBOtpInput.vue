<template>
  <FloatLabel>
    <InputOtp :id="inputId" v-model="value" integerOnly :length="5" >
      <template #default="{ attrs, events }">
        <input type="text" v-bind="attrs" v-on="events" class="custom-otp-input"/>
      </template>
    </InputOtp>
    <label :for="inputId">{{label}}</label>
  </FloatLabel>
</template>

<script setup lang="ts">
import type {IBaseTextInputProps} from "~/components/Base/interfaces/input";

const value = defineModel();
interface Props extends IBaseTextInputProps{}
const props = withDefaults(defineProps<Props>(),{
  maxlength:11,
  minlength:11,
  inputId:'mobile'
});
</script>


<style scoped lang="scss">
.custom-otp-input {
  width: 40px;
  font-size: 36px;
  border: 0 none;
  appearance: none;
  text-align: center;
  transition: all 0.2s;
  background: transparent;

  border-bottom: 2px solid ;
}

.custom-otp-input:focus {
  outline: 0 none;
  border-bottom-color: $primary-color-01;
}

</style>