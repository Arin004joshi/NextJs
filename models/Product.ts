import mongoose, { Document, Schema } from 'mongoose';

export interface IProduct extends Document {
    id: string; 
    name: string;
    slug: string;
    description: string;
    price: number;
    category: 'electronics' | 'clothing' | 'books' | 'home'; 
    inventory: number;
    lastUpdated: Date;
}

const ProductSchema: Schema = new Schema({
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, required: true },
    inventory: { type: Number, required: true, min: 0 },
    lastUpdated: { type: Date, default: Date.now },
}, {
    timestamps: true,
});

const Product = mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);

export default Product;