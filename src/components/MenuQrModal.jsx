import { useEffect, useState } from 'react';
import { Check, Copy, QrCode, Wifi, X } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { RESTAURANT_INFO } from '../data/menuData';
import { getMenuUrl } from '../utils/storage';

export default function MenuQrModal({ isOpen, onClose }) {
  const [qrUrl, setQrUrl] = useState(() => getMenuUrl());
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setQrUrl(getMenuUrl());
      setCopied(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const trimmedUrl = qrUrl.trim() || getMenuUrl();
  const isPrivateLan = /^https?:\/\/(192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(
    trimmedUrl
  );

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(trimmedUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  }

  return (
    <div className="overlay" onClick={onClose}>
      <div
        className="modal-sheet"
        role="dialog"
        aria-modal="true"
        aria-label="Universal Menu QR Code"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sheet-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <QrCode size={20} color="var(--accent)" />
            <h2 className="sheet-title">Menu QR Code</h2>
          </div>
          <button type="button" className="close-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="sheet-body">
          <p style={{ margin: '0 0 14px', fontSize: 13.5, color: 'var(--ink-muted)' }}>
            One shared QR code for every table at <strong>{RESTAURANT_INFO.name}</strong> — scan with your phone camera to open the menu.
          </p>

          <div
            style={{
              padding: 20,
              borderRadius: 18,
              background: 'var(--bg)',
              border: '1px solid var(--border)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <div
              style={{
                padding: 14,
                background: '#fff',
                borderRadius: 16,
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <QRCodeSVG value={trimmedUrl} size={196} level="M" fgColor="#1e1b18" />
            </div>

            <div style={{ textAlign: 'center', width: '100%' }}>
              <div style={{ fontWeight: 700, fontSize: 15 }}>
                Scan to View Digital Menu
              </div>

              <input
                type="url"
                aria-label="QR destination URL"
                value={qrUrl}
                onChange={(e) => setQrUrl(e.target.value)}
                className="search-input"
                style={{
                  height: 38,
                  padding: '0 12px',
                  fontSize: 12.5,
                  marginTop: 8,
                  textAlign: 'center',
                }}
              />
            </div>

            {isPrivateLan && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: 12,
                  color: 'var(--accent-dark)',
                  background: 'var(--accent-soft)',
                  padding: '8px 12px',
                  borderRadius: 10,
                  width: '100%',
                  justifyContent: 'center',
                }}
              >
                <Wifi size={14} />
                <span>Connect your phone to the same Wi-Fi to scan locally</span>
              </div>
            )}

            <button type="button" className="secondary-btn" onClick={handleCopy}>
              {copied ? <Check size={14} color="#16a34a" /> : <Copy size={14} />}
              {copied ? 'Menu Link Copied' : 'Copy Menu Link'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
