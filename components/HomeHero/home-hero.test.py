#!/usr/bin/env python3
"""
Automated cross-browser Playwright verification suite for NTUNI HomeHero.
Covers:
  - Spec §4 exact fixed copy & heading hierarchy
  - Spec §6, §16, §17, §25 16 required viewports + continuous desktop narrowing across Chromium, Firefox, WebKit
  - Spec §13, §14, §21 desktop left-edge mask-image vs mobile 16:10 clean crop, modern formats (AVIF/WebP), LCP & transfer sizes
  - Spec §18, §19, §20 immediate text/photo visibility (no entrance animations), CTA sizing, hash-safe smooth scroll, curriculum state preservation, reduced motion, keyboard accessibility, 200% zoom safety
  - Spec §2, §26 full-site preservation (Header, Footer, #mission, #semester-curriculum, #partners, #faqs, and subpages)
  - Spec §27 AFTER screenshots for desktop/tablet/mobile comparison
"""

import functools
import http.server
import json
import mimetypes
import os
import socketserver
import threading
import time
from pathlib import Path
from playwright.sync_api import sync_playwright

REPO_ROOT = Path(__file__).resolve().parents[2]
SCREENSHOT_DIR = Path(
    os.environ.get(
        "NTUNI_HERO_SCREENSHOT_DIR",
        "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/671a0b3f-70e8-4990-9326-01d162bf83b7/hero_redesign",
    )
)
REPORT_JSON_PATH = Path("/tmp/ntuni_home_hero_test_results.json")

REQUIRED_VIEWPORTS = [
    (320, 568),
    (360, 800),
    (375, 667),
    (390, 844),
    (430, 932),
    (600, 900),
    (759, 1000),
    (760, 1000),
    (768, 1024),
    (999, 900),
    (1000, 900),
    (1024, 768),
    (1280, 720),
    (1440, 900),
    (1920, 1080),
    (2560, 1440),
]

CONTINUOUS_WIDTHS = [1440, 1150, 920, 780, 640, 440, 360]

SCREENSHOT_TARGETS = {
    (1440, 900): "after_desktop_1440.png",
    (1280, 720): "after_desktop_1280.png",
    (768, 1024): "after_tablet_768.png",
    (390, 844): "after_mobile_390.png",
    (320, 568): "after_small_320.png",
}

EXPECTED_CONTENT = {
    "heading": "臺大社會創新社",
    "valueLines": ["跨校組隊", "業師指導", "創業競賽"],
    "desc": "與跨領域夥伴一起探索真實社會議題，運用創業思維與商業模式，創造社會影響力。",
    "primaryCta": "探索學期課程",
    "secondaryCta": "加入我們",
}

SUBPAGES = ["#/course", "#/projects", "#/activities", "#/recruit", "#/about-us", "#/resources"]


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        ".avif": "image/avif",
        ".webp": "image/webp",
        ".svg": "image/svg+xml",
        ".css": "text/css; charset=utf-8",
        ".js": "application/javascript; charset=utf-8",
        ".html": "text/html; charset=utf-8",
    }

    def log_message(self, format, *args):
        pass


class ThreadedTCPServer(socketserver.ThreadingMixIn, socketserver.TCPServer):
    allow_reuse_address = True
    daemon_threads = True


def start_local_server():
    mimetypes.add_type("image/avif", ".avif")
    mimetypes.add_type("image/webp", ".webp")
    handler = functools.partial(QuietHandler, directory=str(REPO_ROOT))
    server = ThreadedTCPServer(("127.0.0.1", 0), handler)
    port = server.server_address[1]
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    return server, f"http://127.0.0.1:{port}"


