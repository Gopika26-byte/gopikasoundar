import { Heart, RefreshCw, Users } from "lucide-react"
import photo from "../assets/myntra-loop-editorial.jpg"
import { EditorialStudyCard } from "./EditorialStudyCard"

const CASE_STUDY_NOTION =
  "https://app.notion.com/p/Turning-Pre-Loved-Fashion-into-Future-Loyalty-Myntra-L-P-416160f99a8880628615ea13381d7173?source=copy_link"

export function MyntraLoopCard() {
  return (
    <EditorialStudyCard
      image={photo}
      imageAlt="A clothing rack of shirts in red, white, black, yellow and brown."
      imagePosition="center"
      category="Product Strategy"
      tone="peach"
      title="Myntra Loop"
      description="Turning preloved fashion into future loyalty."
      highlights={[
        { icon: Users, value: "100", label: "survey respondents" },
        { icon: RefreshCw, value: "Buyback", label: "outright model" },
        { icon: Heart, value: "Loop Points", label: "loyalty" },
      ]}
      to="/work/myntra-loop"
      notion={CASE_STUDY_NOTION}
    />
  )
}
