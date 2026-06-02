// import mongoose from "mongoose";

// const productVariantSchema = new mongoose.Schema(
//   {
//     variantIds: [
//       {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "Variant",
//         required: [true, "variant id is required"],
//       },
//     ],
//     productId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Product",
//       required: [true, "Product id is required"],
//     },
//     quantity: {
//       type: Number,
//       required: [true, "quantity is Required"],
//       min: [0, "minimum 0"],
//     },
//     price: {
//       type: Number,
//       min: [0, "minimum price 0"],
//       required: [true, "price is Required"],
//     },
//     discountPercent: {
//       type: Number,
//       default: 0,
//       min: [0, "minimum discount percent 0"],
//       max: [100, "maximum discount percent 100"],
//     },
//     priceAfterDiscount: {
//       type: Number,
//       min: [0, "minimum price 0"],
//       validate: {
//         validator: function (item) {
//           return item <= this.price;
//         },
//         message: "price must be greater than price after discount",
//       },
//     },
//     boughtCount: {
//       type: Number,
//       default: 0,
//       min: [0, "minimum bought count 0"],
//     },
//     sku: {
//       type: String,
//       unique: true,
//       sparse: true, // اگر null باشد مشکلی ندارد
//     },
//   },
//   { timestamps: true }
// );

// // محاسبه خودکار priceAfterDiscount
// productVariantSchema.pre("save", function (next) {
//   if (this.isModified("price") || this.isModified("discountPercent")) {
//     this.priceAfterDiscount = +(this.price * (1 - this.discountPercent / 100)).toFixed(2);
//   }
//   next();
// });

// // برای updateOne
// productVariantSchema.pre("updateOne", function (next) {
//   const update = this.getUpdate();
//   if (update.price !== undefined || update.discountPercent !== undefined) {
//     const price = update.price || 0;
//     const discount = update.discountPercent || 0;
//     update.priceAfterDiscount = +(price * (1 - discount / 100)).toFixed(2);
//   }
//   next();
// });

// // برای findOneAndUpdate
// productVariantSchema.pre("findOneAndUpdate", async function (next) {
//   const update = this.getUpdate();
//   const currentDoc = await this.model.findOne(this.getQuery());

//   const price = update.price !== undefined ? update.price : currentDoc?.price || 0;
//   const discount = update.discountPercent !== undefined ? update.discountPercent : currentDoc?.discountPercent || 0;

//   update.priceAfterDiscount = +(price * (1 - discount / 100)).toFixed(2);
//   next();
// });

// const ProductVariant = mongoose.model(
//   "ProductVariant",
//   productVariantSchema,
//   "productvariants"
// );

// export default ProductVariant;


import mongoose from "mongoose";

const productVariantSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true
  },
  variantIds: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Variant"
  }],
  quantity: Number,
  price: Number,
  discountPercent: Number,
  priceAfterDiscount: Number,
  boughtCount: Number,
  sku: String
});

const ProductVariant = mongoose.model("ProductVariant", productVariantSchema);
export default ProductVariant;