"""Database engine/session wiring and conservative, migration-safe seed data."""

from __future__ import annotations

import os
from contextlib import contextmanager

from sqlalchemy import create_engine, event
from sqlalchemy.engine import Engine
from sqlalchemy.orm import Session

from .models import Base


def build_engine(database_url: str) -> Engine:
    connect_args = {}
    if database_url.startswith("sqlite"):
        connect_args["check_same_thread"] = False

        @event.listens_for(Engine, "connect")
        def _set_sqlite_pragma(dbapi_connection, connection_record):  # pragma: no cover
            cursor = dbapi_connection.cursor()
            cursor.execute("PRAGMA foreign_keys=ON")
            cursor.close()

        path = database_url.split("///", 1)[-1]
        if path and path != ":memory:":
            os.makedirs(os.path.dirname(os.path.abspath(path)), exist_ok=True)

    return create_engine(database_url, connect_args=connect_args, future=True)


def init_db(engine: Engine) -> None:
    Base.metadata.create_all(engine)


@contextmanager
def session_scope(engine: Engine):
    session = Session(engine, expire_on_commit=False, autoflush=False)
    try:
        yield session
        session.commit()
    except Exception:
        session.rollback()
        raise
    finally:
        session.close()


def seed_if_empty(engine: Engine) -> None:
    """Seed non-sensitive demo records and sanitize older pre-launch copy.

    The company-updates record remains an internal target for the established
    opt-in endpoint. Product catalog reads are deliberately disabled until a
    public product has been approved for launch.
    """
    from .models import JobPosting, Product, Update
    from .utils import now_utc, uuid7

    now = now_utc()
    with Session(engine) as session:
        product = session.query(Product).filter_by(slug="company-updates").first()
        if product is None:
            legacy = session.query(Product).filter_by(slug="qra").first()
            if legacy:
                product = legacy
                product.slug = "company-updates"
            else:
                product = Product(
                    id=uuid7(), slug="company-updates", name="Company updates",
                    tagline="Occasional news from Quantrelic Analytics.",
                    description_md="Subscribe to occasional company updates from Quantrelic Analytics.",
                    domain=None, status="waitlist_only", display_order=1,
                    accepts_waitlist=True, created_at=now, updated_at=now,
                )
                session.add(product)
        product.name = "Company updates"
        product.tagline = "Occasional news from Quantrelic Analytics."
        product.description_md = "Subscribe to occasional company updates from Quantrelic Analytics."
        product.domain = None
        product.status = "waitlist_only"
        product.accepts_waitlist = True
        product.updated_at = now

        # Any other historical catalog records are kept for referential
        # integrity but never exposed or accepted for new signups.
        for other in session.query(Product).filter(Product.id != product.id).all():
            other.status = "archived"
            other.accepts_waitlist = False
            other.name = "Archived development record"
            other.tagline = ""
            other.description_md = ""

        update_copy = {
            "waitlist-open": ("Company updates", "Occasional updates from Quantrelic Analytics. Subscribe if you would like to hear from us."),
            "company-direction": ("A company built with intent", "Quantrelic Analytics is developing thoughtful financial technology experiences with careful engineering and a focus on people."),
            "hiring": ("Working at Quantrelic", "Explore current opportunities with Quantrelic Analytics on the careers page."),
        }
        for slug, (title, body) in update_copy.items():
            update = session.query(Update).filter_by(slug=slug).first()
            if update is None and slug == "company-direction":
                update = session.query(Update).filter_by(slug="why-we-built-qra").first()
            if update:
                update.slug = slug
                update.title, update.body_md = title, body
        if session.query(Update).filter_by(slug="company-news").first() is None:
            session.add(Update(id=uuid7(), slug="company-news", title="Updates from Quantrelic Analytics",
                               body_md="Occasional notes on the company, its initiatives, and the work we are ready to share.",
                               published_at=now, created_at=now))

        # Seed role records required by the existing application workflow;
        # descriptions intentionally avoid unsupported product details.
        roles = [
            ("founding-engineer", "Founding Engineer", "Engineering", "Help build reliable digital experiences and the systems that support them, working closely with the team from early design through delivery.", "- Experience building production web applications or data systems\n- Comfortable owning work across the stack\n- Bias for clear, well-tested engineering\n- Based in India"),
            ("product-designer", "Product Designer", "Design", "Shape accessible digital experiences with clear interaction patterns and strong attention to detail.", "- Strong portfolio of shipped digital product work\n- Fluency with design systems and accessibility\n- Experience designing for mobile-first audiences"),
            ("growth-generalist", "Growth & Community", "Growth", "Support company communications, community relationships, and thoughtful outreach.", "- Experience communicating about products or communities\n- Comfortable across email, content, and community channels\n- Data-literate and privacy-conscious"),
        ]
        for slug, title, department, description, requirements in roles:
            posting = session.query(JobPosting).filter_by(slug=slug).first()
            if posting:
                posting.title = title
                posting.description_md = description
                posting.requirements_md = requirements
                posting.department = department
            else:
                session.add(JobPosting(
                    id=uuid7(), slug=slug, title=title, department=department,
                    location_type="remote", location="India (remote)",
                    employment_type="full_time", description_md=description,
                    requirements_md=requirements, compensation_range=None,
                    status="open", created_at=now,
                ))

        closed_role = session.query(JobPosting).filter_by(slug="intern-summer-2025").first()
        if closed_role is None:
            session.add(JobPosting(
                id=uuid7(), slug="intern-summer-2025", title="Engineering Intern (closed)",
                department="Engineering", location_type="remote", location="India (remote)",
                employment_type="intern", description_md="This posting is closed and retained for reference.",
                requirements_md="-", compensation_range=None, status="closed", created_at=now,
            ))
        session.commit()
