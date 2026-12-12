import { Heart, Eye, ShoppingCart, IndianRupee } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import API from "./API/API";
import addToCart from "../data/AddtoCartData";

export default function FeaturedProducts() {

    // ---------------- STATES ----------------
    const [products, setProducts] = useState([]);
    const [wishlist, setWishlist] = useState([]);

    const [SearchParams] = useSearchParams();
    const search = SearchParams.get("search");


    // ---------------- FETCH PRODUCTS ----------------
    const fetchProducts = async () => {

        const res = await API.get(`/api/products?search=${search || ""}`);

        setProducts(res.data.data);

        console.log(res);
    };

    useEffect(() => {
        fetchProducts();
    }, [search]);


    // ---------------- FETCH WISHLIST ----------------
    const fetchWishlist = async () => {

        try {
            const res = await API.get("/api/wishlist");

            setWishlist(
                res.data.data.map((item) => item._id)
            );

        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchWishlist();
    }, []);


    // ---------------- TOGGLE WISHLIST ----------------
    const toggleWishlist = async (id) => {

        const isWishlisted = wishlist.includes(id);

        // Heart ko turant update karo
        setWishlist((prev) =>
            isWishlisted
                ? prev.filter((item) => item !== id)
                : [...prev, id]
        );

        try {

            await API.post(`/api/wishlist/${id}`);

        } catch (error) {

            // Error aane par purani state wapas
            setWishlist((prev) =>
                isWishlisted
                    ? [...prev, id]
                    : prev.filter((item) => item !== id)
            );

            console.log(error.response?.data || error.message);
        }
    };


    // ---------------- RETURN UI ----------------
    return (

        <section className="bg-slate-50 py-20">

            <div className="max-w-7xl mx-auto px-4">

                {/* Heading */}
                <div className="text-center mb-12">

                    <h2 className="text-4xl font-bold">
                        Featured Products
                    </h2>

                    <p className="text-gray-500 mt-3">
                        Handpicked products just for you
                    </p>

                </div>


                {/* No Products Found */}
                {products?.length === 0 && (
                    <p className="col-span-full text-center text-gray-500">
                        No Products Founds
                    </p>
                )}


                {/* Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

                    {products.map((product) => (

                        <div
                            key={product._id}
                            className="group bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition duration-300"
                        >

                            {/* ---------------- PRODUCT IMAGE ---------------- */}
                            <div className="relative overflow-hidden h-56 sm:h-60 bg-white flex items-center justify-center p-3">

                                <Link
                                    to={`/product/${product._id}`}
                                    className="w-full h-full flex items-center justify-center"
                                >
                                    <img
                                        src={`${API.defaults.baseURL}uploadimage/${product?.images?.[0]}`}
                                        alt={product.name}
                                        className="max-w-full max-h-full w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-105"
                                    />
                                </Link>


                                {/* Wishlist Heart */}
                                <button
                                    onClick={() => toggleWishlist(product._id)}
                                    className="absolute top-3 right-3 bg-white border border-gray-100 rounded-full p-2 shadow-sm hover:bg-gray-50 z-10"
                                >
                                    <Heart
                                        size={19}
                                        className={
                                            wishlist.includes(product._id)
                                                ? "fill-red-500 text-red-500"
                                                : "text-gray-600"
                                        }
                                    />
                                </button>


                                {/* View Product */}
                                <Link
                                    to={`/product/${product._id}`}
                                    className="absolute top-3 right-14 bg-white border border-gray-100 rounded-full p-2 shadow-sm hover:bg-gray-50 z-10"
                                >
                                    <Eye size={19} className="text-gray-600" />
                                </Link>


                                {/* Hover Add to Cart */}
                                <div className="
                                    absolute
                                    bottom-0
                                    left-0
                                    right-0
                                    translate-y-full
                                    group-hover:translate-y-0
                                    transition-transform
                                    duration-300
                                ">

                                    <button
                                        onClick={() => addToCart(product._id)}
                                        className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold py-3 flex items-center justify-center gap-2 text-sm"
                                    >
                                        <ShoppingCart size={18} />
                                        Add to Cart
                                    </button>

                                </div>

                            </div>


                            {/* ---------------- PRODUCT DETAILS ---------------- */}
                            <div className="px-4 pb-4 pt-2 border-t border-gray-100">

                                {/* Product Name */}
                                <Link to={`/product/${product._id}`}>

                                    <h3 className="text-sm font-medium text-gray-800 line-clamp-2 min-h-10 hover:text-blue-600">
                                        {product.name}
                                    </h3>

                                </Link>


                                {/* Product Price */}
                                <div className="flex items-center gap-2 mt-2 flex-wrap">

                                    <span className="text-lg font-bold text-gray-900 flex items-center">
                                        <IndianRupee size={15} />
                                        {product.price}
                                    </span>

                                    <span className="text-sm text-gray-400 line-through flex items-center">
                                        <IndianRupee size={12} />
                                        {product.oldPrice}
                                    </span>

                                </div>


                                {/* Product Rating */}
                                <div className="text-yellow-400 text-sm mt-1">
                                    ⭐⭐⭐⭐⭐
                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </section>
    );
}
