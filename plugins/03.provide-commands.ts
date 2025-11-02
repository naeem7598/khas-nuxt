import getDepositCommands from "~/plugins/provide/commands/deposit";
import getLoanCommands from "~/plugins/provide/commands/loan";
import getCardCommands from "~/plugins/provide/commands/card";

export default defineNuxtPlugin((nuxtApp) => {
    const depositCommands = getDepositCommands();
    const loanCommands = getLoanCommands();
    const cardCommands = getCardCommands();

    const instances = {
        ...depositCommands,
        ...loanCommands,
        ...cardCommands
    }
    for (const [key, value] of Object.entries(instances)) {
        nuxtApp.vueApp.provide(key, value);
    }
})