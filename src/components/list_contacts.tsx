import { useState } from "react";
import {
  IonList,
  IonItem,
  IonLabel,
  IonButton,
  IonInput,
} from "@ionic/react";

interface Contact {
  id: number;
  name: string;
  phone: string;
}

function ListContacts() {
  const [contacts, setContacts] = useState<Contact[]>([
    { id: 1, name: "Juan", phone: "123456" },
    { id: 2, name: "Maria", phone: "987654" },
  ]);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const handleAdd = () => {
    if (name === "" || phone === "") return;

    const newContact: Contact = {
      id: Date.now(),
      name: name,
      phone: phone,
    };

    setContacts([...contacts, newContact]);
    setName("");
    setPhone("");
  };

  const handleDelete = (id: number) => {
    const updated = contacts.filter((contact) => contact.id !== id);
    setContacts(updated);
  };

  return (
    <div>
      <h2>Lista de Contactos</h2>

      <IonItem>
        <IonLabel position="floating">Nombre</IonLabel>
        <IonInput
          value={name}
          onIonChange={(e) => setName(e.detail.value!)}
        />
      </IonItem>

      <IonItem>
        <IonLabel position="floating">Teléfono</IonLabel>
        <IonInput
          value={phone}
          onIonChange={(e) => setPhone(e.detail.value!)}
        />
      </IonItem>

      <IonButton onClick={handleAdd}>Agregar</IonButton>

      <IonList>
        {contacts.map((contact) => (
          <IonItem key={contact.id}>
            <IonLabel>
              {contact.name} - {contact.phone}
            </IonLabel>
            <IonButton slot="end" color="danger" onClick={() => handleDelete(contact.id)}>
              Eliminar
            </IonButton>
          </IonItem>
        ))}
      </IonList>
    </div>
  );
}

export default ListContacts;