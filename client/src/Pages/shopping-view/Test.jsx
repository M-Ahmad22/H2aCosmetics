{
  /* Customer Reviews */
}


{
  /* Exclusive Products */
}


{
  /* Trust Badges */
}
<motion.section
  ref={trustRef}
  initial={{ opacity: 0, y: 50 }}
  animate={{ opacity: trustInView ? 1 : 0, y: trustInView ? 0 : 50 }}
  transition={{ duration: 0.8 }}
  className="py-12 bg-white shadow-lg"
>
  <div className="container mx-auto px-4">
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
      {trustBadges.map((badge, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: trustInView ? 1 : 0,
            scale: trustInView ? 1 : 0.8,
          }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
          className="flex flex-col items-center text-center group cursor-pointer"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center mb-4 transform transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl">
            <badge.icon className="w-8 h-8 text-white" />
          </div>
          <h3 className="font-bold text-lg mb-1">{badge.title}</h3>
          <p className="text-sm text-gray-600">{badge.description}</p>
        </motion.div>
      ))}
    </div>
  </div>
</motion.section>;



    <div className="flex flex-col min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50">
      {/* Hero Slider */}
      <motion.div
        ref={heroRef}
        initial={{ opacity: 0 }}
        animate={{ opacity: heroInView ? 1 : 0 }}
        transition={{ duration: 1 }}
        className="relative w-full h-[700px] overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/40 to-pink-900/40 z-10" />
        {featureImageList?.map((slide: any, index: number) => (
          <motion.img
            key={index}
            src={slide.image}
            initial={{ scale: 1.1 }}
            animate={{
              opacity: index === currentSlide ? 1 : 0,
              scale: index === currentSlide ? 1 : 1.1,
            }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute top-0 left-0 w-full h-full object-cover"
            alt="Hero Slide"
          />
        ))}

        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-white px-4">
          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: heroInView ? 0 : 50, opacity: heroInView ? 1 : 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-6xl md:text-8xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-pink-200 via-purple-200 to-indigo-200"
          >
            H2A Beauty
          </motion.h1>
          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: heroInView ? 0 : 50, opacity: heroInView ? 1 : 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-xl md:text-3xl mb-8 text-center max-w-2xl font-light"
          >
            Elevate Your Beauty with Luxury Cosmetics & Fragrances
          </motion.p>
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: heroInView ? 0 : 50, opacity: heroInView ? 1 : 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            <Button
              onClick={() => navigate("/shop/listing")}
              className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-12 py-6 text-lg rounded-full shadow-2xl transform transition-all duration-300 hover:scale-110"
            >
              Shop Now
            </Button>
          </motion.div>
        </div>

        <Button
          variant="outline"
          size="icon"
          onClick={() =>
            setCurrentSlide(
              (prev) =>
                (prev - 1 + featureImageList.length) % featureImageList.length
            )
          }
          className="absolute top-1/2 left-8 transform -translate-y-1/2 bg-white/20 backdrop-blur-md border-white/40 text-white hover:bg-white/30 z-30 rounded-full w-14 h-14 transition-all duration-300"
        >
          <ChevronLeftIcon className="w-8 h-8" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={() =>
            setCurrentSlide((prev) => (prev + 1) % featureImageList.length)
          }
          className="absolute top-1/2 right-8 transform -translate-y-1/2 bg-white/20 backdrop-blur-md border-white/40 text-white hover:bg-white/30 z-30 rounded-full w-14 h-14 transition-all duration-300"
        >
          <ChevronRightIcon className="w-8 h-8" />
        </Button>
      </motion.div>











      import { Button } from "@/components/ui/button";
import {
  Airplay,
  BabyIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloudLightning,
  Heater,
  Images,
  Shirt,
  ShirtIcon,
  ShoppingBasket,
  UmbrellaIcon,
  WashingMachine,
  WatchIcon,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import ShoppingProductTile from "@/components/shopping-view/ShoppingProductTile";
import { useNavigate } from "react-router-dom";
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice";
import { useToast } from "@/hooks/use-toast";
import ProductDetailsDialog from "@/components/shopping-view/ProductDetailsDialog";
import {
  fetchAllFilteredProducts,
  fetchProductDetails,
} from "@/store/shop/product-slice";
import { getFeatureImages } from "@/store/common-slice";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";

// Categories
const categoriesWithIcon = [
  { id: "men", label: "Men", icon: ShirtIcon },
  { id: "women", label: "Women", icon: CloudLightning },
  { id: "kids", label: "Kids", icon: BabyIcon },
  { id: "accessories", label: "Accessories", icon: WatchIcon },
  { id: "footwear", label: "Footwear", icon: UmbrellaIcon },
];

// Brands
const brandsWithIcon = [
  { id: "nike", label: "Nike", icon: Shirt },
  { id: "adidas", label: "Adidas", icon: WashingMachine },
  { id: "puma", label: "Puma", icon: ShoppingBasket },
  { id: "levi", label: "Levi's", icon: Airplay },
  { id: "zara", label: "Zara", icon: Images },
  { id: "h&m", label: "H&M", icon: Heater },
];

// Exclusive demo products
const exclusiveProducts = [
  {
    id: 1,
    name: "Luxury Perfume",
    image:
      "https://images.unsplash.com/photo-1611252108134-0b16f71f9123?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 2,
    name: "Makeup Kit",
    image:
      "https://images.unsplash.com/photo-1600185365743-2c9f28b40cdb?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 3,
    name: "Skincare Set",
    image:
      "https://images.unsplash.com/photo-1622537724354-60303de40b6d?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 4,
    name: "Lipstick Pack",
    image:
      "https://images.unsplash.com/photo-1622495892214-c5d09e3caa9e?auto=format&fit=crop&w=400&q=80",
  },
];

function Home() {
  // Refs for animations
  const exclusiveRef = useRef(null);

  // Track if in view
  const exclusiveInView = useInView(exclusiveRef, { once: true });

  const [currentSlide, setCurrentSlide] = useState(0);
  const { productList, productDetails } = useSelector(
    (state) => state.shopProducts
  );
  const { featureImageList } = useSelector((state) => state.commonFeature);
  const [openDetailsDialog, setOpenDetailsDialog] = useState(false);
  const { user } = useSelector((state) => state.auth);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { toast } = useToast();

  function handleNavigateToListingPage(getCurrentItem, section) {
    sessionStorage.removeItem("filters");
    const currentFilter = { [section]: [getCurrentItem.id] };
    sessionStorage.setItem("filters", JSON.stringify(currentFilter));
    navigate(`/shop/listing`);
  }

  function handleGetProductDetails(getCurrentProductId) {
    dispatch(fetchProductDetails(getCurrentProductId));
  }

  function handleAddtoCart(getCurrentProductId) {
    dispatch(
      addToCart({
        userId: user?.id,
        productId: getCurrentProductId,
        quantity: 1,
      })
    ).then((data) => {
      if (data?.payload?.success) {
        dispatch(fetchCartItems(user?.id));
        toast({ title: "Product added to cart" });
      }
    });
  }

  useEffect(() => {
    if (productDetails !== null) setOpenDetailsDialog(true);
  }, [productDetails]);

  useEffect(() => {
    dispatch(
      fetchAllFilteredProducts({
        filterParams: {},
        sortParams: "price-lowtohigh",
      })
    );
    dispatch(getFeatureImages());
  }, [dispatch]);

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200">
      {/* Exclusive Products */}
      <motion.section
        ref={exclusiveRef}
        initial={{ opacity: 0, y: 50 }}
        animate={{
          opacity: exclusiveInView ? 1 : 0,
          y: exclusiveInView ? 0 : 50,
        }}
        transition={{ duration: 0.8 }}
        className="py-20 bg-white overflow-hidden"
      >
        <div className="container mx-auto px-4 mb-12">
          <h2 className="text-5xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-pink-600 to-purple-600">
            Exclusive Collection
          </h2>
        </div>
        <div className="relative">
          <motion.div
            className="flex gap-6"
            animate={{ x: [0, -2000] }}
            transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
          >
            {[...exclusiveProducts, ...exclusiveProducts].map(
              (product, idx) => (
                <Card
                  key={idx}
                  className="min-w-[300px] hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-gradient-to-br from-white to-purple-50"
                >
                  <div className="overflow-hidden rounded-t-lg">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-72 object-cover transition-transform duration-500 hover:scale-110"
                    />
                  </div>
                  <CardContent className="text-center font-bold text-lg p-6 bg-gradient-to-br from-pink-50 to-purple-50">
                    {product.name}
                  </CardContent>
                </Card>
              )
            )}
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}

export default Home;
