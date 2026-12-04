import { lazy, Suspense } from "react";
import { useSectionJump } from "../hooks/useSectionJump";
import type { AnalysisResult } from "../types";
import BulletFeedback from "./BulletFeedback";
import Card from "./Card";
import ExtractedText from "./ExtractedText";
import IssueList from "./IssueList";
import KeywordPanel from "./KeywordPanel";
import SectionView from "./SectionView";
import Summary from "./Summary";

// pdf.js is large, so it only loads once there is a PDF to show.
const PdfPreview = lazy(() => import("./PdfPreview"));

const isPdf = (f: File) => f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf");

interface Props {
  result: AnalysisResult;
  file: File | null;
}

export default function Results({ result, file }: Props) {
  const { section, setSection, jumpTo } = useSectionJump("sections");

  return (
    <>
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

      {file && isPdf(file) && (
        <Card title="Your file">
          <div className="max-h-[32rem] overflow-auto">
            <Suspense fallback={null}>
              <PdfPreview file={file} />
            </Suspense>
          </div>
        </Card>
      )}

      <Card title="What the ATS sees">
        <ExtractedText lines={result.lines} fallback={result.extracted_text} />
      </Card>
    </>
  );
}
