import { Layers, MessageCircle, Timer } from "lucide-react"
import photo from "../assets/catchmyvibe-editorial.jpg"
import { EditorialStudyCard } from "./EditorialStudyCard"

const CASE_STUDY_NOTION =
  "https://app.notion.com/p/CatchMyVibe-Multi-Agent-Travel-Planning-System-3a7160f99a888051830ce87a1a759ecc?source=copy_link"

export function CatchMyVibeCard() {
  return (
    <EditorialStudyCard
      image={photo}
      imageAlt="A traveller with a backpack looking toward a mountain valley."
      imagePosition="center 42%"
      category="AI Product Initiative"
      tone="lavender"
      title="CatchMyVibe"
      description="AI-native travel planning with a multi-agent experience."
      highlights={[
        { icon: MessageCircle, value: "5", label: "user interviews" },
        { icon: Layers, value: "15", label: "specialist agents" },
        { icon: Timer, value: "Under 10s", label: "proposed target" },
      ]}
      to="/work/creator-ecosystem"
      notion={CASE_STUDY_NOTION}
    />
  )
}
