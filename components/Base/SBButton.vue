<template>
  <Button v-bind="props" size="">
    <template #icon>
      <slot name="icon"></slot>
    </template>
  </Button>
</template>
<script setup lang="ts">
import type {IBaseInputProps} from "~/components/Base/interfaces/input";

interface Props {
  type?: 'button' | 'submit' | 'reset',
  loading?: boolean,
  loadingIcon?: string,
  variant?: 'outlined' | 'text' | 'link',
  severity?: "success" | "danger" | "info" | "secondary" | "warn" | "contrast",
  outlined?: boolean,
  icon?: string,
  raised?: boolean,
  ariaLabel?: string,
  size?: 'small' | 'medium' | 'large',
}

const props = withDefaults(defineProps<Props>(), {
  type: 'button',
  loading: false
})
</script>


<style scoped lang="scss">

</style>