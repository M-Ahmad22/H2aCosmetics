import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllFilteredProducts } from "@/store/shop/product-slice";

import ShoppingProductTile from "../../components/shopping-view/ShoppingProductTile"; // Adjust as needed
import ProductDetailsDialog from "../../components/shopping-view/ProductDetailsDialog"; // Adjust as needed
import { motion, AnimatePresence } from "framer-motion"; // Import Framer Motion
import { useNavigate } from "react-router-dom"; // Import for navigation
import { useToast } from "@/hooks/use-toast"; // Assuming you have a toast hook for notifications

function LandingPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { toast } = useToast(); // Initialize toast for notifications
  const { productList, productDetails } = useSelector(
    (state) => state.shopProducts
  );
  const { user } = useSelector((state) => state.auth);
  const [openDetailsDialog, setOpenDetailsDialog] = useState(false);
  const [currentProductIndex, setCurrentProductIndex] = useState(0);

  useEffect(() => {
    dispatch(
      fetchAllFilteredProducts({
        filterParams: {},
        sortParams: "price-lowtohigh",
      })
    );
  }, [dispatch]);

  useEffect(() => {
    if (productDetails !== null) setOpenDetailsDialog(true);
  }, [productDetails]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProductIndex(
        (prevIndex) => (prevIndex + 1) % productList.length
      );
    }, 3000); // Change product every 3 seconds

    return () => clearInterval(interval);
  }, [productList]);

  const handleAddToCart = (productId) => {
    if (!user) {
      toast({
        title: "Please log in first.",
        variant: "destructive",
      });
      navigate("/auth/login"); // Redirect to login
    } else {
      // Add to cart logic here (if user is logged in)
      // dispatch(addToCart({ userId: user.id, productId, quantity: 1 }));
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-black text-white">
      {/* <Header /> */}
      <main className="flex-grow py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-bold text-center mb-8 uppercase bg-gradient-to-r from-pink-500 to-violet-500 bg-clip-text text-transparent">
            Gulf Sartorial
          </h1>

          <h2 className="text-3xl font-bold text-center mb-8">
            Welcome to Our Shop
          </h2>
          <div style={{ overflow: "hidden", position: "relative" }}>
            <AnimatePresence>
              {productList && productList.length > 0 && (
                <motion.div
                  key={productList[currentProductIndex].id}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.5 }}
                >
                  <ShoppingProductTile
                    product={productList[currentProductIndex]}
                    onAddToCart={() =>
                      handleAddToCart(productList[currentProductIndex].id)
                    }
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>
      <ProductDetailsDialog
        open={openDetailsDialog}
        setOpen={setOpenDetailsDialog}
        productDetails={productDetails}
      />
    </div>
  );
}

export default LandingPage;
