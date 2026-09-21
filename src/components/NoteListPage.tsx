import React from 'react';
import NoteListItem from './NoteListItem';

export default function NoteListPage() {
    function handleListItemClick(id: string) {
        alert(id + " clicked!");
    }

    return (
        <div className="page">
             <div  className="noteList">
                <NoteListItem
                    id="123"
                    text="Taking notes is very important!"
                    dateTimeText="1/25/2020 5:00 pm"
                    onClick={handleListItemClick}
                />
            </div>
        </div>
    );
}
