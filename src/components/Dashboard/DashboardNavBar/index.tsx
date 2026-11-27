import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { Home, LogOut, Users } from "lucide-react";
import logoBranca from "@/assets/brand/horus-logo-sem-slogan-branca.svg";
import simboloBranco from "@/assets/brand/horus-simbolo-branco.svg";
import { getAuthUser, logout } from "@/utils/session";
import styles from "./styles.module.scss";

const pages = [
  {
    icon: Home,
    label: "Início",
    to: "/dashboard",
    match: ["/dashboard"],
  },
  {
    icon: Users,
    label: "Pacientes",
    to: "/pacientes",
    match: ["/pacientes", "/exames"],
  },
] as const;

function getInitials(name?: string) {
  if (!name) return "?";
  const parts = name.trim().split(/\s+/);
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

export default function MenuAppBar() {
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const authUser = getAuthUser();

  async function handleLogout() {
    logout();
    await navigate({ to: "/login" });
  }

  return (
    <aside className={styles.sidebar}>
      <Link to="/dashboard" className={styles.sidebar__logo} aria-label="Hórus, início">
        <img src={logoBranca} alt="Hórus" className={styles.sidebar__logoFull} />
        <img src={simboloBranco} alt="Hórus" className={styles.sidebar__logoSymbol} />
      </Link>

      <nav className={styles.sidebar__nav} aria-label="Navegação principal">
        <span className={styles.sidebar__section}>Menu</span>
        {pages.map((page) => {
          const Icon = page.icon;
          const isActive = page.match.some((prefix) => pathname.startsWith(prefix));

          return (
            <Link
              key={page.to}
              to={page.to}
              className={`${styles.sidebar__item} ${isActive ? styles.sidebar__itemActive : ""}`}
              aria-current={isActive ? "page" : undefined}
            >
              <Icon size={19} />
              <span>{page.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className={styles.sidebar__footer}>
        {authUser?.nome || authUser?.email ? (
          <div className={styles.sidebar__user}>
            <span className={styles.sidebar__avatar}>{getInitials(authUser.nome ?? authUser.email)}</span>
            <div className={styles.sidebar__userInfo}>
              <strong>{authUser.nome ?? "Usuário"}</strong>
              {authUser.email ? <span>{authUser.email}</span> : null}
            </div>
          </div>
        ) : null}

        <button type="button" className={styles.sidebar__item} onClick={() => void handleLogout()}>
          <LogOut size={19} />
          <span>Sair</span>
        </button>
      </div>
    </aside>
  );
}
