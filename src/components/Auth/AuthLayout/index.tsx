import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import logoBranca from "@/assets/brand/horus-logo-sem-slogan-branca.svg";
import logo from "@/assets/brand/horus-logo-sem-slogan.svg";
import simboloBranco from "@/assets/brand/horus-simbolo-branco.svg";
import styles from "./styles.module.scss";

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className={styles.auth}>
      <aside className={styles.auth__brand}>
        <Link to="/" className={styles.auth__brandLogo} aria-label="Hórus, página inicial">
          <img src={logoBranca} alt="Hórus" />
        </Link>

        <div className={styles.auth__brandCopy}>
          <h2>Triagem inteligente de retinopatia diabética.</h2>
          <p>
            Conectando conhecimento clínico e precisão de IA na saúde da
            retina.
          </p>
        </div>

        <img src={simboloBranco} alt="" aria-hidden="true" className={styles.auth__watermark} />

        <span className={styles.auth__brandFoot}>Protótipo acadêmico</span>
      </aside>

      <main className={styles.auth__panel}>
        <Link to="/" className={styles.auth__mobileLogo} aria-label="Hórus, página inicial">
          <img src={logo} alt="Hórus" />
        </Link>
        <div className={styles.auth__form}>{children}</div>
      </main>
    </div>
  );
}
