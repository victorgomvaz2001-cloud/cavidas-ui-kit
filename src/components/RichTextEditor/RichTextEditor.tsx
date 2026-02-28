'use client';

import { useEffect, useState, useRef } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import { Node, mergeAttributes } from '@tiptap/core';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import Placeholder from '@tiptap/extension-placeholder';
import Image from '@tiptap/extension-image';
import Youtube from '@tiptap/extension-youtube';
import styles from './RichTextEditor.module.css';

// ── Custom Video node ──────────────────────────────────────────────────────────
const VideoNode = Node.create({
  name: 'video',
  group: 'block',
  atom: true,
  draggable: true,
  addAttributes() {
    return { src: { default: null } };
  },
  parseHTML() {
    return [{ tag: 'video[src]' }];
  },
  renderHTML({ HTMLAttributes }) {
    return [
      'video',
      mergeAttributes(HTMLAttributes, {
        controls: '',
        style: 'max-width:100%;border-radius:6px;display:block',
      }),
    ];
  },
});

/* ── SVG Icons ── */

const BoldIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 4h8a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z" />
    <path d="M6 12h9a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z" />
  </svg>
);

const ItalicIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="4" x2="10" y2="4" />
    <line x1="14" y1="20" x2="5" y2="20" />
    <line x1="15" y1="4" x2="9" y2="20" />
  </svg>
);

const UnderlineIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 3v7a6 6 0 0 0 6 6 6 6 0 0 0 6-6V3" />
    <line x1="4" y1="21" x2="20" y2="21" />
  </svg>
);

const StrikeIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="4" y1="12" x2="20" y2="12" />
    <path d="M17.5 5H9a3.5 3.5 0 0 0 0 7h6a3.5 3.5 0 0 1 0 7H6" />
  </svg>
);

const InlineCodeIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
);

const BulletListIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="8" y1="6" x2="21" y2="6" />
    <line x1="8" y1="12" x2="21" y2="12" />
    <line x1="8" y1="18" x2="21" y2="18" />
    <line x1="3" y1="6" x2="3.01" y2="6" />
    <line x1="3" y1="12" x2="3.01" y2="12" />
    <line x1="3" y1="18" x2="3.01" y2="18" />
  </svg>
);

const OrderedListIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="10" y1="6" x2="21" y2="6" />
    <line x1="10" y1="12" x2="21" y2="12" />
    <line x1="10" y1="18" x2="21" y2="18" />
    <path d="M4 6h1v4" />
    <path d="M4 10h2" />
    <path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1" />
  </svg>
);

const BlockquoteIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
    <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
  </svg>
);

const CodeBlockIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="4 17 10 11 4 5" />
    <line x1="12" y1="19" x2="20" y2="19" />
  </svg>
);

const HrIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="2" y1="12" x2="22" y2="12" />
  </svg>
);

const UndoIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="1 4 1 10 7 10" />
    <path d="M3.51 15a9 9 0 1 0 .49-4.95" />
  </svg>
);

const RedoIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 4 23 10 17 10" />
    <path d="M20.49 15a9 9 0 1 1-.49-4.95" />
  </svg>
);

const ImageIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <circle cx="8.5" cy="8.5" r="1.5" />
    <path d="m21 15-5-5L5 21" />
  </svg>
);

const VideoIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="15" height="10" rx="1" />
    <path d="m17 8 5-3v14l-5-3" />
  </svg>
);

/* ── Toolbar primitives ── */

interface ToolbarButtonProps {
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  title: string;
  children: React.ReactNode;
}

function ToolbarButton({ onClick, active, disabled, title, children }: ToolbarButtonProps) {
  return (
    <button
      type="button"
      className={`${styles.toolbarBtn} ${active ? styles.toolbarBtnActive : ''}`}
      onClick={onClick}
      disabled={disabled}
      title={title}
      aria-label={title}
      aria-pressed={active}
    >
      {children}
    </button>
  );
}

function ToolbarDivider() {
  return <span className={styles.toolbarDivider} aria-hidden />;
}

/* ── Component ── */

export interface RichTextEditorProps {
  /** HTML string value */
  value?: string;
  /** Called with the new HTML string on every change */
  onChange?: (html: string) => void;
  placeholder?: string;
  label?: string;
  error?: string;
  disabled?: boolean;
  /** Minimum height of the editable area */
  minHeight?: number | string;
  /**
   * When provided, toolbar image/video buttons delegate file picking to the parent
   * instead of showing the inline URL input.
   */
  onMediaUpload?: (type: 'image' | 'video', onInsert: (url: string, altText?: string) => void) => void;
}

