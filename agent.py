"""Meta Ads Agent — generate ad copy with Claude and push campaigns to Meta.

Usage:
    python agent.py briefs/example_brief.json                 # generate only (dry run)
    python agent.py briefs/example_brief.json --push          # generate + create in Meta (PAUSED)
    python agent.py briefs/example_brief.json --push --image path/to/creative.jpg
"""
import argparse
import json
import sys
from datetime import datetime
from pathlib import Path

import config
import copy_generator
import meta_client


def load_brief(path: str) -> dict:
    brief = json.loads(Path(path).read_text(encoding="utf-8"))
    required = ["campaign_name", "product", "audience", "language", "link_url",
                "daily_budget_eur", "countries", "objective"]
    missing = [k for k in required if k not in brief]
    if missing:
        raise SystemExit(f"Brief is missing fields: {', '.join(missing)}")
    return brief


def main():
    parser = argparse.ArgumentParser(description="Meta Ads Agent")
    parser.add_argument("brief", help="Path to campaign brief JSON")
    parser.add_argument("--variants", type=int, default=3, help="Number of ad variants")
    parser.add_argument("--push", action="store_true", help="Actually create in Meta Ads (PAUSED)")
    parser.add_argument("--image", help="Optional path to a creative image to upload")
    args = parser.parse_args()

    config.validate()
    brief = load_brief(args.brief)

    print(f"Generating {args.variants} ad variants for '{brief['campaign_name']}' "
          f"({brief['language']}) ...")
    variants = copy_generator.generate_variants(brief, args.variants)

    # Save output for review regardless of push
    out_dir = Path("output")
    out_dir.mkdir(exist_ok=True)
    stamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    out_file = out_dir / f"{stamp}_{brief['campaign_name'].replace(' ', '_')}.json"
    out_file.write_text(json.dumps(variants, ensure_ascii=False, indent=2), encoding="utf-8")

    for i, v in enumerate(variants, 1):
        print(f"\n--- Variant {i}: {v['name']} ---")
        print(f"  Primary : {v['primary_text']}")
        print(f"  Headline: {v['headline']}")
        print(f"  Desc    : {v['description']}")
        print(f"  CTA     : {v['cta']}")
    print(f"\nSaved to {out_file}")

    if not args.push:
        print("\nDry run complete. Re-run with --push to create these in Meta Ads (PAUSED).")
        return

    print("\nPushing to Meta Marketing API ...")
    image_hash = None
    if args.image:
        print(f"Uploading image {args.image} ...")
        image_hash = meta_client.upload_image(args.image)

    campaign_id = meta_client.create_campaign(brief["campaign_name"], brief["objective"])
    print(f"Campaign created: {campaign_id}")

    ad_set_id = meta_client.create_ad_set(
        campaign_id=campaign_id,
        name=f"{brief['campaign_name']} - AdSet 1",
        daily_budget_cents=int(brief["daily_budget_eur"] * 100),
        countries=brief["countries"],
        age_min=brief.get("age_min", 18),
        age_max=brief.get("age_max", 65),
        pixel_id=brief.get("pixel_id"),
    )
    print(f"Ad set created: {ad_set_id}")

    for i, v in enumerate(variants, 1):
        creative_id = meta_client.create_creative(
            name=f"{brief['campaign_name']} - Creative {i}",
            primary_text=v["primary_text"],
            headline=v["headline"],
            description=v["description"],
            link_url=brief["link_url"],
            cta=v["cta"],
            image_hash=image_hash,
        )
        ad_id = meta_client.create_ad(ad_set_id, creative_id, f"{brief['campaign_name']} - Ad {i}")
        print(f"Ad {i} created: {ad_id} (creative {creative_id})")

    print("\nDone. Everything is PAUSED — review in Ads Manager, then activate.")


if __name__ == "__main__":
    try:
        main()
    except meta_client.MetaAdsError as e:
        print(f"Meta API error: {e}", file=sys.stderr)
        sys.exit(1)
