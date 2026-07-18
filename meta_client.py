"""Thin client for the Meta Marketing API (Graph API).

Creates the full structure: Campaign -> Ad Set -> Ad Creative -> Ad.
Everything is created with status PAUSED by default so you can review
in Ads Manager before any budget is spent.
"""
import requests
import config


class MetaAdsError(RuntimeError):
    pass


def _post(endpoint: str, payload: dict) -> dict:
    payload = {**payload, "access_token": config.META_ACCESS_TOKEN}
    resp = requests.post(f"{config.GRAPH_URL}/{endpoint}", data=payload, timeout=60)
    body = resp.json()
    if "error" in body:
        err = body["error"]
        raise MetaAdsError(f"{endpoint}: {err.get('message')} (code {err.get('code')})")
    return body


def create_campaign(name: str, objective: str = "OUTCOME_SALES") -> str:
    """Objectives: OUTCOME_SALES, OUTCOME_TRAFFIC, OUTCOME_ENGAGEMENT,
    OUTCOME_LEADS, OUTCOME_AWARENESS, OUTCOME_APP_PROMOTION."""
    body = _post(
        f"{config.META_AD_ACCOUNT_ID}/campaigns",
        {
            "name": name,
            "objective": objective,
            "status": config.DEFAULT_STATUS,
            "special_ad_categories": "[]",
        },
    )
    return body["id"]


def create_ad_set(
    campaign_id: str,
    name: str,
    daily_budget_cents: int,
    countries: list[str],
    age_min: int = 18,
    age_max: int = 65,
    optimization_goal: str = "OFFSITE_CONVERSIONS",
    billing_event: str = "IMPRESSIONS",
    pixel_id: str | None = None,
) -> str:
    targeting = {
        "geo_locations": {"countries": countries},
        "age_min": age_min,
        "age_max": age_max,
    }
    payload = {
        "campaign_id": campaign_id,
        "name": name,
        "daily_budget": daily_budget_cents,
        "billing_event": billing_event,
        "optimization_goal": optimization_goal,
        "targeting": str(targeting).replace("'", '"'),
        "status": config.DEFAULT_STATUS,
    }
    if optimization_goal == "OFFSITE_CONVERSIONS" and pixel_id:
        payload["promoted_object"] = f'{{"pixel_id":"{pixel_id}","custom_event_type":"PURCHASE"}}'
    elif optimization_goal == "OFFSITE_CONVERSIONS" and not pixel_id:
        # fall back to link clicks if no pixel provided
        payload["optimization_goal"] = "LINK_CLICKS"
    body = _post(f"{config.META_AD_ACCOUNT_ID}/adsets", payload)
    return body["id"]


def create_creative(
    name: str,
    primary_text: str,
    headline: str,
    description: str,
    link_url: str,
    cta: str,
    image_hash: str | None = None,
) -> str:
    link_data = {
        "message": primary_text,
        "link": link_url,
        "name": headline,
        "description": description,
        "call_to_action": {"type": cta, "value": {"link": link_url}},
    }
    if image_hash:
        link_data["image_hash"] = image_hash

    import json as _json

    body = _post(
        f"{config.META_AD_ACCOUNT_ID}/adcreatives",
        {
            "name": name,
            "object_story_spec": _json.dumps(
                {"page_id": config.META_PAGE_ID, "link_data": link_data}
            ),
        },
    )
    return body["id"]


def create_ad(ad_set_id: str, creative_id: str, name: str) -> str:
    body = _post(
        f"{config.META_AD_ACCOUNT_ID}/ads",
        {
            "name": name,
            "adset_id": ad_set_id,
            "creative": f'{{"creative_id":"{creative_id}"}}',
            "status": config.DEFAULT_STATUS,
        },
    )
    return body["id"]


def upload_image(image_path: str) -> str:
    """Upload a local image, returns the image_hash to attach to a creative."""
    with open(image_path, "rb") as f:
        resp = requests.post(
            f"{config.GRAPH_URL}/{config.META_AD_ACCOUNT_ID}/adimages",
            data={"access_token": config.META_ACCESS_TOKEN},
            files={"file": f},
            timeout=120,
        )
    body = resp.json()
    if "error" in body:
        raise MetaAdsError(body["error"].get("message", "image upload failed"))
    images = body.get("images", {})
    first = next(iter(images.values()), None)
    if not first:
        raise MetaAdsError("No image hash returned")
    return first["hash"]
