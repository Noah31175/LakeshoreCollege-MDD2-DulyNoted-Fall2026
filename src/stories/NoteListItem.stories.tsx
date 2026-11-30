import type { Meta, Preview } from '@storybook/react-vite';
import { MemoryRouter } from 'react-router-dom';
import NoteListItem from '../components/NoteListItem';

const meta: Meta<typeof NoteListItem> = {
    title: 'Components/NoteListItem',
    component: NoteListItem,

    decorators: [
        (Story) => (
            <MemoryRouter>
                <Story />
            </MemoryRouter>
        ),
    ],
};

export default meta;

// Common defaults for all stories
const preview: Preview = {
    args: {
        onClick: () => console.log('NoteListItem clicked'),
    }
};

// Short text story
export const ShortText = {
    ...preview,
    args: {
        id: '1',
        text: 'This is a short note.',
        updatedAt: new Date('2024-01-01T10:00:00')
    }
};

// Long text story
export const LongText = {
    ...preview,
    args: {
        ...preview.args,
        id: '2',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam ac feugiat erat. Cras non eros iaculis, interdum risus vel, tincidunt diam. Mauris dignissim lacinia lacus non elementum. Vestibulum enim ligula, luctus in ornare sed, ullamcorper id sit.',
        updatedAt: new Date('2024-02-01T12:00:00')
    }
};

// Empty text story
export const EmptyText = {
    ...preview,
    args: {
        ...preview.args,
        id: '3',
        text: '',
        updatedAt: new Date('2024-03-01T14:00:00')
    }
};

// Spaces only story
export const SpacesOnly = {
    ...preview,
    args: {
        ...preview.args,
        id: '4',
        text: ' ',
        updatedAt: new Date('2024-04-01T16:00:00')
    }
};
