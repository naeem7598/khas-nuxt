<template>
  <SBForm class="login-form" @onFormSubmit="onsubmit" :resolver="resolver" >
    <SBMessage severity="success" class="text-secondary">
      <span>رمز یکبار مصرف 5 رقمی که به شماره </span>
      <span class="mx-2" style="direction: ltr">{{ maskedPhoneNumber(cellNumber) }}</span>
      <span>پیامک شده را وارد کنید.</span>
    </SBMessage>

    <div class="login-field justify-center mt-5">
      <SBFormField label="رمز یکبار مصرف" required name="activationCode">
        <SBOtpInput id="activationCode" label="رمز یکبار مصرف"/>
      </SBFormField>
    </div>

    <SBButton class="mt-3 w-100" :loading="isLoading" label="تایید" type="submit"/>
    <SBButton class="mt-3 w-100" label="بازگشت" variant="link" @click="back">
      <template #icon>
        <i class="bi bi-arrow-right"></i>
      </template>
    </SBButton>
  </SBForm>
</template>

<script setup lang="ts">

import {zodResolver} from "@primevue/forms/resolvers/zod";
import {z} from "zod";
interface Props {
  cellNumber:string
}
interface IFormData {
  activationCode:string
}
const emit = defineEmits(['submit','back']);
const props= defineProps<Props>();
const isLoading = ref<boolean>();
const resolver = zodResolver(z.object({
  // cellNumber: z.string().min(11,{message:'شماره همراه می بایست 11 رقم باشد'})
}));
function onsubmit(formValue:IFormData) {
  emit('submit',formValue.activationCode);
}
function back() {
  emit('back');
}
function maskedPhoneNumber(phoneNumber) {
  if (!phoneNumber || phoneNumber.length < 4) {
    return phoneNumber;
  }
  const visiblePartStart = phoneNumber.slice(0, 4);
  const visiblePartEnd = phoneNumber.slice(9, 11);
  const maskedPart = '*****';
  const outPut = visiblePartEnd + maskedPart + visiblePartStart;
  return outPut;
}
</script>



<style scoped lang="scss">
.login-form-container {
  .login-form {
    width: 100%;
    padding: 20px;

    .login-field {
      padding-top: 20px;
      padding-bottom: 20px;

      width: 100%;
    }
  }
}
</style>