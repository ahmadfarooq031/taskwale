import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Shop from "./pages/Shop";
import NotFound from "./pages/NotFound";
import { CartProvider } from "@/components/shop/CartContext";
import { WishlistProvider } from "@/components/shop/WishlistContext";
import ElectricianServices from "./pages/services/ElectricianServices";
import SolarServices from "./pages/services/SolarServices";
import ACServices from "./pages/services/ACServices";
import PlumbingServices from "./pages/services/PlumbingServices";
import ITSupport from "./pages/services/ITSupport";
import CallCenterSetup from "./pages/services/CallCenterSetup";
import PaintingServices from "./pages/services/PaintingServices";
import CarpentryServices from "./pages/services/CarpentryServices";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <CartProvider>
          <WishlistProvider>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/services/electrician" element={<ElectricianServices />} />
              <Route path="/services/solar" element={<SolarServices />} />
              <Route path="/services/ac" element={<ACServices />} />
              <Route path="/services/plumbing" element={<PlumbingServices />} />
              <Route path="/services/it-support" element={<ITSupport />} />
              <Route path="/services/call-center" element={<CallCenterSetup />} />
              <Route path="/services/painting" element={<PaintingServices />} />
              <Route path="/services/carpentry" element={<CarpentryServices />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </WishlistProvider>
        </CartProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
