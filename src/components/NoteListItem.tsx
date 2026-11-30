import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useNoteContext } from '../context/NoteContext';
import PropTypes from 'prop-types';
import dayjs from 'dayjs';
import 'dayjs/locale/es';
import relativeTime from 'dayjs/plugin/relativeTime';
import ReactMarkdown from 'react-markdown';
import { useTranslation } from 'react-i18next';

dayjs.extend(relativeTime);

function formatDate(date: string | Date, language: string): string {
    const locale = language.startsWith('es') ? 'es' : 'en';

    const localizedDate = dayjs(date).locale(locale);
    const oneWeekAgo = dayjs().subtract(7, 'day');

    if (localizedDate.isAfter(oneWeekAgo)) {
        return localizedDate.fromNow();
    } else {
        if (locale === 'es') {
            return localizedDate.format('D [de] MMMM [de] YYYY [a las] HH:mm');
        }
        return localizedDate.format('MMMM D, YYYY [at] h:mm A');
    }
}

export default function NoteListItem(props: { id: string, text: string, createdAt: string | Date, updatedAt: string | Date, onClick?: () => void }) {
    const { id, text, createdAt, updatedAt } = props;
    const navigate = useNavigate();
    const { setSelectedNote } = useNoteContext();
    const { t, i18n } = useTranslation();
    const language = i18n?.language || 'en';
    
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
            <p>{t('createdAt')} {formatDate(createdAt, language)}</p>
            <p>{t('lastUpdated')} {formatDate(updatedAt, language)}</p>
        </div>
    );
}

NoteListItem.propTypes = {
    id: PropTypes.string.isRequired,
    text: PropTypes.string.isRequired,
    createdAt: PropTypes.oneOfType([PropTypes.string, PropTypes.instanceOf(Date)]).isRequired,
    updatedAt: PropTypes.oneOfType([PropTypes.string, PropTypes.instanceOf(Date)]).isRequired,
}