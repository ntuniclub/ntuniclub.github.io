#!/usr/bin/env python3
"""
Automated Playwright acceptance test suite for NTUNI InteractiveCurriculumIndex.
Covers:
  - Spec §2 content integrity & no-JS static parity
  - Spec §17.1 19 viewport widths x 3 topics x 3 engines (Chromium, Firefox, WebKit)
  - Spec §6 container query behavior inside wide viewports (390/600/759/760/900/999/1000)
  - Spec §9-§10 interactions (default, click, no-op, hover, rapid switch, resize, no-scroll, reduced motion)
  - Spec §13-§14 image failure fallback, no-JS fallback, WAI-ARIA Manual Activation Tabs, focus ring, WCAG AA contrast
  - Spec §18 visual verification screenshots
"""

import functools
import http.server
import json
import mimetypes
import os
import re
import socketserver
import threading
from pathlib import Path
from playwright.sync_api import sync_playwright

REPO_ROOT = Path(__file__).resolve().parents[2]
SCREENSHOT_DIR = Path(
    os.environ.get(
        "NTUNI_SCREENSHOT_DIR",
        "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/671a0b3f-70e8-4990-9326-01d162bf83b7/curriculum_screenshots",
    )
)
REPORT_JSON_PATH = Path("/tmp/ntuni_curriculum_test_results.json")

EXPECTED_TITLE = "學期課程"
EXPECTED_SUBTITLE = "2027 春季課程規劃"
EXPECTED_GROUPS = [
    {
        "id": "experience",
        "title": "企業參訪、業師指導與創業實戰",
        "courses": [
            "社會企業實地參訪",
            "業師專題指導｜創業競賽技巧",
            "一日社會創新創業戰鬥營",
        ],
    },
    {
        "id": "innovation",
        "title": "社會創新、設計思考與跨校交流",
        "courses": [
            "社會創新創業入門",
            "社會企業專題演講",
            "設計思考工作坊｜找痛點與發想",
            "跨校社團創業發想交流日",
        ],
    },
    {
        "id": "skills",
        "title": "AI、簡報與品牌行銷",
        "courses": [
            "AI 融入創業實戰教學",
            "迎新活動｜創意故事力",
            "簡報與說故事技巧",
            "社群行銷與個人品牌",
        ],
    },
]

VIEWPORT_WIDTHS = [
    320, 360, 375, 390, 414, 430, 480, 600,
    759, 760, 768, 820, 999, 1000, 1024, 1280, 1440, 1920, 2560,
]

CONTAINER_WIDTHS = [390, 479, 480, 600, 759, 760, 900, 999, 1000]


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


def parse_rgb(css_color: str):
    m = re.match(r"rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)", css_color or "")
    if not m:
        raise ValueError(f"Unparseable color: {css_color}")
    return (float(m.group(1)), float(m.group(2)), float(m.group(3)))


def rel_lum(rgb):
    vals = []
    for c in rgb:
        s = c / 255.0
        vals.append(s / 12.92 if s <= 0.03928 else ((s + 0.055) / 1.055) ** 2.4)
    return 0.2126 * vals[0] + 0.7152 * vals[1] + 0.0722 * vals[2]


def contrast_ratio(c1_css, c2_css):
    l1 = rel_lum(parse_rgb(c1_css))
    l2 = rel_lum(parse_rgb(c2_css))
    hi, lo = max(l1, l2), min(l1, l2)
    return (hi + 0.05) / (lo + 0.05)


def wait_section_ready(page):
    page.wait_for_selector("#semester-curriculum.ntuni-ci--enhanced", state="visible", timeout=10000)
    page.locator("#semester-curriculum").scroll_into_view_if_needed()
    page.wait_for_timeout(120)


