import React, { createContext, useState, useContext } from 'react';

export interface Note {
    id: string;
    text: string;
    createdAt: Date;
    archived: boolean;
}

interface NoteContextType {
    notes: Note[];
    selectedNoteId: string | null;
    selectedNoteText: string;
    isNewNote: boolean;
    setSelectedNote: (id: string, text: string, isNew?: boolean) => void;
    clearNote: () => void;
    addNote: (text: string) => void;
    updateNote: (id: string, text: string) => void;
    deleteNote: (id: string) => void;
    archiveNote: (id: string) => void;
}

export const NoteContext = createContext<NoteContextType>({
    notes: [],
    selectedNoteId: null,
    selectedNoteText: "",
    isNewNote: false,
    setSelectedNote: () => {},
    clearNote: () => {},
    addNote: () => {},
    updateNote: () => {},
    deleteNote: () => {},
    archiveNote: () => {}
});

export const NoteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [notes, setNotes] = useState<Note[]>([]);
    const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);
    const [selectedNoteText, setSelectedNoteText] = useState<string>("");
    const [isNewNote, setIsNewNote] = useState<boolean>(false);

    const setSelectedNote = (id: string, text: string, isNew = false) => {
        setSelectedNoteId(id);
        setSelectedNoteText(text);
        setIsNewNote(isNew);
    };

    const clearNote = () => {
        setSelectedNoteId(null);
        setSelectedNoteText("");
        setIsNewNote(false);
    };

    const addNote = (text: string) => {
        const trimmedText = text.replace(/^\s+|\s+$/g, "");
        if (trimmedText === "") {
            return;
        }

        const newNote: Note = {
                id: (notes.length + 1).toString(),
                text: trimmedText,
                createdAt: new Date(),
                archived: false
            };
        setNotes([...notes, newNote]);
    };

    const updateNote = (id: string, text: string) => {
        setNotes((prev) => prev.map(note => note.id === id ? { ...note, text } : note));
    };

    const deleteNote = (id: string) => {
        setNotes((prev) => prev.filter((note) => note.id !== id));
        if (selectedNoteId === id) {
            clearNote();
        }
    };

    const archiveNote = (id: string) => {
        setNotes((prev) => prev.map(note => note.id === id ? { ...note, archived: true } : note));
    };

    return (
        <NoteContext.Provider value={{
            notes,
            selectedNoteId,
            selectedNoteText,
            isNewNote,
            setSelectedNote,
            clearNote,
            addNote,
            updateNote,
            deleteNote,
            archiveNote
        }}>
            {children}
        </NoteContext.Provider>
    );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useNoteContext = () => useContext(NoteContext);