# Cloudy

A cloud storage and file management web app built with React, Firebase
Authentication, Cloud Firestore, and Firebase Storage.

## Pages
- **Home** — landing page and pitch
- **About** — how it works, tech stack
- **Login/Register** — single page, tabbed between the two modes
- **Dashboard** — protected route: upload, organize into folders, rename,
  delete, and download files

## Setup

1. Install dependencies:
   ```
   npm install
   ```

2. Create a Firebase project at https://console.firebase.google.com, then
   enable:
   - **Authentication** → Sign-in method → Email/Password
   - **Firestore Database** (start in production mode)
   - **Storage**

3. Copy `.env.example` to `.env` and fill in your Firebase web app config
   (Project Settings → General → Your apps → SDK setup and configuration):
   ```
   cp .env.example .env
   ```

4. Deploy the security rules in `firestore.rules` and `storage.rules` via
   the Firebase Console (or `firebase deploy --only firestore:rules,storage:rules`
   if you use the Firebase CLI).

5. Run the app:
   ```
   npm run dev
   ```

## Project structure
```
src/
  components/   Header, Footer, FileCard, FolderCard, UploadButton, PrivateRoute
  pages/        Home, About, Auth, Dashboard
  context/      AuthContext (Firebase Auth wrapper)
  services/     firestoreService (folders/files metadata), storageService (uploads)
  styles/       theme.css — shared cyan design tokens
  firebase.js   Firebase app initialization
```

## Data model
- `folders` collection: `{ name, ownerId, parentId, createdAt }`
- `files` collection: `{ name, ownerId, folderId, size, type, downloadURL, storagePath, createdAt }`
- Storage path: `users/{uid}/{timestamp}_{filename}`
