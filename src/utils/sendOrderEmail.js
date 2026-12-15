import emailjs from "@emailjs/browser";
import { getDisplayPrice } from "./priceFormatter";


const sendOrderEmail = async ( 
  customerEmail,
  orderNumber,
  cartItems,
  totalPrice) => {
  if (!customerEmail.trim()) {
    alert("Please enter your email address");
    return;
  }

  const templateParams = {
    email: customerEmail,
    order_id: orderNumber,

    orders: cartItems.map((item) => ({
      name: item.title,
      units: item.quantity,
      price: getDisplayPrice(item),
      image_url: item.thumbnail,
    })),

    cost: {
      shipping: 0,
      tax: 0,
      total: totalPrice,
    },
  };

  try {
    const response = await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      templateParams,
      {
        publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      }
    );

    console.log("Email sent:", response.status);
    console.log("Service:", import.meta.env.VITE_EMAILJS_SERVICE_ID);
    console.log("Template:", import.meta.env.VITE_EMAILJS_TEMPLATE_ID);
    console.log("Public Key:", import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
    alert("Order confirmation email sent successfully!");
  } catch (error) {
    console.error("Email error:", error);
    console.error("Email error:", error.status);
    console.error("Email error:", error.text);

    alert("Failed to send email. Please try again.");
  }
};

export {sendOrderEmail}