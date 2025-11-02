<template>
  <Form @submit="onFormSubmit"
        v-slot="$form"
        class="flex flex-col gap-4 w-full sm:w-56"
        :resolver="resolver"
        :validate-on-blur="validateOnBlur"
        :validate-on-mount="validateOnMount"
        :validate-on-submit="validateOnSubmit"
        :validate-on-value-update="validateOnValueUpdate">
    <slot />
  </Form>
</template>
<script setup lang="ts">
import type {IBaseTextInputProps} from "~/components/Base/interfaces/input";
import {yupResolver} from '@primevue/forms/resolvers/yup';
import {zodResolver} from '@primevue/forms/resolvers/zod';

interface Props extends IBaseTextInputProps{
  validateOnBlur?:boolean;
  validateOnMount?:boolean;
  validateOnSubmit?:boolean;
  validateOnValueUpdate?:boolean;
  resolver?:  typeof zodResolver;
}
const props = withDefaults(defineProps<Props>(),{
  validateOnMount:false,
  validateOnSubmit:true,
  validateOnValueUpdate:false,
  validateOnBlur:true,
});

const emit = defineEmits(["onFormSubmit"]);
// const initialValues = computed(() => {
//   props.formItem.forEach((item) => {
//     Object.assign(item.key,item.value)
//   })
// })


const onFormSubmit = ({valid,values}) => {
  if (valid) {
    emit("onFormSubmit", values);
  }
};
</script>


<style scoped lang="scss">

</style>