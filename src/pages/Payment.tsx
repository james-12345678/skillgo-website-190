import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";
import BackButton from "@/components/BackButton";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Payment = () => {
  const { toast } = useToast();
  const [customerName, setCustomerName] = useState<string>("");
  const [phoneNumber, setPhoneNumber] = useState<string>("");
  const [amount, setAmount] = useState<string>("2700.00");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handlePayment = async () => {
    if (!customerName) {
      toast({
        title: "Name Required",
        description: "Please enter your name.",
        variant: "destructive",
      });
      return;
    }

    if (!phoneNumber) {
      toast({
        title: "Phone Number Required",
        description: "Please enter your phone number.",
        variant: "destructive",
      });
      return;
    }

    if (!amount || parseFloat(amount) <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid amount.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("https://skillgo.africa/staging/api/payment/general-payment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customer: customerName,
          phoneNumber: phoneNumber,
          amount: parseFloat(amount).toFixed(2),
        }),
      });

      if (!response.ok) {
        const errorData = await response.text();
        throw new Error(`Payment initiation failed: ${response.status} - ${errorData}`);
      }

      const data = await response.json();

      // Redirect to payment provider if checkout URL is provided
      if (data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
      } else if (data.redirectUrl) {
        window.location.href = data.redirectUrl;
      } else if (data.redirectUri) {
        window.location.href = data.redirectUri;
      } else {
        toast({
          title: "Payment Initiated",
          description: "You will be redirected to complete your payment.",
        });
      }
    } catch (error: any) {
      console.error("Payment error:", error);
      toast({
        title: "Payment Error",
        description: error.message || "Failed to process payment. Please verify the API endpoint is accessible.",
        variant: "destructive",
      });
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 pt-6">
        <BackButton fallbackPath="/" />
      </div>

      {/* Hero Section */}
      <section className="py-4 sm:py-6 bg-gradient-to-br from-logo-blue/5 via-background to-logo-gold/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center rounded-full border border-logo-gold/30 bg-logo-gold/5 px-4 py-2 text-sm font-medium text-logo-gold backdrop-blur-sm mb-6">
              <CheckCircle2 className="mr-2 h-4 w-4" />
              Payment
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-8 bg-gradient-to-r from-logo-blue to-logo-gold bg-clip-text text-transparent leading-tight">
              Complete Your Payment
            </h1>
          </div>
        </div>
      </section>

      {/* Payment Content */}
      <section className="py-2 sm:py-2">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="p-8 rounded-lg bg-white dark:bg-slate-950 border-2 border-logo-gold/20 shadow-lg">
              <div className="space-y-6">
                <h2 className="text-2xl font-bold bg-gradient-to-r from-logo-blue to-logo-gold bg-clip-text text-transparent text-center">
                  Payment Information
                </h2>
                <p className="text-foreground/80 leading-relaxed text-center">
                  Please enter your details and confirm the payment amount to complete your transaction.
                </p>

                <div className="mt-8 p-6 rounded-lg bg-gradient-to-br from-logo-blue/5 to-logo-gold/5 border border-logo-gold/20">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground/70 mb-2">
                        Your First and Second Name
                      </label>
                      <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full px-4 py-2 border border-logo-gold/30 rounded-lg focus:border-logo-gold/60 focus:outline-none bg-white dark:bg-slate-900 text-foreground"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground/70 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        placeholder="Enter your phone number"
                        className="w-full px-4 py-2 border border-logo-gold/30 rounded-lg focus:border-logo-gold/60 focus:outline-none bg-white dark:bg-slate-900 text-foreground"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground/70 mb-2">
                        Amount (Shillings)
                      </label>
                      <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="Enter amount"
                        className="w-full px-4 py-2 border border-logo-gold/30 rounded-lg focus:border-logo-gold/60 focus:outline-none bg-white dark:bg-slate-900 text-foreground"
                      />
                    </div>
                    <Button
                      onClick={handlePayment}
                      disabled={isLoading || !customerName || !phoneNumber || !amount}
                      className="w-full bg-gradient-to-r from-logo-gold to-logo-gold hover:from-logo-gold/90 hover:to-logo-gold/90 text-white py-6 text-base font-bold disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          Proceed to Payment
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </div>
                </div>

                <p className="text-xs text-foreground/60 text-center">
                  Your payment is secure and encrypted.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Payment;
