"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useCart } from "@/hooks/use-cart"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { useForm } from "react-hook-form"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { useToast } from "@/components/ui/use-toast"
import { Trash2, ArrowLeft, CreditCard, Smartphone, Truck, Wallet, Landmark } from "lucide-react"

interface CheckoutFormData {
  firstName: string
  lastName: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  zipCode: string
  paymentMethod: "card" | "upi" | "netbanking" | "wallet" | "cod"
  cardNumber: string
  expiryDate: string
  cvv: string
  upiId: string
  bankName: string
  walletType: string
}

export default function CheckoutPage() {
  const router = useRouter()
  const { items, total, removeItem, clearCart } = useCart()
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<CheckoutFormData>({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      zipCode: "",
      paymentMethod: "upi",
      cardNumber: "",
      expiryDate: "",
      cvv: "",
      upiId: "",
      bankName: "",
      walletType: "",
    },
  })

  const onSubmit = async (data: CheckoutFormData) => {
    if (items.length === 0) {
      toast({
        title: "Cart is empty",
        description: "Please add items to your cart before checkout.",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)

    try {
      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 2000))

      await fetch("/api/purchases", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: crypto.randomUUID?.() ?? `${Date.now()}-${Math.random()}`,
          createdAt: new Date().toISOString(),
          name: `${data.firstName} ${data.lastName}`,
          email: data.email,
          phone: data.phone,
          address: data.address,
          city: data.city,
          state: data.state,
          zipCode: data.zipCode,
          paymentMethod: data.paymentMethod,
          paymentDetails:
            data.paymentMethod === "upi"
              ? data.upiId
              : data.paymentMethod === "netbanking"
              ? data.bankName
              : data.paymentMethod === "wallet"
              ? data.walletType
              : data.paymentMethod === "card"
              ? `Card ending ${data.cardNumber.slice(-4)}`
              : "Cash on Delivery",
          items: items.map((item) => ({
            id: item.id,
            name: item.name,
            price: item.price,
            size: item.size,
            quantity: item.quantity,
          })),
          total,
        }),
      })

      toast({
        title: "Order placed successfully!",
        description: `Your order total was ₹${total.toFixed(2)}. Thank you for your purchase!`,
      })

      clearCart()
      router.push("/")
    } catch {
      toast({
        title: "Error",
        description: "Failed to process payment. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  if (items.length === 0) {
    return (
      <main className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Your cart is empty</CardTitle>
              <CardDescription>Add some items before checking out</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={() => router.push("/")} className="w-full" variant="default">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Continue Shopping
              </Button>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen flex flex-col bg-background">
      <Header />

      <div className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={() => router.back()}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Checkout Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Checkout</CardTitle>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    {/* Shipping Information */}
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Shipping Information</h3>
                      <div className="grid grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="firstName"
                          rules={{ required: "First name is required" }}
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>First Name</FormLabel>
                              <FormControl>
                                <Input placeholder="Ayush" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="lastName"
                          rules={{ required: "Last name is required" }}
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Last Name</FormLabel>
                              <FormControl>
                                <Input placeholder="Kumar" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4 mt-4">
                        <FormField
                          control={form.control}
                          name="email"
                          rules={{
                            required: "Email is required",
                            pattern: {
                              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                              message: "Invalid email address",
                            },
                          }}
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email</FormLabel>
                              <FormControl>
                                <Input placeholder="ayush@example.com" type="email" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="phone"
                          rules={{ required: "Phone number is required" }}
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Phone</FormLabel>
                              <FormControl>
                                <Input placeholder="+91 (999) 000-0000" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="address"
                        rules={{ required: "Address is required" }}
                        render={({ field }) => (
                          <FormItem className="mt-4">
                            <FormLabel>Address</FormLabel>
                            <FormControl>
                              <Input placeholder="Dwarka Sector 10" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="grid grid-cols-3 gap-4 mt-4">
                        <FormField
                          control={form.control}
                          name="city"
                          rules={{ required: "City is required" }}
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>City</FormLabel>
                              <FormControl>
                                <Input placeholder="New Delhi" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="state"
                          rules={{ required: "State is required" }}
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>State</FormLabel>
                              <FormControl>
                                <Input placeholder="Delhi" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="zipCode"
                          rules={{ required: "ZIP code is required" }}
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>ZIP Code</FormLabel>
                              <FormControl>
                                <Input placeholder="110075" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </div>

                    <Separator />

                    {/* Payment Method Selection */}
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Payment Method</h3>

                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
                        <label className="cursor-pointer">
                          <input
                            type="radio"
                            value="card"
                            {...form.register("paymentMethod")}
                            className="hidden"
                          />
                          <div
                            className={`p-4 rounded-lg border-2 transition-all flex items-center justify-center gap-2 ${
                              form.watch("paymentMethod") === "card"
                                ? "border-primary bg-primary/10"
                                : "border-white/20 hover:border-white/40"
                            }`}
                          >
                            <CreditCard className="h-5 w-5" />
                            <span className="text-sm font-medium">Card</span>
                          </div>
                        </label>

                        <label className="cursor-pointer">
                          <input
                            type="radio"
                            value="upi"
                            {...form.register("paymentMethod")}
                            className="hidden"
                          />
                          <div
                            className={`p-4 rounded-lg border-2 transition-all flex items-center justify-center gap-2 ${
                              form.watch("paymentMethod") === "upi"
                                ? "border-primary bg-primary/10"
                                : "border-white/20 hover:border-white/40"
                            }`}
                          >
                            <Smartphone className="h-5 w-5" />
                            <span className="text-sm font-medium">UPI</span>
                          </div>
                        </label>

                        <label className="cursor-pointer">
                          <input
                            type="radio"
                            value="netbanking"
                            {...form.register("paymentMethod")}
                            className="hidden"
                          />
                          <div
                            className={`p-4 rounded-lg border-2 transition-all flex items-center justify-center gap-2 ${
                              form.watch("paymentMethod") === "netbanking"
                                ? "border-primary bg-primary/10"
                                : "border-white/20 hover:border-white/40"
                            }`}
                          >
                            <Landmark className="h-5 w-5" />
                            <span className="text-sm font-medium">Net Banking</span>
                          </div>
                        </label>

                        <label className="cursor-pointer">
                          <input
                            type="radio"
                            value="wallet"
                            {...form.register("paymentMethod")}
                            className="hidden"
                          />
                          <div
                            className={`p-4 rounded-lg border-2 transition-all flex items-center justify-center gap-2 ${
                              form.watch("paymentMethod") === "wallet"
                                ? "border-primary bg-primary/10"
                                : "border-white/20 hover:border-white/40"
                            }`}
                          >
                            <Wallet className="h-5 w-5" />
                            <span className="text-sm font-medium">Wallet</span>
                          </div>
                        </label>

                        <label className="cursor-pointer">
                          <input
                            type="radio"
                            value="cod"
                            {...form.register("paymentMethod")}
                            className="hidden"
                          />
                          <div
                            className={`p-4 rounded-lg border-2 transition-all flex items-center justify-center gap-2 ${
                              form.watch("paymentMethod") === "cod"
                                ? "border-primary bg-primary/10"
                                : "border-white/20 hover:border-white/40"
                            }`}
                          >
                            <Truck className="h-5 w-5" />
                            <span className="text-sm font-medium">COD</span>
                          </div>
                        </label>
                      </div>

                      {/* Payment Details based on selected method */}
                      <div className="space-y-4">
                        {form.watch("paymentMethod") === "card" && (
                          <>
                            <FormField
                              control={form.control}
                              name="cardNumber"
                              rules={{
                                required: "Card number is required",
                                pattern: {
                                  value: /^\d{16}$/,
                                  message: "Card number must be 16 digits",
                                },
                              }}
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Card Number</FormLabel>
                                  <FormControl>
                                    <Input
                                      placeholder="1234 5678 9012 3456"
                                      maxLength={16}
                                      {...field}
                                    />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />

                            <div className="grid grid-cols-2 gap-4">
                              <FormField
                                control={form.control}
                                name="expiryDate"
                                rules={{
                                  required: "Expiry date is required",
                                  pattern: {
                                    value: /^(0[1-9]|1[0-2])\/\d{2}$/,
                                    message: "Use MM/YY format",
                                  },
                                }}
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Expiry Date</FormLabel>
                                    <FormControl>
                                      <Input placeholder="MM/YY" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                              <FormField
                                control={form.control}
                                name="cvv"
                                rules={{
                                  required: "CVV is required",
                                  pattern: {
                                    value: /^\d{3,4}$/,
                                    message: "CVV must be 3 or 4 digits",
                                  },
                                }}
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>CVV</FormLabel>
                                    <FormControl>
                                      <Input placeholder="123" maxLength={4} {...field} />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                            </div>
                          </>
                        )}

                        {form.watch("paymentMethod") === "upi" && (
                          <FormField
                            control={form.control}
                            name="upiId"
                            rules={{
                              required: "UPI ID is required",
                              pattern: {
                                value: /^[a-zA-Z0-9._-]+@[a-zA-Z]{3,}$/,
                                message: "Enter a valid UPI ID (e.g., yourname@upi)",
                              },
                            }}
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>UPI ID</FormLabel>
                                <FormControl>
                                  <Input placeholder="yourname@upi" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        )}

                        {form.watch("paymentMethod") === "netbanking" && (
                          <FormField
                            control={form.control}
                            name="bankName"
                            rules={{ required: "Please select a bank" }}
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Select Your Bank</FormLabel>
                                <FormControl>
                                  <select
                                    {...field}
                                    className="w-full px-3 py-2 border border-white/20 rounded-lg bg-background text-foreground"
                                  >
                                    <option value="">Choose a bank...</option>
                                    <option value="sbi">State Bank of India (SBI)</option>
                                    <option value="hdfc">HDFC Bank</option>
                                    <option value="icici">ICICI Bank</option>
                                    <option value="axis">Axis Bank</option>
                                    <option value="boi">Bank of India</option>
                                    <option value="pnb">Punjab National Bank</option>
                                    <option value="kotak">Kotak Mahindra Bank</option>
                                    <option value="yes">YES Bank</option>
                                    <option value="federal">Federal Bank</option>
                                    <option value="bob">Bank of Baroda</option>
                                  </select>
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        )}

                        {form.watch("paymentMethod") === "wallet" && (
                          <FormField
                            control={form.control}
                            name="walletType"
                            rules={{ required: "Please select a wallet" }}
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Select Your Wallet</FormLabel>
                                <FormControl>
                                  <select
                                    {...field}
                                    className="w-full px-3 py-2 border border-white/20 rounded-lg bg-background text-foreground"
                                  >
                                    <option value="">Choose a wallet...</option>
                                    <option value="paytm">Paytm Wallet</option>
                                    <option value="phonepe">PhonePe</option>
                                    <option value="googlepay">Google Pay</option>
                                    <option value="amazonpay">Amazon Pay</option>
                                    <option value="mobikwik">MobiKwik</option>
                                    <option value="freecharge">Freecharge</option>
                                  </select>
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        )}

                        {form.watch("paymentMethod") === "cod" && (
                          <div className="p-4 bg-accent/10 border border-accent/30 rounded-lg">
                            <p className="text-sm text-foreground">
                              You will pay <span className="font-semibold">₹{total.toFixed(2)}</span> when your order is delivered. A convenience fee of ₹99 may be charged.
                            </p>
                          </div>
                        )}
                      </div>
                    </div>

                    <Button
                      type="submit"
                      className="w-full text-base py-6"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Processing..." : "Place Order"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {items.map((item) => (
                    <div key={`${item.id}-${item.size}`} className="flex justify-between items-start gap-2">
                      <div className="flex-1">
                        <p className="font-medium text-sm">{item.name}</p>
                        <p className="text-xs text-muted-foreground">
                          Size: {item.size} × {item.quantity}
                        </p>
                        <p className="text-sm font-semibold mt-1">
                          ₹{(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                      <button
                        onClick={() => removeItem(item.id, item.size)}
                        className="text-muted-foreground hover:text-destructive transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>

                <Separator />

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal</span>
                    <span>₹{total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Shipping</span>
                    <span>₹0.00</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Tax</span>
                    <span>₹0.00</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span>₹{total.toFixed(2)}</span>
                  </div>
                </div>

                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => router.push("/")}
                >
                  Continue Shopping
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
