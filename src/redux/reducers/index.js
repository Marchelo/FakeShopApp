// User dispatches actions → Reducers catch them → State updates → Components re-render with new data.

// index.js combines all reducers into a single root reducer
// This root reducer is what you'll pass to your Redux store.
import { combineReducers } from "redux";
import { productReducer, selectedProductReducer } from "./productReducer";

const reducers = combineReducers({
  allProducts: productReducer,
  product: selectedProductReducer,
});

export default reducers;
