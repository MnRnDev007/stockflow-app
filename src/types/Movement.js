export type Movement = {
    id: number;
    productId: number;
    type: 'entrada' | 'saida';
    quantity: number;
    date: string;
};