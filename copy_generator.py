"""Generates Meta ad copy variants from a campaign brief using the Claude API."""
import json
import anthropic
import config

SYSTEM_PROMPT = """You are a senior Meta Ads copywriter. You write high-converting,
platform-compliant ad copy for Facebook and Instagram.

Rules:
- Respect Meta ad policies (no exaggerated claims, no personal attributes targeting language).
- Primary text: max 125 characters for the hook line, total max ~500 characters.
- Headline: max 40 characters. Description: max 30 characters.
- Write in the language specified in the brief (e.g. Albanian "sq" or English "en").
- Match the brand tone described in the brief.
- Return ONLY valid JSON, no markdown fences, no commentary."""

USER_TEMPLATE = """Create {num_variants} ad copy variants for this campaign brief:

{brief_json}

Return JSON with this exact schema:
{{
  "variants": [
    {{
      "name": "short internal label",
      "primary_text": "...",
      "headline": "...",
      "description": "...",
      "cta": "one of: SHOP_NOW, LEARN_MORE, SIGN_UP, CONTACT_US, GET_OFFER, MESSAGE_PAGE"
    }}
  ]
}}"""


def generate_variants(brief: dict, num_variants: int = 3) -> list[dict]:
    client = anthropic.Anthropic(api_key=config.ANTHROPIC_API_KEY)

    message = client.messages.create(
        model=config.CLAUDE_MODEL,
        max_tokens=2000,
        system=SYSTEM_PROMPT,
        messages=[
            {
                "role": "user",
                "content": USER_TEMPLATE.format(
                    num_variants=num_variants,
                    brief_json=json.dumps(brief, ensure_ascii=False, indent=2),
                ),
            }
        ],
    )

    raw = "".join(block.text for block in message.content if block.type == "text")
    raw = raw.replace("```json", "").replace("```", "").strip()

    try:
        data = json.loads(raw)
        variants = data["variants"]
    except (json.JSONDecodeError, KeyError) as exc:
        raise RuntimeError(f"Claude did not return valid variant JSON: {exc}\n{raw}") from exc

    for v in variants:
        v["headline"] = v.get("headline", "")[:40]
        v["description"] = v.get("description", "")[:30]
    return variants
