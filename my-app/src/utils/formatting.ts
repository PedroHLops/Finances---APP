export const formatCurrency = (value: number): string =>
    value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const getCurrentMonth = (): string =>
    new Date().toLocaleString("pt-BR", { month: "long" });

export const formatDate = (dateString: string): string =>
    new Date(dateString).toLocaleDateString("pt-BR");