<template>
  <div class="m-2 ">
    <Card class="deposit-card-container m-4">
      <template #content>
        <div class="bg-card">
          <div class="deposit-card-content">
            <div class="">
              <span>{{ item.depositNumber }}</span>
            </div>
            <!--            <div class="pt-5">-->
            <!--              <span>{{item.depositTitle}}</span>-->
            <!--            </div>-->
            <div class="pt-5 d-flex flex-column align-items-center">
              <span>موجودی  </span>
              <span> {{ item.balance.toLocaleString() }} </span>
            </div>
          </div>
        </div>

      </template>
    </Card>
  </div>

</template>
<script setup lang="ts">
import type {DepositDto} from "~/core/depositDto";

interface Props {
  item: DepositDto
}

const props = defineProps<Props>();
const detailVisible = ref<boolean>(false);
const selectedDepositNumber = ref<string>('');
const ibanNumber = ref<string>('');
</script>

<style scoped>
.deposit-card-container {
  height: 150px;
  background-color: rgba(70, 6, 122, 0.79);
  color: white;
}

</style>