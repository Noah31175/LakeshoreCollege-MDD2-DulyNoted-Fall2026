
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router-dom";
import { IonApp } from "@ionic/react";

import NoteEditPage from "../components/NoteEditPage";
import { NoteContext } from "../context/NoteContext";

const meta: Meta<typeof NoteEditPage> = {
    title: "Components/NoteEditPage",
    component: NoteEditPage,
    decorators: [
        (Story) => (
            <IonApp>
                <div style={{ minHeight: "100vh", padding: "20px" }}>
                    <Story />
                </div>
            </IonApp>
        ),
    ],
};

export default meta;

type Story = StoryObj<typeof NoteEditPage>;

// story for no notes
export const EmptyState: Story = {
    render: () => (
        <MemoryRouter initialEntries={["/tab2"]}>
            <NoteContext.Provider
                value={{
                    notes: [],
                    selectedNoteId: null,
                    selectedNoteText: "",
                    isNewNote: false,
                    addNote: () => {},
                    updateNote: () => {},
                    clearNote: () => {},
                    deleteNote: () => {},
                    archiveNote: () => {},
                    shareNote: () => {},
                    shareAllNotes: () => {},
                    setSelectedNote: () => {},
                }}
            >
                <NoteEditPage />
            </NoteContext.Provider>
        </MemoryRouter>
    ),
};

// story for one note
export const WithNote: Story = {
    render: () => (
        <MemoryRouter initialEntries={["/tab2"]}>
            <NoteContext.Provider
                value={{
                    selectedNoteId: "1",
                    selectedNoteText: "Storybook test note 1.",
                    isNewNote: false,
                    notes: [
                        {
                            id: "1",
                            text: "Storybook test note 1.",
                            createdAt: new Date(),
                            updatedAt: new Date(),
                            archived: false,
                        },
                    ],
                    addNote: () => {},
                    updateNote: () => {},
                    clearNote: () => {},
                    deleteNote: () => {},
                    archiveNote: () => {},
                    shareNote: () => {},
                    shareAllNotes: () => {},
                    setSelectedNote: () => {},
                }}
            >
                <NoteEditPage />
            </NoteContext.Provider>
        </MemoryRouter>
    ),
};
