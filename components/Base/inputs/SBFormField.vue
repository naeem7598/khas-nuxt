<template>
  <div class="mb-4">
    <FormField v-slot="$field"
               :name="name"
               :resolver="resolver"
               :initialValue="initialValue"
               class="flex flex-col gap-1"
               :validate-on-blur="validateOnBlur"
               :validate-on-mount="validateOnMount"
               :validate-on-submit="validateOnSubmit"
               :validate-on-value-update="validateOnValueUpdate">
      <slot/>
      <Message class="mt-4" v-if="$field.invalid" severity="error">{{ $field.error.message }}</Message>
    </FormField>
  </div>
</template>

<script setup lang="ts">
import type {IBaseTextInputProps} from "~/components/Base/interfaces/input";
import {zodResolver} from "@primevue/forms/resolvers/zod";
import {z} from "zod";

interface Props extends IBaseTextInputProps {
  validateOnBlur?: boolean;
  validateOnMount?: boolean;
  validateOnSubmit?: boolean;
  validateOnValueUpdate?: boolean;
  resolver?: typeof zodResolver;
  required: boolean;
  messageError?: string;
  initialValue: string | number | null | boolean;
}

const props = withDefaults(defineProps<Props>(), {
  validateOnMount: false,
  validateOnSubmit: true,
  validateOnValueUpdate: false,
  validateOnBlur: true,
  required: true,
  minlength: 1
});

const messageError = computed(() => {
  if (+props.minlength > 1) {
    return ` ${props.label} می بایست حداق  ${props.minlength} رقم باشد. `;
  } else {
    return `اجباری می باشد.${props.label}`;
  }
});

const requiredResolver = zodResolver(z.string().min(+props.minlength, {message: messageError.value}));

const resolver = computed(() => {
  if (props.required) {
    return requiredResolver;
  } else
   return  props.resolver;
});

</script>


<style scoped lang="scss">

</style>