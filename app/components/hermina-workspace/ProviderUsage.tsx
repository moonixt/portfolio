import Image from "next/image";
import { memo, useState } from "react";
import { ArrowLeftRight, RefreshCw } from "lucide-react";
import type { Language } from "./conversation";
import { providers } from "./providers";
import styles from "./usage.module.css";

export const ProviderUsage = memo(function ProviderUsage({ language }: { language: Language }) {
  const [remaining, setRemaining] = useState(false);
  const pt = language === "pt";
  const modes = pt ? ["Usado", "Restante"] : ["Used", "Remaining"];
  const label = pt ? "Uso dos provedores · Exemplo" : "Provider usage · Example";
  return <div className={styles.usage} role="group" aria-label={label} title={label}>
    <button type="button" onClick={() => setRemaining(value => !value)}>
      {modes[Number(remaining)]} <ArrowLeftRight aria-hidden />
    </button>
    {providers.map(({ name, icon, used }) => (
      <span key={name} title={name}>
        <Image width={13} height={13} unoptimized src={icon} alt={name} />
        <span>{remaining ? 100 - used : used}<small>%</small></span>
      </span>
    ))}
    <RefreshCw aria-hidden />
  </div>;
});
