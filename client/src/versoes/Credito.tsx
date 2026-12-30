// Logo redesenhado em vetor a partir da foto de perfil de @winicius.dev.
export default function Credito() {
  return (
    <p className="credito">
      <span>Desenvolvido por</span>
      <a href="https://www.instagram.com/winicius.dev/" target="_blank" rel="noopener">
        <svg viewBox="153 172 580 580" width="36" height="36" aria-hidden="true">
          <rect x="153" y="172" width="580" height="580" rx="120" fill="#1e2230" />
          <path fill="#f7f9fa" d="M221 316h83l46 181 44-181h77l43 181 44-181h86l-70 272h-96l-46-185-46 185h-95z" />
          <circle cx="656" cy="599" r="50" fill="#4ccb94" />
        </svg>
        Winicius.dev
      </a>
    </p>
  );
}
