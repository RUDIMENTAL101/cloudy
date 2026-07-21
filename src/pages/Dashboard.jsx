import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  subscribeToFolders,
  subscribeToFiles,
  createFolder,
  renameFolder,
  deleteFolder,
  createFileRecord,
  renameFile,
  deleteFileRecord,
} from '../services/firestoreService';
import { uploadFile, deleteFileFromStorage } from '../services/storageService';
import UploadButton from '../components/UploadButton';
import FolderCard from '../components/FolderCard';
import FileCard from '../components/FileCard';
import './Dashboard.css';

export default function Dashboard() {
  const { user } = useAuth();
  const [path, setPath] = useState([]); // [{id, name}, ...]
  const [folders, setFolders] = useState([]);
  const [files, setFiles] = useState([]);
  const [newFolderName, setNewFolderName] = useState('');
  const [showNewFolder, setShowNewFolder] = useState(false);

  const currentFolderId = path.length ? path[path.length - 1].id : null;


  useEffect(() => {
    if (!user) return undefined;
    const unsubFolders = subscribeToFolders(user.uid, currentFolderId, setFolders);
    const unsubFiles = subscribeToFiles(user.uid, currentFolderId, setFiles);
    return () => {
      unsubFolders();
      unsubFiles();
    };
  }, [user, currentFolderId]);

  const handleOpenFolder = (folder) => setPath((p) => [...p, { id: folder.id, name: folder.name }]);
  const goToCrumb = (index) => setPath((p) => p.slice(0, index + 1));
  const goHome = () => setPath([]);

  const handleCreateFolder = async (e) => {
    e.preventDefault();
    if (!newFolderName.trim()) return;
    await createFolder(user.uid, newFolderName.trim(), currentFolderId);
    setNewFolderName('');
    setShowNewFolder(false);
  };

  const handleUpload = async (file) => {
    await createFileRecord({
      ownerId: user.uid,
      folderId: currentFolderId,
      name: file.name,
      size: file.size || 0,
      type: file.type || 'file/manual',
      downloadURL: file.downloadURL || '#',
      storagePath: file.storagePath || '',
    });
  };

  const handleDeleteFile = async (file) => {
    if (!window.confirm(`Delete "${file.name}"? This can't be undone.`)) return;
    await deleteFileFromStorage(file.storagePath);
    await deleteFileRecord(file.id);
  };

  const handleDeleteFolder = async (folder) => {
    if (!window.confirm(`Delete folder "${folder.name}"? Files inside won't be deleted automatically.`)) return;
    await deleteFolder(folder.id);
  };

  const isEmpty = folders.length === 0 && files.length === 0;

  return (
    <main className="dashboard">
      <div className="dashboard__toolbar">
        <nav className="dashboard__breadcrumbs" aria-label="Folder path">
          <button onClick={goHome} className="dashboard__crumb">My files</button>
          {path.map((crumb, i) => (
            <React.Fragment key={crumb.id}>
              <span className="dashboard__crumb-sep">/</span>
              <button onClick={() => goToCrumb(i)} className="dashboard__crumb">{crumb.name}</button>
            </React.Fragment>
          ))}
        </nav>

        <div className="dashboard__actions">
          <button className="dashboard__new-folder" onClick={() => setShowNewFolder((s) => !s)}>+ New folder</button>
          <UploadButton onUpload={handleUpload} />
        </div>
      </div>

      {showNewFolder && (
        <form className="dashboard__folder-form" onSubmit={handleCreateFolder}>
          <input
            autoFocus
            placeholder="Folder name"
            value={newFolderName}
            onChange={(e) => setNewFolderName(e.target.value)}
          />
          <button type="submit">Create</button>
        </form>
      )}

      {isEmpty ? (
        <div className="dashboard__empty">
          <p>This folder is empty.</p>
          <span>Upload a file or create a folder to get started.</span>
        </div>
      ) : (
        <div className="dashboard__grid">
          {folders.map((folder) => (
            <FolderCard
              key={folder.id}
              folder={folder}
              onOpen={handleOpenFolder}
              onRename={renameFolder}
              onDelete={handleDeleteFolder}
            />
          ))}
          {files.map((file) => (
            <FileCard
              key={file.id}
              file={file}
              onRename={renameFile}
              onDelete={handleDeleteFile}
            />
          ))}
        </div>
      )}
    </main>
  );
}
