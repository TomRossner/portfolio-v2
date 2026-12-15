import { BsDownload } from "react-icons/bs";
import { SITE } from "@/data/site";
import { buttonClass } from "@/lib/styles";

export function ResumeButton({ className }: { className?: string }) {
  return (
    <a href={SITE.resume} download="Tom_Rossner.pdf" className={buttonClass("solid", className)}>
      <BsDownload className="text-base" />
      Resume
    </a>
  );
}
