<template>
  <div class="m-2 h">
    <Card class="loan-card-container">
      <template #content>
        <div class="bg-card">
          <div class="loan-card-content">
            <div class="pt-5">
              <span>{{ item.loanNumber }}</span>
            </div>
            <div class="pt-5">
              <span>{{ item.status ? 'فعال' : 'غیر فعال' }}</span>
            </div>
            <div class="pt-5 d-flex justify-content-between">
              <div class="d-flex flex-column align-items-center">
                <div class="mb-2">مبلغ</div>
                <div>{{ item.amount.toLocaleString() }}</div>
              </div>
              <div class="d-flex flex-column align-items-center">
                <div class="mb-2">مانده</div>
                <div>{{ item.loanRemainder.toLocaleString() }}</div>
              </div>
            </div>
          </div>
        </div>

      </template>
    </Card>
  </div>
</template>
<script setup lang="ts">
import type {IVLoan} from "~/core/application/viewModels/loans/IVLoan";

interface Props {
  item: IVLoan
}

const props = defineProps<Props>();
const detailVisible = ref<boolean>(false);
const selectedDepositNumber = ref<string>('');
const ibanNumber = ref<string>('');
</script>


<style scoped lang="scss">

</style>