def check_layout_state(page, width: int, group_id: str, results: dict):
    sec = page.locator("#semester-curriculum")
    metrics = page.evaluate(
        """(gid) => {
            const sec = document.getElementById('semester-curriculum');
            const heading = document.getElementById('curriculum-heading');
            const inner = sec.querySelector('.ntuni-ci__inner');
            const index = sec.querySelector('.ntuni-ci__index');
            const tabs = [...sec.querySelectorAll('.ntuni-ci__tab')];
            const panels = [...sec.querySelectorAll('.ntuni-ci__panel')];
            const activePanel = sec.querySelector(`#panel-${gid}`);
            const media = activePanel.querySelector('.ntuni-ci__media');
            const img = activePanel.querySelector('.ntuni-ci__img');
            const list = activePanel.querySelector('.ntuni-ci__course-list');
            const items = [...activePanel.querySelectorAll('.ntuni-ci__course-item')];
            const segs = [...sec.querySelectorAll('.ntuni-ci__seg')];

            const secRect = sec.getBoundingClientRect();
            const headRect = heading.getBoundingClientRect();
            const indexRect = index.getBoundingClientRect();
            const panelRect = activePanel.getBoundingClientRect();
            const mediaRect = media.getBoundingClientRect();
            const listRect = list.getBoundingClientRect();

            const segRectsOk = segs.every(s => s.getClientRects().length === 1);
            const tabBoxes = tabs.map(t => {
                const r = t.getBoundingClientRect();
                const lbl = t.querySelector('.ntuni-ci__tab-label');
                const cs = getComputedStyle(lbl);
                return {
                    id: t.dataset.groupId,
                    x: r.x, y: r.y, w: r.width, h: r.height, bottom: r.bottom, right: r.right,
                    selected: t.getAttribute('aria-selected'),
                    labelScrollW: lbl.scrollWidth,
                    labelClientW: lbl.clientWidth,
                    textOverflow: cs.textOverflow,
                    fontSize: parseFloat(cs.fontSize),
                };
            });

            return {
                docOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
                secOverflow: sec.scrollWidth - sec.clientWidth,
                containerWidth: secRect.width,
                headingText: heading.textContent.trim(),
                subtitleText: document.querySelector('.ntuni-ci__subtitle').textContent.trim(),
                headingFontSize: parseFloat(getComputedStyle(heading).fontSize),
                headingTopToThirdTabBottom: tabs[2].getBoundingClientRect().bottom - headRect.top,
                indexRect: { x: indexRect.x, y: indexRect.y, right: indexRect.right, bottom: indexRect.bottom, w: indexRect.width, h: indexRect.height },
                panelRect: { x: panelRect.x, y: panelRect.y, right: panelRect.right, bottom: panelRect.bottom, w: panelRect.width, h: panelRect.height },
                mediaRect: { w: mediaRect.width, h: mediaRect.height, bottom: mediaRect.bottom },
                listRect: { top: listRect.top, w: listRect.width, h: listRect.height },
                visiblePanelCount: panels.filter(p => !p.hasAttribute('hidden')).length,
                activePanelHidden: activePanel.hasAttribute('hidden'),
                courseTexts: items.map(i => i.querySelector('.ntuni-ci__course-name').textContent.trim()),
                imgComplete: img ? img.complete : false,
                imgNaturalW: img ? img.naturalWidth : 0,
                imgNaturalH: img ? img.naturalHeight : 0,
                imgSrc: img ? (img.currentSrc || img.getAttribute('src')) : '',
                segRectsOk,
                badSegs: segs.filter(s => s.getClientRects().length !== 1).map(s => s.textContent),
                tabBoxes,
            };
        }""",
        group_id,
    )

    assert metrics["docOverflow"] <= 0, f"Viewport {width}px horizontal doc overflow: {metrics['docOverflow']}"
    assert metrics["secOverflow"] <= 0, f"Viewport {width}px section overflow: {metrics['secOverflow']}"
    assert metrics["headingText"] == EXPECTED_TITLE, f"Unexpected heading: {metrics['headingText']}"
    assert metrics["subtitleText"] == EXPECTED_SUBTITLE, f"Unexpected subtitle: {metrics['subtitleText']}"
    assert metrics["visiblePanelCount"] == 1, f"Expected 1 visible panel, got {metrics['visiblePanelCount']}"
    assert not metrics["activePanelHidden"], f"Active panel {group_id} is hidden"

    expected_group = next(g for g in EXPECTED_GROUPS if g["id"] == group_id)
    assert metrics["courseTexts"] == expected_group["courses"], f"Course mismatch for {group_id}: {metrics['courseTexts']}"
    assert metrics["imgComplete"] and metrics["imgNaturalW"] > 0, f"Image failed to load for {group_id}: {metrics['imgSrc']}"
    assert f"{group_id}-" in metrics["imgSrc"], f"Image {metrics['imgSrc']} does not match {group_id}"

    aspect = metrics["mediaRect"]["w"] / max(metrics["mediaRect"]["h"], 1)
    assert abs(aspect - (16 / 9)) < 0.06, f"Photo aspect ratio drift at {width}px: {aspect}"

    assert metrics["segRectsOk"], f"Semantic wrap split at {width}px: {metrics['badSegs']}"

    tabs = metrics["tabBoxes"]
    assert len(tabs) == 3
    for idx, t in enumerate(tabs):
        assert t["w"] >= 44 and t["h"] >= 44, f"Tap target too small at {width}px: {t}"
        assert t["textOverflow"] != "ellipsis"
        assert t["labelScrollW"] <= t["labelClientW"] + 1, f"Tab label clipped at {width}px: {t}"
        expected_sel = "true" if t["id"] == group_id else "false"
        assert t["selected"] == expected_sel, f"Tab {t['id']} selected={t['selected']} expected={expected_sel}"
        if idx > 0:
            assert tabs[idx - 1]["bottom"] <= t["y"] + 1, f"Tabs overlap vertically at {width}px"

    assert metrics["mediaRect"]["bottom"] <= metrics["listRect"]["top"] + 1, f"Photo overlaps course list at {width}px"

    if metrics["containerWidth"] >= 760:
        assert metrics["panelRect"]["x"] >= metrics["indexRect"]["right"] - 1, f"Two-col layout expected >=760px ({width}px)"
        assert abs(metrics["indexRect"]["y"] - metrics["panelRect"]["y"]) < 2, f"Tops should align >=760px ({width}px)"
    else:
        assert metrics["panelRect"]["y"] >= metrics["indexRect"]["bottom"] - 1, f"Stacked layout expected <760px ({width}px)"

    if width == 390 and group_id == "experience":
        h_390 = metrics["headingTopToThirdTabBottom"]
        results["heading_to_tab3_at_390"] = round(h_390, 2)
        assert h_390 <= 353, f"390px heading->3rd tab bottom height {h_390:.2f}px exceeds 353px!"


