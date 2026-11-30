import React, { createContext, useState, useContext, useEffect } from 'react';

export interface Note {
    id: string;
    text: string;
    createdAt: Date;
    updatedAt: Date;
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
    shareNote: (note: Note) => void;
    shareAllNotes: () => void;
}

const API_URL = "http://localhost:3030/";

async function graphqlRequest(query: string, variables = {}) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            query,
            variables
        })
    });

    const result = await response.json();

    if (result.errors) {
        throw new Error(result.errors[0].message);
    }

    return result.data;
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
    archiveNote: () => {},
    shareNote: () => {},
    shareAllNotes: () => {}
});

export const NoteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [notes, setNotes] = useState<Note[]>([]);
    const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);
    const [selectedNoteText, setSelectedNoteText] = useState<string>("");
    const [isNewNote, setIsNewNote] = useState<boolean>(false);

    useEffect(() => {
        const fetchNotes = async () => {
            try {
                const data = await graphqlRequest(`
                    query {
                        notes(includeArchived: true) {
                            id
                            text
                            createdAt
                            updatedAt
                            archived
                        }
                    }
                `);

                const loadedNotes = data.notes.map((note: Note) => ({
                    ...note,
                    createdAt: new Date(note.createdAt),
                    updatedAt: new Date(note.updatedAt || note.createdAt)
                }));
                
                setNotes(loadedNotes);
            } catch (err) {
                console.error("Error fetching notes:", err);
            }
        };

        fetchNotes();
    }, []);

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

    const addNote = async (text: string) => {
        const trimmedText = text.replace(/^\s+|\s+$/g, "");
        if (trimmedText === "") {
            return;
        }

        try{
            const data = await graphqlRequest(`
                mutation($note: CreateNoteInput!) {
                    createNote(note: $note){
                        id
                        text
                        createdAt
                        updatedAt
                        archived
                    }
                }
            `, {note: {text: trimmedText, archived: false}});

            const newNote = {
                ...data.createNote,
                createdAt: new Date(data.createNote.createdAt),
                updatedAt: new Date(data.createNote.updatedAt)
            };

            setNotes((prev) => [...prev, newNote]);
        } catch (err){
            console.error("Error adding note", err);
        }
    };

    const updateNote = async (id: string, text: string) => {
        try {
            const data = await graphqlRequest(`
                mutation($id: ID!, $note: UpdateNoteInput!) {
                    updatedNote(id: $id, note: $note) {
                        id
                        text
                        createdAt
                        updatedAt
                        archived
                    }
                }
            `, {
                id,
                note: {
                    text
                }
            });

            const updatedNote = {
                ...data.updatedNote,
                createdAt: new Date(data.updatedNote.createdAt),
                updatedAt: new Date(data.updatedNote.updatedAt)
            };

            setNotes((prev) =>
                prev.map(note => note.id === id ? updatedNote : note)
            );
        } catch (err) {
            console.error("Error updating note:", err);
        }
    };

    const deleteNote = async (id: string) => {
        try {
            await graphqlRequest(`
                mutation($id: ID!) {
                    deletedNote(id: $id) {
                        id
                    }
                }
            `, {
                id
            });

            setNotes((prev) => prev.filter((note) => note.id !== id));

            if (selectedNoteId === id) {
                clearNote();
            }
        } catch (err) {
            console.error("Error deleting note:", err);
        }
    };

    const archiveNote = async (id: string) => {
        try {
            const data = await graphqlRequest(`
                mutation($id: ID!, $note: UpdateNoteInput!) {
                    updatedNote(id: $id, note: $note) {
                        id
                        text
                        createdAt
                        updatedAt
                        archived
                    }
                }
            `, {
                id,
                note: {
                    archived: true
                }
            });

            const updatedNote = {
                ...data.updatedNote,
                createdAt: new Date(data.updatedNote.createdAt),
                updatedAt: new Date(data.updatedNote.updatedAt)
            };

            setNotes((prev) =>
                prev.map(note => note.id === id ? updatedNote : note)
            );
        } catch (error) {
            console.error("Error archiving note:", error);
        }
    };

    const shareNote = async (note: Note) => {
        if (!navigator.share) {
            console.error("Sharing is not supported on this device.");
            return;
        }

        try {
            await navigator.share({
                title: "Duly Noted - Note",
                text: note.text
            });
        } catch (err) {
            console.error("Error sharing note:", err);
        }
    };

    const shareAllNotes = async () => {
        if (!navigator.share) {
            console.error("Sharing is not supported on this device.");
            return;
        }

        const activeNotes = notes.filter(note => !note.archived);

        if (activeNotes.length === 0) {
            console.log("There are no notes to share.");
            return;
        }

        const noteText = activeNotes
            .map((note, index) => `${index + 1}. ${note.text}`)
            .join("\n\n");

        try {
            await navigator.share({
                title: "My Duly Noted Notes",
                text: noteText
            });
        } catch (err) {
            console.error("Error sharing notes:", err);
        }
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
            archiveNote,
            shareNote,
            shareAllNotes
        }}>
            {children}
        </NoteContext.Provider>
    );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useNoteContext = () => useContext(NoteContext);