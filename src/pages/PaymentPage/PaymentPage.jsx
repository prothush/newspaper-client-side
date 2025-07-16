import { use, useEffect, useState } from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { AuthContext } from "../../Contexts/AuthContext/AuthProvider";
import useUserRole from "../../hooks/useUserRole";

const PaymentPage = () => {
  const { axiosSecure } = useAxiosSecure();
  const stripe = useStripe();
  const elements = useElements();
  const { user } = use(AuthContext);
  const navigate = useNavigate();
  const plan = JSON.parse(localStorage.getItem("subscriptionPlan"));
  const [clientSecret, setClientSecret] = useState("");
  const { refetch } = useUserRole()

  useEffect(() => {
    if (plan?.price) {
      axiosSecure.post("/create-payment-intent", { price: plan.price })
        .then(res => {
          setClientSecret(res.data.clientSecret)
        });
    }
  }, []);
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) return;

    const card = elements.getElement(CardElement);
    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card,
    });

    if (error) return toast.error(error.message);

    const { paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
      payment_method: paymentMethod.id,
    });

    if (paymentIntent.status === "succeeded") {
      // calculate premiumTaken time
      const premiumTaken = new Date(Date.now() + plan.value * 60 * 1000).toISOString();

      await axiosSecure.patch(`/users/premium/${user.email}`, { premiumTaken });

      toast.success("Subscription successful!");
      navigate("/premium-articles");
      refetch()
    }
  };

  return (
    <div className="h-auto lg:min-h-screen lg:flex flex-col justify-center my-10">
      <div>
        <div className="max-w-lg mx-auto mt-10 p-6 bg-base-200 rounded">
          <h2 className="text-2xl font-bold mb-4">Pay ৳{plan.price} for {plan.label}</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <CardElement className="p-4 bg-white border rounded" />
            <button className="btn btn-primary w-full" type="submit" disabled={!stripe}>
              Pay Now
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
