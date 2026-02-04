import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ScrollToTop } from "@/components/ScrollToTop";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import Payment from "./pages/Payment";
import OnboardingTemplates from "./pages/OnboardingTemplates";
import StoreSetup from "./pages/StoreSetup";
import Dashboard from "./pages/Dashboard";
import DashboardWebsites from "./pages/DashboardWebsites";
import DashboardOrders from "./pages/DashboardOrders";
import DashboardCustomers from "./pages/DashboardCustomers";
import DashboardAnalytics from "./pages/DashboardAnalytics";
import DashboardBilling from "./pages/DashboardBilling";
import DashboardSettings from "./pages/DashboardSettings";
import DashboardHelp from "./pages/DashboardHelp";
import WebsiteBuilder from "./pages/WebsiteBuilder";
import Templates from "./pages/Templates";
import Products from "./pages/Products";
import About from "./pages/About";
import Contact from "./pages/Contact";
import HelpCenter from "./pages/HelpCenter";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Blog from "./pages/Blog";
import Careers from "./pages/Careers";
import NotFound from "./pages/NotFound";
import TemplatesPage from "./pages/TemplatesPage";
import FeaturesPage from "./pages/FeaturesPage";
import PricingPage from "./pages/PricingPage";
import Store from "./pages/Store";
import StoreAuth from "./pages/StoreAuth";
import StoreCheckout from "./pages/StoreCheckout";
import StoreOrders from "./pages/StoreOrders";
import StoreProfile from "./pages/StoreProfile";
import StoreProducts from "./pages/StoreProducts";
import StoreProductDetails from "./pages/StoreProductDetails";
import StoreAbout from "./pages/StoreAbout";
import StoreContact from "./pages/StoreContact";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/onboarding/templates" element={<OnboardingTemplates />} />
            <Route path="/onboarding/store-setup" element={<StoreSetup />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/websites"
              element={
                <ProtectedRoute>
                  <DashboardWebsites />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/orders"
              element={
                <ProtectedRoute>
                  <DashboardOrders />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/customers"
              element={
                <ProtectedRoute>
                  <DashboardCustomers />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/analytics"
              element={
                <ProtectedRoute>
                  <DashboardAnalytics />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/billing"
              element={
                <ProtectedRoute>
                  <DashboardBilling />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/settings"
              element={
                <ProtectedRoute>
                  <DashboardSettings />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/help"
              element={
                <ProtectedRoute>
                  <DashboardHelp />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/builder"
              element={
                <ProtectedRoute>
                  <WebsiteBuilder />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/templates"
              element={
                <ProtectedRoute>
                  <Templates />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/products"
              element={
                <ProtectedRoute>
                  <Products />
                </ProtectedRoute>
              }
            />
            <Route path="/store" element={<Store />} />
            <Route path="/store/auth" element={<StoreAuth />} />
            <Route path="/store/checkout" element={<StoreCheckout />} />
            <Route path="/store/orders" element={<StoreOrders />} />
            <Route path="/store/profile" element={<StoreProfile />} />
            <Route path="/store/products" element={<StoreProducts />} />
            <Route path="/store/product/:productId" element={<StoreProductDetails />} />
            <Route path="/store/about" element={<StoreAbout />} />
            <Route path="/store/contact" element={<StoreContact />} />
            <Route path="/templates" element={<TemplatesPage />} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/help" element={<HelpCenter />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/careers" element={<Careers />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
