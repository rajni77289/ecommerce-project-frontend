// import { use, useEffect, useState } from "react";
// import {
//     Heart,
//     Star,
//     ShoppingCart,
//     Truck,
//     ShieldCheck,
//     RotateCcw,
// } from "lucide-react";
// import Layout from "../layout/Layout";
// import { data, useNavigate, useParams } from "react-router-dom";
// import API from "../components/API/API";
// import addToCart from "../data/AddtoCartData";
// import handlePayment from "../data/RazorpaySinglepro";

// export default function ProductDetails() {

//     const { id } = useParams();
//     console.log(id);

//     const naviget = useNavigate();

//     const [product, setProduct] = useState(null);
//     console.log(product);

//     const [relatedProducts, setRelatedProducts] = useState([]);
//     console.log(relatedProducts);
//     // getsinglproduct and productdetails:-----

//     const getSingleProduct = async () => {
//         // setProduct(null)
//         const res = await API.post(`/api/products/getsinglproduct/${id}`);
//         console.log(res);

//         //  console.log("ID:", id);
//     // console.log("New Product:", res.data.data[0]);

//         setProduct(res.data.data[0]);
//     }

//     useEffect(() => {
//         getSingleProduct();
//     }, [id])

//     // const [selectedImage, setSelectedImage] = useState(
//     //     product?.images[0]
//     // );
//     const [selectedImage, setSelectedImage] = useState("");

//     const [quantity, setQuantity] = useState(1);

//     useEffect(() => {
//         if (product) {
//             API.get(`/api/products/related/${product.category}/${product._id}`)
//                 .then(res => {
//                     console.log("Related API:", res.data);
//                     setRelatedProducts(res.data.data);

//                 })
//                 .catch(err => console.log(err));
//         }
//     }, [product]);

//     useEffect(() => {
//     if (product) {
//         setSelectedImage(product.images[0]);
//     }
// }, [product]);
//     return (
//         <Layout>
//             <div className="bg-slate-50 min-h-screen">

//                 {/* Container */}
//                 <div className="max-w-7xl mx-auto px-4 py-10">

//                     {/* Product Section */}
//                     <div className="grid lg:grid-cols-2 gap-12">

//                         {/* Images */}
//                         <div>

//                             {/* Main Image */}
//                             <div className="bg-white rounded-3xl overflow-hidden shadow-lg">
//                                 <img
//                                     src={`http://localhost:5000/uploadimage/${product?.images[0] || ""}`}
//                                     alt={product?.name}
//                                     className="
//                   w-full
//                   h-[500px]
//                   object-cover
//                   hover:scale-105
//                   transition-transform
//                   duration-500
//                 "
//                                 />
//                             </div>

//                             {/* Thumbnails */}
//                             <div className="grid grid-cols-4 gap-4 mt-4">

//                                 {product?.images.map((img, index) => (
//                                     <button
//                                         key={index}
//                                         onClick={() =>
//                                             setSelectedImage(img)
//                                         }
//                                         className={`
//                     rounded-2xl
//                     overflow-hidden
//                     border-2
//                     ${selectedImage === img
//                                                 ? "border-indigo-600"
//                                                 : "border-transparent"
//                                             }
//                   `}
//                                     >
//                                         <img
//                                             src={`http://localhost:5000/uploadimage/${img || ""}`}
//                                             alt=""
//                                             className="h-24 w-full object-cover"
//                                         />
//                                     </button>
//                                 ))}

//                             </div>

//                         </div>

//                         {/* Product Info */}
//                         <div>

//                             <span className="
//               bg-green-100
//               text-green-700
//               px-4
//               py-2
//               rounded-full
//               text-sm
//             ">
//                                 In Stock
//                             </span>

//                             <h1 className="
//               text-4xl
//               font-bold
//               mt-5
//             ">
//                                 {product?.name}
//                             </h1>

//                             {/* Rating */}
//                             <div className="flex items-center gap-3 mt-4">

