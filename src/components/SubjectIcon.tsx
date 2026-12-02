import {
  Activity,
  BookMarked,
  BookOpen,
  BookOpenText,
  Calculator,
  Cpu,
  FlaskConical,
  Globe,
  Landmark,
  Leaf,
  Palette,
  ScrollText,
} from "lucide-react";
import { SubjectIconKey } from "../utils/subjectThemes";

interface SubjectIconProps {
  iconKey: SubjectIconKey;
  size?: number;
  className?: string;
}

export function SubjectIcon({ iconKey, size = 18, className }: SubjectIconProps) {
  switch (iconKey) {
    case "pkn":
      return <Landmark size={size} className={className} />;
    case "bindo":
      return <BookOpenText size={size} className={className} />;
    case "matematika":
      return <Calculator size={size} className={className} />;
    case "bjawa":
      return <ScrollText size={size} className={className} />;
    case "binggris":
      return <Globe size={size} className={className} />;
    case "plh":
      return <Leaf size={size} className={className} />;
    case "kka":
      return <Cpu size={size} className={className} />;
    case "senirupa":
      return <Palette size={size} className={className} />;
    case "ipas":
      return <FlaskConical size={size} className={className} />;
    case "pjok":
      return <Activity size={size} className={className} />;
    case "agama":
      return <BookMarked size={size} className={className} />;
    default:
      return <BookOpen size={size} className={className} />;
  }
}
