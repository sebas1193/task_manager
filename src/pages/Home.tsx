import React, { useState } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
} from '@ionic/react';

import TaskForm from '../components/Taskform';
import TaskList from '../components/Tasklist';
import './Home.css';

const Home: React.FC = () => {
  const [tasks, setTasks] = useState<string[]>([]);

  const handleTaskAdded = (newTask: string) => {
    setTasks([...tasks, newTask]);
  };

  const handleTaskDeleted = (index: number) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <IonPage>

      <IonHeader>
        <IonToolbar className="app-toolbar">
          {/* Línea decorativa de gradiente debajo del header */}
          <div className="toolbar-accent-line" />
          <IonTitle className="app-title">TASKMASTER</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="main-content">
        <div className="container">
          <TaskForm onTaskAdded={handleTaskAdded} />
          <TaskList tasks={tasks} onTaskDeleted={handleTaskDeleted} />
        </div>
      </IonContent>

    </IonPage>
  );
};

export default Home;