//                                 <div className="flex text-yellow-400">
//                                     <Star className="fill-yellow-400" />
//                                     <Star className="fill-yellow-400" />
//                                     <Star className="fill-yellow-400" />
//                                     <Star className="fill-yellow-400" />
//                                     <Star className="fill-yellow-400" />
//                                 </div>

//                                 <span>
//                                     {product?.rating}
//                                 </span>

//                                 <span className="text-gray-500">
//                                     ({product?.reviews} Reviews)
//                                 </span>

//                             </div>

//                             {/* Price */}
//                             <div className="flex items-center gap-4 mt-6">

//                                 <span className="
//                 text-4xl
//                 font-bold
//                 text-indigo-600
//               ">
//                                     ${product?.price}
//                                 </span>

//                                 <span className="
//                 text-xl
//                 line-through
//                 text-gray-400
//               ">
//                                     ${product?.oldPrice}
//                                 </span>

//                                 <span className="
//                 bg-red-100
//                 text-red-600
//                 px-3
//                 py-1
//                 rounded-full
//               ">
//                                     20% OFF
//                                 </span>

//                             </div>

//                             {/* Description */}
//                             <p className="
//               mt-6
//               text-gray-600
//               leading-relaxed
//             ">
//                                 {product?.description}
//                             </p>

//                             {/* Quantity */}
//                             <div className="mt-8">

//                                 <h3 className="font-semibold mb-3">
//                                     Quantity
//                                 </h3>

//                                 <div className="
//                 flex
//                 items-center
//                 gap-4
//               ">
//                                     <button
//                                         onClick={() =>
//                                             quantity > 1 &&
//                                             setQuantity(quantity - 1)
//                                         }
//                                         className="
//                     w-10
//                     h-10
//                     bg-white
//                     rounded-lg
//                     shadow
//                   "
//                                     >
//                                         -
//                                     </button>

//                                     <span className="text-xl">
//                                         {quantity}
//                                     </span>

//                                     <button
//                                         onClick={() =>
//                                             setQuantity(quantity + 1)
//                                         }
//                                         className="
//                     w-10
//                     h-10
//                     bg-white
//                     rounded-lg
//                     shadow
//                   "
//                                     >
//                                         +
//                                     </button>
//                                 </div>

//                             </div>

//                             {/* Buttons */}
//                             <div className="
//               flex
//               flex-col
//               sm:flex-row
//               gap-4
//               mt-10
//             ">

//                                 <button
//                                 onClick={()=>addToCart(product?._id)}
//                                     className="
//                   flex-1
//                   bg-indigo-600
//                   hover:bg-indigo-700
//                   text-white
//                   py-4
//                   rounded-2xl
//                   flex
//                   justify-center
//                   items-center
//                   gap-2
//                   font-semibold
//                 "
//                                 >
//                                     <ShoppingCart />
//                                     Add To Cart
//                                 </button>

//                                 <button
//                                 onClick={()=>handlePayment([{...product,quantity:1}])}
//                                     className="
//                   flex-1
//                   bg-black
//                   hover:bg-gray-900
//                   text-white
//                   py-4
//                   rounded-2xl
//                   font-semibold
//                 "
//                                 >
//                                     Buy Now
//                                 </button>

//                                 <button
//                                     className="
//                   w-full
//                   sm:w-auto
//                   px-5
//                   bg-white
//                   rounded-2xl
//                   shadow
//                 "
//                                 >
//                                     <Heart />
//                                 </button>

//                             </div>

//                             {/* Features */}
//                             <div className="
//               grid
//               sm:grid-cols-3
//               gap-5
//               mt-12
//             ">

//                                 <div className="
//                 bg-white
//                 p-5
//                 rounded-2xl
//                 text-center
//                 shadow
//               ">
//                                     <Truck className="mx-auto mb-2" />
//                                     Free Shipping
//                                 </div>

