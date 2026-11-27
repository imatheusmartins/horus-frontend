import {
  Alert,
  Box,
  Button,
  IconButton,
  InputAdornment,
  TextField,
} from "@mui/material";
import { Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Eye, EyeOff, Mail } from "lucide-react";
import { HttpErrorApi, HttpStatusCode } from "@/infra/HttpErrorApi";
import { login } from "@/service/User";
import styles from "@/components/Auth/authForm.module.scss";

const INVALID_CREDENTIALS_MESSAGE = "E-mail ou senha inválidos";

const FormLogin = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleTogglePassword = () => setShowPassword((prev) => !prev);

  const preventMouseDefault = (event: React.MouseEvent<HTMLButtonElement>) =>
    event.preventDefault();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      const user = await login({
        email: email.trim(),
        password,
      });

      localStorage.setItem("authToken", user.token);
      localStorage.setItem("authUser", JSON.stringify(user));

      await navigate({ to: "/dashboard" });
    } catch (error) {
      if (
        error instanceof HttpErrorApi &&
        error.statusCode === HttpStatusCode.UNAUTHORIZED
      ) {
        setErrorMessage(INVALID_CREDENTIALS_MESSAGE);
      } else {
        setErrorMessage("Não foi possível fazer login. Tente novamente.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box component="form" className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.header}>
        <h1>Bem-vindo de volta</h1>
        <p>Entre com sua conta para acessar seus pacientes e exames.</p>
      </div>

      <div className={styles.fields}>
        <TextField
          id="login-email"
          label="E-mail"
          type="email"
          autoComplete="email"
          required
          fullWidth
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <span className={styles.adornmentIcon}>
                    <Mail size={18} />
                  </span>
                </InputAdornment>
              ),
            },
          }}
        />

        <TextField
          id="login-password"
          label="Senha"
          type={showPassword ? "text" : "password"}
          autoComplete="current-password"
          required
          fullWidth
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label={showPassword ? "Ocultar senha" : "Exibir senha"}
                    onClick={handleTogglePassword}
                    onMouseDown={preventMouseDefault}
                    onMouseUp={preventMouseDefault}
                    edge="end"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />
      </div>

      {errorMessage ? (
        <Alert severity="error" className={styles.alert}>
          {errorMessage}
        </Alert>
      ) : null}

      <Button
        type="submit"
        variant="contained"
        size="large"
        fullWidth
        className={styles.submit}
        disabled={isSubmitting}
      >
        {isSubmitting ? "Entrando..." : "Entrar"}
      </Button>

      <p className={styles.switch}>
        Ainda não tem conta? <Link to="/register">Cadastre-se</Link>
      </p>
    </Box>
  );
};

export default FormLogin;
