import { useSectionJump } from "../hooks/useSectionJump";
import type { AnalysisResult } from "../types";
import BulletFeedback from "./BulletFeedback";
import Card from "./Card";
import ExtractedText from "./ExtractedText";
import IssueList from "./IssueList";
import KeywordPanel from "./KeywordPanel";
import SectionView from "./SectionView";
import Summary from "./Summary";

export default function Results({ result }: { result: AnalysisResult }) {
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

      <Card title="What the ATS sees">
        <ExtractedText lines={result.lines} fallback={result.extracted_text} />
      </Card>
    </>
  );
}
