import { SITE } from "@/constants/site";
import type { WhatsAppOrderPayload } from "@/types";

/**
 * Builds a wa.me deep link pre-filled with the customer's order details.
 * Every "Buy Now" button in the product catalog uses this helper.
 */
export function createWhatsAppOrder({
  productName,
  price,
  packSize,
  quantity,
}: WhatsAppOrderPayload): string {
  const total = price * quantity;

  const message = [
    "Hello Me13 Team,",
    "",
    "I would like to order.",
    "",
    `Product Name: ${productName}`,
    `Price: ₹${price}`,
    `Pack: ${packSize}`,
    `Quantity: ${quantity}`,
    `Total: ₹${total}`,
    "",
    "Please share payment details.",
  ].join("\n");

  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function createWhatsAppGeneralInquiry(topic: string): string {
  const message = `Hello Me13 Team,\n\nI have a question about: ${topic}`;
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
