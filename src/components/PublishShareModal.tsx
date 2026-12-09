import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Globe,
  MessageCircle,
  Share2,
  X,
} from 'lucide-react';

interface PublishShareModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DEFAULT_PUBLIC_URL =
  'https://ais-pre-5oa7no3brmotfmj5bomonn-1031286491888.europe-west2.run.app';

export function PublishShareModal({ isOpen, onClose }: PublishShareModalProps) {
  const [portalUrl, setPortalUrl] = useState(DEFAULT_PUBLIC_URL);
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    const cleanUrl = portalUrl.trim() || DEFAULT_PUBLIC_URL;

    QRCode.toDataURL(cleanUrl, {
      width: 240,
      margin: 1,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#111827',
        light: '#ffffff',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        // Ignore QR generation error gracefully
      });

    return () => {
      active = false;
    };
  }, [isOpen, portalUrl]);

  if (!isOpen) return null;

  const cleanUrl = portalUrl.trim() || DEFAULT_PUBLIC_URL;

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(cleanUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: 'TECH HUB SERVICES DESK 1',
          text: 'Karibu TECH HUB SERVICES DESK 1 kwa huduma za Leseni ya Biashara, Cheti cha TIN, Kitambulisho cha NIDA, Lipa QR na huduma nyingine.',
          url: cleanUrl,
        });
        return;
      } catch {
        // Fallback to copy
      }
    }
    await handleCopyUrl();
  };

  const handleDownloadQr = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.download = 'tech-hub-services-desk-1-qr.png';
    link.href = qrDataUrl;
    link.click();
  };

  const whatsappShareHref = `https://wa.me/?text=${encodeURIComponent(
    `Karibu TECH HUB SERVICES DESK 1 kupata huduma za nyaraka na malipo papo hapo: ${cleanUrl}`
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 bg-gray-950/65 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="publish-share-title"
    >
      <div className="bg-[#fef9c3] border-2 border-[#ca8a04] rounded-t-3xl sm:rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[#ca8a04]/30 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Globe className="w-5 h-5 text-[#16a34a]" />
            <h2
              id="publish-share-title"
              className="text-base font-extrabold text-gray-950"
            >
              Chapisha &amp; Shiriki Mfumo Mtandaoni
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
          {/* Live Shared URL Input + Copy */}
          <div>
            <label
              htmlFor="portal-share-url"
              className="block text-xs font-extrabold text-gray-900 mb-1.5"
            >
              Kiungo cha Mfumo (Live Public URL)
            </label>
            <div className="flex items-center gap-2">
              <input
                id="portal-share-url"
                type="url"
                value={portalUrl}
                onChange={(e) => setPortalUrl(e.target.value)}
                className="flex-1 px-3 py-2.5 rounded-xl border border-[#ca8a04] bg-white text-xs font-mono font-bold text-gray-950 focus:outline-none focus:border-gray-950"
              />
              <button
                type="button"
                onClick={handleCopyUrl}
                className="px-3.5 py-2.5 rounded-xl bg-gray-900 text-[#fef08a] text-xs font-extrabold flex items-center gap-1.5 hover:bg-gray-800 cursor-pointer shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#22c55e]" />
                    <span>Imenakiliwa</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Nakili</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* QR Code & Quick Actions */}
          <div className="bg-white border border-[#ca8a04]/50 rounded-2xl p-4 flex flex-col sm:flex-row items-center gap-4">
            <div className="w-[132px] h-[132px] bg-white border border-slate-200 rounded-xl p-1.5 shrink-0 flex items-center justify-center">
              {qrDataUrl ? (
                <img
                  src={qrDataUrl}
                  alt="QR Code ya TECH HUB SERVICES DESK 1"
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="w-full h-full bg-slate-100 rounded-lg" />
              )}
            </div>

            <div className="flex-1 space-y-2.5 w-full">
              <p className="text-xs font-bold text-gray-900 leading-relaxed">
                Wateja wanaweza kuchanganua QR hii au kutumia kiungo kufungua dawati la huduma moja kwa moja kwenye simu zao.
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleDownloadQr}
                  className="px-3 py-2 rounded-lg border border-[#ca8a04] bg-[#fde047] hover:bg-[#facc15] text-xs font-extrabold text-gray-950 flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Pakua QR (PNG)</span>
                </button>
                <a
                  href={cleanUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded-lg border border-gray-300 bg-slate-100 hover:bg-slate-200 text-xs font-extrabold text-gray-900 flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Fungua Tovuti</span>
                </a>
              </div>
            </div>
          </div>

          {/* Share CTA Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handleNativeShare}
              className="w-full py-3 px-4 rounded-xl bg-gray-900 text-[#fef08a] text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors cursor-pointer"
            >
              <Share2 className="w-4 h-4 shrink-0" />
              <span>Shiriki Link Sasa</span>
            </button>

            <a
              href={whatsappShareHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-xl bg-[#16a34a] text-white text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 hover:bg-[#15803d] transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>Tuma WhatsApp</span>
            </a>
          </div>

          <p className="text-[11px] font-medium text-gray-800 leading-relaxed border-t border-[#ca8a04]/25 pt-3">
            Kidokezo: Ili mabadiliko yako mapya yaonekane kwa wote kwenye kiungo cha umma, hakikisha pia umebonyeza kitufe cha <strong>Deploy / Share</strong> kilicho juu kulia mwa dirisha la AI Studio.
          </p>
        </div>
      </div>
    </div>
  );
}
