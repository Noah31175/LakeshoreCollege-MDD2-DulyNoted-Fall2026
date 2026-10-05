import React from 'react';
import NoteListItem from './NoteListItem'; 
import { useNoteContext } from '../context/NoteContext';
import { useNavigate } from 'react-router-dom';
import { IonFab, IonFabButton, IonIcon, IonContent } from '@ionic/react';
import { add } from 'ionicons/icons';

export default function NoteListPage() {
    const { notes, setSelectedNote } = useNoteContext();
    const navigate = useNavigate();

    const handleAddNote = () => {
        setSelectedNote("", "", true);
        navigate("/tab2");
    };

    return (
        <IonContent fullscreen>
            <div className="noteList">
                {notes.length === 0 ? (
                    <p>No notes yet. Click the + button to create one!</p>
                ) : (
                    notes.map((note) => (
                        <NoteListItem
                            key={note.id}
                            id={note.id}
                            text={note.text}
                            createdAt={note.createdAt}
                            onClick={() => setSelectedNote(note.id, note.text) }
                        />
                    ))
                )}
            </div>

            <IonFab horizontal="end" vertical="bottom" slot="fixed">
                <IonFabButton onClick={handleAddNote}>
                    <IonIcon icon={add} />
                </IonFabButton>
            </IonFab>
        </IonContent>
    );
}