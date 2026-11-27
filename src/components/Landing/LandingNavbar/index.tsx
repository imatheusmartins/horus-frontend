import { Button } from "@mui/material";
import { Link } from "@tanstack/react-router";
import logoHorus from "@/assets/brand/horus-logo-sem-slogan-branca.svg";
import styles from "./styles.module.scss";

export default function LandingNavBar() {
  return (
    <header className={styles.navbar}>
      <div className={styles.navbar__inner}>
        <Link to="/" className={styles.navbar__logo} aria-label="Hórus, página inicial">
          <img src={logoHorus} alt="Hórus" />
        </Link>

        <nav className={styles.navbar__links} aria-label="Seções">
          <a href="#como-funciona">Como funciona</a>
          <a href="#classificacao">Classificação</a>
        </nav>

        <div className={styles.navbar__actions}>
          <Button component={Link} to="/login" className={styles.navbar__login}>
            Entrar
          </Button>
          <Button
            component={Link}
            to="/register"
            variant="contained"
            className={styles.navbar__signup}
          >
            Criar conta
          </Button>
        </div>
      </div>
    </header>
  );
}
