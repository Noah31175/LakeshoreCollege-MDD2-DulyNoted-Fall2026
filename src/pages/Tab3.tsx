import { IonButton, IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonAlert } from '@ionic/react';
import './Tab3.css';
import { useNoteContext } from '../context/NoteContext';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

const Tab3: React.FC = () => {
  const { notes, deleteNote } = useNoteContext();
  const [showDeleteAlert, setShowDeleteAlert] = useState(false);
  const [noteToDelete, setNoteToDelete] = useState<string | null>(null);
  const archivedNotes = notes.filter(note => note.archived);
  const { t } = useTranslation();

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>{t('archivedTitle')}</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">{t('archivedTitle')}</IonTitle>
          </IonToolbar>
        </IonHeader>

        {archivedNotes.length === 0 ? (
          <p>{t('noArchivedNotes')}</p>
        ) : (
          archivedNotes.map((note) => (
            <div className="archivedNote" key={note.id}>
              <h2>{t('note')} {note.id}</h2>
              <p>{note.text}</p>
              <small>Created: {note.createdAt.toLocaleString()}</small>
              <IonButton color="danger" onClick={() => { setNoteToDelete(note.id); setShowDeleteAlert(true); }}>{t('permanentDelete')}</IonButton>
            </div>
          ))
        )}
        <IonAlert
          isOpen={showDeleteAlert}
          header={t('permanentDeleteHeader')}
          message={t('permanentDeleteMessage')}
          onDidDismiss={() => {setShowDeleteAlert(false); setNoteToDelete(null);}}
          buttons={[
            { text: t('no'), role: "cancel" },
            { text: t('yes'), role: "destructive", handler: () => {
              if (noteToDelete) {
                deleteNote(noteToDelete);
              }
            }}
          ]}
        />
      </IonContent>
    </IonPage>
  );
};

export default Tab3;