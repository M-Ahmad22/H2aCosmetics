import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./auth-slice";

// Shopping slices
import shopProductsSlice from "./shop/product-slice";
import shopReviewSlice from "./shop/review-slice";
import shoppingCartSlice from "./shop/cart-slice";
import shopAddressSlice from "./shop/address-slice";
import shoppingOrderSlice from "./shop/order-slice";
import searchSlice from "./shop/search-slice";

// Common slice
import commonFeatureSlice from "./common-slice";

export default configureStore({
  reducer: {
    auth: authReducer,
    shopProducts: shopProductsSlice,
    shopReview: shopReviewSlice,
    shopCart: shoppingCartSlice,
    shopAddress: shopAddressSlice,
    shopOrder: shoppingOrderSlice,
    shopSearch: searchSlice,
    commonFeature: commonFeatureSlice,
  },
});
