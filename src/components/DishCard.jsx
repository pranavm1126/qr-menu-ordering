import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { formatCurrency } from '../utils/storage';

const TAG_LABELS = {
  'chefs-pick': "Chef's Pick",
  vegetarian: 'Vegetarian',
  vegan: 'Vegan',
  'gluten-free': 'GF',
  spicy: 'Spicy',
};

export default function DishCard({ item, onOpenDish }) {
  const [imgError, setImgError] = useState(false);

  return (
    <button type="button" className="dish-card" onClick={() => onOpenDish(item)}>
      <div className="dish-media" style={{ background: item.gradient }}>
        {!imgError && item.image ? (
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <span className="dish-fallback" aria-hidden="true">
            {item.emoji}
          </span>
        )}
        <span className="dish-prep-badge">{item.prepTime}</span>
      </div>

      <div className="dish-body">
        <div className="dish-top">
          <div className="dish-title-row">
            <h3 className="dish-name">{item.name}</h3>
          </div>
          <p className="dish-desc">{item.description}</p>
          {item.tags.length > 0 && (
            <div className="dish-tags">
              {item.tags.map((tag) => (
                <span key={tag} className={`tag-pill tag-${tag}`}>
                  {TAG_LABELS[tag] || tag}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="dish-footer">
          <span className="dish-price">{formatCurrency(item.price)}</span>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 3,
              fontSize: 12.5,
              fontWeight: 600,
              color: 'var(--ink-muted)',
            }}
          >
            Details <ChevronRight size={14} />
          </span>
        </div>
      </div>
    </button>
  );
}
