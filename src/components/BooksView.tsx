import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  FilePlus2,
  Play,
  Search,
  Star,
} from 'lucide-react';
import type { BookCategory, BookModule, ChapterProgress, ChapterStatus } from '../types';

interface BooksViewProps {
  books: BookModule[];
  chapterProgress: Record<string, ChapterProgress>;
  onUpdateChapterProgress: (chapterId: string, update: Partial<ChapterProgress>) => void;
  onStartBookMock: (bookId: string, bookTitle: string) => void;
  onAttachVaultFileForBook: (bookId: string, chapterId?: string) => void;
}

const STATUS_LABELS: Record<ChapterStatus, string> = {
  not_started: 'Not Started',
  reading: 'Reading',
  revised: 'Revised',
  mastered: 'Mastered',
};

export const BooksView: React.FC<BooksViewProps> = ({
  books,
  chapterProgress,
  onUpdateChapterProgress,
  onStartBookMock,
  onAttachVaultFileForBook,
}) => {
  const [category, setCategory] = useState<'all' | BookCategory>('all');
  const [query, setQuery] = useState('');
  const [selectedBookId, setSelectedBookId] = useState<string | null>(null);
  const [openChapterId, setOpenChapterId] = useState<string | null>(null);

  const selectedBook = useMemo(
    () => books.find((b) => b.id === selectedBookId) || null,
    [books, selectedBookId]
  );

  const filteredBooks = useMemo(() => {
    return books.filter((b) => {
      if (category !== 'all' && b.category !== category) return false;
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        b.title.toLowerCase().includes(q) ||
        b.authors.toLowerCase().includes(q) ||
        b.subject.toLowerCase().includes(q) ||
        b.chapters.some((c) => c.title.toLowerCase().includes(q))
      );
    });
  }, [books, category, query]);

  const getBookStats = (book: BookModule) => {
    const total = book.chapters.length;
    let done = 0;
    let revisedOrMastered = 0;
    for (const ch of book.chapters) {
      const st = chapterProgress[ch.id]?.status || 'not_started';
      if (st !== 'not_started') done += 1;
      if (st === 'revised' || st === 'mastered') revisedOrMastered += 1;
    }
    const pct = total > 0 ? Math.round((revisedOrMastered / total) * 100) : 0;
    return { total, done, revisedOrMastered, pct };
  };

  if (selectedBook) {
    const stats = getBookStats(selectedBook);
    return (
      <div className="view-stack">
        <div className="detail-nav">
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => setSelectedBookId(null)}>
            <ArrowLeft size={16} /> All Books
          </button>
          <button
            type="button"
            className="btn btn-gold btn-sm"
            onClick={() => onStartBookMock(selectedBook.id, selectedBook.subject)}
          >
            <Play size={14} /> Practice Quiz
          </button>
        </div>

        <div className="card">
          <div className="pill-group">
            <span className="badge badge-gold">{selectedBook.priority}</span>
            <span className="badge badge-outline">{selectedBook.subject}</span>
          </div>
          <h2 className="detail-title">{selectedBook.title}</h2>
          <p className="muted-sm">By {selectedBook.authors}</p>
          <p className="body-text">{selectedBook.description}</p>
          <div className="news-tags-row">
            {selectedBook.papers.map((p) => (
              <span key={p} className="paper-chip">
                {p}
              </span>
            ))}
          </div>

          <div className="stat-row" style={{ marginTop: 12 }}>
            <span className="muted-sm">Revision Mastery</span>
            <span className="stat-strong">
              {stats.revisedOrMastered} / {stats.total} chapters ({stats.pct}%)
            </span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${stats.pct}%` }} />
          </div>

          {selectedBook.officialLinks && selectedBook.officialLinks.length > 0 && (
            <div className="official-links-box">
              <strong>Official Free Sources:</strong>
              <div className="official-links-list">
                {selectedBook.officialLinks.map((lnk) => (
                  <a
                    key={lnk.url}
                    href={lnk.url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-ghost btn-sm"
                  >
                    {lnk.label} <ExternalLink size={13} />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="cards-list">
          {selectedBook.chapters.map((ch) => {
            const prog = chapterProgress[ch.id] || {
              status: 'not_started' as ChapterStatus,
              confidence: 3,
              personalNote: '',
              updatedAt: '',
            };
            const isOpen = openChapterId === ch.id;

            return (
              <div key={ch.id} className="card chapter-card">
                <div
                  className="chapter-header"
                  onClick={() => setOpenChapterId(isOpen ? null : ch.id)}
                >
                  <div>
                    <div className="chapter-title">{ch.title}</div>
                    <div className="muted-xs">~{ch.estimatedMinutes} min • {ch.topics.length} topic groups</div>
                  </div>
                  <span className={`status-pill status-${prog.status}`}>
                    {STATUS_LABELS[prog.status]}
                  </span>
                </div>

                {isOpen && (
                  <div className="chapter-body">
                    <div className="chapter-controls">
                      <div className="status-selector">
                        {(['not_started', 'reading', 'revised', 'mastered'] as ChapterStatus[]).map(
                          (st) => (
                            <button
                              key={st}
                              type="button"
                              className={`chip ${prog.status === st ? 'chip-active' : ''}`}
                              onClick={() => onUpdateChapterProgress(ch.id, { status: st })}
                            >
                              {STATUS_LABELS[st]}
                            </button>
                          )
                        )}
                      </div>
                      <div className="confidence-row">
                        <span className="muted-xs">Confidence:</span>
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            className={`star-btn ${prog.confidence >= star ? 'star-on' : ''}`}
                            onClick={() => onUpdateChapterProgress(ch.id, { confidence: star })}
                          >
                            <Star size={15} fill={prog.confidence >= star ? 'currentColor' : 'none'} />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="note-section">
                      <h4>Syllabus Topics Covered</h4>
                      <ul className="bullet-list">
                        {ch.topics.map((t, i) => (
                          <li key={i}>{t}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="note-section note-highlight">
                      <h4>High-Yield Revision Notes</h4>
                      <ul className="bullet-list">
                        {ch.highYieldNotes.map((n, i) => (
                          <li key={i}>{n}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="note-section">
                      <h4>Prelims Fact Traps</h4>
                      <ul className="bullet-list">
                        {ch.prelimsFacts.map((f, i) => (
                          <li key={i}>{f}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="note-section note-mains">
                      <h4>Mains Paper Linkage</h4>
                      <p>{ch.mainsAngle}</p>
                    </div>

                    <div className="note-section">
                      <div className="stat-row">
                        <h4>Your Personal Chapter Notes</h4>
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          onClick={() => onAttachVaultFileForBook(selectedBook.id, ch.id)}
                        >
                          <FilePlus2 size={14} /> Attach PDF/Photo
                        </button>
                      </div>
                      <textarea
                        className="note-textarea"
                        rows={3}
                        placeholder="Add personal mnemonics, Telangana data updates, or page references..."
                        value={prog.personalNote}
                        onChange={(e) =>
                          onUpdateChapterProgress(ch.id, { personalNote: e.target.value })
                        }
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="view-stack">
      <div className="search-box">
        <Search size={16} className="muted-icon" />
        <input
          type="text"
          placeholder="Search Laxmikanth, Telugu Akademi, Spectrum, Socio-Economic Outlook..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="chip-scroll">
        {(
          [
            ['all', `All Books (${books.length})`],
            ['national', 'National (UPSC Std)'],
            ['telangana', 'Telangana (English)'],
            ['current_affairs', 'CA & Monthly'],
          ] as ['all' | BookCategory, string][]
        ).map(([k, lbl]) => (
          <button
            key={k}
            type="button"
            className={`chip ${category === k ? 'chip-active' : ''}`}
            onClick={() => setCategory(k)}
          >
            {lbl}
          </button>
        ))}
      </div>

      <div className="books-grid">
        {filteredBooks.map((book) => {
          const st = getBookStats(book);
          return (
            <div
              key={book.id}
              className="card book-card"
              onClick={() => {
                setSelectedBookId(book.id);
                setOpenChapterId(book.chapters[0]?.id || null);
              }}
            >
              <div className="book-card-top">
                <span className={`badge ${book.category === 'telangana' ? 'badge-gold' : 'badge-sky'}`}>
                  {book.category === 'telangana'
                    ? 'Telangana'
                    : book.category === 'national'
                      ? 'National'
                      : 'CA / Monthly'}
                </span>
                <span className="muted-xs">{book.priority}</span>
              </div>
              <h3 className="book-title">
                <BookOpen size={16} /> {book.title}
              </h3>
              <div className="muted-sm">{book.authors}</div>
              <p className="book-desc">{book.description}</p>
              <div className="news-tags-row">
                {book.papers.slice(0, 3).map((p) => (
                  <span key={p} className="paper-chip">
                    {p}
                  </span>
                ))}
              </div>
              <div className="book-progress-footer">
                <div className="stat-row">
                  <span className="muted-xs">
                    {st.revisedOrMastered}/{st.total} chapters mastered
                  </span>
                  <span className="stat-strong">
                    {st.pct === 100 && <CheckCircle2 size={13} className="text-green" />} {st.pct}%
                  </span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${st.pct}%` }} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
