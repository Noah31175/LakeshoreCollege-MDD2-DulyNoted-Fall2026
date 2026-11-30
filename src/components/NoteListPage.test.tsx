import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { IonApp } from '@ionic/react';
import type { PropsWithChildren } from 'react';
import { NoteProvider } from '../context/NoteContext';
import NoteListPage from './NoteListPage';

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

    vi.stubGlobal('fetch', vi.fn(async () => ({
        json: async () => ({ data: { notes: savedNotes } })
    })));
});

vi.mock('react-i18next', () => ({
    useTranslation: () => ({
        t: (key: string) =>
            key === 'noNotesYet'
                ? 'No notes yet. Click the + button to create one!'
                : key,
        i18n: {
            language: 'en'
        }
    })
}));

const TestWrapper = ({ children }: PropsWithChildren) => (
    <IonApp>
        <MemoryRouter>
            <NoteProvider>
                {children}
            </NoteProvider>
        </MemoryRouter>
    </IonApp>
);

describe('NoteListPage', () => {
    it('should display the empty-state message when there are no notes', async () => {
        render(<NoteListPage />, { wrapper: TestWrapper });

        expect(
            await screen.findByText('No notes yet. Click the + button to create one!')
        ).toBeInTheDocument();
    });

    it('should display existing notes', async () => {
        savedNotes = [{
            id: '1',
            text: 'My saved note',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            archived: false
        }];

        render(<NoteListPage />, { wrapper: TestWrapper });

        expect(await screen.findByText('My saved note')).toBeInTheDocument();
    });
});
