import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/I18nContext";

interface SplashScreenProps {
  onDismiss: () => void;
}

export function SplashScreen({ onDismiss }: SplashScreenProps) {
  const { t } = useI18n();
  const [visible, setVisible] = useState(true);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => setBlink((b) => !b), 600);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") dismiss();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const dismiss = () => {
    setVisible(false);
    setTimeout(onDismiss, 500);
  };

  return (
    <div
      onClick={dismiss}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center cursor-pointer select-none"
      style={{
        backgroundColor: "#0f1829",
        opacity: visible ? 1 : 0,
        transition: "opacity 0.5s ease-out",
      }}
    >
      <div className="flex flex-col items-center gap-8 animate-splashIn">
        <img
          src="/assets/images/z3.png"
          alt="Zuba Play"
          className="w-64 h-64 object-contain drop-shadow-2xl"
          draggable={false}
        />

        <p
          className="text-[#6ee847] text-sm font-medium tracking-widest uppercase"
          style={{ opacity: blink ? 1 : 0, transition: "opacity 0.15s ease" }}
        >
          {t.splashPrompt}
        </p>
      </div>
    </div>
  );
}
