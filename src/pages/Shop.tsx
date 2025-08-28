import { useState } from "react";
import { Search, Filter, ShoppingCart, Heart } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import ProductCard from "@/components/shop/ProductCard";
import ShoppingCartSidebar from "@/components/shop/ShoppingCartSidebar";
import WishlistSidebar from "@/components/shop/WishlistSidebar";
import { useCart } from "@/components/shop/CartContext";
import { useWishlist } from "@/components/shop/WishlistContext";
import samsungSSD from "@/assets/products/samsung-t7-ssd.jpg";
import sonyHeadphones from "@/assets/products/sony-headphones.jpg";
import wdElements from "@/assets/products/wd-elements.jpg";
import canonCamera from "@/assets/products/canon-camera.jpg";
import airpodsPro from "@/assets/products/airpods-pro.jpg";
import goproHero12 from "@/assets/products/gopro-hero12.jpg";
import crucialSSD from "@/assets/products/crucial-ssd.jpg";
import jblHeadphones from "@/assets/products/jbl-headphones.jpg";

const products = [
  {
    id: "1",
    name: "Samsung T7 Portable SSD 1TB",
    price: 129.99,
    originalPrice: 159.99,
    category: "storage",
    image: samsungSSD,
    rating: 4.8,
    reviews: 1247,
    inStock: true,
    description: "Ultra-fast portable SSD with USB 3.2 Gen 2 interface",
    stock: 45,
    features: ["USB 3.2 Gen 2 interface", "Up to 1,050 MB/s transfer speeds", "Password protection", "3-year warranty"]
  },
  {
    id: "2",
    name: "Sony WH-1000XM5 Wireless Headphones",
    price: 349.99,
    originalPrice: 399.99,
    category: "audio",
    image: sonyHeadphones,
    rating: 4.9,
    reviews: 2156,
    inStock: true,
    description: "Industry-leading noise canceling with crystal clear sound",
    stock: 12,
    features: ["Industry-leading noise cancellation", "30-hour battery life", "Quick charge", "Touch sensor controls"]
  },
  {
    id: "3",
    name: "WD Elements Portable 2TB",
    price: 79.99,
    originalPrice: 99.99,
    category: "storage",
    image: wdElements,
    rating: 4.6,
    reviews: 892,
    inStock: true,
    description: "Reliable portable storage for your important files"
  },
  {
    id: "4",
    name: "Canon EOS R50 Mirrorless Camera",
    price: 679.99,
    originalPrice: 799.99,
    category: "cameras",
    image: canonCamera,
    rating: 4.7,
    reviews: 423,
    inStock: true,
    description: "Compact mirrorless camera with 4K video recording"
  },
  {
    id: "5",
    name: "Apple AirPods Pro (2nd Gen)",
    price: 229.99,
    originalPrice: 249.99,
    category: "audio",
    image: airpodsPro,
    rating: 4.8,
    reviews: 3421,
    inStock: true,
    description: "Next-level active noise cancellation and spatial audio"
  },
  {
    id: "6",
    name: "Crucial MX4 2TB Internal SSD",
    price: 189.99,
    originalPrice: 229.99,
    category: "storage",
    image: crucialSSD,
    rating: 4.7,
    reviews: 756,
    inStock: true,
    description: "High-performance internal SSD for faster boot times"
  },
  {
    id: "7",
    name: "GoPro HERO12 Black",
    price: 349.99,
    originalPrice: 399.99,
    category: "cameras",
    image: goproHero12,
    rating: 4.6,
    reviews: 1089,
    inStock: true,
    description: "Ultimate action camera with 5.3K video recording"
  },
  {
    id: "8",
    name: "JBL Tune 770NC Wireless Headphones",
    price: 129.99,
    originalPrice: 149.99,
    category: "audio",
    image: jblHeadphones,
    rating: 4.5,
    reviews: 634,
    inStock: true,
    description: "Adaptive noise cancelling with up to 70 hours battery"
  }
];

const categories = [
  { value: "all", label: "All Categories" },
  { value: "storage", label: "Storage Devices" },
  { value: "audio", label: "Audio & Headphones" },
  { value: "cameras", label: "Cameras" },
];

const Shop = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const { cartItems } = useCart();
  const { wishlistItems } = useWishlist();

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "rating":
        return b.rating - a.rating;
      default:
        return 0;
    }
  });

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-16">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Tech Store
            </h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Discover the latest in portable storage, audio devices, and cameras. 
              Quality electronics at unbeatable prices.
            </p>
          </div>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="py-8 border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.value} value={category.value}>
                      {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Featured</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex gap-2">
              <Button 
                variant="outline" 
                className="relative"
                onClick={() => setIsWishlistOpen(true)}
              >
                <Heart className="h-4 w-4 mr-2" />
                Wishlist
                {wishlistItems.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full text-xs h-5 w-5 flex items-center justify-center">
                    {wishlistItems.length}
                  </span>
                )}
              </Button>
              
              <Button 
                variant="outline" 
                className="relative"
                onClick={() => setIsCartOpen(true)}
              >
                <ShoppingCart className="h-4 w-4 mr-2" />
                Cart
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground rounded-full text-xs h-5 w-5 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {sortedProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">
                No products found matching your criteria.
              </p>
            </div>
          )}
        </div>
      </section>

      <ShoppingCartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <WishlistSidebar isOpen={isWishlistOpen} onClose={() => setIsWishlistOpen(false)} />
      <Footer />
    </div>
  );
};

export default Shop;