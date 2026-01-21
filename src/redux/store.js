// User dispatches actions → Reducers catch them → State updates → Components re-render with new data.

import { createStore } from "redux";
import reducers from "./reducers/index";

const store = createStore(
    reducers, 
    {}, 
    window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()    
);

export default store;