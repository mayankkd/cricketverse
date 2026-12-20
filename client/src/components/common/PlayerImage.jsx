import React, { useState } from 'react';
import { Info } from 'lucide-react';

export const PlayerImage = ({
  player,
  className = 'w-full h-full object-cover object-top',
  showAttribution = false,
  format = 't20'
}) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [showCreditTooltip, setShowCreditTooltip] = useState(false);

  if (!player) return null;

  const formatKey = (format || 't20').toLowerCase();
  const formatImg = player.formatSpecificImage?.[formatKey];
  const photoUrl = formatImg || player.imageUrl || player.avatarUrl;

  const getInitials = () => {
    if (typeof player.shortName === 'string' && player.shortName.trim().length > 0) {
      const parts = player.shortName.trim().split(/\s+/).map(p => p[0] || '').join('');
      return (parts.slice(0, 3) || 'CR').toUpperCase();
    }
    const nameStr = (typeof player.name === 'string' && player.name.trim().length > 0)
      ? player.name.trim()
      : (typeof player.playerName === 'string' && player.playerName.trim().length > 0)
      ? player.playerName.trim()
      : 'CR';
    return nameStr.slice(0, 2).toUpperCase();
  };

  const initials = getInitials();

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-stadium-850">
      {/* Loading Skeleton */}
      {!imageLoaded && !imageError && photoUrl && (
        <div className="absolute inset-0 bg-stadium-800 animate-pulse flex items-center justify-center">
          <div className="w-6 h-6 rounded-full border-2 border-stadium-700 border-t-pitch-500 animate-spin" />
        </div>
      )}

      {/* Actual Player Photograph */}
      {photoUrl && !imageError ? (
        <img
          src={photoUrl}
          alt={player.name || player.playerName || 'Player'}
          loading="lazy"
          decoding="async"
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageError(true)}
          className={`${className} transition-opacity duration-200 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ) : null}

      {/* Clean Test Cricket Fallback Badge */}
      {(!photoUrl || imageError) && (
        <div className="w-full h-full bg-stadium-800 flex flex-col items-center justify-center p-3 text-center select-none border border-stadium-700">
          <div className="w-11 h-11 rounded-full bg-white border border-stadium-700 flex items-center justify-center mb-1.5">
            <span className="font-display font-bold text-lg text-pitch-500 tracking-wider">
              {initials}
            </span>
          </div>
          <span className="text-[10px] font-mono text-ink-700 font-semibold uppercase">
            #{player.jerseyNumber || 18} • {player.countryFlag || '🏏'}
          </span>
          <span className="text-[9px] font-mono text-ink-500 uppercase tracking-wider truncate max-w-[90%]">
            {player.shortName || player.name || player.playerName || 'Cricketer'}
          </span>
        </div>
      )}

      {/* Legal Attribution Pill */}
      {showAttribution && (player.attribution || player.imageSource) && (
        <div className="absolute bottom-1 right-1 z-20">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setShowCreditTooltip(!showCreditTooltip);
            }}
            aria-label={`Photo licence attribution for ${player.name || player.playerName || 'player'}`}
            className="p-1 rounded bg-white/90 hover:bg-white text-ink-700 hover:text-pitch-500 border border-stadium-700 transition-colors text-[9px] focus-visible:ring-1 focus-visible:ring-pitch-500 focus-visible:outline-none"
            title="Image Source & Licence"
          >
            <Info className="w-3 h-3" />
          </button>

          {showCreditTooltip && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute bottom-6 right-0 w-48 p-2 rounded-lg bg-white border border-stadium-700 shadow-xl text-[10px] font-mono text-ink-700 z-50"
            >
              <p className="font-bold text-ink-900 mb-0.5 truncate">{player.name || player.playerName || 'Cricketer'}</p>
              <p className="text-ink-500 truncate">Source: {player.imageSource || 'Wikimedia Commons'}</p>
              <p className="text-ink-500 truncate">Credit: {player.attribution || 'Open Media Archive'}</p>
              <p className="text-pitch-500 font-semibold mt-1">Licence: {player.licenceInfo || 'CC BY-SA 4.0'}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
