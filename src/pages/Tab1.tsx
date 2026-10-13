import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import './Tab1.css';
import NoteListPage from '../components/NoteListPage';
import { useTranslation } from 'react-i18next';

const Tab1: React.FC = () => {
  const { t } = useTranslation();
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>{t('notesTitle')}</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">{t('notesTitle')}</IonTitle>
          </IonToolbar>
        </IonHeader>
        <NoteListPage />
      </IonContent>
    </IonPage>
  );
};

export default Tab1;
