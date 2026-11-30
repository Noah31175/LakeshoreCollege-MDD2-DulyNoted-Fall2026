import React, { useState, useEffect } from 'react';
import { useNoteContext } from '../context/NoteContext';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import { IonAlert, IonButton } from '@ionic/react';
import { useTranslation } from 'react-i18next';

export default function NoteEditPage() {
    const { selectedNoteId, selectedNoteText, isNewNote, notes, addNote, updateNote, clearNote, deleteNote, archiveNote, shareNote } = useNoteContext();
    const [noteText, setNoteText] = useState("");
    const [showDeleteAlert, setShowDeleteAlert] = useState(false);
    const navigate = useNavigate();
    const { t } = useTranslation();

    useEffect(() => {
        if (isNewNote) {
            setNoteText("");
        } else {
            setNoteText(selectedNoteText || "");
        }
    }, [selectedNoteText, isNewNote]);

    if (!isNewNote && !selectedNoteId) {
        return (
            <div className="noteEditPage">
                {notes.length === 0 ? <p>{t('noNotesToEdit')}</p> 
                    : <p>{t('notesToEdit')}</p>
                }
            </div>
        );
    }

    const goBack = () => {
        clearNote();
        navigate("/tab1");
    };

    const handleSave = () => {
        if (selectedNoteId) {
            updateNote(selectedNoteId, noteText);
        } else {
            addNote(noteText);
        }
        goBack();
    };

    const handleCancel = () => {
        goBack();
    }

    const handleDelete = () => {
        if (selectedNoteId) {
            deleteNote(selectedNoteId);
            goBack();
        };
    };

    const handleArchive = () => {
        if (selectedNoteId) {
            archiveNote(selectedNoteId);
            goBack();
        }
    };


    const handleShare = () => {
        const note = notes.find(note => note.id === selectedNoteId);

        if (note) {
            shareNote(note);
        }
    };

    return (
        <div className="noteEditPage">
            <h2>
                {isNewNote ? t('addingNote') : selectedNoteId ? `${t('editingNote')} ${selectedNoteId}` : ""}
            </h2>
            <textarea
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                style={{
                    width: "50%",
                    padding: "12px"
                }}
            />
            <div className="buttonGroup">
                <IonButton onClick={handleSave}>{t('save')}</IonButton>
                <IonButton onClick={handleCancel}>{t('cancel')}</IonButton><br></br>
                {selectedNoteId && !isNewNote && (<IonButton onClick={handleArchive}>{t('archive')}</IonButton>)}
                {selectedNoteId && !isNewNote && (<IonButton onClick={() => setShowDeleteAlert(true)}>{t('delete')}</IonButton>)}
                <IonAlert
                    isOpen={showDeleteAlert}
                    header={t('deleteAlertHeader')}
                    message={t('deleteAlertMessage')}
                    onDidDismiss={() => setShowDeleteAlert(false)}
                    buttons={[
                        { text: t('cancel'), role: "cancel" },
                        { text: t('delete'), handler: handleDelete }
                    ]}
                /><br></br>
                {selectedNoteId && !isNewNote && (
                    <IonButton onClick={handleShare}>{t('shareNote')}</IonButton>
                )}
            </div>
        </div>
    );
}

NoteEditPage.propTypes = {
    note: PropTypes.shape({
        id: PropTypes.string.isRequired,
        text: PropTypes.string.isRequired,
        createdAt: PropTypes.instanceOf(Date).isRequired
    }),
};