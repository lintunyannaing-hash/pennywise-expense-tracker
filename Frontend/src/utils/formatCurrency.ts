const formatCurrency = (amount: number): string => {
    return Number(amount).toLocaleString("en-US");
};

export {formatCurrency};