import { commonAPI } from "./commonAPI";

const SERVER_URL = "http://localhost:3000";

// Shoes Catalog CRUD
export const getAllShoesAPI = () => commonAPI("GET", `${SERVER_URL}/shoes`, "");
export const getSingleShoeAPI = (id) => commonAPI("GET", `${SERVER_URL}/shoes/${id}`, "");
export const addShoeAPI = (shoeData) => commonAPI("POST", `${SERVER_URL}/shoes`, shoeData);
export const updateShoeAPI = (id, shoeData) => commonAPI("PUT", `${SERVER_URL}/shoes/${id}`, shoeData);
export const deleteShoeAPI = (id) => commonAPI("DELETE", `${SERVER_URL}/shoes/${id}`, {});

// Cart APIs
export const getCartAPI = () => commonAPI("GET", `${SERVER_URL}/cart`, "");
export const addToCartAPI = (item) => commonAPI("POST", `${SERVER_URL}/cart`, item);
export const updateCartQtyAPI = (id, updatedItem) => commonAPI("PUT", `${SERVER_URL}/cart/${id}`, updatedItem);
export const removeFromCartAPI = (id) => commonAPI("DELETE", `${SERVER_URL}/cart/${id}`, {});

// Wishlist APIs
export const getWishlistAPI = () => commonAPI("GET", `${SERVER_URL}/wishlist`, "");
export const addToWishlistAPI = (item) => commonAPI("POST", `${SERVER_URL}/wishlist`, item);
export const removeFromWishlistAPI = (id) => commonAPI("DELETE", `${SERVER_URL}/wishlist/${id}`, {});

// Orders API
export const placeOrderAPI = (orderData) => commonAPI("POST", `${SERVER_URL}/orders`, orderData);