import { IProduct } from '../models/Product';

export const mockProducts: Partial<IProduct>[] = [
    {
        name: "Quantum Laptop Pro",
        slug: "quantum-laptop-pro",
        description: "High-performance laptop for development and gaming.",
        price: 1999.99,
        category: "electronics",
        inventory: 15,
    },
    {
        name: "Classic Cotton T-Shirt",
        slug: "classic-cotton-t-shirt",
        description: "A comfortable, everyday cotton t-shirt.",
        price: 19.99,
        category: "clothing",
        inventory: 50,
    },
    {
        name: "Epic Fantasy Novel Set",
        slug: "epic-fantasy-novel-set",
        description: "Ten volumes of high fantasy adventure.",
        price: 99.50,
        category: "books",
        inventory: 5, 
    },
    {
        name: "Smart Home Speaker",
        slug: "smart-home-speaker",
        description: "Voice-controlled speaker with premium sound.",
        price: 129.00,
        category: "electronics",
        inventory: 25,
    },
    {
        name: "Ergonomic Office Chair",
        slug: "ergonomic-office-chair",
        description: "Mesh back chair for all-day comfort.",
        price: 350.00,
        category: "home",
        inventory: 8, 
    },
];