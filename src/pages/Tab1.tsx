import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import './Tab1.css';
import NoteListPage from '../components/NoteListPage';

const Tab1: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Note List</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Note List</IonTitle>
          </IonToolbar>
        </IonHeader>
        <NoteListPage />
      </IonContent>
    </IonPage>
  );
};

export default Tab1;