//                                 <div className="
//                 bg-white
//                 p-5
//                 rounded-2xl
//                 text-center
//                 shadow
//               ">
//                                     <ShieldCheck className="mx-auto mb-2" />
//                                     Secure Payment
//                                 </div>

//                                 <div className="
//                 bg-white
//                 p-5
//                 rounded-2xl
//                 text-center
//                 shadow
//               ">
//                                     <RotateCcw className="mx-auto mb-2" />
//                                     Easy Return
//                                 </div>

//                             </div>

//                         </div>

//                     </div>

//                     {/* Description Tabs */}
//                     <div className="
//           mt-20
//           bg-white
//           rounded-3xl
//           p-8
//           shadow
//         ">
//                         <h2 className="
//             text-2xl
//             font-bold
//             mb-5
//           ">
//                             Product Details
//                         </h2>

//                         <p className="text-gray-600">
//                             The Apple Watch Series 9 features a
//                             brighter display, advanced health
//                             monitoring, workout tracking, GPS,
//                             and seamless connectivity with your
//                             iPhone.
//                         </p>
//                     </div>

//                     {/* Related Products */}
//                     <section className="mt-20">

//                         <h2 className="
//             text-3xl
//             font-bold
//             mb-8
//           ">
//                             Related Products
//                         </h2>

//                         <div className="
//             grid
//             grid-cols-1
//             sm:grid-cols-2
//             lg:grid-cols-4
//             gap-6
//           ">

//                             {relatedProducts?.map((item) => (
//                                 <div
//                                     key={item?._id}
//                                     onClick={()=>naviget(`/product/${item?._id}`)}
//                                     className="
//                   bg-white
//                   rounded-3xl
//                   overflow-hidden
//                   shadow
//                   hover:shadow-xl
//                   transition
//                 "
//                                 >
//                                     <img
//                                         src={`http://localhost:5000/uploadimage/${item?.images[0]}`}
//                                         alt={item.name}

//                                         className="
//                     h-60
//                     w-full
//                     object-cover
//                   "
//                                     />

//                                     <div className="p-4">
//                                         <h3 className="font-semibold">
//                                             {item?.name}
//                                         </h3>

//                                         <p className="
//                     text-indigo-600
//                     font-bold
//                     mt-2
//                   ">
//                                             {item?.price}
//                                         </p>
//                                     </div>
//                                 </div>
//                             ))}

//                         </div>

//                     </section>

//                 </div>
//             </div>
//         </Layout>

//     );
// }








import { useEffect, useState } from "react";
import {
    Heart,
    Star,
    ShoppingCart,
    Truck,
    ShieldCheck,
    RotateCcw,
    Eye,
} from "lucide-react";
import Layout from "../layout/Layout";
import { useNavigate, useParams } from "react-router-dom";
import API from "../components/API/API";
import addToCart from "../data/AddtoCartData";
import handlePayment from "../data/RazorpaySinglepro";

