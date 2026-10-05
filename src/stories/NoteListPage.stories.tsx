import type { Meta, StoryObj } from '@storybook/react-vite';
import { MemoryRouter } from 'react-router-dom';
import { IonApp } from '@ionic/react';
import { NoteProvider } from '../context/NoteContext';
import NoteListPage from '../components/NoteListPage';

const meta: Meta<typeof NoteListPage> = {
  title: 'Components/NoteListPage',
  component: NoteListPage,
};

export default meta;

type Story = StoryObj<typeof NoteListPage>;

// default story before any notes
export const Default: Story = {
  render: () => (
    <div style={{ height: '100vh' }}>
      <IonApp>
        <MemoryRouter>
          <NoteProvider>
            <NoteListPage />
          </NoteProvider>
        </MemoryRouter>
      </IonApp>
    </div>
  ),
};