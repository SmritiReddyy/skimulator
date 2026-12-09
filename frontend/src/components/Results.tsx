import { useSectionJump } from "../hooks/useSectionJump";
import type { AnalysisResult } from "../types";
import BulletFeedback from "./BulletFeedback";
import Card from "./Card";
import CopyReport from "./CopyReport";
import ExtractedText from "./ExtractedText";
import IssueList from "./IssueList";
import KeywordPanel from "./KeywordPanel";
import SectionView from "./SectionView";
import SideBySide from "./SideBySide";
import Summary from "./Summary";

const isPdf = (f: File) => f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf");

interface Props {
  result: AnalysisResult;
  file: File | null;
}

export default function Results({ result, file }: Props) {
  const { section, setSection, jumpTo } = useSectionJump("sections");

  return (
    <>
      <div className="flex flex-wrap justify-end gap-2 print:hidden">
        <CopyReport result={result} fileName={file?.name} />
        <button
          type="button"
          onClick={() => window.print()}
          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          Save as PDF
        </button>
      </div>

      <Summary result={result} />

      <Card title="Issues">
        <IssueList
          issues={result.issues}
          sections={result.section_blocks.map((b) => b.name)}
          onJump={jumpTo}
        />
      </Card>

      {result.keywords && (
        <Card title="Job description keywords">
          <KeywordPanel keywords={result.keywords} />
        </Card>
      )}

      {result.bullets.length > 0 && (
        <Card title="Bullet points">
          <BulletFeedback bullets={result.bullets} />
        </Card>
      )}

      <Card title="Sections" id="sections">
        <SectionView blocks={result.section_blocks} active={section} onSelect={setSection} />
      </Card>

      <Card title="What the ATS sees">
        {file && isPdf(file) ? (
          <SideBySide file={file} result={result} />
        ) : (
          <ExtractedText lines={result.lines} fallback={result.extracted_text} />
        )}
      </Card>
    </>
  );
}