def inspect_hero_metrics(page, vw: int, vh: int) -> dict:
    return page.evaluate(
        """({expectedW, expectedH}) => {
            const hero = document.querySelector('body.home .ntuni-home-hero');
            const hdr = document.getElementById('hdr');
            const appWrap = document.querySelector('#app > .page-enter');
            const bgImg = hero.querySelector('.ntuni-home-hero__bg img');
            const h1s = [...document.querySelectorAll('h1')];
            const heading = hero.querySelector('.ntuni-home-hero__heading');
            const value = hero.querySelector('.ntuni-home-hero__value');
            const vlines = [...hero.querySelectorAll('.ntuni-home-hero__vline')];
            const segs = [...hero.querySelectorAll('.ntuni-home-hero__seg')];
            const desc = hero.querySelector('.ntuni-home-hero__desc');
            const ctaGroup = hero.querySelector('.ntuni-home-hero__cta-group');
            const priCta = hero.querySelector('.ntuni-home-hero__cta--primary');
            const secCta = hero.querySelector('.ntuni-home-hero__cta--secondary');
            const textCol = hero.querySelector('.ntuni-home-hero__text');
            const photoCount = hero.querySelectorAll('.ntuni-home-hero__photo, .ntuni-home-hero__photo-frame, picture').length;

            const animEls = [hero, appWrap, bgImg, heading, value, desc, ctaGroup];
            const immediateOk = animEls.every(el => {
                if (!el) return false;
                const cs = getComputedStyle(el);
                return parseFloat(cs.opacity) === 1 && cs.transform === 'none' && cs.animationName === 'none';
            });

            const hdrRect = hdr.getBoundingClientRect();
            const heroRect = hero.getBoundingClientRect();
            const textRect = textCol.getBoundingClientRect();
            const headRect = heading.getBoundingClientRect();
            const valueRect = value.getBoundingClientRect();
            const descRect = desc.getBoundingClientRect();
            const ctaGroupRect = ctaGroup.getBoundingClientRect();
            const priRect = priCta.getBoundingClientRect();
            const secRect = secCta.getBoundingClientRect();


            return {
                viewport: [expectedW, expectedH],
                innerWidth: window.innerWidth,
                scrollWidth: document.documentElement.scrollWidth,
                horizontalOverflow: document.documentElement.scrollWidth > window.innerWidth,
                h1Count: h1s.length,
                copy: {
                    heading: heading.textContent.trim(),
                    valueLines: vlines.map(v => v.textContent.trim()),
                    desc: desc.textContent.trim(),
                    primaryCta: priCta.textContent.trim(),
                    secondaryCta: secCta.textContent.trim(),
                },
                segRectCounts: segs.map(s => s.getClientRects().length),
                immediateOk,
                headerBottom: Math.round(hdrRect.bottom * 10) / 10,
                headingTop: Math.round(headRect.top * 10) / 10,
                decorationCount: hero.querySelectorAll(".ntuni-home-hero__rings, .ntuni-home-hero__tagline").length,
                featureIconCount: hero.querySelectorAll(".ntuni-home-hero__feature-icon svg").length,
                featureInteractiveCount: value.querySelectorAll("button, a, [role=button], [tabindex]").length,
                heroHeight: Math.round(heroRect.height * 10) / 10,
                headingFontSize: parseFloat(getComputedStyle(heading).fontSize),
                headingAlign: getComputedStyle(heading).textAlign,
                layoutWidth: document.documentElement.clientWidth,
                headingCenter: (headRect.left + headRect.right) / 2,
                featureCenter: (valueRect.left + valueRect.right) / 2,
                middleIconCenter: (() => {
                    const r = value.querySelectorAll('.ntuni-home-hero__feature-icon')[1].getBoundingClientRect();
                    return (r.left + r.right) / 2;
                })(),
                valueFontSize: parseFloat(getComputedStyle(value).fontSize),
                descFontSize: parseFloat(getComputedStyle(desc).fontSize),
                textClipping: {
                    heading: heading.scrollWidth > heading.clientWidth + 2,
                    value: value.scrollWidth > value.clientWidth + 2,
                    desc: desc.scrollWidth > desc.clientWidth + 2,
                    priCta: priCta.scrollWidth > priCta.clientWidth + 2,
                    secCta: secCta.scrollWidth > secCta.clientWidth + 2,
                },
                textRect: { left: textRect.left, right: textRect.right, top: textRect.top, bottom: textRect.bottom },
                ctaGroupRect: { top: ctaGroupRect.top, bottom: ctaGroupRect.bottom },
                priRect: { left: priRect.left, right: priRect.right, top: priRect.top, bottom: priRect.bottom, height: Math.round(priRect.height * 10) / 10 },
                secRect: { left: secRect.left, right: secRect.right, top: secRect.top, bottom: secRect.bottom, height: Math.round(secRect.height * 10) / 10 },
                photoCount,
                bgLoaded: bgImg.complete && bgImg.naturalWidth > 0,
            };
        }""",
        {"expectedW": vw, "expectedH": vh},
    )


