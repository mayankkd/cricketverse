import React from 'react';
import { Zap, CheckSquare, Square } from 'lucide-react';
import { PlayerImage } from './PlayerImage';
import { sound } from '../../services/sound';

export const FutCard = ({
  player,
  onClick,
  compact = false,
  showBidButton = false,
  onBid = null,
  activeFormat = 't20',
  format,
  isComparable = false,
  isSelectedForCompare = false,
  onToggleCompare = null
}) => {
  if (!player) return null;

  // Determine format-specific OVR (1–120 scale)
  const formatKey = (format || activeFormat || 't20').toLowerCase();
  let displayOvr = typeof player.ovr === 'number' ? player.ovr : player.ovr?.[formatKey];

  if (!displayOvr) {
    if (player.formatEligibility?.[formatKey] === false) {
      displayOvr = 'N/A';
    } else {
      displayOvr = typeof player.ovr === 'object'
        ? (player.ovr?.t20 || player.ovr?.odi || player.ovr?.test || player.overallRating || 95)
        : (player.overallRating || 95);
    }
  }

  // Calm Test Cricket card styling — minimal palette
  const currentTier = player.cardTier || 'GOLD';
  const currentVariant = player.cardVariant || 'Peak';

  const isFeaturedTier = currentTier === 'ICON' || currentTier === 'DIAMOND' || currentVariant === 'All-Time Great' || currentVariant === 'Icon';
  const borderClass = isFeaturedTier ? 'border-pitch-500' : 'border-stadium-700';
  const variantBadgeClass = isFeaturedTier
    ? 'bg-pitch-500 text-white font-bold'
    : 'bg-stadium-800 text-ink-700 border border-stadium-700 font-semibold';

  const formatPrice = (price) => {
    if (!price) return '1 pt';
    if (price <= 100) return `${price} pts`;
    const cr = price / 10000000;
    return `₹${cr.toFixed(1)} Cr`;
  };

  // Attributes mapping
  const battingRating = player.attributes?.batting || player.stats?.bat || 80;
  const bowlingRating = player.attributes?.bowling || player.stats?.bwl || 50;
  const fieldingRating = player.attributes?.fielding || player.stats?.fld || 80;
  const powerRating = player.attributes?.powerHitting || player.stats?.pwr || 80;
  const clutchRating = player.attributes?.temperament || player.stats?.clu || 85;
  const fitnessRating = player.attributes?.fitness || 85;

  return (
    <div
      onClick={() => {
        sound.playClick();
        if (onClick) onClick(player);
      }}
      className={`relative cursor-pointer rounded-xl border ${borderClass} hover:border-pitch-500 bg-white overflow-hidden select-none transition-colors`}
    >
      {/* Card Variant Top Bar */}
      <div className="px-3 py-1.5 flex items-center justify-between border-b border-stadium-750 bg-stadium-850">
        <span className={`text-[9px] font-mono tracking-wider px-2 py-0.5 rounded uppercase ${variantBadgeClass}`}>
          {currentVariant}
        </span>

        <div className="flex items-center gap-2">
          <span className="text-[9px] font-mono font-bold text-ink-700 bg-white border border-stadium-700 px-1.5 py-0.5 rounded uppercase">
            {formatKey.toUpperCase()}
          </span>

          {isComparable && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                sound.playClick();
                if (onToggleCompare) onToggleCompare(player);
              }}
              aria-label={`Select ${player.name || 'player'} for comparison`}
              className="text-ink-500 hover:text-pitch-500"
              title="Select for comparison"
            >
              {isSelectedForCompare ? (
                <CheckSquare className="w-4 h-4 text-pitch-500" />
              ) : (
                <Square className="w-4 h-4" />
              )}
            </button>
          )}
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-3">
        {/* Rating, Role & Nation + Player Photo */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col items-center">
            <span
              className="font-display text-4xl font-bold leading-none text-pitch-500"
              title={`OVR: ${displayOvr} (1-120 Scale)`}
            >
              {displayOvr}
            </span>
            <span className="text-[11px] font-bold uppercase tracking-wider text-ink-700 font-display mt-0.5">
              {player.role === 'Batter'
                ? 'BAT'
                : player.role === 'Bowler'
                ? 'BWL'
                : player.role === 'All-Rounder'
                ? 'ALL'
                : 'WK'}
            </span>
            <span className="text-base mt-1" title={player.country}>
              {player.countryFlag || '🏏'}
            </span>
            <span className="text-[9px] font-mono text-ink-500 mt-0.5">
              #{player.jerseyNumber || 18}
            </span>
          </div>

          {/* Player Photograph */}
          <div className="relative w-28 h-32 flex-shrink-0 flex items-center justify-center overflow-hidden rounded-lg bg-stadium-850 border border-stadium-750">
            <PlayerImage
              player={player}
              format={formatKey}
              showAttribution={true}
            />
          </div>
        </div>

        {/* Player Name */}
        <div className="mt-2.5 text-center border-t border-b border-stadium-750 py-1.5 bg-stadium-850">
          <h3 className="font-display text-base font-bold text-ink-900 tracking-wide uppercase truncate">
            {player.shortName || player.name || player.playerName || 'Cricketer'}
          </h3>
          <p className="text-[10px] text-ink-500 truncate font-mono">
            {player.battingStyle || 'Right-hand bat'} • {player.bowlingStyle || 'Right-arm medium'}
          </p>
        </div>

        {/* 6 Key Attributes Grid */}
        <div className="grid grid-cols-3 gap-1.5 my-2.5 bg-stadium-850 p-2 rounded-lg border border-stadium-750">
          <div className="text-center">
            <span className="text-[9px] text-ink-500 block font-mono">BAT</span>
            <span className="text-sm font-bold font-display text-ink-900">{battingRating}</span>
          </div>
          <div className="text-center">
            <span className="text-[9px] text-ink-500 block font-mono">BWL</span>
            <span className="text-sm font-bold font-display text-ink-900">{bowlingRating}</span>
          </div>
          <div className="text-center">
            <span className="text-[9px] text-ink-500 block font-mono">FLD</span>
            <span className="text-sm font-bold font-display text-ink-900">{fieldingRating}</span>
          </div>
          <div className="text-center">
            <span className="text-[9px] text-ink-500 block font-mono">PWR</span>
            <span className="text-sm font-bold font-display text-pitch-500">{powerRating}</span>
          </div>
          <div className="text-center">
            <span className="text-[9px] text-ink-500 block font-mono">CLU</span>
            <span className="text-sm font-bold font-display text-ink-900">{clutchRating}</span>
          </div>
          <div className="text-center">
            <span className="text-[9px] text-ink-500 block font-mono">FIT</span>
            <span className="text-sm font-bold font-display text-ink-900">{fitnessRating}</span>
          </div>
        </div>

        {/* Traits Pills */}
        {Array.isArray(player.specialTraits) && player.specialTraits.length > 0 && !compact && (
          <div className="flex flex-wrap gap-1 mb-2">
            {player.specialTraits.slice(0, 2).map((trait, i) => (
              <span
                key={i}
                className="text-[9px] bg-stadium-800 border border-stadium-700 px-1.5 py-0.5 rounded text-ink-700 font-medium"
              >
                {trait}
              </span>
            ))}
          </div>
        )}

        {/* Price / Action */}
        <div className="flex items-center justify-between pt-1">
          <div>
            <span className="text-[9px] text-ink-500 uppercase tracking-wider block font-mono">
              Valuation
            </span>
            <span className="font-display font-bold text-sm text-pitch-500">
              {formatPrice(player.currentPrice || player.basePrice)}
            </span>
          </div>

          {showBidButton ? (
            <button
              onClick={(e) => {
                e.stopPropagation();
                sound.playBidChime();
                if (onBid) onBid(player);
              }}
              className="bg-pitch-500 hover:bg-pitch-600 text-white font-display uppercase font-bold text-xs px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1"
            >
              <Zap className="w-3 h-3" /> Bid
            </button>
          ) : (
            <span className="text-[10px] font-mono text-ink-700 border border-stadium-700 px-2 py-0.5 rounded bg-stadium-850">
              Profile
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
