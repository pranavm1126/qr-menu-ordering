import { useEffect, useState } from 'react';
import { Clock, Flame, X } from 'lucide-react';
import { formatCurrency } from '../utils/storage';

const TAG_LABELS = {
  'chefs-pick': "Chef's Pick",
  vegetarian: 'Vegetarian',
  vegan: 'Vegan',
  'gluten-free': 'Gluten-Free',
  spicy: 'Spicy',
};

export default function DishModal({ item, onClose }) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [item]);

  if (!item) return null;

  return (
    <div className="overlay" onClick={onClose}>
      <div
        className="modal-sheet"
        role="dialog"
        aria-modal="true"
        aria-label={item.name}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sheet-header">
          <h2 className="sheet-title">{item.name}</h2>
          <button type="button" className="close-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="sheet-body">
          <div
            style={{
              height: 200,
              borderRadius: 16,
              overflow: 'hidden',
              background: item.gradient,
              display: 'grid',
              placeItems: 'center',
              marginBottom: 14,
            }}
          >
            {!imgError && item.image ? (
              <img
                src={item.image}
                alt={item.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                onError={() => setImgError(true)}
              />
            ) : (
              <span style={{ fontSize: 64 }}>{item.emoji}</span>
            )}
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              marginBottom: 10,
            }}
          >
            <div style={{ display: 'flex', gap: 14, fontSize: 12.5, color: 'var(--ink-muted)' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <Clock size={14} /> {item.prepTime}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <Flame size={14} /> {item.calories} kcal
              </span>
            </div>

            <span style={{ fontWeight: 700, fontSize: 18, color: 'var(--ink)' }}>
              {formatCurrency(item.price)}
            </span>
          </div>

          {item.tags.length > 0 && (
            <div className="dish-tags" style={{ marginBottom: 12 }}>
              {item.tags.map((tag) => (
                <span key={tag} className={`tag-pill tag-${tag}`}>
                  {TAG_LABELS[tag] || tag}
                </span>
              ))}
            </div>
          )}

          <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.55, color: 'var(--ink-muted)' }}>
            {item.description}
          </p>

          {item.modifierGroups && item.modifierGroups.length > 0 && (
            <div style={{ marginTop: 18 }}>
              {item.modifierGroups.map((group) => (
                <div key={group.id} className="modifier-group">
                  <div className="modifier-group-header">
                    <span className="modifier-group-title">{group.title}</span>
                  </div>

                  <div
                    style={{
                      border: '1px solid var(--border)',
                      borderRadius: 12,
                      overflow: 'hidden',
                    }}
                  >
                    {group.options.map((opt, idx) => (
                      <div
                        key={opt.id}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '10px 13px',
                          fontSize: 13.5,
                          background: 'var(--bg)',
                          borderTop: idx > 0 ? '1px solid var(--border)' : 'none',
                        }}
                      >
                        <span>{opt.label}</span>
                        <span style={{ fontWeight: 600, color: 'var(--ink-muted)' }}>
                          {opt.priceDelta > 0 ? `+${formatCurrency(opt.priceDelta)}` : 'Included'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div
            style={{
              marginTop: 18,
              padding: '11px 14px',
              borderRadius: 12,
              background: 'var(--surface-muted)',
              fontSize: 12.5,
              color: 'var(--ink-muted)',
              textAlign: 'center',
            }}
          >
            Ready to order? Let your server know when you’re set.
          </div>
        </div>
      </div>
    </div>
  );
}
