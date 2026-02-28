import React, { useState } from 'react';
import { IonList, IonItem, IonLabel, IonButton, IonIcon } from '@ionic/react';
import { closeOutline, checkmarkOutline } from 'ionicons/icons';
import './TaskList.css';

interface TaskListProps {
  tasks: string[];
  onTaskDeleted: (index: number) => void;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, onTaskDeleted }) => {

  // Guardamos los índices de tareas completadas en un Set.
  // Un Set es como un set() en Python: colección de valores únicos sin orden.
  // Usamos el índice de cada tarea para saber si está hecha o no.
  const [completedIndexes, setCompletedIndexes] = useState<Set<number>>(new Set());

  // Marca o desmarca una tarea como completada.
  // Si ya estaba en el Set la quitamos, si no, la agregamos.
  const toggleComplete = (index: number) => {
    // Creamos una COPIA del Set (nunca mutamos el estado directamente en React)
    const updated = new Set(completedIndexes);

    if (updated.has(index)) {
      updated.delete(index); // desmarcar — como set.discard(index) en Python
    } else {
      updated.add(index);    // marcar como hecha — como set.add(index) en Python
    }

    setCompletedIndexes(updated);
  };

  // Cuando se elimina una tarea, también limpiamos su estado de completado.
  // Además reindexamos: todas las tareas después del eliminado bajan un índice.
  const handleDelete = (index: number) => {
    const updated = new Set<number>();

    // Reconstruimos el Set ajustando los índices que quedan
    completedIndexes.forEach((i) => {
      if (i < index) updated.add(i);       // los de antes no cambian
      if (i > index) updated.add(i - 1);   // los de después bajan uno
      // si i === index, simplemente no lo agregamos (se eliminó)
    });

    setCompletedIndexes(updated);
    onTaskDeleted(index); // avisamos al padre para que elimine del array
  };

  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-text">No tasks recorded.</p>
      </div>
    );
  }

  // Separamos tareas pendientes y completadas para mostrarlas en secciones distintas
  const pendingTasks  = tasks.filter((_, i) => !completedIndexes.has(i));
  const doneTasks     = tasks.filter((_, i) =>  completedIndexes.has(i));

  return (
    <div>

      {/* ── Sección: Pendientes ── */}
      {pendingTasks.length > 0 && (
        <>
          <p className="section-label">Pending — {pendingTasks.length}</p>
          <IonList lines="none" className="task-list">
            {tasks.map((task, index) => {
              if (completedIndexes.has(index)) return null; // saltamos las completadas

              return (
                <IonItem key={index} className="task-item">
                  {/* Botón de check — marca la tarea como hecha */}
                  <IonButton
                    fill="clear"
                    slot="start"
                    className="check-btn"
                    onClick={() => toggleComplete(index)}
                    aria-label="Mark as done"
                  >
                    <IonIcon icon={checkmarkOutline} slot="icon-only" />
                  </IonButton>

                  <IonLabel className="task-text">{task}</IonLabel>

                  <IonButton
                    fill="clear"
                    slot="end"
                    className="delete-btn"
                    onClick={() => handleDelete(index)}
                    aria-label="Delete task"
                  >
                    <IonIcon icon={closeOutline} slot="icon-only" />
                  </IonButton>
                </IonItem>
              );
            })}
          </IonList>
        </>
      )}

      {/* ── Sección: Completadas ── */}
      {doneTasks.length > 0 && (
        <>
          <p className="section-label done-label">Done — {doneTasks.length}</p>
          <IonList lines="none" className="task-list">
            {tasks.map((task, index) => {
              if (!completedIndexes.has(index)) return null; // saltamos las pendientes

              return (
                <IonItem key={index} className="task-item task-item--done">
                  {/* El check ahora aparece "activo" (relleno) */}
                  <IonButton
                    fill="solid"
                    slot="start"
                    className="check-btn check-btn--done"
                    onClick={() => toggleComplete(index)}
                    aria-label="Mark as pending"
                  >
                    <IonIcon icon={checkmarkOutline} slot="icon-only" />
                  </IonButton>

                  <IonLabel className="task-text task-text--done">{task}</IonLabel>

                  <IonButton
                    fill="clear"
                    slot="end"
                    className="delete-btn"
                    onClick={() => handleDelete(index)}
                    aria-label="Delete task"
                  >
                    <IonIcon icon={closeOutline} slot="icon-only" />
                  </IonButton>
                </IonItem>
              );
            })}
          </IonList>
        </>
      )}

    </div>
  );
};

export default TaskList;