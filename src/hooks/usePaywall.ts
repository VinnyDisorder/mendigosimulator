import { useCallback, useEffect, useRef, useState } from "react";
import { supabase } from "@/lib/supabase";

const PLAYER_ID_KEY = "mendigo-player-id";
const LOCAL_UNLOCK_KEY = "mendigo-unlocked";
const STRIPE_PAYMENT_LINK = "https://buy.stripe.com/8x228s5vRdaOaX64w46Na02";

function getOrCreatePlayerId(): string {
  try {
    let id = localStorage.getItem(PLAYER_ID_KEY);
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem(PLAYER_ID_KEY, id);
    }
    return id;
  } catch {
    return crypto.randomUUID();
  }
}

export function usePaywall() {
  const [unlocked, setUnlocked] = useState<boolean>(() => {
    try {
      return localStorage.getItem(LOCAL_UNLOCK_KEY) === "1";
    } catch {
      return false;
    }
  });
  const [checking, setChecking] = useState(false);
  const playerIdRef = useRef<string>(getOrCreatePlayerId());

  const checkUnlock = useCallback(async () => {
    setChecking(true);
    try {
      const { data, error } = await supabase
        .from("game_unlocks")
        .select("unlocked")
        .eq("player_id", playerIdRef.current)
        .maybeSingle();

      if (error) {
        console.error("Unlock check error:", error);
        return false;
      }

      if (data?.unlocked) {
        setUnlocked(true);
        try {
          localStorage.setItem(LOCAL_UNLOCK_KEY, "1");
        } catch {
          // ignore
        }
        return true;
      }
      return false;
    } finally {
      setChecking(false);
    }
  }, []);

  const getPaymentUrl = useCallback(() => {
    return `${STRIPE_PAYMENT_LINK}?client_reference_id=${encodeURIComponent(playerIdRef.current)}`;
  }, []);

  const openPayment = useCallback(() => {
    window.open(getPaymentUrl(), "_blank");
  }, [getPaymentUrl]);

  return { unlocked, checking, checkUnlock, openPayment, getPaymentUrl, playerId: playerIdRef.current };
}
