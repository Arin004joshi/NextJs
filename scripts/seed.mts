import dbConnect from '../lib/db.ts'; 
import Product from '../models/Product.ts'; 
import { mockProducts } from '../data/mock-products.ts'

async function seedDatabase() {
    console.log('Starting database seeding...');
    try {
        await dbConnect();

        await Product.deleteMany({});
        console.log('Existing products cleared.');

        await Product.insertMany(mockProducts);
        console.log(`Successfully inserted ${mockProducts.length} products!`);

    } catch (error) {
        console.error('Database seeding failed:', error);
    } finally {
        process.exit(0);
    }
}

seedDatabase();