export default function ProductDetails() {
    const { id } = useParams();
    const naviget = useNavigate();

    const [product, setProduct] = useState(null);
    const [relatedProducts, setRelatedProducts] = useState([]);
    const [selectedImage, setSelectedImage] = useState("");
    const [quantity, setQuantity] = useState(1);
    const [wishlist, setWishlist] = useState([]);

    // Get Single Product
    const getSingleProduct = async () => {
        const res = await API.post(`/api/products/getsinglproduct/${id}`);
        setProduct(res.data.data[0]);
    };

    useEffect(() => {
        getSingleProduct();
    }, [id]);

    // Fetch Wishlist
    useEffect(() => {
        API.get("/api/wishlist")
            .then(res => setWishlist(res.data.data.map(item => item._id)))
            .catch(error => console.log(error));
    }, []);

    // Toggle Wishlist
    const toggleWishlist = async (productId) => {
        const isWishlisted = wishlist.includes(productId);

        setWishlist(prev =>
            isWishlisted
                ? prev.filter(item => item !== productId)
                : [...prev, productId]
        );

        try {
            await API.post(`/api/wishlist/${productId}`);
        } catch (error) {
            setWishlist(prev =>
                isWishlisted
                    ? [...prev, productId]
                    : prev.filter(item => item !== productId)
            );
            console.log(error);
        }
    };

    // Related Products API
    useEffect(() => {
        if (product) {
            API.get(`/api/products/related/${product.category}/${product._id}`)
                .then(res => setRelatedProducts(res.data.data))
                .catch(err => console.log(err));
        }
    }, [product]);

    // Selected Image
    useEffect(() => {
        if (product) {
            setSelectedImage(product.images?.[0]);
        }
    }, [product]);

    if (!product) {
        return (
            <Layout>
                <div className="min-h-screen flex items-center justify-center">
                    Loading...
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="bg-slate-50 min-h-screen">
                <div className="max-w-6xl mx-auto px-4 py-2">

                    {/* Product Section */}
                    <div className="grid lg:grid-cols-2 gap-6">

                        {/* Product Images */}
                        <div>
                            <div className="bg-white rounded-2xl overflow-hidden">
                                <div className="h-[380px] sm:h-[420px] flex items-center justify-center p-5">
                                    <img
                                        src={`http://localhost:5000/uploadimage/${selectedImage || ""}`}
                                        alt={product?.name}
                                        className="max-w-full max-h-full object-contain transition-transform duration-300 hover:scale-105"
                                    />
                                </div>
                            </div>

                            {/* Thumbnails */}
                            <div className="grid grid-cols-4 gap-4 mt-4">
                                {product?.images?.map((img, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setSelectedImage(img)}
                                        className={`h-24 bg-white rounded-xl overflow-hidden border-2 ${
                                            selectedImage === img
                                                ? "border-indigo-600"
                                                : "border-gray-200"
                                        }`}
                                    >
                                        <img
                                            src={`http://localhost:5000/uploadimage/${img}`}
                                            alt=""
                                            className="w-full h-full object-contain p-2"
                                        />
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Product Information */}
                        <div className="py-3 space-y-4">

                            <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm">
                                In Stock
                            </span>

                            <h1 className="text-2xl sm:text-3xl font-bold mt-5">
                                {product?.name}
                            </h1>

                            {/* Rating */}
                            <div className="flex items-center gap-3 mt-4">
                                <div className="flex text-yellow-400">
                                    {[1, 2, 3, 4, 5].map(star => (
                                        <Star
                                            key={star}
                                            size={20}
                                            className="fill-yellow-400"
                                        />
                                    ))}
                                </div>
                                <span>{product?.rating}</span>
                                <span className="text-gray-500">
                                    ({product?.reviews} Reviews)
                                </span>
                            </div>

                            {/* Price */}
                            <div className="flex items-center gap-4 mt-6">
                                <span className="text-3xl font-bold text-indigo-600">
                                    ₹{product?.price}
                                </span>

                                <span className="text-xl line-through text-gray-400">
                                    ₹{product?.oldPrice}
                                </span>
                            </div>

                            {/* Description */}
                            <p className="text-gray-600 leading-relaxed mt-6">
                                {product?.description}
                            </p>

                            {/* Quantity */}
                            <div className="mt-8">
                                <h3 className="font-semibold mb-3">
                                    Quantity
                                </h3>

                                <div className="flex items-center gap-4">
                                    <button
                                        onClick={() =>
                                            quantity > 1 && setQuantity(quantity - 1)
                                        }
                                        className="w-10 h-10 bg-white rounded-lg shadow"
                                    >
                                        -
                                    </button>

                                    <span className="text-xl">{quantity}</span>

                                    <button
                                        onClick={() => setQuantity(quantity + 1)}
                                        className="w-10 h-10 bg-white rounded-lg shadow"
                                    >
                                        +
                                    </button>
                                </div>
                            </div>

                            {/* Buttons */}
                            <div className="flex flex-col sm:flex-row gap-3 mt-4">
                                <button
                                    onClick={() => addToCart(product?._id)}
                                    className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl flex justify-center items-center gap-2 font-semibold"
                                >
                                    <ShoppingCart size={20} />
                                    Add To Cart
                                </button>

                                <button
                                    onClick={() =>
                                        handlePayment([{ ...product, quantity: 1 }])
                                    }
                                    className="flex-1 bg-black hover:bg-gray-900 text-white py-3 rounded-xl font-semibold"
                                >
                                    Buy Now
                                </button>

                                <button
                                    onClick={() => toggleWishlist(product._id)}
                                    className="px-5 bg-white rounded-xl shadow"
                                >
                                    <Heart
                                        className={
                                            wishlist.includes(product._id)
                                                ? "fill-red-500 text-red-500"
                                                : "text-gray-600"
                                        }
                                    />
                                </button>
                            </div>

                            {/* Features */}
                            <div className="grid sm:grid-cols-3 gap-5 mt-12">
                                <div className="bg-white p-5 rounded-xl text-center">
                                    <Truck className="mx-auto mb-2" />
                                    Free Shipping
                                </div>

                                <div className="bg-white p-5 rounded-xl text-center">
                                    <ShieldCheck className="mx-auto mb-2" />
                                    Secure Payment
                                </div>

                                <div className="bg-white p-5 rounded-xl text-center">
                                    <RotateCcw className="mx-auto mb-2" />
                                    Easy Return
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Related Products */}
                    <section className="mt-16">
                        <h2 className="text-2xl font-bold mb-6">
                            Related Products
                        </h2>

                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
                            {relatedProducts?.map(item => (
                                <div
                                    key={item?._id}
                                    className="group bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition duration-300"
                                >
                                    {/* Product Image */}
                                    <div className="relative overflow-hidden h-56 sm:h-60 bg-white flex items-center justify-center p-3">

                                        <img
                                            src={`http://localhost:5000/uploadimage/${item?.images?.[0] || ""}`}
                                            alt={item?.name}
                                            className="max-w-full max-h-full w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-105"
                                        />

                                        {/* Wishlist Icon */}
                                        <button
                                            onClick={() => toggleWishlist(item._id)}
                                            className="absolute top-3 right-3 bg-white rounded-full p-2 shadow z-10"
                                        >
                                            <Heart
                                                size={20}
                                                className={
                                                    wishlist.includes(item._id)
                                                        ? "fill-red-500 text-red-500"
                                                        : "text-gray-600"
                                                }
                                            />
                                        </button>

                                        {/* View Product */}
                                        <button
                                            onClick={() =>
                                                naviget(`/product/${item?._id}`)
                                            }
                                            className="absolute top-3 left-3 bg-white p-2 rounded-full shadow opacity-0 group-hover:opacity-100 transition duration-300"
                                        >
                                            <Eye size={18} />
                                        </button>

                                        {/* Add To Cart */}
                                        <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                                            <button
                                                onClick={() => addToCart(item?._id)}
                                                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 flex items-center justify-center gap-2 text-sm"
                                            >
                                                <ShoppingCart size={18} />
                                                Add to Cart
                                            </button>
                                        </div>
                                    </div>

                                    {/* Product Information */}
                                    <div
                                        className="p-3 cursor-pointer"
                                        onClick={() => {
                                            window.location.href = `/product/${item?._id}`;
                                        }}
                                    >
                                        <h3 className="text-sm font-medium text-gray-800 line-clamp-2 min-h-10">
                                            {item?.name}
                                        </h3>

                                        <div className="flex items-center gap-2 mt-2">
                                            <p className="text-indigo-600 font-semibold">
                                                ₹{item?.price}
                                            </p>

                                            {item?.oldPrice && (
                                                <p className="text-gray-400 text-sm line-through">
                                                    ₹{item?.oldPrice}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                </div>
            </div>
        </Layout>
    );
}
