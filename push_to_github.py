"""Commit each component, service, and page of the clinic portfolio and push to GitHub."""

from __future__ import annotations

import subprocess
import sys
from pathlib import Path

REMOTE_URL = "https://github.com/kavinkumar1603/Namma-Ulavan-Dental-Clinic.git"
BRANCH = "main"
REPO_ROOT = Path(__file__).resolve().parent

COMMIT_PLAN: list[tuple[str, list[str]]] = [
    (
        "chore(init): add project configuration, dependencies, and TypeScript/ESLint setup",
        [
            ".gitignore",
            "package.json",
            "package-lock.json",
            "tsconfig.json",
            "eslint.config.mjs",
            "README.md",
        ],
    ),
    (
        "fix(config): pin Turbopack root and PostCSS base directory to client workspace",
        ["next.config.ts", "postcss.config.mjs"],
    ),
    (
        "feat(assets): add client clinic logo, favicon icon, and operatory/reception/consultation photos",
        ["public", "app/icon.jpg"],
    ),
    (
        "style(typography): configure Google Roboto font and clinic color theme variables",
        ["app/layout.tsx", "app/globals.css"],
    ),
    (
        "feat(navigation): define typed app routes and primary/legal navigation links",
        ["app/navigation/routes.ts", "app/navigation/links.ts"],
    ),
    (
        "feat(navbar): add responsive navbar with clinic logo, active route indicator, and 24/7 call CTA",
        ["app/components/layout/Navbar.tsx"],
    ),
    (
        "feat(footer): add clinic footer with logo, branch locations, 24-hour hours, and quick links",
        ["app/components/layout/Footer.tsx"],
    ),
    (
        "feat(scroll): integrate Lenis smooth scrolling with route-change reset and anchor support",
        ["app/components/layout/SmoothScroll.tsx"],
    ),
    (
        "feat(contact): add floating 24/7 emergency call button for quick mobile and desktop access",
        ["app/components/layout/FloatingContact.tsx"],
    ),
    (
        "refactor(layout): simplify LayoutWrapper for portfolio-only layout with Navbar, Footer, and FloatingContact",
        ["app/components/layout/LayoutWrapper.tsx", "app/components/layout/index.ts"],
    ),
    (
        "feat(shared): create reusable PageHero banner with brand, deep, and neutral variants",
        ["app/components/shared/PageHero.tsx"],
    ),
    (
        "feat(hero): build full-viewport hero section with treatment room showcase and 24/7 emergency badge",
        ["app/components/sections/home/Hero.tsx"],
    ),
    (
        "feat(about): add clinic highlights and 3-photo gallery for reception, operatory, and consultation suite",
        ["app/components/sections/home/About.tsx"],
    ),
    (
        "feat(services): add typed dental service catalog for preventive, restorative, and implant care",
        ["app/data/services.ts"],
    ),
    (
        "feat(services): render interactive dental service category cards with treatment lists and call CTA",
        ["app/components/sections/home/Services.tsx"],
    ),
    (
        "feat(why-us): add Kallimandayam and Thoppampatti clinic location cards with 24-hour availability",
        ["app/components/sections/home/WhyUs.tsx"],
    ),
    (
        "feat(home): add patient testimonials, dental care blog preview, and home page composition",
        [
            "app/components/sections/home/Testimonials.tsx",
            "app/components/sections/home/Blog.tsx",
            "app/components/sections/home/index.ts",
            "app/page.tsx",
        ],
    ),
    (
        "feat(contact): design portfolio contact page with 24/7 call card and branch address cards",
        ["app/components/contact/ContactDetails.tsx", "app/contact/page.tsx"],
    ),
    (
        "feat(pages): add About Us, Services, Blog, Privacy Policy, and Terms of Service pages",
        [
            "app/about-us/page.tsx",
            "app/services/page.tsx",
            "app/blog/page.tsx",
            "app/privacy/page.tsx",
            "app/terms/page.tsx",
        ],
    ),
]


def run_git(args: list[str], check: bool = True) -> subprocess.CompletedProcess[str]:
    """Run a git command inside REPO_ROOT and return the completed process."""
    return subprocess.run(
        ["git", *args],
        cwd=REPO_ROOT,
        text=True,
        capture_output=True,
        check=check,
    )


def ensure_repo_and_remote() -> None:
    """Initialize the git repository if needed and ensure the origin remote is set."""
    if not (REPO_ROOT / ".git").exists():
        run_git(["init", "-b", BRANCH])
    else:
        run_git(["checkout", "-B", BRANCH])

    existing_remote = run_git(["remote", "get-url", "origin"], check=False)
    if existing_remote.returncode == 0:
        if existing_remote.stdout.strip() != REMOTE_URL:
            run_git(["remote", "set-url", "origin", REMOTE_URL])
    else:
        run_git(["remote", "add", "origin", REMOTE_URL])


def has_staged_changes() -> bool:
    """Return True if there are staged changes ready to commit."""
    result = run_git(["diff", "--cached", "--quiet"], check=False)
    return result.returncode == 1


def commit_group(message: str, paths: list[str]) -> bool:
    """Stage existing paths and commit them if there are staged changes."""
    existing_paths = [p for p in paths if (REPO_ROOT / p).exists()]
    if not existing_paths:
        return False

    run_git(["add", "--", *existing_paths])
    if not has_staged_changes():
        return False

    run_git(["commit", "-m", message])
    print(f"Committed: {message}")
    return True


def main() -> int:
    ensure_repo_and_remote()

    for message, paths in COMMIT_PLAN:
        commit_group(message, paths)

    # Commit any remaining untracked/modified files (including this script).
    run_git(["add", "-A"])
    if has_staged_changes():
        run_git(["commit", "-m", "chore: add GitHub multi-commit push script and remaining files"])
        print("Committed: chore: add GitHub multi-commit push script and remaining files")

    print(f"Pushing {BRANCH} to {REMOTE_URL}...")
    push_result = run_git(["push", "-u", "origin", BRANCH], check=False)
    if push_result.stdout:
        print(push_result.stdout)
    if push_result.stderr:
        print(push_result.stderr, file=sys.stderr)

    return push_result.returncode


if __name__ == "__main__":
    raise SystemExit(main())
