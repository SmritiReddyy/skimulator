import { useState } from "react";

/** Selected section tab, plus a jump that selects it and scrolls the section card into view. */
export function useSectionJump(anchorId: string, initial = "contact") {
  const [section, setSection] = useState(initial);

  function jumpTo(name: string) {
    setSection(name);
    document.getElementById(anchorId)?.scrollIntoView({ behavior: "smooth" });
  }

  return { section, setSection, jumpTo };
}
