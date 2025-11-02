<template>
  <div class="signup-form-container">
    <div class="">
      <div class="d-flex justify-content-center">
        <img class="w-50" src="/img/icons/khasIconGold.svg">
      </div>
    </div>

    <SBForm class="signup-form" @onFormSubmit="sendCode" :resolver="resolver">

      <SBFormField initial-value="" label="کدملی" name="nationalCode" required>
        <SBNationalCodeInput/>
      </SBFormField>

      <SBFormField initial-value="" label="شماره همراه" name="cellNumber" required :minlength="11">
        <SBMobileInput :maxlength="11"/>
      </SBFormField>

      <SBFormField initial-value="" label="سریال پشت کارت ملی" name="nationalCodeSerial" :minlength="10" required>
        <SBTextInput :maxlength="10" placeholder="مثال: 0M12698780"/>
      </SBFormField>


      <SBButton class="w-100" :loading="isLoading" label="ورود به سامانه خاص" type="submit"/>

      <div class="d-flex flex-column justify-content-center mt-5">
        <nuxt-link class="text-center ">ثبت نام در خاص</nuxt-link>
        <nuxt-link class="text-center  mt-4">پیگیری ثبت نام</nuxt-link>
      </div>

    </SBForm>

    <!--    <VerifyForm :cell-number="loginForm.cellNumber" @submit="login" />-->

  </div>
</template>

<script setup lang="ts">
import VerifyForm from "~/pages/auth/(components)/VerifyForm.vue";
import {z} from "zod";
import type {IELoginParams} from "~/core/domain/entities/security/IELoginParams";
import {zodResolver} from "@primevue/forms/resolvers/zod";
import type {IVRegisterParams} from "~/core/application/viewModels/user/IVRegisterParams";


definePageMeta({
  layout: 'auth',
});

const signupForm = ref<IVRegisterParams>({} as IVRegisterParams);
const isLoading = ref<boolean>();

const sendCode = async (formValue: IVRegisterParams) => {
  // isLoading.value = true;
  signupForm.value = formValue;
  // const res = await loginQuery.execute(loginForm.value);
  // if (res.Result)
  //   formVerified.value = true;
  // isLoading.value = false;
}

const resolver = zodResolver(z.object({
  // cellNumber: z.string().min(11,{message:'شماره همراه می بایست 11 رقم باشد'})
}));
</script>

<style scoped lang="scss">
.signup-form{
  margin-top: 20px;
}
</style>