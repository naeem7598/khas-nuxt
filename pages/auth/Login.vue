<template>
  <div class="login-form-container ">
    <div class="">
      <div class="d-flex justify-content-center">
        <img class="w-50"  src="/img/icons/khasIconGold.svg">
      </div>
    </div>

    <SBForm class="login-form" @onFormSubmit="executeCaptcha" :resolver="resolver" v-if="!formVerified">
        <SBFormField initial-value="" label="شماره همراه" name="cellNumber" required :minlength="11">
          <SBMobileInput :maxlength="11"/>
        </SBFormField>
        <SBFormField initial-value="" label="رمز عبور" name="password" required>
          <SBPasswordInput toggle-mask/>
        </SBFormField>
      <SBButton class="w-100" :loading="isLoading" label="ورود به سامانه خاص" type="submit"/>
      <div class="d-flex flex-column justify-content-center mt-5">
        <nuxt-link class="text-center " to="/auth/signup">ثبت نام در خاص</nuxt-link>
        <nuxt-link class="text-center  mt-4">پیگیری ثبت نام</nuxt-link>
      </div>
    </SBForm>

    <VerifyForm :cell-number="loginForm.cellNumber" @submit="login" v-else/>

  </div>
  <Captcha ref="rCaptchaRef" @emitCallBack="sendCode" class="d-none"></Captcha>
</template>

<script setup lang="ts">
import {inject} from "vue";
import type {IELoginParams} from "~/core/domain/entities/security/IELoginParams";
import {zodResolver} from "@primevue/forms/resolvers/zod";
import {z} from "zod";
import VerifyForm from "~/pages/auth/(components)/VerifyForm.vue";
import type Captcha from "~/components/Base/Captcha.vue";
import type {IVLoginParams} from "~/core/application/viewModels/user/IVLoginParams";

definePageMeta({
  layout: 'auth',
});

const loginQuery = inject('loginQuery');
const LoginVerifyQuery = inject('loginVerifyQuery');
const otpModel = ref<number>();
const isLoading = ref<boolean>();
const formVerified = ref<boolean>(false);
const router = useRouter();
const rCaptchaRef = ref<InstanceType<typeof Captcha> | null>(null);

const loginForm = ref<IELoginParams>({
  cellNumber: '',
  password: '',
  activationCode: ''
});

function executeCaptcha(formValue: IELoginParams) {
  if (rCaptchaRef.value){
    isLoading.value = true;
    loginForm.value = formValue;
    rCaptchaRef.value.execute();
  }
}

const sendCode = async (token:string) => {
  const params = {} as IVLoginParams;
  params.cellNumber = loginForm.value.cellNumber;
  params.password = loginForm.value.password;
  params.captchaToken = token;
  const res = await loginQuery.execute(params);
  if (res.Result)
    formVerified.value = true;
  isLoading.value = false;
}

const login = async (activationCode: string) => {
  loginForm.value.activationCode = activationCode;
  const res = await LoginVerifyQuery.execute(loginForm.value);
  if (res.Result)
    router.push('/');
}

const resolver = zodResolver(z.object({
  // cellNumber: z.string().min(11,{message:'شماره همراه می بایست 11 رقم باشد'})
}));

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