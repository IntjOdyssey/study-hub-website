
interface PdfViewerProps {
  src: string;
  title?: string;
}

export default function PdfViewer({
  src,
  title = "PDF Document"
}: PdfViewerProps) {
  if (!src) {
    return (
      <div className="chapter-pdf-error">
        PDF source is missing.
      </div>
    );
  }

  return (
    <section className="chapter-pdf-viewer">

      <div className="chapter-pdf-header">
        <div className="chapter-pdf-title">
          <span className="chapter-pdf-icon">PDF</span>

          <div>
            <h3>{title}</h3>
            <p>PDF Document</p>
          </div>
        </div>

        <div className="chapter-pdf-actions">
          <a
            href={src}
            download
            className="chapter-pdf-download"
          >
            Download
          </a>

          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            className="chapter-pdf-open"
          >
            Open separately
          </a>
        </div>
      </div>

      <div className="chapter-pdf-frame">
        <iframe
          src={src}
          title={title}
          loading="lazy"
          allow="fullscreen"
          className="chapter-pdf-iframe"
        />
      </div>

      <p className="chapter-pdf-footer">
        Use the PDF viewer controls to navigate pages, zoom
        and view the document in full screen.
      </p>

    </section>
  );
}
