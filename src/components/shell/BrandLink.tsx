import { TextLink } from "@/components/ui/link";
import { shellCopy, type NavEntry } from "@/config/navigation";
/** Approved plain-text fallback until the owner supplies the real logo asset. */
export function BrandLink({ entry }: { entry: NavEntry }) {
  return (
    <TextLink href={entry.href} aria-label={shellCopy.brandName}>
      {shellCopy.brand}
    </TextLink>
  );
}
