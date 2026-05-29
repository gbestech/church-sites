import React, { useState } from "react";
import {
  Heart,
  CreditCard,
  Calendar,
  User,
  Mail,
  Phone,
  DollarSign,
} from "lucide-react";
import api from "../services/api";

const Donation = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    amount: "",
    donationType: "one-time",
    paymentMethod: "card",
    message: "",
    isAnonymous: false,
    dedicateTo: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState({ type: "", text: "" });

  const donationAmounts = [1000, 2000, 5000, 10000, 25000, 50000];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
    // Clear submit message when user makes changes
    if (submitMessage.text) {
      setSubmitMessage({ type: "", text: "" });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (formData.phone && !/^[0-9+\-\s()]{10,}$/.test(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number";
    }

    if (!formData.amount) {
      newErrors.amount = "Please enter or select an amount";
    } else if (isNaN(formData.amount) || parseFloat(formData.amount) <= 0) {
      newErrors.amount = "Please enter a valid amount";
    } else if (parseFloat(formData.amount) < 100) {
      newErrors.amount = "Minimum donation amount is ₦100";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

 const handleSubmit = async (e) => {
   e.preventDefault();
   console.log("Submit button clicked");

   if (!validateForm()) {
     console.log("Validation failed", errors);
     return;
   }

   setIsSubmitting(true);
   setSubmitMessage({ type: "info", text: "Processing your donation..." });

   try {
     console.log("Sending donation data:", formData);

     const response = await api.post("/donations/", {
       full_name: formData.fullName,
       email: formData.email,
       phone: formData.phone,
       donation_type: formData.donationType,
       amount: parseFloat(formData.amount),
       payment_method: formData.paymentMethod,
       message: formData.message,
       is_anonymous: formData.isAnonymous,
       dedicate_to: formData.dedicateTo,
     });

     console.log("Response received:", response.status, response.data);

     // Check if response is successful (status 201 or 200)
     if (response.status === 201 || response.status === 200) {
       const donationData = response.data;

       setSubmitMessage({
         type: "success",
         text: `Thank you for your donation of ${formatNaira(formData.amount)}! ${donationData.transaction_id ? `Transaction ID: ${donationData.transaction_id}` : ""}`,
       });

       // Reset form
       setFormData({
         fullName: "",
         email: "",
         phone: "",
         amount: "",
         donationType: "one-time",
         paymentMethod: "card",
         message: "",
         isAnonymous: false,
         dedicateTo: "",
       });

       // Clear success message after 5 seconds
       setTimeout(() => {
         setSubmitMessage({ type: "", text: "" });
       }, 5000);
     }
   } catch (error) {
     console.error("Donation failed:", error);
     console.error(
       "Error response:",
       error.response?.status,
       error.response?.data,
     );

     // Don't redirect to login for donation errors
     let errorMessage =
       "There was an error processing your donation. Please try again.";

     if (error.response?.data?.errors) {
       const errors = Object.values(error.response.data.errors);
       errorMessage = errors.join(", ");
     } else if (error.response?.data?.message) {
       errorMessage = error.response.data.message;
     } else if (error.response?.data?.detail) {
       errorMessage = error.response.data.detail;
     }

     setSubmitMessage({
       type: "error",
       text: errorMessage,
     });

     // Clear error message after 5 seconds
     setTimeout(() => {
       setSubmitMessage({ type: "", text: "" });
     }, 5000);
   } finally {
     setIsSubmitting(false);
   }
 };

  // Format currency in Naira
  const formatNaira = (amount) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container-custom max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-church-primary rounded-full mb-4">
            <Heart className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-church-navy mb-4">
            Make a Donation
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Your generous gift helps us continue our mission of serving the
            community and spreading hope to those in need.
          </p>
        </div>

        {/* Submit Message Display */}
        {submitMessage.text && (
          <div
            className={`mb-6 p-4 rounded-lg ${
              submitMessage.type === "success"
                ? "bg-green-100 text-green-700 border border-green-300"
                : submitMessage.type === "error"
                  ? "bg-red-100 text-red-700 border border-red-300"
                  : "bg-blue-100 text-blue-700 border border-blue-300"
            }`}
          >
            {submitMessage.text}
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-8">
          {/* Donation Form */}
          <div className="md:col-span-2">
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-xl shadow-lg p-6 md:p-8"
            >
              {/* Personal Information */}
              <div className="mb-6">
                <h2 className="text-xl font-bold text-church-navy mb-4 flex items-center">
                  <User className="w-5 h-5 mr-2 text-church-primary" />
                  Personal Information
                </h2>

                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-church-primary ${
                        errors.fullName ? "border-red-500" : "border-gray-300"
                      }`}
                      placeholder="John Doe"
                    />
                    {errors.fullName && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-church-primary ${
                        errors.email ? "border-red-500" : "border-gray-300"
                      }`}
                      placeholder="john@example.com"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Phone Number (Optional)
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-church-primary"
                      placeholder="+234 123 456 7890"
                    />
                  </div>
                </div>
              </div>

              {/* Donation Details */}
              <div className="mb-6">
                <h2 className="text-xl font-bold text-church-navy mb-4 flex items-center">
                  <DollarSign className="w-5 h-5 mr-2 text-church-primary" />
                  Donation Details
                </h2>

                {/* Donation Type */}
                <div className="mb-4">
                  <label className="block text-gray-700 font-medium mb-2">
                    Donation Type
                  </label>
                  <div className="flex gap-4">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="donationType"
                        value="one-time"
                        checked={formData.donationType === "one-time"}
                        onChange={handleChange}
                        className="mr-2 text-church-primary"
                      />
                      One-time
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="donationType"
                        value="monthly"
                        checked={formData.donationType === "monthly"}
                        onChange={handleChange}
                        className="mr-2 text-church-primary"
                      />
                      Monthly
                    </label>
                  </div>
                </div>

                {/* Amount */}
                <div className="mb-4">
                  <label className="block text-gray-700 font-medium mb-2">
                    Donation Amount *
                  </label>
                  <div className="grid grid-cols-3 md:grid-cols-6 gap-2 mb-3">
                    {donationAmounts.map((amount) => (
                      <button
                        key={amount}
                        type="button"
                        onClick={() => {
                          setFormData({
                            ...formData,
                            amount: amount.toString(),
                          });
                          if (errors.amount) {
                            setErrors({ ...errors, amount: "" });
                          }
                        }}
                        className={`py-2 px-3 rounded-lg border transition ${
                          formData.amount === amount.toString()
                            ? "bg-church-primary text-white border-church-primary"
                            : "border-gray-300 hover:border-church-primary text-gray-700"
                        }`}
                      >
                        ₦{amount.toLocaleString()}
                      </button>
                    ))}
                  </div>
                  <div>
                    <label className="block text-gray-600 text-sm mb-1">
                      Or enter custom amount:
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-2 text-gray-500">
                        ₦
                      </span>
                      <input
                        type="number"
                        name="amount"
                        value={formData.amount}
                        onChange={handleChange}
                        className={`w-full pl-8 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-church-primary ${
                          errors.amount ? "border-red-500" : "border-gray-300"
                        }`}
                        placeholder="Enter amount"
                        step="100"
                        min="100"
                      />
                    </div>
                    {errors.amount && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.amount}
                      </p>
                    )}
                  </div>
                </div>

                {/* Payment Method */}
                <div className="mb-4">
                  <label className="block text-gray-700 font-medium mb-2">
                    Payment Method
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="card"
                        checked={formData.paymentMethod === "card"}
                        onChange={handleChange}
                        className="mr-3"
                      />
                      <CreditCard className="w-5 h-5 mr-2 text-gray-600" />
                      <span>Credit / Debit Card</span>
                    </label>
                    <label className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="bank"
                        checked={formData.paymentMethod === "bank"}
                        onChange={handleChange}
                        className="mr-3"
                      />
                      <Calendar className="w-5 h-5 mr-2 text-gray-600" />
                      <span>Bank Transfer</span>
                    </label>
                    <label className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="ussd"
                        checked={formData.paymentMethod === "ussd"}
                        onChange={handleChange}
                        className="mr-3"
                      />
                      <span>USSD Transfer</span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Additional Information */}
              <div className="mb-6">
                <h2 className="text-xl font-bold text-church-navy mb-4">
                  Additional Information
                </h2>

                <div className="mb-4">
                  <label className="flex items-center mb-3">
                    <input
                      type="checkbox"
                      name="isAnonymous"
                      checked={formData.isAnonymous}
                      onChange={handleChange}
                      className="mr-2"
                    />
                    <span>Make this donation anonymous</span>
                  </label>
                </div>

                <div className="mb-4">
                  <label className="block text-gray-700 font-medium mb-2">
                    Dedicate this donation to (Optional)
                  </label>
                  <input
                    type="text"
                    name="dedicateTo"
                    value={formData.dedicateTo}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-church-primary"
                    placeholder="In memory of / In honor of..."
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Message (Optional)
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-church-primary"
                    placeholder="Leave a message of encouragement..."
                  ></textarea>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                onClick={(e) => console.log("Button clicked directly")} // Debug
                className="w-full bg-church-primary text-white py-3 rounded-lg font-semibold hover:bg-church-secondary transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center">
                    <svg
                      className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Processing...
                  </span>
                ) : (
                  `Donate ${formData.amount ? formatNaira(formData.amount) : "₦0"}`
                )}
              </button>

              <p className="text-xs text-gray-500 text-center mt-4">
                Your donation is secure and encrypted. We never store your
                payment information.
              </p>
            </form>
          </div>

          {/* Sidebar - Impact Information */}
          <div className="md:col-span-1">
            <div className="bg-gradient-to-br from-church-primary to-church-secondary text-white rounded-xl shadow-lg p-6 mb-6">
              <h3 className="text-xl font-bold mb-3">Your Impact</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-3xl font-bold">₦5,000</p>
                  <p className="text-sm opacity-90">
                    Provides meals for 10 families
                  </p>
                </div>
                <div>
                  <p className="text-3xl font-bold">₦10,000</p>
                  <p className="text-sm opacity-90">
                    Supports a youth program for a month
                  </p>
                </div>
                <div>
                  <p className="text-3xl font-bold">₦50,000</p>
                  <p className="text-sm opacity-90">
                    Helps renovate community spaces
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-church-navy mb-3">
                Why Donate?
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li>✓ Support community outreach programs</li>
                <li>✓ Help those in need</li>
                <li>✓ Fund youth and family activities</li>
                <li>✓ Maintain our facilities</li>
                <li>✓ Spread the message of hope</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 mt-6">
              <h3 className="text-lg font-bold text-church-navy mb-3">
                Tax Information
              </h3>
              <p className="text-gray-600 text-sm">
                All donations are tax-deductible. You will receive a receipt via
                email for your records.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Donation;
