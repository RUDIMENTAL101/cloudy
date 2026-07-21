import React, { useState } from 'react';

function formatSize(bytes) {
  if (!bytes) return '';
  const units = ['B', 'KB', 'MB', 'GB'];
  let i = 0;
  let n = bytes;
  while (n >= 1024 && i < units.length - 1) {
    n /= 1024;
    i += 1;
  }
  return `${n.toFixed(n < 10 && i > 0 ? 1 : 0)} ${units[i]}`;
}

export default function FileCard({ file, onRename, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(file.name);

  const submitRename = () => {
    setEditing(false);
    if (name.trim() && name !== file.name) onRename(file.id, name.trim());
  };

  return (
    <div className="item-card">
      <a className="item-card__main" href={file.downloadURL} target="_blank" rel="noreferrer">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 2h8l4 4v16H6V2Z" fill="var(--cyan-50)" stroke="var(--cyan-500)" strokeWidth="1.3" />
          <path d="M14 2v4h4" fill="none" stroke="var(--cyan-500)" strokeWidth="1.3" />
        </svg>
        {editing ? (
          <input
            className="item-card__rename"
            value={name}
            autoFocus
            onChange={(e) => setName(e.target.value)}
            onBlur={submitRename}
            onKeyDown={(e) => e.key === 'Enter' && submitRename()}
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
          />
        ) : (
          <div className="item-card__info">
            <span className="item-card__name">{file.name}</span>
            <span className="item-card__meta">{formatSize(file.size)}</span>
          </div>
        )}
      </a>
      <div className="item-card__actions">
        <a title="Download" href={file.downloadURL} download={file.name} onClick={(e) => e.stopPropagation()}>⬇</a>
        <button title="Rename" onClick={() => setEditing(true)}>✎</button>
        <button title="Delete" onClick={() => onDelete(file)}>🗑</button>
      </div>
    </div>
  );
}
