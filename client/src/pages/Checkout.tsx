import { useState, useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { Link, useSearch } from "wouter";
import { ArrowLeft, CreditCard, Truck, Check, ShoppingBag, ChevronDown } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/products";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Country, State } from 'country-state-city';

const checkoutSchema = z.object({
  email: z.string().email("Please enter a valid email"),
  name: z.string().min(2, "Name must be at least 2 characters"),
  address: z.string().min(10, "Please enter a complete address"),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State is required"),
  zip: z.string().min(5, "Valid ZIP code is required"),
  country: z.string().min(2, "Country is required"),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

interface CountryOption {
  label: string;
  value: string;
  isoCode: string;
}

interface StateOption {
  label: string;
  value: string;
  isoCode: string;
}

const SearchableDropdown = ({ 
  label, 
  options, 
  value, 
  onChange, 
  testId 
}: { 
  label: string; 
  options: any[]; 
  value: string; 
  onChange: (val: string) => void;
  testId: string;
}) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = options.filter(opt => 
    opt.label.toLowerCase().includes(search.toLowerCase())
  );

  const selectedOption = options.find(opt => opt.value === value);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full px-3 py-2 border border-input rounded-md bg-background text-left flex items-center justify-between hover:bg-accent"
        data-testid={testId}
      >
        <span className="text-sm">{selectedOption?.label || `Select ${label}`}</span>
        <ChevronDown className="w-4 h-4 opacity-50" />
      </button>
      
      {open && (
        <>
          <div 
            className="fixed inset-0 z-40"
            onClick={() => setOpen(false)}
          />
          <div className="absolute top-full left-0 right-0 mt-1 bg-background border border-input rounded-md shadow-lg z-50">
            <Input
              placeholder={`Search ${label}...`}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border-0 border-b rounded-none m-2 w-[calc(100%-1rem)]"
              autoFocus
            />
            <div className="max-h-60 overflow-y-auto">
              {filtered.length > 0 ? (
                filtered.map(opt => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onChange(opt.value);
                      setOpen(false);
                      setSearch("");
                    }}
                    className="w-full px-3 py-2 text-left text-sm hover:bg-accent block text-left"
                  >
                    {opt.label}
                  </button>
                ))
              ) : (
                <div className="px-3 py-2 text-sm text-muted-foreground">
                  No options found
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default function Checkout() {
  const [isLoading, setIsLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [checkingPayment, setCheckingPayment] = useState(false);
  const [countries, setCountries] = useState<CountryOption[]>([]);
  const [states, setStates] = useState<StateOption[]>([]);
  const [selectedCountryCode, setSelectedCountryCode] = useState("");
  const { items, getTotalPrice, clearCart } = useCart();
  const searchString = useSearch();
  const { toast } = useToast();

  useEffect(() => {
    const params = new URLSearchParams(searchString);
    const success = params.get('success');
    const sessionId = params.get('session_id');
    const canceled = params.get('canceled');

    if (canceled) {
      toast({
        title: "Checkout canceled",
        description: "Your order was not completed. Your cart items are still saved.",
      });
      window.history.replaceState({}, '', '/checkout');
    }

    if (success && sessionId) {
      setCheckingPayment(true);
      apiRequest("GET", `/api/checkout/verify/${sessionId}`)
        .then(res => res.json())
        .then(data => {
          if (data.status === 'paid') {
            clearCart();
            setOrderPlaced(true);
          }
          setCheckingPayment(false);
          window.history.replaceState({}, '', '/checkout');
        })
        .catch(() => {
          setCheckingPayment(false);
          window.history.replaceState({}, '', '/checkout');
        });
    }
  }, [searchString, clearCart, toast]);

  useEffect(() => {
    const allCountries = Country.getAllCountries();
    const countryOptions = allCountries.map(country => ({
      label: country.name,
      value: country.name,
      isoCode: country.isoCode,
    }));
    setCountries(countryOptions);
  }, []);

  const handleCountryChange = (countryName: string) => {
    form.setValue('country', countryName);
    const country = countries.find(c => c.value === countryName);
    if (country) {
      setSelectedCountryCode(country.isoCode);
      const stateList = State.getStatesByCountry(country.isoCode);
      const stateOptions = stateList.map(state => ({
        label: state.name,
        value: state.name,
        isoCode: state.isoCode,
      }));
      setStates(stateOptions);
      form.setValue('state', '');
    }
  };

  const handleZipCodeChange = async (zip: string) => {
    if (zip.length >= 5) {
      try {
        const response = await fetch(`https://geocode.maps.co/reverse?lat=40.7128&lon=-74.0060&zip=${zip}`);
        const data = await response.json();
        if (data.address && data.address.city) {
          form.setValue('city', data.address.city);
        }
      } catch (error) {
        console.log("City lookup skipped");
      }
    }
  };

  const formRef = useRef<HTMLDivElement>(null);
  const formInView = useInView(formRef, { once: true });

  const totalPrice = getTotalPrice();
  const shippingCost = totalPrice > 5000 ? 0 : 499;
  const grandTotal = totalPrice + shippingCost;

  const form = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      email: "",
      name: "",
      address: "",
      city: "",
      state: "",
      zip: "",
      country: "",
    },
  });

  const onSubmit = async (data: CheckoutFormData) => {
    if (items.length === 0) {
      toast({
        title: "Cart is empty",
        description: "Please add items to your cart before checking out.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      const orderData = {
        customerEmail: data.email,
        customerName: data.name,
        shippingAddress: `${data.address}, ${data.city}, ${data.state} ${data.zip}, ${data.country}`,
        items: items,
        totalAmount: grandTotal,
      };

      const response = await apiRequest("POST", "/api/orders", orderData);
      const result = await response.json();

      if (result.checkoutUrl) {
        window.location.href = result.checkoutUrl;
      } else {
        setOrderPlaced(true);
        clearCart();
        toast({
          title: "Order placed!",
          description: "Thank you for your order. You'll receive a confirmation email soon.",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to process order. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (orderPlaced) {
    return (
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen pt-20 flex items-center justify-center"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center max-w-md mx-auto px-4"
        >
          <div className="w-24 h-24 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6">
            <Check className="w-12 h-12 text-green-500" />
          </div>
          <h1 className="font-serif text-3xl font-medium mb-4">Order Confirmed!</h1>
          <p className="text-muted-foreground mb-8">
            Thank you for your purchase. Your order has been received and you'll 
            receive a confirmation email shortly.
          </p>
          <Button asChild>
            <Link href="/shop" data-testid="link-continue-shopping">
              Continue Shopping
            </Link>
          </Button>
        </motion.div>
      </motion.main>
    );
  }

  if (items.length === 0) {
    return (
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen pt-20 flex items-center justify-center"
      >
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-12 h-12 text-muted-foreground" />
          </div>
          <h1 className="font-serif text-3xl font-medium mb-4">Your Cart is Empty</h1>
          <p className="text-muted-foreground mb-8">
            Looks like you haven't added any items to your cart yet.
          </p>
          <Button asChild>
            <Link href="/shop" data-testid="link-browse-products">
              Browse Products
            </Link>
          </Button>
        </div>
      </motion.main>
    );
  }

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-20 pb-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Button variant="ghost" size="sm" asChild>
            <Link href="/shop" data-testid="link-back-shop">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Continue Shopping
            </Link>
          </Button>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div ref={formRef}>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={formInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <h1 className="font-serif text-3xl font-light mb-8">Checkout</h1>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="space-y-4">
                    <h2 className="font-medium">Contact Information</h2>
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input 
                              type="email" 
                              placeholder="your@email.com" 
                              {...field} 
                              data-testid="input-checkout-email"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="space-y-4">
                    <h2 className="font-medium">Shipping Address</h2>
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="John Doe" 
                              {...field} 
                              data-testid="input-checkout-name"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="address"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Address</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="123 Main St, Apt 4" 
                              {...field} 
                              data-testid="input-checkout-address"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="country"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Country</FormLabel>
                          <FormControl>
                            <SearchableDropdown
                              label="Country"
                              options={countries}
                              value={field.value}
                              onChange={handleCountryChange}
                              testId="select-country"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="state"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>State</FormLabel>
                            <FormControl>
                              <SearchableDropdown
                                label="State"
                                options={states}
                                value={field.value}
                                onChange={(val) => field.onChange(val)}
                                testId="select-state"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="city"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>City</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="New York" 
                                {...field} 
                                data-testid="input-checkout-city"
                                readOnly
                                className="bg-muted"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name="zip"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>ZIP Code</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="10001" 
                              {...field}
                              onChange={(e) => {
                                field.onChange(e);
                                handleZipCodeChange(e.target.value);
                              }}
                              data-testid="input-checkout-zip"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4 py-4 border-t border-b border-border">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Truck className="w-4 h-4" />
                      <span>Free shipping over ₹2500</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CreditCard className="w-4 h-4" />
                      <span>COD Only</span>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                    disabled={isLoading}
                    data-testid="button-place-order"
                  >
                    {isLoading ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      >
                        <CreditCard className="w-4 h-4" />
                      </motion.div>
                    ) : (
                      <>
                        <CreditCard className="w-4 h-4 mr-2" />
                        Place Order - {formatPrice(grandTotal)}
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="lg:pl-8"
          >
            <div className="bg-card rounded-2xl border border-card-border p-6 sticky top-24">
              <h2 className="font-serif text-xl font-medium mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div key={item.productId} className="flex gap-4">
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-sm truncate">{item.name}</h3>
                      <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-medium text-sm">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-3 py-4 border-t border-border">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>{formatPrice(totalPrice)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>{shippingCost === 0 ? "Free" : formatPrice(shippingCost)}</span>
                </div>
                {shippingCost > 0 && (
                  <p className="text-xs text-muted-foreground">
                    Free shipping on orders over ₹2500
                  </p>
                )}
              </div>

              <div className="flex justify-between py-4 border-t border-border">
                <span className="font-medium">Total</span>
                <span className="font-serif text-xl font-medium text-primary">
                  {formatPrice(grandTotal)}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.main>
  );
}