def run_browser_suite(browser_name: str, playwright, base_url: str, capture_shots: bool):
    browser = getattr(playwright, browser_name).launch(headless=True)
    context = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
    page = context.new_page()
    console_errors = []
    page_errors = []
    page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda err: page_errors.append(str(err)))

    results = {"browser": browser_name, "viewports_checked": 0, "states_checked": 0}
    url = f"{base_url}/?v=pwtest1#/"
    page.goto(url, wait_until="networkidle")
    wait_section_ready(page)

    # 1. Verify exact initial default state & content integrity
    initial_active = page.evaluate("""() => {
        const activeTabs = [...document.querySelectorAll('.ntuni-ci__tab[aria-selected="true"]')];
        return activeTabs.map(t => t.dataset.groupId);
    }""")
    assert initial_active == ["experience"], f"Expected default experience, got {initial_active}"

    # 2. Verify hover on inactive tab does NOT activate or switch panel (desktop 1440x900)
    hover_before_bg = page.locator("#tab-innovation").evaluate("el => getComputedStyle(el).backgroundColor")
    page.locator("#tab-innovation").hover()
    page.wait_for_timeout(350)
    hover_after_bg = page.locator("#tab-innovation").evaluate("el => getComputedStyle(el).backgroundColor")
    assert hover_before_bg != hover_after_bg, f"Expected hover background change on desktop: {hover_before_bg} vs {hover_after_bg}"
    assert page.locator("#tab-experience").get_attribute("aria-selected") == "true", "Hover must not activate tab!"
    assert not page.locator("#panel-experience").is_hidden(), "Hover must not switch panel!"
    page.mouse.move(10, 10)
    page.wait_for_timeout(350)

    # 3. Verify WCAG 2.2 AA contrast from computed colors
    contrast_data = page.evaluate("""() => {
        const sec = document.getElementById('semester-curriculum');
        const heading = document.getElementById('curriculum-heading');
        const tabActive = document.getElementById('tab-experience');
        const tabInactive = document.getElementById('tab-innovation');
        const panel = document.getElementById('panel-experience');
        const courseText = panel.querySelector('.ntuni-ci__course-name');
        return {
            secBg: getComputedStyle(sec).backgroundColor,
            headingColor: getComputedStyle(heading).color,
            tabInactiveBg: getComputedStyle(tabInactive).backgroundColor,
            tabInactiveText: getComputedStyle(tabInactive).color,
            tabInactiveIcon: getComputedStyle(tabInactive.querySelector('.ntuni-ci__tab-icon')).color,
            tabInactiveArrow: getComputedStyle(tabInactive.querySelector('.ntuni-ci__tab-chevron')).color,
            tabActiveBg: getComputedStyle(tabActive).backgroundColor,
            tabActiveText: getComputedStyle(tabActive).color,
            tabActiveIcon: getComputedStyle(tabActive.querySelector('.ntuni-ci__tab-icon')).color,
            tabActiveArrow: getComputedStyle(tabActive.querySelector('.ntuni-ci__tab-chevron')).color,
            panelBg: getComputedStyle(panel).backgroundColor,
            courseTextColor: getComputedStyle(courseText).color,
        };
    }""")
    c_heading = contrast_ratio(contrast_data["headingColor"], contrast_data["secBg"])
    c_def_text = contrast_ratio(contrast_data["tabInactiveText"], contrast_data["tabInactiveBg"])
    c_def_icon = contrast_ratio(contrast_data["tabInactiveIcon"], contrast_data["tabInactiveBg"])
    c_def_arrow = contrast_ratio(contrast_data["tabInactiveArrow"], contrast_data["tabInactiveBg"])
    c_act_text = contrast_ratio(contrast_data["tabActiveText"], contrast_data["tabActiveBg"])
    c_act_icon = contrast_ratio(contrast_data["tabActiveIcon"], contrast_data["tabActiveBg"])
    c_act_arrow = contrast_ratio(contrast_data["tabActiveArrow"], contrast_data["tabActiveBg"])
    c_course = contrast_ratio(contrast_data["courseTextColor"], contrast_data["panelBg"])

    assert c_heading >= 4.5, f"Heading contrast {c_heading:.2f}"
    assert c_def_text >= 4.5, f"Inactive tab text contrast {c_def_text:.2f}"
    assert c_def_icon >= 3.0, f"Inactive tab icon contrast {c_def_icon:.2f}"
    assert c_def_arrow >= 3.0, f"Inactive chevron contrast {c_def_arrow:.2f}"
    assert c_act_text >= 4.5, f"Active tab text contrast {c_act_text:.2f}"
    assert c_act_icon >= 3.0, f"Active tab icon contrast {c_act_icon:.2f}"
    assert c_act_arrow >= 3.0, f"Active chevron contrast {c_act_arrow:.2f}"
    assert c_course >= 4.5, f"Course name contrast {c_course:.2f}"
    results["contrast"] = {
        "heading_on_bg": round(c_heading, 2),
        "default_tab_text": round(c_def_text, 2),
        "default_tab_icon": round(c_def_icon, 2),
        "default_tab_arrow": round(c_def_arrow, 2),
        "active_tab_text": round(c_act_text, 2),
        "active_tab_icon": round(c_act_icon, 2),
        "active_tab_arrow": round(c_act_arrow, 2),
        "course_text_on_panel": round(c_course, 2),
    }

    # 4. Verify Container Queries inside a 1440px viewport (narrow wrapper test §17.1)
    container_checks = {}
    for cw in CONTAINER_WIDTHS:
        page.evaluate("""(cw) => {
            const sec = document.getElementById('semester-curriculum');
            sec.style.width = cw + 'px';
            sec.style.marginInline = 'auto';
        }""", cw)
        page.wait_for_timeout(40)
        cm = page.evaluate("""() => {
            const sec = document.getElementById('semester-curriculum');
            const heading = document.getElementById('curriculum-heading');
            const tab = document.getElementById('tab-experience');
            const idx = sec.querySelector('.ntuni-ci__index').getBoundingClientRect();
            const pan = sec.querySelector('#panel-experience').getBoundingClientRect();
            return {
                hSize: parseFloat(getComputedStyle(heading).fontSize),
                tSize: parseFloat(getComputedStyle(tab.querySelector('.ntuni-ci__tab-label')).fontSize),
                twoCol: pan.x >= idx.right - 1,
                stacked: pan.y >= idx.bottom - 1,
            };
        }""")
        if cw >= 1000:
            assert cm["twoCol"] and cm["hSize"] == 40 and cm["tSize"] == 23, f"Container {cw}px mismatch: {cm}"
        elif cw >= 760:
            assert cm["twoCol"] and cm["hSize"] == 34 and cm["tSize"] == 21, f"Container {cw}px mismatch: {cm}"
        else:
            assert cm["stacked"] and cm["hSize"] == 28 and cm["tSize"] == 18, f"Container {cw}px mismatch: {cm}"
        container_checks[str(cw)] = cm
    page.evaluate("""() => {
        const sec = document.getElementById('semester-curriculum');
        sec.style.width = '';
        sec.style.marginInline = '';
    }""")
    results["container_checks"] = container_checks

    # 5. Verify Keyboard Navigation & Focus Ring (Manual Activation Tabs §14)
    page.locator("#tab-experience").focus()
    focus_styles = page.locator("#tab-experience").evaluate("""el => {
        const cs = getComputedStyle(el);
        const idxCs = getComputedStyle(el.closest('.ntuni-ci__index'));
        return {
            outlineStyle: cs.outlineStyle,
            outlineWidth: parseFloat(cs.outlineWidth),
            outlineOffset: parseFloat(cs.outlineOffset),
            parentOverflow: idxCs.overflow,
        };
    }""")
    assert focus_styles["outlineStyle"] != "none" and focus_styles["outlineWidth"] >= 2.0, f"Weak focus outline: {focus_styles}"
    assert abs(focus_styles["outlineOffset"] - 3.0) < 0.1, f"Focus outline offset expected 3px: {focus_styles}"
    assert focus_styles["parentOverflow"] == "visible", f"Focus ring could clip: {focus_styles}"

    page.keyboard.press("ArrowDown")
    assert page.evaluate("document.activeElement.id") == "tab-innovation"
    assert page.locator("#tab-experience").get_attribute("aria-selected") == "true", "ArrowDown must NOT activate tab"
    page.keyboard.press("ArrowUp")
    assert page.evaluate("document.activeElement.id") == "tab-experience"
    page.keyboard.press("End")
    assert page.evaluate("document.activeElement.id") == "tab-skills"
    page.keyboard.press("Home")
    assert page.evaluate("document.activeElement.id") == "tab-experience"
    page.keyboard.press("ArrowDown")
    page.keyboard.press("Enter")
    assert page.locator("#tab-innovation").get_attribute("aria-selected") == "true"
    assert not page.locator("#panel-innovation").is_hidden()

    page.keyboard.press("ArrowDown")
    page.keyboard.press("Space")
    assert page.locator("#tab-skills").get_attribute("aria-selected") == "true"
    assert not page.locator("#panel-skills").is_hidden()

    page.keyboard.press("Tab")
    assert page.evaluate("document.activeElement.id") == "panel-skills", "Tab from tablist must focus active tabpanel"
    page.keyboard.press("Shift+Tab")
    assert page.evaluate("document.activeElement.id") == "tab-skills", "Shift+Tab must return focus to active tab"
    page.keyboard.press("Escape")
    assert page.locator("#tab-skills").get_attribute("aria-selected") == "true", "Escape must not close/deactivate"

    # 6. Repeated click on active tab is no-op + no auto-scroll on click
    y_before = page.evaluate("window.scrollY")
    page.locator("#tab-skills").click()
    assert page.locator("#tab-skills").get_attribute("aria-selected") == "true"
    assert page.evaluate("window.scrollY") == y_before, "Clicking active tab must not scroll"

    # 7. Rapid switching & no race condition
    page.evaluate("""() => {
        document.getElementById('tab-innovation').click();
        document.getElementById('tab-experience').click();
        document.getElementById('tab-innovation').click();
        document.getElementById('tab-skills').click();
    }""")
    page.wait_for_timeout(260)
    assert page.locator("#tab-skills").get_attribute("aria-selected") == "true"
    assert not page.locator("#panel-skills").is_hidden()
    assert page.locator("#panel-skills .ntuni-ci__img").evaluate("im => (im.currentSrc || im.src).includes('skills-')")

    # 8. Viewport resize preserves selection & focus (§9.7)
    page.locator("#tab-skills").focus()
    page.set_viewport_size({"width": 390, "height": 844})
    page.wait_for_timeout(80)
    assert page.locator("#tab-skills").get_attribute("aria-selected") == "true"
    assert page.evaluate("document.activeElement.id") == "tab-skills", "Resize lost focus"
    page.set_viewport_size({"width": 1024, "height": 900})
    page.wait_for_timeout(80)
    assert page.locator("#tab-skills").get_attribute("aria-selected") == "true"

    # Reset back to experience cleanly before exhaustive 19-viewport x 3-topic matrix
    page.locator("#tab-experience").click()
    page.wait_for_timeout(200)

    # 9. Full 19 viewport widths x 3 topics matrix + capture required Chromium screenshots
    for vw in VIEWPORT_WIDTHS:
        vh = 844 if vw < 760 else 900
        page.set_viewport_size({"width": vw, "height": vh})
        page.wait_for_timeout(50)
        page.locator("#semester-curriculum").evaluate("el => el.scrollIntoView({ behavior: 'instant', block: 'start' })")
        page.wait_for_timeout(40)
        results["viewports_checked"] += 1

        for grp in EXPECTED_GROUPS:
            gid = grp["id"]
            scroll_before = page.evaluate("window.scrollY")
            page.locator(f"#tab-{gid}").click()
            page.wait_for_timeout(260)
            scroll_after = page.evaluate("window.scrollY")
            assert abs(scroll_after - scroll_before) < 2, f"Auto-scrolled on click at {vw}px ({gid})"

            check_layout_state(page, vw, gid, results)
            results["states_checked"] += 1

            if capture_shots:
                shot_map = {
                    (1440, "experience"): "desktop_1440_experience.png",
                    (1440, "innovation"): "desktop_1440_innovation.png",
                    (1440, "skills"): "desktop_1440_skills.png",
                    (768, "experience"): "tablet_768_experience.png",
                    (390, "experience"): "mobile_390_experience.png",
                    (390, "innovation"): "mobile_390_innovation.png",
                    (390, "skills"): "mobile_390_skills.png",
                    (320, "experience"): "small_mobile_320_experience.png",
                }
                fname = shot_map.get((vw, gid))
                if fname:
                    SCREENSHOT_DIR.mkdir(parents=True, exist_ok=True)
                    shot_h = max(vh, 1100)
                    if shot_h != vh:
                        page.set_viewport_size({"width": vw, "height": shot_h})
                        page.wait_for_timeout(40)
                    page.locator("#semester-curriculum").evaluate("el => el.scrollIntoView({ behavior: 'instant', block: 'start' })")
                    page.wait_for_timeout(120)
                    page.locator("#semester-curriculum").screenshot(path=str(SCREENSHOT_DIR / fname))
                    if shot_h != vh:
                        page.set_viewport_size({"width": vw, "height": vh})
                        page.wait_for_timeout(40)

        # Return to experience at end of each viewport so next viewport starts from default
        page.locator("#tab-experience").click()
        page.wait_for_timeout(80)

    # 10. Reduced motion test (§10.4)
    rm_ctx = browser.new_context(viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
    rm_page = rm_ctx.new_page()
    rm_page.goto(url, wait_until="networkidle")
    wait_section_ready(rm_page)
    dur = rm_page.locator("#tab-innovation").evaluate("el => getComputedStyle(el).transitionDuration")
    assert dur in ("0s", "0ms"), f"Reduced motion did not disable transition: {dur}"
    rm_page.locator("#tab-innovation").click()
    assert rm_page.locator("#tab-innovation").get_attribute("aria-selected") == "true"
    rm_ctx.close()
    results["reduced_motion"] = "pass"

    # 11. No-JS fallback test (§14.6)
    nojs_ctx = browser.new_context(viewport={"width": 1280, "height": 900}, java_script_enabled=False)
    nojs_page = nojs_ctx.new_page()
    nojs_page.goto(f"{base_url}/?v=nojs1", wait_until="load")
    nojs_data = nojs_page.evaluate("""() => {
        const sec = document.getElementById('semester-curriculum');
        const panels = [...sec.querySelectorAll('.ntuni-ci__panel')];
        const titles = [...sec.querySelectorAll('.ntuni-ci__fallback-title')];
        const courses = [...sec.querySelectorAll('.ntuni-ci__course-name')];
        return {
            enhanced: sec.classList.contains('ntuni-ci--enhanced'),
            indexHidden: getComputedStyle(sec.querySelector('.ntuni-ci__index')).display === 'none',
            visiblePanels: panels.filter(p => !p.hasAttribute('hidden') && getComputedStyle(p).display !== 'none').length,
            visibleTitles: titles.filter(t => getComputedStyle(t).display !== 'none').map(t => t.textContent.trim()),
            courseCount: courses.filter(c => getComputedStyle(c).display !== 'none').length,
        };
    }""")
    assert not nojs_data["enhanced"]
    assert nojs_data["indexHidden"]
    assert nojs_data["visiblePanels"] == 3
    assert nojs_data["visibleTitles"] == [g["title"] for g in EXPECTED_GROUPS]
    assert nojs_data["courseCount"] == 11
    nojs_ctx.close()
    results["no_js_fallback"] = "pass"

    # 12. Image failure fallback test (§13.4)
    err_ctx = browser.new_context(viewport={"width": 1440, "height": 900})
    err_page = err_ctx.new_page()
    err_page.route("**/assets/curriculum/**", lambda route: route.abort())
    err_page.goto(f"{base_url}/?v=imgerr1#/", wait_until="domcontentloaded")
    wait_section_ready(err_page)
    err_page.wait_for_timeout(300)
    fallback_data = err_page.evaluate("""() => {
        const panel = document.getElementById('panel-experience');
        const media = panel.querySelector('.ntuni-ci__media');
        const svg = panel.querySelector('.ntuni-ci__media-fallback svg');
        const pic = panel.querySelector('.ntuni-ci__picture');
        const mr = media.getBoundingClientRect();
        const courses = [...panel.querySelectorAll('.ntuni-ci__course-name')].map(c => c.textContent.trim());
        return {
            hasFallbackClass: media.classList.contains('is-fallback'),
            pictureHidden: getComputedStyle(pic).display === 'none',
            svgVisible: svg ? getComputedStyle(svg).display !== 'none' && svg.getBoundingClientRect().width > 0 : false,
            ratio: mr.width / mr.height,
            courses,
        };
    }""")
    assert fallback_data["hasFallbackClass"], "Image error should trigger .is-fallback"
    assert fallback_data["pictureHidden"], "Broken picture should be hidden"
    assert fallback_data["svgVisible"], "Fallback SVG icon should show"
    assert abs(fallback_data["ratio"] - 16 / 9) < 0.05
    assert fallback_data["courses"] == EXPECTED_GROUPS[0]["courses"]
    err_ctx.close()
    results["image_failure_fallback"] = "pass"

    assert len(console_errors) == 0, f"Console errors on {browser_name}: {console_errors}"
    assert len(page_errors) == 0, f"Page errors on {browser_name}: {page_errors}"

    context.close()
    browser.close()
    return results


def main():
    server, base_url = start_local_server()
    all_results = {"base_url": base_url, "browsers": []}
    try:
        with sync_playwright() as p:
            for i, name in enumerate(["chromium", "firefox", "webkit"]):
                print(f"Running suite on {name}...")
                res = run_browser_suite(name, p, base_url, capture_shots=(i == 0))
                all_results["browsers"].append(res)
                print(
                    f"  [PASS] {name}: {res['viewports_checked']} viewports x 3 topics "
                    f"({res['states_checked']} states), 390px h={res.get('heading_to_tab3_at_390')}px, "
                    f"contrast={res['contrast']}"
                )
    finally:
        server.shutdown()

    REPORT_JSON_PATH.write_text(json.dumps(all_results, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"All 3 browser engines passed! Detailed JSON saved to {REPORT_JSON_PATH}")


if __name__ == "__main__":
    main()
