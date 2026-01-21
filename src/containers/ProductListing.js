import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import ProductComponent from "./ProductComponent";
import { useEffect } from "react";
import { setProducts } from "../redux/actions/productActions";

const ProductListing = () => {
    // fetch products from redux store and display
    const products = useSelector((state) => state);
    const dispatch = useDispatch();

    // receive data from fake store api 
    const fetchProducts = async () => { 
        const response = await axios
        .get("https://fakestoreapi.com/products")
        .catch((err) => {
            console.log("Err: ", err);
        });

        // now we need to dispatch the data to redux store, productActions - setProducts
        dispatch(setProducts(response.data)); // go into action and return action object - type+payload
        // and now that object will be taken by reducer to update the state
    }; 

    useEffect(() => {
        fetchProducts();
    }, []);

    console.log("Products: " + products);

    return (
        <div className="ui grid container">
            <ProductComponent />
        </div>
    );
};

export default ProductListing;
