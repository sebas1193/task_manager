import { useState } from "react";
import { useHistory } from "react-router-dom";
import {
  IonPage,
  IonContent,
  IonInput,
  IonButton,
  IonItem,
  IonLabel,
} from "@ionic/react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const history = useHistory();

  const handleLogin = () => {
    if (email === "user@mail.com" && password === "123") {
      localStorage.setItem("logged", "true");
      history.push("/home");
    } else {
      setError("Email o contraseña incorrectos");
    }
  };

  return (
    <IonPage>
      <IonContent>
        <h2>Login</h2>

        <IonItem>
          <IonLabel position="floating">Email</IonLabel>
          <IonInput
            type="email"
            value={email}
            onIonChange={(e) => setEmail(e.detail.value!)}
          />
        </IonItem>

        <IonItem>
          <IonLabel position="floating">Contraseña</IonLabel>
          <IonInput
            type="password"
            value={password}
            onIonChange={(e) => setPassword(e.detail.value!)}
          />
        </IonItem>

        {error && <p>{error}</p>}

        <IonButton onClick={handleLogin}>Iniciar sesión</IonButton>
      </IonContent>
    </IonPage>
  );
}

export default Login;