
import { useEffect, useMemo, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import "katex/dist/katex.min.css";

type EditorMode = "edit" | "split" | "preview";

interface ContentEditorProps {
  chapterTitle?: string;
  chapterNumber?: number | string;
  draftKey?: string;
}

interface ChapterDraft {
  title: string;
  chapterNumber: string;
  description: string;
  content: string;
  status: "draft";
  updatedAt: string;
}

const initialContent = `# Chapter Title

Write your chapter introduction here.

## 1.1 Introduction

Start adding your educational content.

### Key Concepts

- First concept
- Second concept
- Third concept

:::definition
Write an important definition here.
:::

## Mathematical Formula

Inline formula: $E = mc^2$

Block formula:

$$
Y = C + I + G + (X - M)
$$

## Example

Add a practical example here.
`;

const templates = [
  {
    label: "Definition",
    content: `

:::definition
**Definition:** Write your definition here.
:::
`,
  },
  {
    label: "Callout",
    content: `

:::callout{title="Important Concept" type="info"}
Write an important note here.
:::
`,
  },
  {
    label: "Formula",
    content: "\n\n$$\nE = mc^2\n$$\n",
  },
  {
    label: "Table",
    content:
      "\n\n| Concept | Explanation |\n| --- | --- |\n| Concept 1 | Explanation 1 |\n| Concept 2 | Explanation 2 |\n",
  },
  {
    label: "Chart",
    content: `
:::chart
{
  "type": "line",
  "title": "Chart Title",
  "xAxis": "Year",
  "yAxis": "Value",
  "labels": ["2022", "2023", "2024"],
  "series": [
    {
      "name": "Example",
      "data": [10, 20, 30]
    }
  ]
}
:::
`,
  },
  {
    label: "Image",
    content:
      '\n\n![Write image description here](YOUR_IMAGE_URL "Image title")\n',
  },
  {
    label: "List",
    content: "\n\n1. First point\n2. Second point\n3. Third point\n",
  },
];

function preparePreview(source: string): string {
  let result = source;

  // Definition blocks
  result = result.replace(
    /:::definition\s*\n([\s\S]*?)\n:::/g,
    (_match, body: string) => {
      const cleanBody = body
        .trim()
        .replace(/^\*\*Definition:\*\*\s*/i, "");

      const lines = cleanBody.split("\n");

      return [
        "> **Definition**",
        ...lines.map((line) => `> ${line}`),
      ].join("\n");
    }
  );

  // Callout blocks
  result = result.replace(
    /:::callout(?:\{([^}]*)\})?\s*\n([\s\S]*?)\n:::/g,
    (_match, attributes: string | undefined, body: string) => {
      const title =
        attributes?.match(/title="([^"]*)"/)?.[1] ||
        "Important Note";

      const lines = body.trim().split("\n");

      return [
        `> **${title}**`,
        ...lines.map((line) => `> ${line}`),
      ].join("\n");
    }
  );

  // Chart blocks: display JSON in a formatted code block.
  result = result.replace(
    /:::chart\s*\n([\s\S]*?)\n:::/g,
    (_match, chartData: string) => {
      let formatted = chartData.trim();

      try {
        formatted = JSON.stringify(
          JSON.parse(formatted),
          null,
          2
        );
      } catch {
        // Preserve incomplete JSON while editing.
      }

      return `\n\`\`\`json\n${formatted}\n\`\`\`\n`;
    }
  );

  return result;
}

function getDraftStorageKey(draftKey?: string) {
  const safeKey = draftKey?.trim() || "default";

  return `study-hub-content-editor-draft-${safeKey}`;
}

