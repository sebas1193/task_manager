import React, { useState } from 'react';
import { IonCard, IonCardContent, IonItem, IonInput, IonButton } from '@ionic/react';
import './TaskForm.css';

interface TaskFormProps {
  onTaskAdded: (taskText: string) => void;
}

const TaskForm: React.FC<TaskFormProps> = ({ onTaskAdded }) => {
  const [taskText, setTaskText] = useState<string>('');

  const handleAdd = () => {
    const trimmed = taskText.trim();
    if (!trimmed) return;
    onTaskAdded(trimmed);
    setTaskText('');
  };

  return (
    <IonCard className="form-card">
      <IonCardContent>

        <p className="section-label">New Task</p>

        <IonItem lines="none" className="input-item">
          <IonInput
            value={taskText}
            placeholder="What must be done..."
            onIonInput={(e) => setTaskText(e.detail.value ?? '')}
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          />
        </IonItem>

        <IonButton expand="block" className="add-button" onClick={handleAdd}>
          Add Task
        </IonButton>

      </IonCardContent>
    </IonCard>
  );
};

export default TaskForm;