"""Configuration for the Meta Ads Agent. All secrets come from environment variables."""
import os
from dotenv import load_dotenv

load_dotenv()

# --- Anthropic (copy generation) ---
ANTHROPIC_API_KEY = os.getenv("ANTHROPIC_API_KEY", "")
CLAUDE_MODEL = os.getenv("CLAUDE_MODEL", "claude-sonnet-4-6")

# --- Meta Marketing API ---
META_ACCESS_TOKEN = os.getenv("META_ACCESS_TOKEN", "")
META_AD_ACCOUNT_ID = os.getenv("META_AD_ACCOUNT_ID", "")  # format: act_XXXXXXXXXX
META_PAGE_ID = os.getenv("META_PAGE_ID", "")
META_API_VERSION = os.getenv("META_API_VERSION", "v21.0")
GRAPH_URL = f"https://graph.facebook.com/{META_API_VERSION}"

# Safety: ads are always created paused unless explicitly overridden
DEFAULT_STATUS = os.getenv("DEFAULT_STATUS", "PAUSED")


def validate():
    missing = [
        name
        for name, val in {
            "ANTHROPIC_API_KEY": ANTHROPIC_API_KEY,
            "META_ACCESS_TOKEN": META_ACCESS_TOKEN,
            "META_AD_ACCOUNT_ID": META_AD_ACCOUNT_ID,
            "META_PAGE_ID": META_PAGE_ID,
        }.items()
        if not val
    ]
    if missing:
        raise SystemExit(
            f"Missing environment variables: {', '.join(missing)}. "
            "Copy .env.example to .env and fill them in."
        )
