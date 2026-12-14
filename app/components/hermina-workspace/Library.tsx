import { ChevronDown, FileCode2, FileText, FileSpreadsheet, RefreshCw, Search } from "lucide-react";
import { typed, type SceneProps } from "./scenes";
import styles from "./scenes.module.css";

const files = [
  ["checkout.pdf", "Atlas", "84 KB"],
  ["tests.csv", "Scout", "12 KB"],
  ["checkout.tsx", "Atlas", "6 KB"],
  ["release.md", "Echo", "4 KB"],
  ["checkout.spec.ts", "Scout", "8 KB"],
  ["api.pdf", "Nova", "156 KB"],
  ["metrics.csv", "Nova", "26 KB"],
  ["notes.md", "Pixel", "2 KB"],
];

export function Library({ language, time }: SceneProps) {
  const pt = language === "pt";
  const query = typed("checkout", time - 1800, 2100);
  const scout = time >= 6100;
  const filters = pt ? ["Tudo", "Imagens", "Vídeos", "Áudio", "Documentos", "Outros"]
    : ["All", "Images", "Videos", "Audio", "Documents", "Other"];
  return <div className={styles.page}>
    <strong>{pt ? "Biblioteca" : "Library"}<RefreshCw /></strong>
    <p>{pt ? "Arquivos enviados e criados nas conversas com seus bots." : "Files shared and created in your bot conversations."}</p>
    <div className={styles.filters}>
      {filters.map((name, i) => <span key={name} data-selected={!i}>{name}</span>)}
    </div>
    <div className={styles.search}>
      <span data-cue="search"><Search />{query || (pt ? "Buscar arquivo" : "Search files")}</span>
      <span data-cue="filter">{scout ? "Scout" : pt ? "Todos os bots" : "All bots"} <ChevronDown /></span>
    </div>
    <strong>{pt ? "Hoje" : "Today"}</strong>
    <div className={styles.files}>
      {files.filter(([name, bot]) => name.includes(query) && (!scout || bot === "Scout")).map(([name, bot, size]) => {
        const ext = name.split(".").pop();
        const Icon = ext === "csv" ? FileSpreadsheet : ext?.startsWith("ts") ? FileCode2 : FileText;
        return <div key={name} data-cue={name === "checkout.spec.ts" ? "file" : undefined}>
          <span><Icon />{ext?.toUpperCase()}</span>{name}<small>{bot} · {size}</small>
        </div>;
      })}
    </div>
  </div>;
}
