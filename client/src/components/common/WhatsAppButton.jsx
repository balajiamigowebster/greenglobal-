import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../../utils/whatsapp';
import './WhatsAppButton.css';

export default function WhatsAppButton() {
  const chatUrl = getWhatsAppUrl(
    'Hello Green Global Landscape! I would like to enquire about your products and landscaping services.'
  );

  return (
    <a
      href={chatUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Chat with Green Global Landscape on WhatsApp"
    >
      <MessageCircle size={24} fill="currentColor" />
      <span>WhatsApp</span>
    </a>
  );
}
