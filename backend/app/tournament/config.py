"""
Tournament configuration — the single source of truth for event content.

Everything the website shows about the event comes from the
``tournament_configs`` row (editable from the admin console). The constants
below seed that row on first boot and are used as the documented defaults;
they are never re-applied over an administrator's edits.

Confirmed facts (organiser-supplied) are seeded. Unconfirmed facts — dates,
venue, eligibility, scoring, quotas — stay NULL and are rendered by the UI as
"to be announced".

Prize disclosure: the announced prize pool has been withdrawn. The seeded
prize fields are therefore zero (zero means "not announced", never "worth
nothing"), no tier is enumerated, and while ``PRIZE_FIGURES_PUBLISHED`` is
False the public API reports the prize fields as zero even if an
administrator still holds figures internally. The site renders the pool as
"TBA" in the same state.
"""

from __future__ import annotations

from typing import Any

from sqlalchemy.orm import Session

from ..utils import uuid7
from .models import Tournament, TournamentConfig

# ── Confirmed event identity ──────────────────────────────────────────────

EVENT_SLUG = "mtt"
EVENT_NAME = "Quantrelic's Mumbai Trading Tournament"
EVENT_SHORT_NAME = "MTT"
ORGANIZER = "Quant Relic Analytics Private Limited"

PARTICIPATION_TYPE = "Individual"
QUALIFYING_FORMAT = "College-level qualifying rounds"
LOCATION_CONTEXT = "Mumbai"

CURRENCY = "INR"

# ── Prize disclosure ─────────────────────────────────────────────────────

#: While False the public API reports every prize field as zero and returns no
#: tiers: the pool is withdrawn pending a new announcement. Administrator
#: endpoints (`/api/v1/admin/tournament/config`) keep the internal record, so
#: publishing a new pool is a data change plus this flag.
PRIZE_FIGURES_PUBLISHED = False

# Withheld: zero means "not announced", never "worth nothing".
PRIZE_POOL_TOTAL = 0
CASH_PRIZE_POOL = 0
CHAMPION_PRIZE = 0
FIRST_RUNNER_UP_PRIZE = 0
SECOND_RUNNER_UP_PRIZE = 0
MERIT_PRIZE_COUNT = 0
MERIT_PRIZE_AMOUNT = 0
MERIT_PRIZE_TOTAL = MERIT_PRIZE_COUNT * MERIT_PRIZE_AMOUNT
GOODIES_AND_MERCHANDISE = 0

STATUS_LABEL = "MUMBAI'S TRADING COMPETITION"
HERO_HEADLINE = "THE MARKET IS YOUR ARENA."
HERO_SUBHEAD = (
    "Think strategically. Analyse the markets. Compete with the brightest "
    "minds across Mumbai."
)

#: No prize tier is announced, so nothing is enumerated. The admin console can
#: still store tiers once a pool is confirmed.
DEFAULT_PRIZE_TIERS: list[dict[str, Any]] = []

# ── Confirmed competition structure ──────────────────────────────────────
#
# Two stages, and two consecutive rounds inside the college stage. Mirrors
# ``frontend/lib/tournamentFlow.ts``; both are organiser-confirmed copy. No
# date, named venue, quota or finalist count appears here.

COMPETITION_FORMAT = (
    "Two stages — college qualifying rounds (two rounds per college), then "
    "the Grand Finale."
)
QUALIFYING_ROUND_INFO = (
    "Two consecutive rounds at the participating college: Round 1 is a "
    "news-based trading challenge, Round 2 is a simulation-based trading "
    "challenge. Only students shortlisted in Round 1 advance to Round 2."
)
FINAL_ROUND_INFO = (
    "The Mumbai Trading Championship — Grand Finale is held at an external "
    "venue, where college qualifiers from across Mumbai compete for the MTT "
    "title."
)

SPONSOR_CATEGORY_LABELS = {
    "title_sponsor": "Title Sponsor",
    "associate_sponsor": "Associate Sponsor",
    "event_partner": "Event Partner",
    "supporting_partner": "Supporting Partner",
    "other_partner": "Partner",
}


def validate_prize_config(values: dict[str, Any]) -> list[str]:
    """Reconcile the prize pool. Returns a list of human-readable errors."""
    errors: list[str] = []
    merit_count = int(values.get("merit_prize_count", 0))
    merit_amount = int(values.get("merit_prize_amount", 0))
    merit_total = int(values.get("merit_prize_total", 0))
    cash_pool = int(values.get("cash_prize_pool", 0))
    goodies = int(values.get("goodies_and_merchandise", 0))
    total = int(values.get("prize_pool_total", 0))

    computed_merit = merit_count * merit_amount
    if computed_merit != merit_total:
        errors.append(
            f"Merit prizes must reconcile: {merit_count} × ₹{merit_amount:,} = "
            f"₹{computed_merit:,}, not ₹{merit_total:,}."
        )

    computed_cash = (
        int(values.get("champion_prize", 0))
        + int(values.get("first_runner_up_prize", 0))
        + int(values.get("second_runner_up_prize", 0))
        + computed_merit
    )
    if computed_cash != cash_pool:
        errors.append(
            f"Cash prizes must sum to the cash pool: ₹{computed_cash:,} ≠ ₹{cash_pool:,}."
        )

    computed_total = cash_pool + goodies
    if computed_total != total:
        errors.append(
            f"Cash pool + goodies must equal the total prize pool: "
            f"₹{computed_total:,} ≠ ₹{total:,}."
        )
    return errors


