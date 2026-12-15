import { useState } from 'react';
import { ArrowLeft, Check, MoreHorizontal, Send, UserPlus } from 'lucide-react';
import { FrameVariant, LevelStickerVariant } from '../../data/catalogTypes';
import { OrnamentSymbolKind } from '../../data/catalogBordersAndLevels';
import { FrameArt } from './FrameArt';
import { LevelBadgeArt } from './LevelBadgeArt';
import { PrecisionSymbolGlyph } from './RaritySymbolIcon';

interface ProfileCardContentProps {
  displayName?: string;
  handle?: string;
  followedBy?: string;
  frameVariant: FrameVariant;
  levelStickerVariant?: LevelStickerVariant;
  levelNumber?: number;
  symbolKind: OrnamentSymbolKind;
  primary: string;
  secondary: string;
  accent?: string;
  animate?: boolean;
  showShader?: boolean;
  compact?: boolean;
  mouseNorm?: { x: number; y: number };
  onQuickMessage?: () => void;
}

export function ProfileCardContent({
  displayName = 'Alloy',
  handle = '_angel.boss',
  followedBy = 'Seguido por Helena & Kael',
  frameVariant,
  levelStickerVariant,
  levelNumber = 99,
  symbolKind,
  primary,
  secondary,
  animate = true,
  showShader = false,
  compact = false,
  mouseNorm,
  onQuickMessage,
}: ProfileCardContentProps) {
  const [following, setFollowing] = useState(true);
  const [pingSent, setPingSent] = useState(false);

  const initials = displayName.trim().slice(0, 2).toUpperCase() || 'AL';

  const handleSendClick = () => {
    setPingSent(true);
    onQuickMessage?.();
    window.setTimeout(() => setPingSent(false), 1200);
  };

  return (
    <div className={compact ? 'p-3.5 pt-4 pb-4' : 'p-4 sm:p-5 pt-5 pb-5'}>
      {/* Top Interactive App Header Bar (Back Arrow + Menu Dots) */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <button
          type="button"
          onClick={() => setFollowing((v) => !v)}
          aria-label="Voltar no cartão de perfil"
          className="w-8 h-8 rounded-full bg-[#0B0C10]/80 border border-white/15 text-slate-200 hover:border-[#D4AF37]/60 hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => setFollowing((v) => !v)}
          aria-label="Opções do cartão de perfil"
          className="w-8 h-8 rounded-full bg-[#0B0C10]/80 text-slate-200 hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
          style={{ border: `1.5px solid ${primary}aa` }}
        >
          <MoreHorizontal className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Avatar Frame + Username + Level Sticker + Handle */}
      <div className="flex items-center gap-3">
        <FrameArt
          variant={frameVariant}
          size={compact ? 'sm' : 'md'}
          initials={initials}
          animate={animate}
          showParticles={!compact && animate}
          showShader={showShader}
          mouseNorm={mouseNorm}
        />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <PrecisionSymbolGlyph
              kind={symbolKind}
              primary={primary}
              secondary={secondary}
              size={14}
              animate={animate}
            />
            <span
              className="font-classical text-sm sm:text-base font-bold truncate"
              style={{ color: '#F8F9FA' }}
            >
              {displayName.trim() || 'Alloy'}
            </span>
            <LevelBadgeArt
              variant={levelStickerVariant}
              level={levelNumber}
              size="xs"
              animate={animate}
            />
          </div>
          <div className="text-xs text-slate-400 truncate mt-0.5">{handle}</div>
          <div className="text-[11px] text-slate-300/90 truncate mt-1">
            {followedBy}
          </div>
        </div>
      </div>

      {/* 3-Column Community Metrics Strip */}
      <div className="mt-3.5 py-2.5 px-3 rounded-xl bg-[#0B0C10]/65 border border-white/10 grid grid-cols-3 divide-x divide-white/10 text-center">
        <div>
          <div className="text-xs sm:text-sm font-bold text-[#F8F9FA] tabular-nums">
            27
          </div>
          <div className="text-[10px] text-slate-400">seguindo</div>
        </div>
        <div>
          <div className="text-xs sm:text-sm font-bold text-[#F8F9FA] tabular-nums">
            13
          </div>
          <div className="text-[10px] text-slate-400">seguidores</div>
        </div>
        <div>
          <div className="text-xs sm:text-sm font-bold text-[#F8F9FA] tabular-nums">
            4
          </div>
          <div className="text-[10px] text-slate-400">Comunidades</div>
        </div>
      </div>

      {/* Interactive Action Bar (Follow Toggle + Quick Send Button) */}
      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setFollowing((v) => !v)}
          aria-pressed={following}
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap"
          style={{
            backgroundColor: following ? `${primary}22` : '#0B0C10',
            border: `1.5px solid ${primary}cc`,
            color: '#F8F9FA',
            boxShadow: following ? `0 0 12px ${primary}33` : 'none',
          }}
        >
          {following ? (
            <>
              <Check className="w-3.5 h-3.5" style={{ color: primary }} aria-hidden="true" />
              Seguindo
            </>
          ) : (
            <>
              <UserPlus className="w-3.5 h-3.5" style={{ color: primary }} aria-hidden="true" />
              Seguir
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleSendClick}
          aria-label="Enviar mensagem direta"
          className="w-9 h-9 rounded-full bg-[#0B0C10]/90 inline-flex items-center justify-center transition-transform active:scale-95 cursor-pointer shrink-0"
          style={{
            border: `1.5px solid ${primary}cc`,
            color: pingSent ? '#F5D061' : '#F8F9FA',
            boxShadow: `0 0 10px ${primary}33`,
          }}
        >
          <Send className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
