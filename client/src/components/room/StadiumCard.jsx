import React, { useState } from 'react';
import { Check } from 'lucide-react';

export const StadiumCard = ({
  stadium,
  isSelected = false,
  isHost = false,
  onSelect = null,
  showFullDetails = true
}) => {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  if (!stadium) return null;

  return (
    <div
      onClick={() => {
        if (isHost && onSelect) {
          onSelect(stadium);
        }
      }}
      className={`relative overflow-hidden rounded-xl border transition-colors ${
        isHost ? 'cursor-pointer hover:border-pitch-500' : ''
      } ${
        isSelected
          ? 'bg-white border-pitch-500 ring-1 ring-pitch-500'
          : 'bg-white border-stadium-700'
      }`}
    >
      {/* Stadium Photograph */}
      <div className="relative h-36 w-full overflow-hidden bg-stadium-800">
        {!imgLoaded && !imgError && (
          <div className="absolute inset-0 bg-stadium-800 animate-pulse flex items-center justify-center">
            <span className="text-xs font-mono text-ink-500 uppercase">Loading Ground...</span>
          </div>
        )}

        {stadium.imageUrl && !imgError ? (
          <img
            src={stadium.imageUrl}
            alt={stadium.name}
            loading="lazy"
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgError(true)}
            className={`w-full h-full object-cover transition-opacity duration-300 ${
              imgLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ) : (
          <div className="w-full h-full bg-stadium-800 flex flex-col items-center justify-center p-4 text-center">
            <span className="font-display font-bold text-sm uppercase text-ink-700">
              {stadium.name}
            </span>
          </div>
        )}

        {/* Subtle Dark Scrim strictly for photo text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

        {/* Selected Pill */}
        {isSelected && (
          <div className="absolute top-2.5 right-2.5 bg-pitch-500 text-white text-[10px] font-mono font-bold px-2.5 py-0.5 rounded uppercase flex items-center gap-1">
            <Check className="w-3 h-3" /> Selected
          </div>
        )}

        {/* Pitch Type Badge */}
        <div className="absolute top-2.5 left-2.5">
          <span className="text-[10px] font-mono font-semibold uppercase px-2 py-0.5 rounded bg-white/95 text-ink-900 border border-stadium-700">
            {stadium.pitchType} Pitch
          </span>
        </div>

        {/* Bottom Caption on Photo */}
        <div className="absolute bottom-2 left-3 right-3">
          <h4 className="font-display font-bold text-base uppercase text-white leading-tight">
            {stadium.fullName || stadium.name}
          </h4>
          <span className="text-[11px] font-mono text-white/90">
            {stadium.city}, {stadium.country}
          </span>
        </div>
      </div>

      {/* Details & Ground Characteristics */}
      {showFullDetails && (
        <div className="p-3.5 space-y-2.5">
          <p className="text-[11px] text-ink-500 leading-snug line-clamp-2">
            {stadium.boundaryDimensions?.description || 'Classic international cricket ground with authentic pitch behavior.'}
          </p>

          {/* Pace & Spin Ratings */}
          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-stadium-750">
            <div>
              <div className="flex justify-between text-[10px] font-mono text-ink-500 mb-1">
                <span>Pace</span>
                <span className="text-ink-900 font-bold">{stadium.paceSupport}%</span>
              </div>
              <div className="w-full bg-stadium-800 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-pitch-500 h-full rounded-full"
                  style={{ width: `${stadium.paceSupport}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[10px] font-mono text-ink-500 mb-1">
                <span>Spin</span>
                <span className="text-ink-900 font-bold">{stadium.spinSupport}%</span>
              </div>
              <div className="w-full bg-stadium-800 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-electric-400 h-full rounded-full"
                  style={{ width: `${stadium.spinSupport}%` }}
                />
              </div>
            </div>
          </div>

          {/* Boundaries & Bounce */}
          <div className="flex items-center justify-between text-[10px] font-mono text-ink-500 pt-2 border-t border-stadium-750">
            <span>
              Boundaries: <strong className="text-ink-900">{stadium.boundaryDimensions?.straight || 75}m / {stadium.boundaryDimensions?.square || 65}m</strong>
            </span>
            <span>
              Bounce: <strong className="text-pitch-500">{stadium.bounce || 'True'}</strong>
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
