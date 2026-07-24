import React, { useState } from 'react';
import { Attachment } from '../../types';
import { Paperclip, UploadCloud, Trash2, ExternalLink, Image, FileText, Code, File } from 'lucide-react';
import { callNetlifyFunction } from '../../services/api';

interface AttachmentSectionProps {
  cardId: string;
  attachments?: Attachment[];
  onUpdateAttachments: (attachments: Attachment[]) => void;
}

export const AttachmentSection: React.FC<AttachmentSectionProps> = ({
  cardId,
  attachments = [],
  onUpdateAttachments,
}) => {
  const [isUploading, setIsUploading] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  const getFileIcon = (mimeType: string) => {
    if (mimeType.startsWith('image/')) return <Image size={18} color="var(--primary)" />;
    if (mimeType.includes('pdf')) return <FileText size={18} color="var(--accent-rose)" />;
    if (mimeType.includes('json') || mimeType.includes('javascript') || mimeType.includes('html')) return <Code size={18} color="var(--accent-teal)" />;
    return <File size={18} color="var(--text-muted)" />;
  };

  const handleProcessFile = (file: globalThis.File) => {
    setIsUploading(true);

    const reader = new FileReader();
    reader.onload = async (e) => {
      const fileData = e.target?.result as string;

      // Netlify Function Call with fallback
      const serverlessRes = await callNetlifyFunction('upload', {
        method: 'POST',
        body: JSON.stringify({
          card_id: cardId,
          file_name: file.name,
          file_size: file.size,
          file_type: file.type,
          file_data: fileData,
        }),
      });

      const newAttachment: Attachment = serverlessRes?.attachment || {
        id: `att_${Date.now()}`,
        card_id: cardId,
        name: file.name,
        size: file.size,
        type: file.type || 'application/octet-stream',
        url: fileData,
        created_at: new Date().toISOString(),
      };

      onUpdateAttachments([...attachments, newAttachment]);
      setIsUploading(false);
    };

    reader.readAsDataURL(file);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleProcessFile(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleProcessFile(e.dataTransfer.files[0]);
    }
  };

  const handleDeleteAttachment = (id: string) => {
    onUpdateAttachments(attachments.filter((att) => att.id !== id));
  };

  return (
    <div>
      <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Paperclip size={16} color="var(--primary)" />
        <span>Anexos do Fluxo ({attachments.length})</span>
      </div>

      {/* Upload Drop Zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={handleDrop}
        style={{
          border: `2px dashed ${isDragOver ? 'var(--primary)' : 'var(--border-color)'}`,
          backgroundColor: isDragOver ? 'rgba(24, 194, 140, 0.08)' : 'rgba(4, 11, 24, 0.4)',
          borderRadius: 'var(--radius-md)',
          padding: '20px',
          textAlign: 'center',
          cursor: 'pointer',
          transition: 'var(--transition-fast)',
          position: 'relative',
          marginBottom: '14px',
        }}
      >
        <input
          type="file"
          onChange={handleFileInputChange}
          style={{
            position: 'absolute',
            inset: 0,
            opacity: 0,
            cursor: 'pointer',
            width: '100%',
            height: '100%',
          }}
        />
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', pointerEvents: 'none' }}>
          <UploadCloud size={24} color="var(--primary)" />
          <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#fff' }}>
            {isUploading ? 'Processando upload...' : 'Arraste arquivos aqui ou clique para anexar'}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            Suporta Imagens, PDFs, Documentos, Planilhas e Relatórios.
          </div>
        </div>
      </div>

      {/* List of Uploaded Attachments */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {attachments.map((att) => (
          <div
            key={att.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '10px 14px',
              backgroundColor: 'rgba(10, 20, 36, 0.8)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-color)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, minWidth: 0 }}>
              {getFileIcon(att.type)}
              <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                <span style={{ fontSize: '0.88rem', fontWeight: 600, color: '#fff', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                  {att.name}
                </span>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  {formatFileSize(att.size)} • {new Date(att.created_at).toLocaleDateString('pt-BR')}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <a
                href={att.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                style={{ padding: '6px 10px', fontSize: '0.75rem' }}
                title="Abrir / Download"
              >
                <ExternalLink size={13} />
                <span>Abrir</span>
              </a>

              <button
                type="button"
                className="btn btn-ghost"
                style={{ padding: '6px' }}
                onClick={() => handleDeleteAttachment(att.id)}
                title="Remover anexo"
              >
                <Trash2 size={14} color="var(--accent-rose)" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