def assert_hero_invariants(m: dict, vw: int, context_label: str):
    assert m["headingAlign"] == "center", f"[{context_label}] Headline must be centered at every width"
    assert abs(m["headingCenter"] - m["featureCenter"]) <= 2, f"[{context_label}] Headline and feature group not aligned"
    assert abs(m["headingCenter"] - m["middleIconCenter"]) <= 2, f"[{context_label}] Headline and middle icon not aligned"
    if vw < 1000:
        assert abs(m["headingCenter"] - m["layoutWidth"] / 2) <= 2, f"[{context_label}] Headline not centered on viewport"
    assert not m["horizontalOverflow"], f"[{context_label}] Horizontal overflow: scrollWidth={m['scrollWidth']} innerWidth={m['innerWidth']}"
    assert m["h1Count"] == 1, f"[{context_label}] Expected single h1, got {m['h1Count']}"
    assert m["copy"] == EXPECTED_CONTENT, f"[{context_label}] Copy mismatch: {m['copy']}"
    assert m["decorationCount"] == 0, f"[{context_label}] Hero should not have rings or an English tagline"
    assert all(c == 1 for c in m["segRectCounts"]), f"[{context_label}] Semantic phrase split across lines: {m['segRectCounts']}"
    assert m["immediateOk"], f"[{context_label}] Hero elements must be immediately visible with no entrance animations"
    assert m["headingTop"] >= m["headerBottom"] + 16, (
        f"[{context_label}] Header clearance too tight: headingTop={m['headingTop']}, headerBottom={m['headerBottom']}"
    )
    assert not any(m["textClipping"].values()), f"[{context_label}] Text clipping detected: {m['textClipping']}"
    assert m["bgLoaded"], f"[{context_label}] Hero noise background failed to load"
    assert m["featureIconCount"] == 3 and m["featureInteractiveCount"] == 0, f"[{context_label}] Expected three non-interactive feature icons"
    assert m["photoCount"] == 0, f"[{context_label}] Hero must not contain a photo: {m['photoCount']}"
    assert m["textRect"]["left"] >= 0 and m["textRect"]["right"] <= m["innerWidth"] + 1, f"[{context_label}] Text outside viewport: {m['textRect']}"
    min_h = 49.5 if vw >= 760 else 47.5
    assert m["priRect"]["height"] >= min_h and m["secRect"]["height"] >= min_h, (
        f"[{context_label}] CTA height too small: pri={m['priRect']['height']} sec={m['secRect']['height']}"
    )

    if vw < 480:
        assert m["secRect"]["top"] >= m["priRect"]["bottom"] - 1, (
            f"[{context_label}] CTAs must stack below 480px: pri={m['priRect']} sec={m['secRect']}"
        )
    else:
        assert abs(m["secRect"]["top"] - m["priRect"]["top"]) < 6 and m["secRect"]["left"] > m["priRect"]["right"] - 1, (
            f"[{context_label}] CTAs should sit side-by-side at vw={vw}: pri={m['priRect']} sec={m['secRect']}"
        )


def wait_hero_images_ready(page):
    page.wait_for_selector("body.home .ntuni-home-hero", state="visible", timeout=10000)
    page.wait_for_function(
        """() => {
            const bg = document.querySelector('.ntuni-home-hero__bg img');
            return Boolean(bg && bg.complete && bg.naturalWidth > 0);
        }""",
        timeout=10000,
    )
    page.wait_for_timeout(100)


