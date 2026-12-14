import Image from "next/image";
import styles from "./workspace.module.css";

export function Avatar({ id, working = false }: { id: string; working?: boolean }) {
  return <span className={styles.avatar} data-working={working}>
    <Image src={`/bots/${id}.webp`} alt="" unoptimized width={40} height={40} />
  </span>;
}
