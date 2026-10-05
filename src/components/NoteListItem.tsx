import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useNoteContext } from '../context/NoteContext';
import PropTypes from 'prop-types';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import ReactMarkdown from 'react-markdown';

dayjs.extend(relativeTime);

function formatDate(date: Date): string {
    const oneWeekAgo = dayjs().subtract(7, 'day');

    if (dayjs(date).isAfter(oneWeekAgo)) {
        return dayjs(date).fromNow();
    } else {
        return dayjs(date).format('h:m: a on M/D/YYYY');
    }
}

export default function NoteListItem(props: { id: string, text: string, createdAt: Date, onClick?: () => void }) {
    const { id, text, createdAt } = props;
    const navigate = useNavigate();
    const { setSelectedNote } = useNoteContext();
    
    const truncatedText = text.trim().length === 0
    ? 'No note text'
    : text.length > 200
        ? `${text.substr(0, 200)}...`
        : text;


    const handleItemClick = (event: React.MouseEvent) => {
        event.preventDefault();
        setSelectedNote(id, text);
        navigate(`/tab2/${id}`);
    };
    
    return (
        <div className="noteListItem" onClick={handleItemClick}>
            <ReactMarkdown children={truncatedText} />
            <p>{formatDate(createdAt)}</p>
        </div>
    );
}

NoteListItem.propTypes = {
    id: PropTypes.string.isRequired,
    text: PropTypes.string.isRequired,
    createdAt: PropTypes.instanceOf(Date).isRequired,
}