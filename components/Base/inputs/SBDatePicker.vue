<template>
<!--  <div class="">-->
<!--    <TextInput v-model="model"  append-inner-icon="mdi-calendar" readonly @click="show = true"/>-->
<!--    <Teleport to="body">-->
<!--      <DatePicker v-model="model"  :show="show"  @close="show = false" editable class="date"/>-->
<!--    </Teleport>-->
<!--  </div>-->
</template>

<script setup lang="ts">
// import DatePicker from 'vue3-persian-datetime-picker';

// data
const show = ref(false)

// props
// interface Props extends IBaseTextInputProps {
//   settings?: {
//     max?: string
//     min?: string
//     displayFormat?: string
//     type?: "date" | "time" | "datetime"
//     locale?:  "fa" | "en" | "fa,en" | "en,fa"
//   }
// }
// const props =  defineProps<Props>()
const model = defineModel<string>()


</script>

<style setup lang="scss">

.date .vpd-input-group {
  display: none !important;
}
</style>