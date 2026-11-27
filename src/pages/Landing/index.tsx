import { Button } from "@mui/material";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Brain, ImageUp, ShieldCheck, UserPlus } from "lucide-react";
import LandingNavBar from "@/components/Landing/LandingNavbar";
import simboloBranco from "@/assets/brand/horus-simbolo-branco.svg";
import logoBranca from "@/assets/brand/horus-logo-sem-slogan-branca.svg";
import styles from "./styles.module.scss";

const steps = [
  {
    icon: UserPlus,
    title: "Cadastre o paciente",
    description:
      "Registre os dados básicos do paciente e mantenha o histórico de exames organizado em um só lugar.",
  },
  {
    icon: ImageUp,
    title: "Envie a imagem da retina",
    description:
      "Faça o upload da retinografia. O modelo de deep learning processa a imagem em poucos segundos.",
  },
  {
    icon: Brain,
    title: "Receba a classificação",
    description:
      "Consulte o grau estimado de retinopatia e o nível de confiança para apoiar a decisão clínica.",
  },
];

const grades = [
  { level: 0, label: "Sem retinopatia" },
  { level: 1, label: "Leve" },
  { level: 2, label: "Moderada" },
  { level: 3, label: "Grave" },
  { level: 4, label: "Proliferativa" },
];

export const LandingPage = () => {
  return (
    <div className={styles.landing}>
      <section className={styles.hero}>
        <LandingNavBar />

        <div className={styles.hero__inner}>
          <div className={styles.hero__copy}>
            <span className={styles.hero__badge}>
              <span className={styles.hero__badgeDot} />
              Protótipo acadêmico · Deep learning
            </span>

            <h1 className={styles.hero__title}>
              Triagem inteligente de{" "}
              <span className={styles.hero__highlight}>retinopatia diabética</span>
            </h1>

            <p className={styles.hero__description}>
              O Hórus apoia a análise de imagens de retina com inteligência
              artificial e organiza os resultados clínicos de cada paciente,
              do envio do exame à classificação.
            </p>

            <div className={styles.hero__ctas}>
              <Button
                component={Link}
                to="/register"
                variant="contained"
                size="large"
                endIcon={<ArrowRight size={18} />}
                className={styles.hero__primary}
              >
                Começar agora
              </Button>
              <Button
                component={Link}
                to="/login"
                variant="outlined"
                size="large"
                className={styles.hero__secondary}
              >
                Já tenho conta
              </Button>
            </div>
          </div>

          <div className={styles.hero__visual} aria-hidden="true">
            <div className={styles.hero__glow} />
            <img src={simboloBranco} alt="" className={styles.hero__symbol} />

            <div className={`${styles.floatCard} ${styles.floatCardTop}`}>
              <span className={styles.floatCard__label}>Exemplo de resultado</span>
              <strong>Retinopatia leve</strong>
              <div className={styles.floatCard__bar}>
                <span style={{ width: "92%" }} />
              </div>
              <span className={styles.floatCard__meta}>Confiança 92%</span>
            </div>

            <div className={`${styles.floatCard} ${styles.floatCardBottom}`}>
              <ShieldCheck size={18} />
              <span>Análise concluída</span>
            </div>
          </div>
        </div>
      </section>

      <section id="como-funciona" className={styles.section}>
        <div className={styles.section__inner}>
          <span className={styles.section__eyebrow}>Como funciona</span>
          <h2 className={styles.section__title}>Do exame ao resultado em três passos</h2>

          <div className={styles.steps}>
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <article key={step.title} className={styles.step}>
                  <div className={styles.step__icon}>
                    <Icon size={22} />
                  </div>
                  <span className={styles.step__number}>0{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="classificacao" className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={styles.section__inner}>
          <span className={styles.section__eyebrow}>Classificação</span>
          <h2 className={styles.section__title}>Cinco graus de retinopatia diabética</h2>
          <p className={styles.section__lead}>
            O modelo estima o grau da doença na escala clínica de 0 a 4 e
            informa a confiança de cada previsão.
          </p>

          <ol className={styles.grades}>
            {grades.map((grade) => (
              <li key={grade.level} className={styles.grade} data-level={grade.level}>
                <span className={styles.grade__level}>{grade.level}</span>
                <span className={styles.grade__label}>{grade.label}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={styles.cta}>
        <div className={styles.cta__inner}>
          <h2>Pronto para analisar o primeiro exame?</h2>
          <Button
            component={Link}
            to="/register"
            variant="contained"
            size="large"
            endIcon={<ArrowRight size={18} />}
            className={styles.hero__primary}
          >
            Criar conta
          </Button>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footer__inner}>
          <img src={logoBranca} alt="Hórus" className={styles.footer__logo} />
          <p>
            Protótipo acadêmico. Os resultados da IA apoiam, mas não substituem,
            a avaliação de um oftalmologista.
          </p>
        </div>
      </footer>
    </div>
  );
};
