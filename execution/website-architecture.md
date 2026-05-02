# PetCare Viet Nam - Website Architecture (Execution)

## Core Pages

- `/` - homepage (content-commerce hub)
- `/dinh-duong/` - nutrition pillar
- `/suc-khoe/` - health pillar
- `/huan-luyen/` - training pillar
- `/phu-kien/` - accessories pillar
- `/review/` - comparison + review index
- `/san-pham/` - curated product collections

## Category + Intent Structure

- Informational route:
  - pillar -> guide article -> related guide -> review/collection CTA
- Commercial route:
  - pillar -> comparison/review article -> collection/product CTA

## Required Templates

- `PillarTemplate`: overview + cluster links + featured products
- `GuideTemplate`: problem-first content + FAQ + product bridge
- `ComparisonTemplate`: table + use-case recommendations + CTA
- `CollectionTemplate`: grouped products by use case + filters + CTA

## Trust Rules (Health)

- Health-light keywords: allow product bridge blocks.
- Health-caution keywords: do not hard-sell; include escalation-to-vet section.
- All health pages must include a visible disclaimer block.

## Navigation

- Top nav: Dinh duong | Suc khoe | Huan luyen | Phu kien | Review | San pham
- Sticky quick links on homepage:
  - "Moi nuoi cho"
  - "Moi nuoi meo"
  - "Van de gap nhieu"
  - "Mua gi truoc"

## Conversion Blocks (Reusable)

- `TopPickCard` (single recommendation)
- `SoSanhNhanh` (mini compare table)
- `BudgetChoice` (under 200k)
- `NguoiMoiNenMua` (starter bundle)
