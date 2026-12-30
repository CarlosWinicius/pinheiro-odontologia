import { INSTAGRAM } from "@/dados";

export default function Insta({ texto }: { texto?: string }) {
  return (
    <a className="insta" href={INSTAGRAM} target="_blank" rel="noopener" aria-label={texto ? undefined : "Instagram da Dra. Meiryanne"}>
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
      </svg>
      {texto}
    </a>
  );
}
