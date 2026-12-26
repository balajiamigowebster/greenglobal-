import { formatINR } from '../services/api';

export const WHATSAPP_NUMBER = '917603892417';

export function getWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function openWhatsApp(message) {
  window.open(getWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
}

export function openWhatsAppProductOrder(product, quantity = 1) {
  const qty = Math.max(1, Number(quantity) || 1);
  const priceText =
    product.price > 0 ? formatINR(product.price) : 'Price on Request';
  const totalText =
    product.price > 0 ? formatINR(product.price * qty) : 'Price on Request';

  const lines = [
    'Hello Green Global Landscape! 🌿',
    'I would like to place an order:',
    '',
    `*Product:* ${product.name}`,
    product.variant ? `*Model / Variant:* ${product.variant}` : null,
    `*Category:* ${product.category}`,
    `*Quantity:* ${qty}`,
    `*Unit Price:* ${priceText}`,
    `*Total:* ${totalText}`,
    '',
    'Please confirm availability and delivery details.',
  ].filter((line) => line !== null);

  openWhatsApp(lines.join('\n'));
}

export function openWhatsAppCartOrder(items, summary, orderInfo = null) {
  const itemLines = items.map(
    (item, index) =>
      `${index + 1}. *${item.name}* (${item.variant || item.category}) × ${
        item.quantity
      } — ${formatINR(item.price * item.quantity)}`
  );

  const lines = [
    'Hello Green Global Landscape! 🌿',
    orderInfo?.orderId
      ? `New Order Confirmation (*${orderInfo.orderId}*):`
      : 'I would like to place an order for the following items:',
    '',
    ...itemLines,
    '',
    `*Subtotal:* ${formatINR(summary.subtotal)}`,
    `*Shipping:* ${summary.shipping === 0 ? 'FREE' : formatINR(summary.shipping)}`,
    `*Total Payable:* ${formatINR(summary.total)}`,
  ];

  if (orderInfo?.customer) {
    const c = orderInfo.customer;
    lines.push(
      '',
      '*Delivery Details:*',
      `Name: ${c.fullName}`,
      `Phone: ${c.phone}`,
      `Address: ${c.address}${c.city ? `, ${c.city}` : ''}${
        c.pincode ? ` - ${c.pincode}` : ''
      }`
    );
    if (orderInfo.notes) {
      lines.push(`Notes: ${orderInfo.notes}`);
    }
  }

  openWhatsApp(lines.join('\n'));
}
