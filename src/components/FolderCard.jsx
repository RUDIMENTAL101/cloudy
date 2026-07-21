import React, { useState } from 'react';

export default function FolderCard({ folder, onOpen, onRename, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(folder.name);

  const submitRename = () => {
    setEditing(false);
    if (name.trim() && name !== folder.name) onRename(folder.id, name.trim());
  };

  return (
    <div className="item-card" onDoubleClick={() => onOpen(folder)}>
      <button className="item-card__main" onClick={() => onOpen(folder)}>
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6Z"
            fill="var(--cyan-200)" stroke="var(--cyan-500)" strokeWidth="1.3" />
        </svg>
        {editing ? (
          <input
            className="item-card__rename"
            value={name}
            autoFocus
            onChange={(e) => setName(e.target.value)}
            onBlur={submitRename}
            onKeyDown={(e) => e.key === 'Enter' && submitRename()}
            onClick={(e) => e.stopPropagation()}
          />
        ) : (
          <span className="item-card__name">{folder.name}</span>
        )}
      </button>
      <div className="item-card__actions">
        <button title="Rename" onClick={() => setEditing(true)}>✎</button>
        <button title="Delete" onClick={() => onDelete(folder)}>🗑</button>
      </div>
    </div>
  );
}
