import { useState } from "react";
import { useI18n } from "@/i18n/I18nContext";
import { Lock, CheckCircle, Loader2, ExternalLink } from "lucide-react";

interface PaywallOverlayProps {
  onCheck: () => Promise<boolean>;
  onOpenPayment: () => void;
  day: number;
}

export function PaywallOverlay({ onCheck, onOpenPayment, day }: PaywallOverlayProps) {
  const { t } = useI18n();
  const [checking, setChecking] = useState(false);

  const handleCheck = async () => {
    setChecking(true);
    await onCheck();
    setChecking(false);
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 backdrop-blur-md p-4">
      <div className="max-w-md w-full bg-gradient-to-b from-stone-800 to-stone-950 border border-amber-700/40 rounded-2xl p-8 text-center animate-slideUp">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-amber-900/30 border border-amber-600/40 flex items-center justify-center">
          <Lock size={32} className="text-amber-400" />
        </div>

        <h2 className="text-xl font-bold text-stone-100 mb-2">{t.paywallTitle}</h2>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-900/30 border border-amber-700/40 text-xs text-amber-300 mb-4">
          <CheckCircle size={12} />
          {t.paywallAfterDay} — {t.dayLabel} {day}
        </div>

        <p className="text-sm text-stone-300 mb-2">{t.paywallMsg1}</p>

        <div className="text-3xl font-bold text-amber-400 mb-2">{t.paywallPrice}</div>

        <p className="text-xs text-stone-500 mb-6 leading-relaxed">{t.paywallMsg2}</p>

        <div className="space-y-2">
          <button
            onClick={onOpenPayment}
            className="w-full py-3 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-semibold transition-colors flex items-center justify-center gap-2"
          >
            {t.paywallBtn}
            <ExternalLink size={16} />
          </button>

          <button
            onClick={handleCheck}
            disabled={checking}
            className="w-full py-2.5 rounded-lg bg-stone-800 hover:bg-stone-700 border border-stone-700 text-stone-200 text-sm font-medium transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {checking ? (
              <>
                <Loader2 size={14} className="animate-spin" />
                {t.paywallChecking}
              </>
            ) : (
              t.paywallAlreadyPaid
            )}
          </button>
        </div>

        <p className="text-[11px] text-stone-600 mt-5">{t.paywallFreeTrial}</p>
      </div>
    </div>
  );
}
