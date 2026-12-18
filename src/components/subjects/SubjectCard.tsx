
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";

export type SubjectStatus =
  | "In Progress"
  | "Complete"
  | "Not Started";

interface SubjectCardProps {
  id: string;
  title: string;
  description: string;
  chapters: number;
  progress: number;
  status: SubjectStatus;
  icon: ReactNode;
  color: string;
}

export default function SubjectCard({
  id,
  title,
  description,
  chapters,
  progress,
  status,
  icon,
  color
}: SubjectCardProps) {
  const statusClass = status
    .toLowerCase()
    .replace(" ", "-");

  return (
    <Link
      to={`/subjects/${id}`}
      className="subject-card"
    >
      <div className="subject-card-top">

        <div
          className="subject-icon"
          style={{
            color,
            backgroundColor: `${color}18`
          }}
        >
          {icon}
        </div>

        <span className={`status-badge ${statusClass}`}>
          <span className="status-dot" />
          {status}
        </span>

      </div>

      <div className="subject-card-content">

        <h3>{title}</h3>

        <p>{description}</p>

        <div className="subject-meta">
          <span>{chapters} Chapters</span>
          <span>{progress}% completed</span>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{
              width: `${progress}%`,
              backgroundColor: color
            }}
          />
        </div>

      </div>

      <div className="subject-card-footer">
        <span>Explore subject</span>
        <ArrowUpRight size={17} />
      </div>

    </Link>
  );
}
