
const cartItemSchema = new mongoose.Schema(
  {
    // Keep subdocument _id so items can be updated/removed individually
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
      default: 1,
    },
    price: {
      type: Number, // Snapshot of product price at the time item added
      required: true,
    },
    total: {
      type: Number, // quantity * price
      required: true,
    },
  }
);

const cartSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    items: {
      type: [cartItemSchema],
      default: [],
    },
    subtotal: {
      type: Number,
      required: true,
      default: 0,
    },
    discount: {
      type: Number,
      default: 0,
    },
    tax: {
      type: Number,
      default: 0,
    },
    total: {
      type: Number,
      required: true,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true, // false once order is placed
    },
  },
  { timestamps: true }
);

// Recalculate totals before saving to keep consistency
cartSchema.pre('save', function (next) {
  if (!this.items || this.items.length === 0) {
    this.subtotal = 0;
  } else {
    this.subtotal = this.items.reduce((sum, it) => {
      // ensure item.total is consistent with quantity * price
      it.total = Number((it.quantity * it.price) || 0);
      return sum + it.total;
    }, 0);
  }

  const afterDiscount = Math.max(0, this.subtotal - (this.discount || 0));
  const taxAmount = this.tax || 0;
  this.total = Number((afterDiscount + taxAmount).toFixed(2));

  next();
});

// Ensure only one active cart per user
cartSchema.index({ userId: 1 }, { unique: true, partialFilterExpression: { isActive: true } });

module.exports = mongoose.model("Cart", cartSchema);
