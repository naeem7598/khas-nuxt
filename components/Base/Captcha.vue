<template>
  <arcaptchaVue3
      site_key="q365crm31i"
      :callback="callbackDef"
      :invisible="true"
      :closed_callback="closeCaptcha"
      :error_callback="reset"
      ref="RCaptchaRef"
      :expired_callback="expired_callbackDef">
  </arcaptchaVue3>

</template>

<script lang="ts" setup>
import {computed, ref} from "vue";
import arcaptchaVue3 from "arcaptcha-vue3";

const emit = defineEmits(['emitCallBack', 'closeCaptcha']);

const RCaptchaRef = ref<typeof arcaptchaVue3>();
const callbackDef = (token: string) => {
  emit('emitCallBack', token);
}
const expired_callbackDef = () => {
  console.log('expired_callbackDef');
  //
}
const sitKey = computed(() => {
  if (process.env.NODE_ENV === "production") {
    return process.env.VUE_APP_CAPTCHA_SIT_KEY_POR;
  } else {
    return process.env.VUE_APP_CAPTCHA_SIT_KEY_LOC;
  }
})
const execute = () => {
  if (RCaptchaRef.value) {
    RCaptchaRef.value.execute();
  }
}
const reset = () => {
  if (RCaptchaRef.value)
    RCaptchaRef.value.reset();
}
const closeCaptcha = () => {
  if (RCaptchaRef.value) {
    RCaptchaRef.value.reset();
    emit('closeCaptcha');
  }
}

defineExpose({
  execute
});
</script>

<style scoped>

</style>


<!--// production-->
<!--//var SITE_KEY = "25fh3fe9wo";-->

<!--// development-->
<!--//var SITE_KEY = "q365crm31i";-->

<!--// development - khas ip-->
<!--var SITE_KEY = "ikfncd15b1";-->