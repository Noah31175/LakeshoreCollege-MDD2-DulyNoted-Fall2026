
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act, waitFor } from '@testing-library/react';
import { NoteProvider, useNoteContext } from './NoteContext';

type TestNote = {
    id: string;
    text: string;
    createdAt: string;
    updatedAt: string;
    archived: boolean;
};

let savedNotes: TestNote[] = [];

beforeEach(() => {
    savedNotes = [];

    vi.stubGlobal('fetch', vi.fn(async (_url, options) => {
        const request = JSON.parse(options.body);

        if (request.query.includes('createNote')) {
            const note = {
                ...request.variables.note,
                id: '1',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
                archived: false
            };

            savedNotes.push(note);

            return {
                json: async () => ({ data: { createNote: note } })
            };
        }

        if (request.query.includes('updatedNote')) {
            const note = savedNotes.find(n => n.id === request.variables.id);
            if (note) {
                Object.assign(note, request.variables.note);
            }

            return {
                json: async () => ({ data: { updatedNote: note } })
            };
        }

        const notes = savedNotes.map(note => ({ ...note }));

        return {
            json: async () => ({ data: { notes } })
        };
    }));
});

describe('NoteContext', () => {
    it('should add a new note', async () => {
        const { result } = renderHook(() => useNoteContext(), {
            wrapper: NoteProvider
        });

        act(() => {
            result.current.addNote('My first note');
        });

        await waitFor(() => {
            expect(result.current.notes).toHaveLength(1);
        });

        expect(result.current.notes[0].text).toBe('My first note');
        expect(result.current.notes[0].id).toBe('1');
        expect(result.current.notes[0].archived).toBe(false);
        expect(result.current.notes[0].updatedAt).toBeInstanceOf(Date);
    });

    it('should update an existing note', async () => {
        const { result } = renderHook(() => useNoteContext(), {
            wrapper: NoteProvider
        });

        act(() => {
            result.current.addNote('Original note');
        });

        await waitFor(() => {
            expect(result.current.notes).toHaveLength(1);
        });

        const noteId = result.current.notes[0].id;

        act(() => {
            result.current.updateNote(noteId, 'Updated note');
        });

        await waitFor(() => {
            expect(result.current.notes[0].text).toBe('Updated note');
        });

        expect(result.current.notes[0].id).toBe(noteId);
    });

    it('should archive an existing note', async () => {
        const { result } = renderHook(() => useNoteContext(), {
            wrapper: NoteProvider
        });

        act(() => {
            result.current.addNote('Note to archive');
        });

        await waitFor(() => {
            expect(result.current.notes).toHaveLength(1);
        });

        const noteId = result.current.notes[0].id;

        act(() => {
            result.current.archiveNote(noteId);
        });

        await waitFor(() => {
            expect(result.current.notes[0].archived).toBe(true);
        });

        expect(result.current.notes[0].text).toBe('Note to archive');
    });
});