export function RichTextEditor({
  value = '',
  onChange,
  placeholder = 'Start writing...',
  label,
  error,
  disabled = false,
  minHeight = 360,
  onMediaUpload,
}: RichTextEditorProps) {
  const [mode, setMode]             = useState<'rich' | 'html'>('rich');
  const [htmlValue, setHtmlValue]   = useState(value || '');
  const [mediaInput, setMediaInput] = useState<'image' | 'video' | null>(null);
  const [mediaUrl, setMediaUrl]     = useState('');
  const mediaInputRef               = useRef<HTMLInputElement>(null);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Placeholder.configure({ placeholder }),
      Image.configure({ inline: false, allowBase64: false }),
      Youtube.configure({ width: 640, height: 315 }),
      VideoNode,
    ],
    content: value,
    editable: !disabled,
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      onChange?.(html === '<p></p>' ? '' : html);
    },
  });

  useEffect(() => {
    if (!editor) return;
    const incoming = value || '';
    const current = editor.getHTML();
    const normalizedCurrent = current === '<p></p>' ? '' : current;
    if (normalizedCurrent !== incoming) {
      editor.commands.setContent(incoming, { emitUpdate: false });
    }
  }, [value, editor]);

  useEffect(() => {
    editor?.setEditable(!disabled);
  }, [disabled, editor]);

  const minHeightValue = typeof minHeight === 'number' ? `${minHeight}px` : minHeight;

  function switchToHtml() {
    const html = editor?.getHTML() ?? '';
    setHtmlValue(html === '<p></p>' ? '' : html);
    setMediaInput(null);
    setMode('html');
  }

  function switchToRich() {
    editor?.commands.setContent(htmlValue, { emitUpdate: false });
    onChange?.(htmlValue);
    setMode('rich');
  }

  function toggleMediaInput(type: 'image' | 'video') {
    if (onMediaUpload) {
      onMediaUpload(type, (url: string, altText?: string) => {
        if (type === 'image') {
          editor?.chain().focus().setImage({ src: url, alt: altText ?? '' }).run();
        } else {
          editor?.commands.insertContent({ type: 'video', attrs: { src: url } });
        }
      });
      return;
    }
    if (mediaInput === type) { setMediaInput(null); setMediaUrl(''); return; }
    setMediaInput(type);
    setMediaUrl('');
    setTimeout(() => mediaInputRef.current?.focus(), 0);
  }

  function insertMedia() {
    const url = mediaUrl.trim();
    if (!url || !editor) return;
    if (mediaInput === 'image') {
      editor.chain().focus().setImage({ src: url }).run();
    } else {
      editor.chain().focus().setYoutubeVideo({ src: url }).run();
    }
    setMediaUrl('');
    setMediaInput(null);
  }

  return (
    <div className={`${styles.wrapper} ${error ? styles.hasError : ''} ${disabled ? styles.isDisabled : ''}`}>
      {label && <label className={styles.label}>{label}</label>}

      <div className={styles.editorBox}>
        <div className={styles.modeTabs}>
          <button
            type="button"
            className={`${styles.modeTab} ${mode === 'rich' ? styles.modeTabActive : ''}`}
            onClick={switchToRich}
          >
            Texto enriquecido
          </button>
          <button
            type="button"
            className={`${styles.modeTab} ${mode === 'html' ? styles.modeTabActive : ''}`}
            onClick={switchToHtml}
          >
            {'<HTML>'}
          </button>
        </div>

        {mode === 'rich' && (
          <>
            <div className={styles.toolbar} onMouseDown={(e) => e.preventDefault()}>
              <ToolbarButton
                onClick={() => editor?.chain().focus().toggleHeading({ level: 1 }).run()}
                active={editor?.isActive('heading', { level: 1 })}
                disabled={!editor}
                title="Heading 1"
              >
                H1
              </ToolbarButton>
              <ToolbarButton
                onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()}
                active={editor?.isActive('heading', { level: 2 })}
                disabled={!editor}
                title="Heading 2"
              >
                H2
              </ToolbarButton>
              <ToolbarButton
                onClick={() => editor?.chain().focus().toggleHeading({ level: 3 }).run()}
                active={editor?.isActive('heading', { level: 3 })}
                disabled={!editor}
                title="Heading 3"
              >
                H3
              </ToolbarButton>

              <ToolbarDivider />

              <ToolbarButton
                onClick={() => editor?.chain().focus().toggleBold().run()}
                active={editor?.isActive('bold')}
                disabled={!editor}
                title="Bold"
              >
                <BoldIcon />
              </ToolbarButton>
              <ToolbarButton
                onClick={() => editor?.chain().focus().toggleItalic().run()}
                active={editor?.isActive('italic')}
                disabled={!editor}
                title="Italic"
              >
                <ItalicIcon />
              </ToolbarButton>
              <ToolbarButton
                onClick={() => editor?.chain().focus().toggleUnderline().run()}
                active={editor?.isActive('underline')}
                disabled={!editor}
                title="Underline"
              >
                <UnderlineIcon />
              </ToolbarButton>
              <ToolbarButton
                onClick={() => editor?.chain().focus().toggleStrike().run()}
                active={editor?.isActive('strike')}
                disabled={!editor}
                title="Strikethrough"
              >
                <StrikeIcon />
              </ToolbarButton>
              <ToolbarButton
                onClick={() => editor?.chain().focus().toggleCode().run()}
                active={editor?.isActive('code')}
                disabled={!editor}
                title="Inline code"
              >
                <InlineCodeIcon />
              </ToolbarButton>

              <ToolbarDivider />

              <ToolbarButton
                onClick={() => editor?.chain().focus().toggleBulletList().run()}
                active={editor?.isActive('bulletList')}
                disabled={!editor}
                title="Bullet list"
              >
                <BulletListIcon />
              </ToolbarButton>
              <ToolbarButton
                onClick={() => editor?.chain().focus().toggleOrderedList().run()}
                active={editor?.isActive('orderedList')}
                disabled={!editor}
                title="Ordered list"
              >
                <OrderedListIcon />
              </ToolbarButton>

              <ToolbarDivider />

              <ToolbarButton
                onClick={() => editor?.chain().focus().toggleBlockquote().run()}
                active={editor?.isActive('blockquote')}
                disabled={!editor}
                title="Blockquote"
              >
                <BlockquoteIcon />
              </ToolbarButton>
              <ToolbarButton
                onClick={() => editor?.chain().focus().toggleCodeBlock().run()}
                active={editor?.isActive('codeBlock')}
                disabled={!editor}
                title="Code block"
              >
                <CodeBlockIcon />
              </ToolbarButton>
              <ToolbarButton
                onClick={() => editor?.chain().focus().setHorizontalRule().run()}
                disabled={!editor}
                title="Horizontal rule"
              >
                <HrIcon />
              </ToolbarButton>

              <ToolbarDivider />

              <ToolbarButton
                onClick={() => editor?.chain().focus().undo().run()}
                disabled={!editor || !editor.can().undo()}
                title="Undo"
              >
                <UndoIcon />
              </ToolbarButton>
              <ToolbarButton
                onClick={() => editor?.chain().focus().redo().run()}
                disabled={!editor || !editor.can().redo()}
                title="Redo"
              >
                <RedoIcon />
              </ToolbarButton>

              <ToolbarDivider />

              <ToolbarButton
                onClick={() => toggleMediaInput('image')}
                active={!onMediaUpload && mediaInput === 'image'}
                disabled={!editor}
                title={onMediaUpload ? 'Subir imagen' : 'Insertar imagen (URL)'}
              >
                <ImageIcon />
              </ToolbarButton>
              <ToolbarButton
                onClick={() => toggleMediaInput('video')}
                active={!onMediaUpload && mediaInput === 'video'}
                disabled={!editor}
                title={onMediaUpload ? 'Subir vídeo' : 'Insertar vídeo YouTube (URL)'}
              >
                <VideoIcon />
              </ToolbarButton>
            </div>

            {!onMediaUpload && mediaInput && (
              <div className={styles.mediaInputRow}>
                <input
                  ref={mediaInputRef}
                  className={styles.mediaUrlInput}
                  type="url"
                  placeholder={mediaInput === 'image' ? 'https://example.com/imagen.jpg' : 'https://youtube.com/watch?v=...'}
                  value={mediaUrl}
                  onChange={(e) => setMediaUrl(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') { e.preventDefault(); insertMedia(); }
                    if (e.key === 'Escape') { setMediaInput(null); setMediaUrl(''); }
                  }}
                />
                <button
                  type="button"
                  className={styles.mediaInsertBtn}
                  onClick={insertMedia}
                  disabled={!mediaUrl.trim()}
                >
                  Insertar
                </button>
              </div>
            )}

            <div
              className={styles.contentWrap}
              style={{ '--rte-min-height': minHeightValue } as React.CSSProperties}
              onClick={() => editor?.commands.focus()}
            >
              <EditorContent editor={editor} />
            </div>
          </>
        )}

        {mode === 'html' && (
          <textarea
            className={styles.htmlTextarea}
            style={{ height: minHeightValue }}
            value={htmlValue}
            onChange={(e) => {
              setHtmlValue(e.target.value);
              onChange?.(e.target.value);
            }}
            disabled={disabled}
            spellCheck={false}
          />
        )}
      </div>

      {error && <span className={styles.errorMsg}>{error}</span>}
    </div>
  );
}
