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
import { Eye, EyeOff, Mail, User } from "lucide-react";
import { HttpErrorApi } from "@/infra/HttpErrorApi";
import { createUser } from "@/service/User";
import styles from "@/components/Auth/authForm.module.scss";

const RegisterForm = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [nome, setNome] = useState("");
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
      const user = await createUser({
        nome: nome.trim(),
        email: email.trim(),
        password,
      });

      localStorage.setItem("authToken", user.token);
      localStorage.setItem("authUser", JSON.stringify(user));

      await navigate({ to: "/dashboard" });
    } catch (error) {
      if (error instanceof HttpErrorApi) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage("Não foi possível concluir o cadastro. Tente novamente.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const iconAdornment = (icon: React.ReactNode) => ({
    input: {
      endAdornment: (
        <InputAdornment position="end">
          <span className={styles.adornmentIcon}>{icon}</span>
        </InputAdornment>
      ),
    },
  });

  return (
    <Box component="form" className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.header}>
        <h1>Criar conta</h1>
        <p>Cadastre-se para acessar a plataforma Hórus.</p>
      </div>

      <div className={styles.fields}>
        <TextField
          id="register-name"
          label="Nome"
          autoComplete="name"
          required
          fullWidth
          value={nome}
          onChange={(event) => setNome(event.target.value)}
          slotProps={iconAdornment(<User size={18} />)}
        />

        <TextField
          id="register-email"
          label="E-mail"
          type="email"
          autoComplete="email"
          required
          fullWidth
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          slotProps={iconAdornment(<Mail size={18} />)}
        />

        <TextField
          id="register-password"
          label="Senha"
          type={showPassword ? "text" : "password"}
          autoComplete="new-password"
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
        {isSubmitting ? "Cadastrando..." : "Criar conta"}
      </Button>

      <p className={styles.switch}>
        Já tem uma conta? <Link to="/login">Entrar</Link>
      </p>
    </Box>
  );
};

export default RegisterForm;
