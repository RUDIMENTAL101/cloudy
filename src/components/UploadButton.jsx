import React, { useRef, useState } from 'react';

export default function UploadButton({ onUpload }) {
  const inputRef = useRef(null);
  const [adding, setAdding] = useState(false);
  const [selectedName, setSelectedName] = useState('');

  const handleChooseFile = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    setAdding(true);
    try {
      for (const file of files) {
        await onUpload(file);
      }
      setSelectedName(files.map((file) => file.name).join(', '));
    } finally {
      setAdding(false);
      e.target.value = '';
    }
  };

  return (
    <div className="upload-btn-form">
      <input
        ref={inputRef}
        type="file"
        multiple
        className="upload-btn-input"
        onChange={handleChooseFile}
      />
      <button className="upload-btn" type="button" onClick={() => inputRef.current?.click()} disabled={adding}>
        {adding ? 'Adding…' : '+ Add file'}
      </button>
      {selectedName ? <span className="upload-btn-status">{selectedName}</span> : null}
    </div>
  );
}