export default function ContentEditor({
  chapterTitle,
  chapterNumber,
  draftKey,
}: ContentEditorProps) {
  const [title, setTitle] = useState(chapterTitle || "");
  const [chapterNumberValue, setChapterNumberValue] = useState(
    String(chapterNumber ?? "1")
  );
  const [description, setDescription] = useState("");
  const [content, setContent] = useState(initialContent);

  const [mode, setMode] = useState<EditorMode>("split");
  const [status, setStatus] = useState<"draft" | "published">("draft");
  const [saved, setSaved] = useState(false);

  const storageKey = useMemo(
    () => getDraftStorageKey(draftKey),
    [draftKey]
  );

  // Reset editor when a different chapter is selected.
  useEffect(() => {
    setTitle(chapterTitle || "");
    setChapterNumberValue(String(chapterNumber ?? "1"));
    setDescription("");
    setContent(initialContent);
    setStatus("draft");
    setSaved(false);

    try {
      const stored = localStorage.getItem(storageKey);

      if (!stored) return;

      const draft: ChapterDraft = JSON.parse(stored);

      setTitle(draft.title ?? chapterTitle ?? "");
      setChapterNumberValue(
        draft.chapterNumber ?? String(chapterNumber ?? "1")
      );
      setDescription(draft.description ?? "");
      setContent(draft.content ?? initialContent);
      setStatus("draft");
      setSaved(true);
    } catch {
      console.error("Could not load chapter draft.");
    }
  }, [storageKey, chapterTitle, chapterNumber]);

  const wordCount = useMemo(() => {
    return content.trim()
      ? content.trim().split(/\s+/).length
      : 0;
  }, [content]);

  const lineCount = useMemo(() => {
    return content ? content.split("\n").length : 0;
  }, [content]);

  const previewContent = useMemo(
    () => preparePreview(content),
    [content]
  );

  const updateContent = (value: string) => {
    setContent(value);
    setSaved(false);
    setStatus("draft");
  };

  const insertText = (text: string) => {
    updateContent(content + text);
  };

  const applyFormatting = (
    before: string,
    after = before,
    placeholder = "text"
  ) => {
    insertText(`${before}${placeholder}${after}`);
  };

  const handleTemplate = (template: string) => {
    insertText(template);
  };

  const handleSaveDraft = () => {
    const draft: ChapterDraft = {
      title,
      chapterNumber: chapterNumberValue,
      description,
      content,
      status: "draft",
      updatedAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify(draft)
      );

      setSaved(true);
      setStatus("draft");

      alert("Chapter draft saved in this browser.");
    } catch {
      alert(
        "Draft could not be saved. Check browser storage."
      );
    }
  };

  const handleLoadDraft = () => {
    try {
      const stored = localStorage.getItem(storageKey);

      if (!stored) {
        alert("No saved draft found for this chapter.");
        return;
      }

      const draft: ChapterDraft = JSON.parse(stored);

      setTitle(draft.title || "");
      setChapterNumberValue(draft.chapterNumber || "1");
      setDescription(draft.description || "");
      setContent(draft.content || initialContent);
      setStatus("draft");
      setSaved(true);
    } catch {
      alert("Saved chapter draft could not be loaded.");
    }
  };

  return (
    <div className="content-editor">
      <div className="content-editor-header">
        <div>
          <span className="admin-eyebrow">
            CONTENT MANAGEMENT
          </span>

          <h1>Content Editor</h1>

          <p>
            Create and edit educational chapter content.
          </p>
        </div>

        <div className="content-editor-actions">
          <span
            className={`editor-save-indicator ${
              saved ? "is-saved" : "is-unsaved"
            }`}
          >
            <span />
            {saved ? "Saved locally" : "Unsaved changes"}
          </span>

          <button
            type="button"
            className="editor-secondary-button"
            onClick={handleLoadDraft}
          >
            Load Draft
          </button>

          <button
            type="button"
            className="editor-primary-button"
            onClick={handleSaveDraft}
          >
            Save Draft
          </button>
        </div>
      </div>

      <div className="editor-metadata-panel">
        <div className="editor-field">
          <label htmlFor="editor-chapter-title">
            Chapter Title
          </label>

          <input
            id="editor-chapter-title"
            type="text"
            value={title}
            onChange={(event) => {
              setTitle(event.target.value);
              setSaved(false);
            }}
            placeholder="e.g. Introduction to International Economics"
          />
        </div>

        <div className="editor-field">
          <label htmlFor="editor-chapter-number">
            Chapter Number
          </label>

          <input
            id="editor-chapter-number"
            type="text"
            value={chapterNumberValue}
            onChange={(event) => {
              setChapterNumberValue(event.target.value);
              setSaved(false);
            }}
            placeholder="e.g. 1"
          />
        </div>

        <div className="editor-field editor-description-field">
          <label htmlFor="editor-description">
            Short Description
          </label>

          <input
            id="editor-description"
            type="text"
            value={description}
            onChange={(event) => {
              setDescription(event.target.value);
              setSaved(false);
            }}
            placeholder="Brief chapter description"
          />
        </div>
      </div>

      <div className="editor-workspace">
        <div className="editor-toolbar">
          <div className="editor-toolbar-group">
            <button
              type="button"
              onClick={() => applyFormatting("**")}
              title="Bold"
            >
              <strong>B</strong>
            </button>

            <button
              type="button"
              onClick={() => applyFormatting("*")}
              title="Italic"
            >
              <em>I</em>
            </button>

            <button
              type="button"
              onClick={() => insertText("\n## Heading\n")}
              title="Heading"
            >
              H2
            </button>

            <button
              type="button"
              onClick={() => insertText("\n- List item\n")}
              title="Bullet list"
            >
              List
            </button>

            <button
              type="button"
              onClick={() => insertText("\n> Quote\n")}
              title="Quote"
            >
              Quote
            </button>
          </div>

          <div className="editor-mode-switch">
            <button
              type="button"
              className={mode === "edit" ? "active" : ""}
              onClick={() => setMode("edit")}
            >
              Edit
            </button>

            <button
              type="button"
              className={mode === "split" ? "active" : ""}
              onClick={() => setMode("split")}
            >
              Split
            </button>

            <button
              type="button"
              className={mode === "preview" ? "active" : ""}
              onClick={() => setMode("preview")}
            >
              Preview
            </button>
          </div>
        </div>

        <div className="editor-template-bar">
          <span>Insert block:</span>

          {templates.map((template) => (
            <button
              type="button"
              key={template.label}
              onClick={() => handleTemplate(template.content)}
            >
              + {template.label}
            </button>
          ))}
        </div>

        <div className={`editor-panels editor-mode-${mode}`}>
          {mode !== "preview" && (
            <div className="editor-input-panel">
              <div className="editor-panel-heading">
                <span>MARKDOWN SOURCE</span>
                <span>{lineCount} lines</span>
              </div>

              <textarea
                value={content}
                onChange={(event) =>
                  updateContent(event.target.value)
                }
                placeholder="Start writing your chapter content in Markdown..."
                spellCheck={false}
                aria-label="Chapter Markdown content"
              />
            </div>
          )}

          {mode !== "edit" && (
            <div className="editor-preview-panel">
              <div className="editor-panel-heading">
                <span>LIVE PREVIEW</span>
                <span>Rendered content</span>
              </div>

              <article className="markdown-preview">
                {content.trim() ? (
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm, remarkMath]}
                    rehypePlugins={[rehypeKatex]}
                  >
                    {previewContent}
                  </ReactMarkdown>
                ) : (
                  <p className="editor-empty-preview">
                    Your content preview will appear here.
                  </p>
                )}
              </article>
            </div>
          )}
        </div>
      </div>

      <div className="editor-footer">
        <div>
          <span>{wordCount} words</span>
          <span>{lineCount} lines</span>
          <span>Markdown</span>
        </div>

        <span className="editor-status-label">
          Status: {status === "draft" ? "Draft" : "Published"}
        </span>
      </div>
    </div>
  );
}
