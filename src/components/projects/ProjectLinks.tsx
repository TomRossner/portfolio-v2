import { BsCodeSlash, BsDownload } from "react-icons/bs";
import { TbWorldWww } from "react-icons/tb";
import type { Project } from "@/data/projects";
import { buttonClass } from "@/lib/styles";

export function ProjectLinks({ project, size = "md" }: { project: Project; size?: "sm" | "md" }) {
  const { live, download, repo } = project.links;
  const extra = size === "sm" ? "px-3 py-1.5 text-xs" : undefined;

  return (
    <div className="flex flex-wrap gap-2">
      {live && (
        <a href={live} target="_blank" rel="noreferrer noopener" className={buttonClass("solid", extra)}>
          <TbWorldWww className="text-base" /> Live app
        </a>
      )}
      {download && (
        <a href={download} target="_blank" rel="noreferrer noopener" className={buttonClass("solid", extra)}>
          <BsDownload className="text-base" /> Download
        </a>
      )}
      <a href={repo} target="_blank" rel="noreferrer noopener" className={buttonClass("outline", extra)}>
        <BsCodeSlash className="text-base" /> Source code
      </a>
    </div>
  );
}
