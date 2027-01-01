import { Children, isValidElement, useMemo } from "react";
import type { ReactNode } from "react";
import type { BaseDiagramProps } from "../core/types";

const BRANCH_COLORS = ["#48a8e0", "#31b894", "#e3a642", "#a78be8", "#e47c9c", "#35b6c5"];

type ElementProps = {
  className?: string;
  title?: string;
  children?: ReactNode;
};
type MindMapBranch = { id: string; title: string; leaves: string[]; color: string };

function getProps(node: ReactNode): ElementProps | undefined {
  return isValidElement(node) ? (node.props as ElementProps) : undefined;
}

function hasClass(props: ElementProps | undefined, name: string): boolean {
  return Boolean(props?.className?.split(/\s+/).includes(name));
}

function readText(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(readText).filter(Boolean).join(" ");
  if (isValidElement(node)) return readText((node.props as ElementProps).children);
  return "";
}

/**
 * ReactMarkdown passes unresolved custom component elements to parent
 * directives. Therefore support both the final chapter-* markup and the
 * intermediate directive-* props produced by DirectiveRenderer.
 */
function collectLeaves(node: ReactNode): string[] {
  return Children.toArray(node).flatMap((child) => {
    const props = getProps(child);
    if (!props) {
      const text = readText(child).trim();
      return text ? [text] : [];
    }

    if (hasClass(props, "directive-leaf") || hasClass(props, "chapter-mindmap-leaf")) {
      const text = (props.title || readText(props.children)).trim();
      return text ? [text] : [];
    }

    return collectLeaves(props.children);
  });
}

function collectBranches(node: ReactNode): MindMapBranch[] {
  const branches: MindMapBranch[] = [];

  const visit = (current: ReactNode) => {
    Children.toArray(current).forEach((child) => {
      const props = getProps(child);
      if (!props) return;

      if (hasClass(props, "directive-branch") || hasClass(props, "chapter-mindmap-branch")) {
        const index = branches.length;
        const parts = Children.toArray(props.children);
        const titleNode = parts.find((part) =>
          hasClass(getProps(part), "chapter-mindmap-branch-title"),
        );
        const contentNode = parts.find((part) =>
          hasClass(getProps(part), "chapter-mindmap-branch-content"),
        );

        // For unresolved DirectiveRenderer elements, the title is an attribute
        // rather than a rendered chapter-mindmap-branch-title heading.
        const title = props.title?.trim() || readText(titleNode).trim() || `Branch ${index + 1}`;
        const content = contentNode ? getProps(contentNode)?.children : props.children;

        branches.push({
          id: `mindmap-branch-${index}`,
          title,
          leaves: collectLeaves(content),
          color: BRANCH_COLORS[index % BRANCH_COLORS.length],
        });
        return;
      }

      visit(props.children);
    });
  };

  visit(node);
  return branches;
}

function MindMapBranchCard({ branch }: { branch: MindMapBranch }) {
  return (
    <article
      className="chapter-mindmap-branch-card"
      style={{ "--branch-color": branch.color } as React.CSSProperties}
    >
      <div className="chapter-mindmap-branch-heading">
        <span className="chapter-mindmap-branch-dot" aria-hidden="true" />
        <h4>{branch.title}</h4>
      </div>
      {branch.leaves.length > 0 && (
        <ul className="chapter-mindmap-leaves">
          {branch.leaves.map((leaf, index) => (
            <li key={`${branch.id}-leaf-${index}`}>{leaf}</li>
          ))}
        </ul>
      )}
    </article>
  );
}

export default function MindMapRenderer({ title, subtitle, children }: BaseDiagramProps) {
  const rootLabel = title?.trim() || "Central Concept";
  const branches = useMemo(() => collectBranches(children), [children]);
  const cardWidth = 145;
  const cardGap = 14;

  const totalWidth =
    branches.length * cardWidth +
    (branches.length - 1) * cardGap;

  const firstCenter = (cardWidth / 2 / totalWidth) * 1000;
  const lastCenter =
    ((totalWidth - cardWidth / 2) / totalWidth) * 1000;

  return (
    <section className="chapter-mindmap" aria-label={`${rootLabel} mind map`}>
      {(title || subtitle) && (
        <header className="chapter-component-header">
          {title && <h3>{title}</h3>}
          {subtitle && <p>{subtitle}</p>}
        </header>
      )}

      {branches.length === 0 ? (
        <div className="chapter-mindmap-error" role="status">
          No mind map branches were found. Check the mind map content syntax.
        </div>
      ) : (
        <div
          className="chapter-mindmap-visual"
          role="img"
          aria-label={`Mind map showing ${rootLabel} and ${branches.length} branches`}
          style={{
            "--mindmap-branch-count": branches.length,
          } as React.CSSProperties}
        >
          <div className="chapter-mindmap-root-row">
            <div className="chapter-mindmap-root-node">{rootLabel}</div>
          </div>

          <svg
            className="chapter-mindmap-connectors"
            viewBox="0 0 1000 120"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path className="chapter-mindmap-root-stem" d="M500 0 V35" />
            <path
              className="chapter-mindmap-branch-spine"
              d={`M${firstCenter} 82 H${lastCenter}`}
            />
            {branches.map((branch, index) => {
              const cardWidth = 145;
              const gap = 14;

              const totalWidth =
                branches.length * cardWidth +
                (branches.length - 1) * gap;

              const x =
                ((index * (cardWidth + cardGap) + cardWidth / 2) /
                  totalWidth) * 1000;
              return (
                <path
                  key={branch.id}
                  className="chapter-mindmap-branch-link"
                  style={{ stroke: branch.color }}
                  d={`M500 35 V55 Q500 82 ${x} 82 V120`}
                />
              );
            })}
          </svg>

          <div className="chapter-mindmap-branches">
            {branches.map((branch) => (
              <MindMapBranchCard key={branch.id} branch={branch} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
