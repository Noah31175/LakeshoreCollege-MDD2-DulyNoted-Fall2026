import fs from "fs/promises";
import cuid from "cuid";
const NOTES_FILE = "notes.json";

async function readNotes() {
    try{
        const data = await fs.readFile(NOTES_FILE, "utf-8");
        const notes = JSON.parse(data);

        return notes.map((note) => ({
            ...note,
            updatedAt: note.updatedAt || note.createdAt
        }));
    } catch (err){
        console.error("Error reading notes:", err);
        return [];
    }
}

async function writeNotes(notes) {
    await fs.writeFile(
        NOTES_FILE,
        JSON.stringify(notes, null, 2),
        "utf-8"
    );
}

export default {
    Mutation: {
        createNote: async (_, args) => {
            const { note } = args;
            const notes = await readNotes();
            const newNote = { ...note };

            if (!newNote.id) {
                newNote.id = cuid();
            }

            if (!newNote.createdAt) {
                const now = new Date();
                newNote.createdAt = now.toISOString();
                newNote.updatedAt = newNote.createdAt;
            }

            if (typeof newNote.archived !== "boolean") {
                newNote.archived = false;
            }

            notes.push(newNote);
            await writeNotes(notes);
            return newNote;
        },

        updatedNote: async (_, args) => {
            const { id, note } = args;
            const notes = await readNotes();
            const existingNote = notes  .find((n) => n.id === id);

            if (!existingNote){
                throw new Error("Note not found");
            }

            if (typeof note.archived === "boolean"){
                existingNote.archived = note.archived;
            }

            if (typeof note.text === "string"){
                existingNote.text = note.text;
                existingNote.updatedAt = new Date().toISOString();
            }

            await writeNotes(notes);
            return existingNote;
        },

        deletedNote: async (_, args) => {
            const notes = await readNotes();
            const index = notes.findIndex((note) => note.id === args.id);

            if (index === -1){
                throw new Error("Note not found");
            }

            const deletedNote = notes.splice(index, 1)[0];
            
            await writeNotes(notes);
            return deletedNote;
        }
    },

    Query: {
        note: async (_, args) => {
            const notes = await readNotes();
            return notes.find((note) => note.id === args.id);
        },

        notes: async (_, args) => {
            const notes = await readNotes();

            if (args.includeArchived === true) {
                return notes;
            }

            return notes.filter((note) => !note.archived);
        }
    }
}