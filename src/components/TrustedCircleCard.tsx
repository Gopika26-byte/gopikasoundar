import { ClipboardList, Pause, Users } from "lucide-react"
import photo from "../assets/trusted-circle-editorial.jpg"
import { EditorialStudyCard } from "./EditorialStudyCard"

const CASE_STUDY_NOTION =
  "https://app.notion.com/p/A-Product-Discovery-Case-Study-on-Trusted-Circle-Group-Savings-417160f99a888038ad74c3a350f3e739?source=copy_link"

export function TrustedCircleCard() {
  return (
    <EditorialStudyCard
      image={photo}
      imageAlt="A glass filled with coins, with a small plant growing from the top."
      imagePosition="center 62%"
      category="Product Discovery"
      tone="peach"
      title="Trusted-Circle"
      description="Exploring a group savings product through customer validation."
      highlights={[
        { icon: ClipboardList, value: "30", label: "chit survey" },
        { icon: Users, value: "50+", label: "new savers" },
        { icon: Pause, value: "Pause", label: "did not proceed" },
      ]}
      to="/work/team-collaboration"
      notion={CASE_STUDY_NOTION}
    />
  )
}
