import { useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, Phone, X } from 'lucide-react';
import type { AnnouncementConfig } from '../types';

interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
  announcement: AnnouncementConfig;
  prefilledTopic?: string;
}

export function SupportModal({
  isOpen,
  onClose,
  announcement,
  prefilledTopic,
}: SupportModalProps) {
  const [message, setMessage] = useState(
    prefilledTopic ||
      'Habari TECH HUB SERVICES DESK 1, nahitaji msaada wa haraka kuhusu huduma zenu.'
  );
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const whatsappUrl = `https://wa.me/${announcement.adminWhatsapp}?text=${encodeURIComponent(
    message
  )}`;

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(announcement.adminPhone);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-gray-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="support-modal-title"
    >
      <div className="bg-[#fef9c3] border-2 border-[#ca8a04] rounded-t-3xl sm:rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[#ca8a04]/30 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <MessageCircle className="w-5 h-5 text-[#16a34a]" />
            <h2
              id="support-modal-title"
              className="text-base font-extrabold text-gray-950"
            >
              Msaada wa Moja kwa Moja
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Funga dirisha"
            className="w-10 h-10 rounded-lg border border-[#ca8a04] bg-[#fde047] text-gray-900 flex items-center justify-center hover:bg-[#facc15] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#ca8a04]/25">
            <div>
              <p className="text-xs font-bold text-[#854d0e]">
                Namba ya Msimamizi (Dar es Salaam / Tanzania)
              </p>
              <p className="text-base font-extrabold font-mono tabular-nums text-gray-950 mt-0.5 flex items-center gap-2">
                <Phone className="w-4 h-4 text-gray-800" />
                <span>{announcement.adminPhone}</span>
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopyPhone}
              className="px-3 py-2 rounded-lg border border-[#ca8a04] bg-[#fde047] hover:bg-[#facc15] text-xs font-bold text-gray-900 flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#16a34a]" />
                  <span>Imenakiliwa</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Nakili</span>
                </>
              )}
            </button>
          </div>

          <div>
            <label
              htmlFor="wa-message"
              className="block text-xs font-extrabold text-gray-900 mb-1.5"
            >
              Ujumbe wa WhatsApp kwa Dawati
            </label>
            <textarea
              id="wa-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#ca8a04] bg-white text-gray-950 text-sm font-medium focus:outline-none focus:border-gray-950"
            />
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 px-4 rounded-xl bg-gray-900 text-[#fef08a] text-sm font-extrabold flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-[#22c55e]" />
            <span>Fungua WhatsApp Sasa</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <p className="text-xs text-gray-700 font-medium text-center">
            Saa za Kazi: Jumatatu – Jumapili · 08:00 Asubuhi – 22:00 Usiku
          </p>
        </div>
      </div>
    </div>
  );
}
