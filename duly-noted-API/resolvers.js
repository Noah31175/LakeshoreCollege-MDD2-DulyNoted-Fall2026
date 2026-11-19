import cuid from "cuid";

const savedNotes = [];

export default {
    Mutation: {
        createNote(_, args){
            const { note } = args;
            const newNote = { ...note };

            if (!newNote.id) {
                newNote.id = cuid();
            }

            if (!newNote.createdAt) {
                const now = new Date();
                newNote.createdAt = now.toISOString();
            }

            if(!newNote.archived !== "boolean") {
                newNote.archived = false;
            }

            savedNotes.push(newNote);

            return newNote;
        },

        updatedNote(_, args){
            const { id, note } = args;
            const existingNote = savedNotes.find((n) => n.id === id);

            if (!existingNote){
                throw new Error("Note not found");
            }

            if (typeof note.archived === "boolean"){
                existingNote.archived = note.archived;
            }

            if (typeof note.text === "string"){
                existingNote.text = note.text;
            }

            return existingNote;
        },

        deletedNote(_, args){
            const index = savedNotes.findIndex((note) => note.id === args.id);

            if (index === -1){
                throw new Error("Note not found");
            }

            const deletedNote = savedNotes.splice(index, 1)[0];
            return deletedNote;
        }
    },

    Query: {
        note(_, args) {
            return savedNotes.find((note) => note.id === args.id);
        },

        notes(_, args) {
            if (args.includeArchived === true) {
                return savedNotes;
            }

            return savedNotes.filter((note) => !note.archived);
        }
    }
}