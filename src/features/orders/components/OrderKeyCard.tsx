import { Check, CircleCheck, CircleHelp, Copy, Download } from "lucide-react";
import { useState } from "react";
import { getPlatformInfo } from "../constants/platform.constants";
import type { OrderItem } from "../types/order.types";
import styles from "./OrderKeyCard.module.scss";

type Props = {
  item: OrderItem;
};

export default function OrderKeyCard({ item }: Props) {
  const [copied, setCopied] = useState(false);
  const info = getPlatformInfo(item.platform);
  const isWebLink = info.actionHref.startsWith("http");

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(item.key);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <article className={styles.card}>
      <div className={styles.main}>
        <div className={styles.game}>
          <img
            className={styles.cover}
            src={item.cover || undefined}
            alt={`Ảnh bìa ${item.title}`}
            loading="lazy"
          />
          <div className={styles.gameInfo}>
            <div className={styles.tags}>
              <span className={styles.platform}>{item.platform ?? info.label}</span>
              <span className={styles.region}>Bản quyền số toàn cầu</span>
            </div>
            <h3 className={styles.title}>{item.title}</h3>
            <p className={styles.edition}>{item.edition ?? item.developer}</p>
          </div>
        </div>

        <div className={styles.keyBox}>
          <code className={styles.keyCode}>{item.key}</code>
          <button className={styles.copyButton} type="button" onClick={handleCopy}>
            {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            {copied ? "Đã sao chép" : "Sao chép mã"}
          </button>
        </div>
      </div>

      <div className={styles.footer}>
        <span className={styles.note}>
          <CircleCheck size={16} aria-hidden="true" />
          {info.note}
        </span>
        <a
          className={styles.action}
          href={info.actionHref}
          target={isWebLink ? "_blank" : undefined}
          rel={isWebLink ? "noreferrer" : undefined}
        >
          {info.actionIcon === "download" ? (
            <Download size={16} aria-hidden="true" />
          ) : (
            <CircleHelp size={16} aria-hidden="true" />
          )}
          {info.actionLabel}
        </a>
      </div>
    </article>
  );
}
