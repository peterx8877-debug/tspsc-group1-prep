import React, { useRef, useState } from 'react';
import {
  Download,
  ExternalLink,
  FileText,
  FolderPlus,
  Moon,
  RefreshCw,
  Sun,
  Trash2,
  Upload,
} from 'lucide-react';
import type { BookModule, DailyFeedPayload, AppSettings, VaultDocument } from '../types';
import { getVaultBlob } from '../services/storage';

interface VaultViewProps {
  books: BookModule[];
  vaultDocs: VaultDocument[];
  onAddVaultFile: (file: File, bookId: string, chapterId?: string) => Promise<void>;
  onAddTextNote: (title: string, bookId: string, note: string) => void;
  onDeleteVaultDoc: (id: string) => void;
  feed: DailyFeedPayload | null;
  settings: AppSettings;
  onUpdateSettings: (partial: Partial<AppSettings>) => void;
  onExportBackup: () => void;
  onImportBackup: (file: File) => Promise<void>;
  onTestSyncFeed: () => void;
}

export const VaultView: React.FC<VaultViewProps> = ({
  books,
  vaultDocs,
  onAddVaultFile,
  onAddTextNote,
  onDeleteVaultDoc,
  feed,
  settings,
  onUpdateSettings,
  onExportBackup,
  onImportBackup,
  onTestSyncFeed,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const backupInputRef = useRef<HTMLInputElement | null>(null);

  const [selectedBookId, setSelectedBookId] = useState<string>(books[0]?.id || 'laxmikanth-polity');
  const [noteTitle, setNoteTitle] = useState('');
  const [noteBody, setNoteBody] = useState('');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const handleUploadFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await onAddVaultFile(file, selectedBookId);
    setStatusMsg(`Saved "${file.name}" offline in your iPhone/browser Vault.`);
    e.target.value = '';
  };

  const handleOpenDoc = async (doc: VaultDocument) => {
    if (doc.fileType === 'note') {
      alert(`${doc.title}\n\n${doc.textNote || ''}`);
      return;
    }
    const blob = await getVaultBlob(doc.id);
    if (!blob) {
      alert('Binary file was not found in local IndexedDB.');
      return;
    }
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank', 'noopener');
  };

  return (
    <div className="view-stack">
      {/* Personal PDF & Notes Upload */}
      <div className="card">
        <div className="card-header-row">
          <div>
            <span className="badge badge-gold">Offline IndexedDB Storage</span>
            <h3 className="card-title">Personal Books, PDFs & Notes Vault</h3>
            <p className="muted-sm">
              Attach your own textbook PDFs (Laxmikanth, Telugu Akademi, Socio-Economic Outlook PDF, Vision IAS / Shine India PDFs) or handwritten answer photos for offline iPhone reading.
            </p>
          </div>
        </div>

        <label style={{ marginTop: 10 }}>
          <span className="muted-xs">Tag to Book / Subject</span>
          <select value={selectedBookId} onChange={(e) => setSelectedBookId(e.target.value)}>
            {books.map((b) => (
              <option key={b.id} value={b.id}>
                {b.subject} — {b.title}
              </option>
            ))}
          </select>
        </label>

        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,image/*,.txt,.md"
          style={{ display: 'none' }}
          onChange={handleUploadFile}
        />
        <button
          type="button"
          className="btn btn-gold btn-full"
          style={{ marginTop: 10 }}
          onClick={() => fileInputRef.current?.click()}
        >
          <FolderPlus size={16} /> Attach PDF or Photo from Device
        </button>

        {statusMsg && <div className="muted-xs text-green" style={{ marginTop: 8 }}>{statusMsg}</div>}

        <div className="divider" />

        <h4>Quick Study Note</h4>
        <input
          type="text"
          className="text-input"
          placeholder="Note title (e.g. Telangana Budget 2026-27 GSDP figures)"
          value={noteTitle}
          onChange={(e) => setNoteTitle(e.target.value)}
        />
        <textarea
          className="note-textarea"
          rows={3}
          placeholder="Paste key figures, articles, or Mains quotes..."
          value={noteBody}
          onChange={(e) => setNoteBody(e.target.value)}
        />
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={() => {
            if (!noteTitle.trim() || !noteBody.trim()) return;
            onAddTextNote(noteTitle.trim(), selectedBookId, noteBody.trim());
            setNoteTitle('');
            setNoteBody('');
            setStatusMsg('Saved text note to Vault.');
          }}
        >
          Save Note to Vault
        </button>
      </div>

      {/* Stored Vault Items */}
      <div className="card">
        <h3 className="card-title">Saved Vault Items ({vaultDocs.length})</h3>
        {vaultDocs.length === 0 ? (
          <p className="muted-sm">No PDFs or notes attached yet.</p>
        ) : (
          <div className="cards-list" style={{ marginTop: 8 }}>
            {vaultDocs.map((doc) => {
              const bk = books.find((b) => b.id === doc.bookId);
              return (
                <div key={doc.id} className="vault-item">
                  <div className="vault-item-main" onClick={() => handleOpenDoc(doc)}>
                    <FileText size={18} className="text-gold" />
                    <div>
                      <strong>{doc.title}</strong>
                      <div className="muted-xs">
                        {bk?.subject || doc.bookId} • {doc.fileType.toUpperCase()} •{' '}
                        {Math.max(1, Math.round(doc.sizeBytes / 1024))} KB
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => onDeleteVaultDoc(doc.id)}
                    title="Delete item"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Verified Official Free Portals */}
      <div className="card">
        <h3 className="card-title">Verified Official Free Portals & PDFs</h3>
        <div className="cards-list" style={{ marginTop: 8 }}>
          {(feed?.officialPortals || [
            { name: 'TGPSC Official Portal', url: 'https://www.tgpsc.gov.in/', note: 'Notifications & Syllabus', lastChecked: '' },
            { name: 'Telangana Portal (Socio-Economic Outlook)', url: 'https://www.telangana.gov.in/', note: 'Planning Dept Socio-Economic Outlook', lastChecked: '' },
            { name: 'Union Budget & Economic Survey', url: 'https://www.indiabudget.gov.in/', note: 'Official Finance Ministry PDFs', lastChecked: '' },
            { name: 'NCERT e-Textbooks', url: 'https://ncert.nic.in/textbook.php', note: 'Class 11–12 Geography, Sociology & Fine Arts', lastChecked: '' },
            { name: 'Tamil Nadu Textbook Corp', url: 'https://textbookcorp.tn.gov.in/', note: 'Class 11 History English Medium', lastChecked: '' },
          ]).map((p) => (
            <a key={p.url} href={p.url} target="_blank" rel="noreferrer" className="portal-row">
              <div>
                <strong>{p.name}</strong>
                <div className="muted-xs">{p.note}</div>
              </div>
              <ExternalLink size={15} className="text-sky" />
            </a>
          ))}
        </div>
      </div>

      {/* Auto-Update & App Settings */}
      <div className="card">
        <div className="card-header-row">
          <h3 className="card-title">Daily Auto-Update & App Settings</h3>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => onUpdateSettings({ theme: settings.theme === 'dark' ? 'light' : 'dark' })}
          >
            {settings.theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
            {settings.theme === 'dark' ? 'Light' : 'Dark'}
          </button>
        </div>

        <div className="form-grid" style={{ marginTop: 8 }}>
          <label>
            <span className="muted-xs">Target Exam Date</span>
            <input
              type="date"
              className="text-input"
              value={settings.examDate}
              onChange={(e) => onUpdateSettings({ examDate: e.target.value })}
            />
          </label>
          <label>
            <span className="muted-xs">Daily Focus Goal (minutes)</span>
            <input
              type="number"
              className="text-input"
              value={settings.dailyTargetMinutes}
              onChange={(e) =>
                onUpdateSettings({ dailyTargetMinutes: Math.max(30, Number(e.target.value) || 240) })
              }
            />
          </label>
        </div>

        <label style={{ marginTop: 10 }}>
          <span className="muted-xs">
            Live Daily Feed Base URL (for .ipa Over-The-Air 6 AM IST updates without reinstalling)
          </span>
          <div className="inline-input-row">
            <input
              type="text"
              className="text-input"
              value={settings.feedBaseUrl}
              placeholder="./data or https://<user>.github.io/<repo>/data"
              onChange={(e) => onUpdateSettings({ feedBaseUrl: e.target.value })}
            />
            <button type="button" className="btn btn-ghost btn-sm" onClick={onTestSyncFeed}>
              <RefreshCw size={14} /> Test
            </button>
          </div>
        </label>

        <div className="action-row" style={{ marginTop: 14 }}>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onExportBackup}>
            <Download size={14} /> Export Progress JSON
          </button>
          <input
            ref={backupInputRef}
            type="file"
            accept=".json"
            style={{ display: 'none' }}
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (f) await onImportBackup(f);
              e.target.value = '';
            }}
          />
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => backupInputRef.current?.click()}
          >
            <Upload size={14} /> Restore JSON
          </button>
        </div>
      </div>
    </div>
  );
};