def default_config_values() -> dict[str, Any]:
    return {
        "tagline": "Mumbai's trading competition",
        "hero_headline": HERO_HEADLINE,
        "hero_subhead": HERO_SUBHEAD,
        "status_label": STATUS_LABEL,
        "participation_type": PARTICIPATION_TYPE,
        "qualifying_format": QUALIFYING_FORMAT,
        "location_context": LOCATION_CONTEXT,
        "currency": CURRENCY,
        "prize_pool_total": PRIZE_POOL_TOTAL,
        "cash_prize_pool": CASH_PRIZE_POOL,
        "goodies_and_merchandise": GOODIES_AND_MERCHANDISE,
        "champion_prize": CHAMPION_PRIZE,
        "first_runner_up_prize": FIRST_RUNNER_UP_PRIZE,
        "second_runner_up_prize": SECOND_RUNNER_UP_PRIZE,
        "merit_prize_count": MERIT_PRIZE_COUNT,
        "merit_prize_amount": MERIT_PRIZE_AMOUNT,
        "merit_prize_total": MERIT_PRIZE_TOTAL,
        # The two-stage structure is confirmed. Deliberately NULL: dates,
        # venue, eligibility, scoring and shortlisting quotas.
        "event_starts_at": None,
        "registration_opens_at": None,
        "registration_closes_at": None,
        "venue": None,
        "eligibility": None,
        "competition_format": COMPETITION_FORMAT,
        "qualifying_round_info": QUALIFYING_ROUND_INFO,
        "final_round_info": FINAL_ROUND_INFO,
        "description": None,
        "rules_md": None,
        "contact_email": None,
        "registrations_open": True,
        "auto_approve_registrations": False,
        "leaderboard_enabled": False,
    }


def ensure_tournament(session: Session) -> tuple[Tournament, TournamentConfig]:
    """Get (or seed) the MTT event row and its configuration record."""
    tournament = (
        session.query(Tournament).filter(Tournament.slug == EVENT_SLUG).one_or_none()
    )
    if tournament is None:
        tournament = Tournament(
            id=uuid7(),
            slug=EVENT_SLUG,
            name=EVENT_NAME,
            short_name=EVENT_SHORT_NAME,
            organizer=ORGANIZER,
            is_active=True,
        )
        session.add(tournament)
        session.flush()

    config = (
        session.query(TournamentConfig)
        .filter(TournamentConfig.tournament_id == tournament.id)
        .one_or_none()
    )
    if config is None:
        import json

        values = dict(default_config_values())
        values["prize_tiers_json"] = json.dumps(DEFAULT_PRIZE_TIERS)
        config = TournamentConfig(id=uuid7(), tournament_id=tournament.id, **values)
        session.add(config)
        session.flush()

    if not config.prize_tiers_json:
        import json

        config.prize_tiers_json = json.dumps(DEFAULT_PRIZE_TIERS)
        session.flush()

    _adopt_confirmed_structure(config)
    session.flush()

    return tournament, config


def _adopt_confirmed_structure(config: TournamentConfig) -> None:
    """Upgrade rows seeded before the two-stage structure was confirmed.

    Only fields that are still NULL — or still hold the retired
    "guidelines will be announced soon" placeholder — are filled, so an
    administrator's own wording always wins and repeated boots are no-ops.
    """
    if not config.competition_format:
        config.competition_format = COMPETITION_FORMAT
    if not config.qualifying_round_info or config.qualifying_round_info.strip().lower().startswith(
        "detailed qualifying-round guidelines"
    ):
        config.qualifying_round_info = QUALIFYING_ROUND_INFO
    if not config.final_round_info:
        config.final_round_info = FINAL_ROUND_INFO


def iso_or_none(value) -> str | None:
    return value.isoformat() if value is not None else None


def prize_tiers(config: TournamentConfig) -> list[dict[str, Any]]:
    """Announced tiers only. Withheld state returns an empty list."""
    import json

    if not config.prize_tiers_json:
        return DEFAULT_PRIZE_TIERS
    try:
        tiers = json.loads(config.prize_tiers_json)
        if isinstance(tiers, list):
            return tiers
    except (ValueError, TypeError):
        pass
    return DEFAULT_PRIZE_TIERS