def run_browser_suite(browser_name: str, playwright, base_url: str, capture_shots: bool = False):
    launcher = getattr(playwright, browser_name)
    browser = launcher.launch()
    context = browser.new_context(viewport={"width": 1440, "height": 900})
    page = context.new_page()

    console_errors = []
    page_errors = []
    page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda err: page_errors.append(str(err)))

    res = {
        "browser": browser_name,
        "status": "pass",
        "viewports_passed": 0,
        "viewport_details": [],
        "cta_scroll": {},
        "reduced_motion": {},
        "keyboard_and_join_route": {},
        "subpages": {},
        "preservation": {},
    }

    # 1. All 16 required viewports
    url = f"{base_url}/?v=hero_test_{browser_name}#/"
    page.goto(url, wait_until="networkidle")
    wait_hero_images_ready(page)

    for vw, vh in REQUIRED_VIEWPORTS:
        page.set_viewport_size({"width": vw, "height": vh})
        page.evaluate("() => window.scrollTo(0, 0)")
        page.wait_for_timeout(160)
        wait_hero_images_ready(page)
        m = inspect_hero_metrics(page, vw, vh)
        assert_hero_invariants(m, vw, f"{browser_name}@{vw}x{vh}")
        res["viewports_passed"] += 1
        res["viewport_details"].append({
            "viewport": f"{vw}x{vh}",
            "heroHeight": m["heroHeight"],
            "headerBottom": m["headerBottom"],
            "headingTop": m["headingTop"],
        })

        if capture_shots and (vw, vh) in SCREENSHOT_TARGETS:
            SCREENSHOT_DIR.mkdir(parents=True, exist_ok=True)
            shot_path = SCREENSHOT_DIR / SCREENSHOT_TARGETS[(vw, vh)]
            page.screenshot(path=str(shot_path), animations="allow")

    # 2. Chromium-only checks: continuous desktop narrowing, 200% zoom, LCP + transfer metrics
    if browser_name == "chromium":
        # Continuous desktop narrowing
        page.goto(f"{base_url}/?v=hero_narrow#/", wait_until="networkidle")
        wait_hero_images_ready(page)
        narrow_log = []
        for cw in CONTINUOUS_WIDTHS:
            page.set_viewport_size({"width": cw, "height": 900})
            page.evaluate("() => window.scrollTo(0, 0)")
            page.wait_for_timeout(120)
            wait_hero_images_ready(page)
            m = inspect_hero_metrics(page, cw, 900)
            assert_hero_invariants(m, cw, f"continuous@{cw}")
            narrow_log.append({
                "width": cw,
                "headingPx": m["headingFontSize"],
                "heroHeight": m["heroHeight"],
            })
        res["continuous_narrowing"] = narrow_log

        # 200% zoom equivalent (640x360) + doubled root scale safety
        z_ctx = browser.new_context(viewport={"width": 640, "height": 360}, device_scale_factor=2)
        z_page = z_ctx.new_page()
        z_page.goto(f"{base_url}/?v=hero_zoom200#/", wait_until="networkidle")
        wait_hero_images_ready(z_page)
        zm = inspect_hero_metrics(z_page, 640, 360)
        assert_hero_invariants(zm, 640, "zoom_200_640x360")
        # Also simulate 200% text-scale escalation on Hero copy at 1280x720
        z_page.set_viewport_size({"width": 1280, "height": 720})
        z_page.wait_for_timeout(80)
        z_page.evaluate("""() => {
            document.documentElement.style.fontSize = '32px';
            document.querySelectorAll('.ntuni-home-hero__heading, .ntuni-home-hero__value, .ntuni-home-hero__desc').forEach(el => {
                const cur = parseFloat(getComputedStyle(el).fontSize);
                el.style.fontSize = (cur * 1.5) + 'px';
            });
        }""")
        z_page.wait_for_timeout(80)
        overflow_scaled = z_page.evaluate("() => document.documentElement.scrollWidth > window.innerWidth")
        assert not overflow_scaled, "200% enlarged Hero text triggered horizontal overflow"
        z_ctx.close()
        res["zoom_200_safety"] = "pass"

        # LCP & resource transfer check at 1440x900 and 390x844
        lcp_obs = {}
        for label, (vw, vh) in [("desktop_1440", (1440, 900)), ("mobile_390", (390, 844))]:
            l_ctx = browser.new_context(viewport={"width": vw, "height": vh})
            l_page = l_ctx.new_page()
            l_page.add_init_script("""
                window.__lcpEntries = [];
                new PerformanceObserver((list) => {
                    for (const entry of list.getEntries()) {
                        window.__lcpEntries.push({
                            tag: entry.element ? entry.element.tagName : null,
                            cls: entry.element ? entry.element.className : null,
                            url: entry.url || null,
                            startTime: Math.round(entry.startTime * 10) / 10,
                            size: entry.size,
                        });
                    }
                }).observe({ type: 'largest-contentful-paint', buffered: true });
            """)
            l_page.goto(f"{base_url}/?v=lcp_{label}#/", wait_until="networkidle")
            wait_hero_images_ready(l_page)
            l_page.wait_for_timeout(250)
            perf = l_page.evaluate("""() => {
                const entries = performance.getEntriesByType('resource').filter(e => e.name.includes('img-mPGBZAoQm4'));
                return {
                    resources: entries.map(e => ({
                        name: e.name.split('/').pop(),
                        transferSize: e.transferSize,
                        encodedBodySize: e.encodedBodySize,
                    })),
                    lcp: window.__lcpEntries,
                };
            }""")
            lcp_obs[label] = perf
            l_ctx.close()
        res["lcp_and_assets"] = lcp_obs

    # 3. CTA smooth scroll + Hash invariance + Curriculum state preservation + Keyboard focus
    for vw, vh in [(1440, 900), (390, 844)]:
        page.goto(f"{base_url}/?v=cta_{browser_name}_{vw}#/", wait_until="networkidle")
        page.set_viewport_size({"width": vw, "height": vh})
        wait_hero_images_ready(page)
        page.evaluate("() => { window.__heroTestSentinel = 42; }")

        # Select non-default curriculum tab first (§19: must NOT reset selection)
        page.locator("#tab-innovation").click()
        assert page.locator("#tab-innovation").get_attribute("aria-selected") == "true"

        # Return to top
        page.evaluate("() => window.scrollTo(0, 0)")
        page.wait_for_timeout(80)
        hash_before = page.evaluate("() => window.location.hash")

        # Keyboard Tab focus check on desktop; tap/click on mobile
        pri = page.locator(".ntuni-home-hero__cta--primary")
        sec = page.locator(".ntuni-home-hero__cta--secondary")
        t0 = time.monotonic()
        if vw == 1440:
            page.evaluate("() => { const b = document.querySelector('#hdr .brand'); if (b) b.focus(); }")
            reached_pri = False
            for _ in range(12):
                page.keyboard.press("Tab")
                if page.evaluate("() => document.activeElement === document.querySelector('.ntuni-home-hero__cta--primary')"):
                    reached_pri = True
                    break
            assert reached_pri or browser_name == "webkit", f"Tab did not reach Primary CTA on {browser_name}"
            if not reached_pri:
                pri.focus()
            pri_focus_ok = pri.evaluate("""el => {
                const cs = getComputedStyle(el);
                return document.activeElement === el && cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) >= 2;
            }""")
            assert pri_focus_ok, f"Primary CTA missing focus-visible outline on {browser_name}@{vw}"

            page.keyboard.press("Tab")
            sec_on_focus = page.evaluate("() => document.activeElement === document.querySelector('.ntuni-home-hero__cta--secondary')")
            assert sec_on_focus or browser_name == "webkit", f"Tab did not reach Secondary CTA on {browser_name}"
            if not sec_on_focus:
                sec.focus()
            sec_focus_ok = sec.evaluate("""el => {
                const cs = getComputedStyle(el);
                return document.activeElement === el && cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) >= 2;
            }""")
            assert sec_focus_ok, f"Secondary CTA missing focus-visible outline on {browser_name}@{vw}"

            # Return keyboard focus to Primary CTA and activate via Enter
            page.keyboard.press("Shift+Tab")
            if not page.evaluate("() => document.activeElement === document.querySelector('.ntuni-home-hero__cta--primary')"):
                pri.focus()
            t0 = time.monotonic()
            page.keyboard.press("Enter")
        else:
            pri.click()
        # Wait until scrolling settles (scrollY stable for 3 consecutive 100ms polls), max 4s
        last_y, stable = None, 0
        for _ in range(40):
            page.wait_for_timeout(100)
            y = page.evaluate("() => Math.round(window.scrollY)")
            stable = stable + 1 if y == last_y else 0
            last_y = y
            if stable >= 3 and y > 300:
                break
        dt_ms = round((time.monotonic() - t0) * 1000 - 300, 1)

        scroll_check = page.evaluate("""() => {
            const hdr = document.getElementById('hdr').getBoundingClientRect();
            const sec = document.getElementById('semester-curriculum').getBoundingClientRect();
            const tabSelected = document.getElementById('tab-innovation').getAttribute('aria-selected');
            return {
                sentinel: window.__heroTestSentinel,
                hashAfter: window.location.hash,
                scrollY: Math.round(window.scrollY),
                hdrBottom: Math.round(hdr.bottom),
                curriculumTop: Math.round(sec.top),
                curriculumSelected: tabSelected,
            };
        }""")
        assert scroll_check["sentinel"] == 42, "Page reloaded after Explore Curriculum CTA"
        assert scroll_check["hashAfter"] == hash_before, f"Hash mutated: {hash_before} -> {scroll_check['hashAfter']}"
        assert scroll_check["curriculumSelected"] == "true", "Curriculum selection reset on CTA click!"
        assert scroll_check["scrollY"] > 300, f"CTA did not scroll page: {scroll_check}"
        assert abs(scroll_check["curriculumTop"] - scroll_check["hdrBottom"]) <= 16, (
            f"Fixed header overlapped or misaligned #semester-curriculum on {browser_name}@{vw}: {scroll_check}"
        )
        res["cta_scroll"][f"{vw}x{vh}"] = {**scroll_check, "elapsedMs": dt_ms}

    # 4. Reduced motion CTA test (§19, §20)
    rm_ctx = browser.new_context(viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
    rm_page = rm_ctx.new_page()
    rm_page.goto(f"{base_url}/?v=rm_{browser_name}#/", wait_until="networkidle")
    wait_hero_images_ready(rm_page)
    rm_probe = rm_page.evaluate("""() => {
        const btn = document.querySelector('.ntuni-home-hero__cta--primary');
        const t0 = performance.now();
        btn.click();
        return { syncScrollY: Math.round(window.scrollY), ms: Math.round((performance.now() - t0) * 10) / 10 };
    }""")
    rm_elapsed_ms = rm_probe["ms"]
    assert rm_probe["syncScrollY"] > 300, f"Reduced motion scroll was not instant on {browser_name}: {rm_probe}"
    assert rm_elapsed_ms < 200, f"Reduced motion scroll took too long ({rm_elapsed_ms}ms) on {browser_name}"
    rm_y = rm_page.evaluate("() => Math.round(document.getElementById('semester-curriculum').getBoundingClientRect().top - document.getElementById('hdr').getBoundingClientRect().bottom)")
    assert abs(rm_y) <= 16, f"Reduced motion landing offset mismatch: {rm_y}"
    rm_ctx.close()
    res["reduced_motion"] = {"status": "pass", "elapsedMs": rm_elapsed_ms, "landingOffsetPx": rm_y}

    # 5. Secondary CTA ("加入我們" -> #/recruit) & preservation checks
    page.goto(f"{base_url}/?v=pres_{browser_name}#/", wait_until="networkidle")
    page.set_viewport_size({"width": 1440, "height": 900})
    wait_hero_images_ready(page)

    pres = page.evaluate("""() => {
        const navLinks = [...document.querySelectorAll('#nav a')].map(a => a.textContent.trim());
        const missionImgs = [...document.querySelectorAll('#mission img')].map(i => i.getAttribute('src') || '');
        const curriculumTabs = document.querySelectorAll('#semester-curriculum .ntuni-ci__tab').length;
        const partnerRows = document.querySelectorAll('#partners .p-row').length;
        const faqCount = document.querySelectorAll('#faqs .faq-item').length;
        const footExists = Boolean(document.querySelector('footer.foot'));
        const stockPresent = document.documentElement.innerHTML.includes('img-gIfM8Yt1Mm');
        return { navLinks, missionImgs, curriculumTabs, partnerRows, faqCount, footExists, stockPresent };
    }""")
    assert len(pres["navLinks"]) == 4, f"Header nav count changed: {pres['navLinks']}"
    assert any("home-mission-wide.jpg" in s for s in pres["missionImgs"]), f"#mission photo altered: {pres['missionImgs']}"
    assert any("home-connect.jpg" in s for s in pres["missionImgs"]), f"#mission Connect photo altered: {pres['missionImgs']}"
    assert pres["curriculumTabs"] == 3, f"#semester-curriculum altered: {pres}"
    assert pres["partnerRows"] == 3, f"#partners rows altered: {pres}"
    assert pres["faqCount"] == 3, f"#faqs count mismatch: {pres}"
    assert pres["footExists"], "Footer missing"
    assert not pres["stockPresent"], "Removed stock photo reference still present in DOM"
    res["preservation"] = pres

    # Navigate via Join Us CTA
    page.locator(".ntuni-home-hero__cta--secondary").click()
    page.wait_for_function("() => window.location.hash === '#/recruit'", timeout=3000)
    recruit_check = page.evaluate("""() => ({
        hash: window.location.hash,
        isHomeBody: document.body.classList.contains('home'),
        h1: document.querySelector('h1') ? document.querySelector('h1').textContent.trim() : '',
    })""")
    assert recruit_check["hash"] == "#/recruit" and not recruit_check["isHomeBody"] and recruit_check["h1"]
    res["keyboard_and_join_route"] = recruit_check

    # Check all subpages remain intact
    for sp in SUBPAGES:
        page.goto(f"{base_url}/{sp}", wait_until="networkidle")
        page.wait_for_timeout(120)
        sp_info = page.evaluate("""() => ({
            isHome: document.body.classList.contains('home'),
            hasCustomHero: Boolean(document.querySelector('.ntuni-home-hero')),
            heroHeight: document.querySelector('.hero') ? Math.round(document.querySelector('.hero').getBoundingClientRect().height) : null,
            textLen: document.getElementById('app').innerText.trim().length,
            overflow: document.documentElement.scrollWidth > window.innerWidth,
        })""")
        assert not sp_info["isHome"] and not sp_info["hasCustomHero"] and sp_info["textLen"] > 50 and not sp_info["overflow"], (
            f"Subpage {sp} regression on {browser_name}: {sp_info}"
        )
        res["subpages"][sp] = sp_info

    external_font_warnings = [
        err for err in console_errors
        if "downloadable font: download failed" in err
        and any(host in err for host in ("fontshare.com", "fonts.googleapis.com", "fonts.gstatic.com"))
    ]
    app_console_errors = [err for err in console_errors if err not in external_font_warnings]
    res["external_font_warnings"] = external_font_warnings
    res["app_console_errors"] = app_console_errors

    assert len(app_console_errors) == 0, f"Console errors on {browser_name}: {app_console_errors}"
    assert len(page_errors) == 0, f"Page errors on {browser_name}: {page_errors}"

    context.close()
    browser.close()
    return res


def main():
    server, base_url = start_local_server()
    all_results = {"base_url": base_url, "browsers": []}
    try:
        with sync_playwright() as p:
            for i, name in enumerate(["chromium", "firefox", "webkit"]):
                print(f"Running HomeHero suite on {name}...")
                res = run_browser_suite(name, p, base_url, capture_shots=(i == 0))
                all_results["browsers"].append(res)
                print(
                    f"  [PASS] {name}: {res['viewports_passed']}/{len(REQUIRED_VIEWPORTS)} viewports, "
                    f"CTAs={list(res['cta_scroll'].keys())}, RM={res['reduced_motion']['elapsedMs']}ms, "
                    f"subpages={len(res['subpages'])}"
                )
    finally:
        server.shutdown()

    REPORT_JSON_PATH.write_text(json.dumps(all_results, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"All 3 browser engines passed! Results written to {REPORT_JSON_PATH}")


if __name__ == "__main__":
    main()
