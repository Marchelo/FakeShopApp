// User dispatches actions → Reducers catch them → State updates → Components re-render with new data.

// A reducer function that manages the products state.
import { ActionTypes } from "../constants/action-types";

// take inital state and action
const initialState = {
  products: [],
};
// The reducer needs to update state properly when SET_PRODUCTS is dispatched
export const productReducer = (state = initialState, {type, payload}) => {
    switch (type) {
        case ActionTypes.SET_PRODUCTS:
            return {...state, products: payload};
        default:
            return state;
    }
}

export const selectedProductReducer = (state = {}, {type, payload}) => {
    switch (type) {
        case ActionTypes.SELECTED_PRODUCT:
            return {...state, ...payload};
        case ActionTypes.REMOVE_SELECTED_PRODUCT:
            return {};
        default:
            return state;
    };
};