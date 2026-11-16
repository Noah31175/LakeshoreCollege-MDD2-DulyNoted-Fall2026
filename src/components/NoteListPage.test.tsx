import { describe, it, expect, vi, } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { IonApp } from '@ionic/react';
import type { PropsWithChildren } from 'react';
import { NoteProvider, useNoteContext } from '../context/NoteContext';
import NoteListPage from './NoteListPage';
import React from 'react';

vi.mock('react-i18next', () => ({
    useTranslation: () => ({
        t: (key: string) =>
            key === 'noNotesYet'
                ? 'No notes yet. Click the + button to create one!'
                : key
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

const NoteProviderWithNotes = () => {
    const { addNote } = useNoteContext();

    React.useEffect(() => {
        addNote('My saved note');
    }, []);

    return <NoteListPage />;
};

describe('NoteListPage', () => {
    it('should display the empty-state message when there are no notes', () => {
        render(<NoteListPage />, { wrapper: TestWrapper });

        expect(
            screen.getByText('No notes yet. Click the + button to create one!')
        ).toBeInTheDocument();
    });
    
    it('should display existing notes', () => {
        const { getByText } = render(
            <NoteProviderWithNotes />,
            { wrapper: TestWrapper }
        );

        expect(getByText('My saved note')).toBeInTheDocument();
    });
});
