# Meta Ads Agent

An AI agent that generates Meta (Facebook/Instagram) ad copy with the Claude API and pushes complete campaigns — Campaign → Ad Set → Creatives → Ads — to the Meta Marketing API.

Built for multi-market, multi-language work (Albanian + English briefs supported out of the box).

## How it works

1. You write a **campaign brief** (JSON) — product, audience, tone, budget, countries, objective.
2. Claude generates N ad copy variants (primary text, headline, description, CTA) respecting Meta character limits and ad policies.
3. The agent creates the full campaign structure in your Meta ad account — **always PAUSED** so you review in Ads Manager before spending anything.

## Setup

```bash
pip install -r requirements.txt
cp .env.example .env
# fill in your keys in .env
```

You need:
- An **Anthropic API key** — https://console.anthropic.com
- A **Meta access token** with `ads_management` permission, your **ad account ID** (`act_...`) and **Page ID** — via a Meta app at https://developers.facebook.com

## Usage

```bash
# Dry run: generate copy only, saved to output/
python agent.py briefs/example_brief.json

# Generate 5 variants and create everything in Meta Ads (paused)
python agent.py briefs/example_brief.json --variants 5 --push

# With a creative image
python agent.py briefs/example_brief.json --push --image creative.jpg
```

## Brief format

See `briefs/example_brief.json`. Required fields: `campaign_name`, `product`, `audience`, `language` (`sq`/`en`/...), `link_url`, `daily_budget_eur`, `countries` (ISO codes, e.g. `["AL","XK","MK","BA"]`), `objective` (`OUTCOME_SALES`, `OUTCOME_TRAFFIC`, `OUTCOME_LEADS`, `OUTCOME_ENGAGEMENT`, `OUTCOME_AWARENESS`). Optional: `age_min`, `age_max`, `pixel_id`, `brand_tone`.

## Safety notes

- All campaigns, ad sets and ads are created with status **PAUSED** (`DEFAULT_STATUS` in `.env`).
- If no `pixel_id` is provided for a sales objective, the ad set falls back to link-click optimization.
- Never commit `.env` — it is gitignored.
