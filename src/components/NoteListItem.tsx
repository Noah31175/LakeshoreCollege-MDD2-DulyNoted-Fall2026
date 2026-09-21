import React from 'react';
import PropTypes from 'prop-types';

export default function NoteListItem({id, text, dateTimeText, onClick}) {
    const truncatedText = () => {
        if (text.length > 200) {
            return text.substring(0, 200) + '...';
        }
        return text;
    };
    
    return (
        <div className="page">
             <div  className="noteList">
                <div className="noteListItem" onClick={() => onClick(id)}>
                    <p>{truncatedText()}</p>
                    <p>{dateTimeText}</p>
                </div>
            </div>
        </div>
    )
}

NoteListItem.propTypes = {
    id: PropTypes.string.isRequired,
    text: PropTypes.string.isRequired,
    dateTimeText: PropTypes.string.isRequired,
    onClick: PropTypes.func
}