import { useState, useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { Link, useSearch } from "wouter";
import { ArrowLeft, CreditCard, Truck, Check, ShoppingBag, Download } from "lucide-react";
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import html2canvas from 'html2canvas';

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

const INDIAN_STATES = [
  "Andaman and Nicobar Islands",
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chandigarh",
  "Chhattisgarh",
  "Dadra and Nagar Haveli",
  "Daman and Diu",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Ladakh",
  "Lakshadweep",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Puducherry",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
];

export default function Checkout() {
  const [isLoading, setIsLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderData, setOrderData] = useState<any>(null);
  const [checkingPayment, setCheckingPayment] = useState(false);
  const { items, getTotalPrice, clearCart } = useCart();
  const searchString = useSearch();
  const { toast } = useToast();
  const receiptRef = useRef<HTMLDivElement>(null);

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

      if (result.success) {
        setOrderData(result.order);
        setOrderPlaced(true);
        clearCart();
        toast({
          title: "Order placed!",
          description: "Your order has been confirmed. Download your receipt below.",
        });
      } else {
        toast({
          title: "Error",
          description: result.error || "Failed to place order",
          variant: "destructive",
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

  const handleDownloadReceipt = async () => {
    if (!receiptRef.current) return;
    try {
      const canvas = await html2canvas(receiptRef.current, { backgroundColor: '#ffffff', scale: 2 });
      const image = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = image;
      link.download = `receipt-${orderData?.id.substring(0, 8) || 'order'}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Error downloading receipt:', error);
      toast({ title: "Error", description: "Failed to download receipt", variant: "destructive" });
    }
  };

  if (orderPlaced && orderData) {
    // Prices are already in rupees, don't divide by 100
    const subtotal = orderData.items.reduce((sum: number, item: any) => sum + (item.price * item.quantity), 0);
    const total = orderData.totalAmount;
    const shipping = total - subtotal;

    return (
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen pt-20 pb-20 flex items-center justify-center"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-full max-w-2xl mx-auto px-4"
        >
          <div className="text-center mb-8">
            <div className="w-24 h-24 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6">
              <Check className="w-12 h-12 text-green-500" />
            </div>
            <h1 className="font-serif text-3xl font-medium mb-2">Order Confirmed!</h1>
            <p className="text-sm text-muted-foreground mb-2">
              Order ID: <span className="font-semibold text-foreground">#{orderData.id.substring(0, 8).toUpperCase()}</span>
            </p>
          </div>

          <div ref={receiptRef} className="bg-white border-2 border-muted rounded-lg p-8 mb-8">
            <div className="text-center mb-6 pb-6 border-b-2 border-muted">
              <h2 className="text-2xl font-bold text-amber-600">Au</h2>
              <p className="text-sm font-semibold">AURUM HANDMADE JEWELRY</p>
              <p className="text-xs text-muted-foreground">Beachy Ocean Aesthetic</p>
            </div>

            <h3 className="font-bold text-lg mb-4">ORDER RECEIPT</h3>

            <div className="grid grid-cols-3 gap-4 mb-6 text-sm">
              <div>
                <p className="font-semibold text-amber-600">Order ID</p>
                <p>#{orderData.id.substring(0, 8).toUpperCase()}</p>
              </div>
              <div>
                <p className="font-semibold text-amber-600">Date</p>
                <p>{new Date(orderData.createdAt).toLocaleDateString('en-IN')}</p>
              </div>
              <div>
                <p className="font-semibold text-amber-600">Status</p>
                <p className="text-green-600 font-semibold">{orderData.status.toUpperCase()}</p>
              </div>
            </div>

            <div className="mb-6 pb-6 border-b border-muted text-sm">
              <p className="font-semibold mb-2">Customer</p>
              <p>{orderData.customerName}</p>
              <p className="text-muted-foreground">{orderData.customerEmail}</p>
            </div>

            <div className="mb-6 pb-6 border-b border-muted text-sm">
              <p className="font-semibold mb-2">Shipping Address</p>
              <p className="whitespace-pre-wrap text-xs">{orderData.shippingAddress}</p>
            </div>

            <div className="mb-6">
              <p className="font-semibold mb-3">Items</p>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-muted">
                    <th className="text-left py-2">Product</th>
                    <th className="text-center py-2">Qty</th>
                    <th className="text-right py-2">Price</th>
                  </tr>
                </thead>
                <tbody>
                  {orderData.items.map((item: any, idx: number) => (
                    <tr key={idx} className="border-b border-muted">
                      <td className="py-2">{item.name}</td>
                      <td className="text-center py-2">x{item.quantity}</td>
                      <td className="text-right py-2">₹{(item.price * item.quantity).toFixed(0)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-amber-50 p-4 rounded mb-6">
              <div className="flex justify-between mb-2">
                <span>Subtotal:</span>
                <span>₹{subtotal.toFixed(0)}</span>
              </div>
              <div className="flex justify-between mb-3 pb-3 border-b border-muted">
                <span>Shipping:</span>
                <span>₹{shipping.toFixed(0)}</span>
              </div>
              <div className="flex justify-between font-bold text-lg text-amber-600">
                <span>TOTAL:</span>
                <span>₹{total.toFixed(0)}</span>
              </div>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-400 p-3 text-sm mb-6">
              <p className="font-semibold">Payment Method</p>
              <p>Cash on Delivery (COD)</p>
              <p className="text-xs text-muted-foreground">Payment will be collected at delivery</p>
            </div>

            <div className="text-center text-xs text-muted-foreground pt-6 border-t border-muted">
              <p>Thank you for your order!</p>
              <p>www.aurum-jewelry.com | support@aurum.com</p>
            </div>
          </div>

          <div className="flex flex-col gap-3 justify-center">
            <Button 
              onClick={handleDownloadReceipt}
              data-testid="button-download-receipt"
              className="gap-2"
            >
              <Download className="w-4 h-4" />
              Download Receipt (PNG)
            </Button>
            <Button variant="outline" asChild>
              <Link href="/shop" data-testid="link-continue-shopping">
                Continue Shopping
              </Link>
            </Button>
          </div>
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
                            <Select value={field.value} onValueChange={field.onChange}>
                              <SelectTrigger data-testid="select-country">
                                <SelectValue placeholder="Select country" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="India">India</SelectItem>
                              </SelectContent>
                            </Select>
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
                              <Select value={field.value} onValueChange={field.onChange}>
                                <SelectTrigger data-testid="select-state">
                                  <SelectValue placeholder="Select state" />
                                </SelectTrigger>
                                <SelectContent>
                                  {INDIAN_STATES.map(state => (
                                    <SelectItem key={state} value={state}>
                                      {state}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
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
                                placeholder="Mumbai" 
                                {...field} 
                                data-testid="input-checkout-city"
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
                          <FormLabel>PIN Code</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="400001" 
                              {...field}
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
