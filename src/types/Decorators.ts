export function ValidaDebito(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    const originalMethod = descriptor.value;

    descriptor.value = function (valorDoDebito: number) {
        if (valorDoDebito <= 0) {
            throw new Error("Valor deve ser maior do que zero!");
        }

        if (valorDoDebito > this.saldo) {
            throw new Error("Saldo insuficiente!");
        }

        return originalMethod.apply(this, [valorDoDebito])
    }

    return descriptor;

}

export function ValidaDeposito(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    const originalMethod = descriptor.value;
    descriptor.value = function (valorDeposito: number) {
        if (valorDeposito <= 0) {
            throw new Error("O valor depositado deve ser maior do que zero!")
        }

        return originalMethod.apply(this, [valorDeposito]);
    }

    return descriptor;
}