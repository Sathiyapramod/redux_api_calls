import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import myAPI from "../../api/main";

const initialState = {
  products: [],
  isLoading: false, //true or false , to handle the status of API call whether it is completed or not
  error: null, // to handle the API Error Response
};

export const getAllProducts = createAsyncThunk("api/products", async () => {
  try {
    //   handle the API call for get All Products
    const res = await myAPI.getAllProducts();
    const result = await res.json();
    return result;
  } catch (err) {
    console.log("error", err);
    return err;
  }
});

const productSlice = createSlice({
  name: "pages/products",
  initialState: initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getAllProducts.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(getAllProducts.rejected, (state, action) => {
      state.error = action.payload;
      state.isLoading = false;
    });
    builder.addCase(getAllProducts.fulfilled, (state, action) => {
      state.products = action.payload;
      state.error = null;
      state.isLoading = false;
    });
  },
});

export default productSlice.reducer;
