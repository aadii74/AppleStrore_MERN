const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    sku: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    name: {
      type: String,
      required: true,
      trim: true
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    image: {
      type: String,
      required: true
    },
    category: {
      type: String,
      required: true,
      enum: ['iphone', 'mac', 'ipad', 'watch']
    },
    specs: [
      {
        label: { type: String, required: true },
        value: { type: String, required: true }
      }
    ],
    inCategory: {
      type: Boolean,
      default: false
    },
    inStock: {
      type: Boolean,
      default: true
    },
    featuredType: {
      type: String,
      default: null
    },
    order: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

productSchema.index({ category: 1, inCategory: 1, order: 1 });
productSchema.index({ featuredType: 1, order: 1 });

module.exports = mongoose.model('Product', productSchema);
