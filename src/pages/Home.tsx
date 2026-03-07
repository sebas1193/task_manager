import { useEffect } from "react";
import { useHistory } from "react-router-dom";
import { IonPage, IonContent, IonButton } from "@ionic/react";
import ListContacts from "../components/list_contacts";

function Home() {
  const history = useHistory();

  useEffect(() => {
    const logged = localStorage.getItem("logged");
    if (!logged) {
      history.push("/login");
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("logged");
    history.push("/login");
  };

  return (
    <IonPage>
      <IonContent>
        <IonButton onClick={handleLogout}>Cerrar sesión</IonButton>
        <ListContacts />
      </IonContent>
    </IonPage>
  );
}

export default Home;