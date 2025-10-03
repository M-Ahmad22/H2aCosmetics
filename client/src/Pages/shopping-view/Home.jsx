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
  Sparkles,
  Heart,
  Star,
  Palette,
  Droplets,
  Flower2,
  Award,
  Shield,
  Truck,
  RefreshCw,
  Mail,
  Instagram,
  Facebook,
  Twitter,
  ShieldCheck,
  RotateCcw,
  Headphones,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { useEffect, useState } from "react";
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
import { motion, useAnimation } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";

import ExclussiveMakeup from "../../assets/ExclussiveMakeup.jpg";
import ExclussiveSkinCare from "../../assets/ExclussiveSkinCare.jpg";
import ExclussiveLipstick from "../../assets/ExclussiveLipstick.jpg";
import LuxuaryPerfumes from "../../assets/LuxuaryPerfumes.jpg";
import LuxuaryPerfumesTwo from "../../assets/LuxuaryPerfumesTwo.jpg";
import ExlussiveMakeupKit from "../../assets/ExlussiveMakeupKit.jpg";
import AboutOne from "../../assets/AboutOne.jpg";
import AboutTwo from "../../assets/AboutTwo.jpg";

const categoriesWithIcon = [
  { id: "men", label: "Men", icon: ShirtIcon },
  { id: "women", label: "Women", icon: CloudLightning },
  { id: "kids", label: "Kids", icon: BabyIcon },
  { id: "accessories", label: "Accessories", icon: WatchIcon },
  { id: "footwear", label: "Footwear", icon: UmbrellaIcon },
];

const brandsWithIcon = [
  { id: "nike", label: "Nike", icon: Shirt },
  { id: "adidas", label: "Adidas", icon: WashingMachine },
  { id: "puma", label: "Puma", icon: ShoppingBasket },
  { id: "levi", label: "Levi's", icon: Airplay },
  { id: "zara", label: "Zara", icon: Images },
  { id: "h&m", label: "H&M", icon: Heater },
];

// Demo exclusive products (online placeholder images)
const exclusiveProducts = [
  {
    id: 1,
    name: "Luxury Perfume",
    image: LuxuaryPerfumesTwo,
  },
  {
    id: 2,
    name: "Makeup Kit",
    image: ExlussiveMakeupKit,
  },
  {
    id: 3,
    name: "Skincare Set",
    image: ExclussiveSkinCare,
  },
  {
    id: 4,
    name: "Lipstick Pack",
    image: ExclussiveLipstick,
  },
  {
    id: 5,
    name: "Luxury Perfume",
    image: LuxuaryPerfumes,
  },
  {
    id: 6,
    name: "Makeup Kit",
    image: ExclussiveMakeup,
  },
];

const reviews = [
  {
    id: 1,
    name: "Sarah Johnson",
    review:
      "Absolutely love the quality! The skincare products transformed my skin in just 2 weeks.",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=1",
  },
  {
    id: 2,
    name: "Mona Kim",
    review: "Fast delivery and premium packaging. The perfume lasts all day!",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=5",
  },
  {
    id: 3,
    name: "Lara Davis",
    review:
      "The makeup collection is outstanding! Long-lasting and perfect shades.",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=9",
  },
  {
    id: 4,
    name: "Emma Wilson",
    review:
      "Best cosmetics store online! Amazing customer service and authentic products.",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=10",
  },
];
const badges = [
  {
    icon: RotateCcw,
    title: "30 Days Return",
    description: "No hassle, easy return policy",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Always here to help you",
  },
  {
    icon: Truck,
    title: "Free Delivery",
    description: "On all orders above $80",
  },
];

function Home() {
  const exclusiveRef = useRef(null);
  const exclusiveInView = useInView(exclusiveRef, { once: true });
  const reviewsRef = useRef(null);
  const reviewsInView = useInView(reviewsRef, { once: true });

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
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featureImageList.length);
    }, 15000);
    return () => clearInterval(timer);
  }, [featureImageList]);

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
    <div className="flex flex-col min-h-screen ">
      {/* Hero Slider */}
      <div className="relative w-full h-[750px] overflow-hidden">
        {featureImageList?.map((slide, index) => (
          <img
            key={index}
            src={slide.image}
            className={`${
              index === currentSlide ? "opacity-100" : "opacity-0"
            } absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-1000`}
          />
        ))}
        <Button
          variant="outline"
          size="icon"
          onClick={() =>
            setCurrentSlide(
              (prev) =>
                (prev - 1 + featureImageList.length) % featureImageList.length
            )
          }
          className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-white/80"
        >
          <ChevronLeftIcon className="w-4 h-4" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={() =>
            setCurrentSlide((prev) => (prev + 1) % featureImageList.length)
          }
          className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-white/80"
        >
          <ChevronRightIcon className="w-4 h-4" />
        </Button>
      </div>
      {/* Categories */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">
            Shop by Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {categoriesWithIcon.map((categoryItem) => (
              <Card
                key={categoryItem.id}
                onClick={() =>
                  handleNavigateToListingPage(categoryItem, "category")
                }
                className="cursor-pointer hover:shadow-lg transition-shadow"
              >
                <CardContent className="flex flex-col items-center justify-center p-6">
                  <categoryItem.icon className="w-12 h-12 mb-4 text-primary" />
                  <span className="font-bold">{categoryItem.label}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      {/* Brands */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">Shop by Brand</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {brandsWithIcon.map((brandItem) => (
              <Card
                key={brandItem.id}
                onClick={() => handleNavigateToListingPage(brandItem, "brand")}
                className="cursor-pointer hover:shadow-lg transition-shadow"
              >
                <CardContent className="flex flex-col items-center justify-center p-6">
                  <brandItem.icon className="w-12 h-12 mb-4 text-primary" />
                  <span className="font-bold">{brandItem.label}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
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
      ;{/* Feature Products */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">
            Feature Products
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {productList?.map((productItem) => (
              <ShoppingProductTile
                key={productItem.id}
                handleGetProductDetails={handleGetProductDetails}
                product={productItem}
                handleAddtoCart={handleAddtoCart}
              />
            ))}
          </div>
        </div>
      </section>
      {/* Customer Reviews */}
      <motion.section
        ref={reviewsRef}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: reviewsInView ? 1 : 0, y: reviewsInView ? 0 : 50 }}
        transition={{ duration: 0.8 }}
        className="py-20 bg-white"
      >
        <div className="container mx-auto px-4">
          <h2 className="text-5xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-pink-600 to-purple-600">
            What Our Customers Say
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {reviews.map((rev, index) => (
              <motion.div
                key={rev.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{
                  opacity: reviewsInView ? 1 : 0,
                  scale: reviewsInView ? 1 : 0.9,
                }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Card className="p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-gradient-to-br from-white to-purple-50 h-full">
                  <div className="flex items-center mb-4">
                    <img
                      src={rev.image}
                      alt={rev.name}
                      className="w-16 h-16 rounded-full mr-4 border-4 border-purple-200"
                    />
                    <div>
                      <h3 className="font-bold text-lg">{rev.name}</h3>
                      <div className="flex gap-1">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 fill-yellow-400 text-yellow-400"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-700 italic">"{rev.review}"</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
      ;
      <ProductDetailsDialog
        open={openDetailsDialog}
        setOpen={setOpenDetailsDialog}
        productDetails={productDetails}
      />
    </div>
  );
}

export default Home;
