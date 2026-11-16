import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { NoteProvider, useNoteContext } from './NoteContext';

describe('NoteContext', () => {
    it('should add a new note', () => {
        const { result } = renderHook(() => useNoteContext(), {
            wrapper: NoteProvider
        });

        act(() => {
            result.current.addNote('My first note');
        });

        expect(result.current.notes).toHaveLength(1);
        expect(result.current.notes[0].text).toBe('My first note');
        expect(result.current.notes[0].id).toBe('1');
        expect(result.current.notes[0].archived).toBe(false);
    });

    it('should update an existing note', () => {
        const { result } = renderHook(() => useNoteContext(), {
            wrapper: NoteProvider
        });

        act(() => {
            result.current.addNote('Original note');
        });

        const noteId = result.current.notes[0].id;

        act(() => {
            result.current.updateNote(noteId, 'Updated note');
        });

        expect(result.current.notes).toHaveLength(1);
        expect(result.current.notes[0].text).toBe('Updated note');
        expect(result.current.notes[0].id).toBe(noteId);
    });

    it('should archive an existing note', () => {
        const { result } = renderHook(() => useNoteContext(), {
            wrapper: NoteProvider
        });

        act(() => {
            result.current.addNote('Note to archive');
        });

        const noteId = result.current.notes[0].id;

        act(() => {
            result.current.archiveNote(noteId);
        });

        expect(result.current.notes).toHaveLength(1);
        expect(result.current.notes[0].archived).toBe(true);
        expect(result.current.notes[0].text).toBe('Note to archive');
    });
});