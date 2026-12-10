"""Browser smoke checks and genuine screenshots from the local static site."""
from pathlib import Path
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright, expect
import tempfile

root=Path(__file__).resolve().parents[1]
server=ThreadingHTTPServer(("127.0.0.1",0),partial(SimpleHTTPRequestHandler,directory=str(root)))
Thread(target=server.serve_forever,daemon=True).start()
base=f"http://127.0.0.1:{server.server_port}"
out=root/"screenshots"
out.mkdir(exist_ok=True)
try:
    with sync_playwright() as p:
        browser=p.chromium.launch(headless=True)
        page=browser.new_page(viewport={"width":1440,"height":960})
        errors=[]
        page.on("pageerror",lambda e: errors.append(str(e)))
        page.goto(base+"/index.html")
        expect(page.locator("h1")).to_contain_text("Laura Mora")
        assert page.locator("#personal").evaluate("el=>el.offsetTop") < page.locator("#proyectos").evaluate("el=>el.offsetTop")
        expect(page.locator("#experiencia")).to_contain_text("n8n")
        for img in page.locator(".story-photo img").all():
            img.scroll_into_view_if_needed()
            expect(img).to_have_js_property("complete",True)
            assert img.evaluate("el=>el.naturalWidth")>=700
        page.locator(".story-photo .photo-frame").first.click()
        expect(page.locator("#photo-viewer")).to_be_visible()
        expect(page.locator("#viewer-image")).to_have_js_property("complete",True)
        page.locator("#photo-viewer [data-close]").click()
        expect(page.locator("#photo-viewer")).not_to_be_visible()
        page.locator(".story-photo .photo-frame").first.click()
        page.keyboard.press("Escape")
        expect(page.locator("#photo-viewer")).not_to_be_visible()
        page.locator("#smartticket a[href^='demos/']").click()
        expect(page.locator("#project-viewer")).to_be_visible()
        assert page.locator("#project-viewer").evaluate("el=>el.getBoundingClientRect().width >= innerWidth-2 && el.getBoundingClientRect().height >= innerHeight-2")
        f=page.frame_locator("#viewer-frame")
        f.locator("#st-example").select_option("security")
        f.locator("#st-form button").click()
        expect(f.locator("#st-list")).to_contain_text("Correo de phishing")
        expect(f.locator("#st-high")).to_have_text("2")
        page.locator("#project-viewer [data-close]").click()
        expect(page.locator("#project-viewer")).not_to_be_visible()
        page.locator("#runtrack a[href^='demos/']").click()
        f=page.frame_locator("#viewer-frame")
        f.locator("#date").fill("2026-12-09")
        f.locator("#km").fill("5")
        f.locator("#minutes").fill("30")
        f.locator("#form button").click()
        expect(f.locator("#runs")).to_contain_text("2026-12-09")
        page.locator("#project-viewer [data-close]").click()
        page.locator("#datainsight a[href^='demos/']").click()
        f=page.frame_locator("#viewer-frame")
        f.locator("#region").select_option("Centro")
        expect(f.locator("#rows")).to_contain_text("Centro")
        assert "Norte" not in f.locator("#rows").inner_text()
        page.locator("#project-viewer [data-close]").click()
        page.locator("#flowagent a[href^='demos/']").click()
        f=page.frame_locator("#viewer-frame")
        f.locator("#sample").select_option("1")
        f.locator("#request-form button").click()
        expect(f.locator("#requests")).to_contain_text("Pendiente de aprobación")
        f.get_by_role("button",name="Aprobar",exact=True).click()
        expect(f.locator("#requests")).to_contain_text("Borrador generado")
        page.locator("#project-viewer [data-close]").click()
        before=page.locator("body").evaluate("el=>getComputedStyle(el).backgroundColor")
        hero_before=page.locator(".hero").evaluate("el=>getComputedStyle(el).backgroundColor")
        page.locator("#theme-toggle").click()
        after=page.locator("body").evaluate("el=>getComputedStyle(el).backgroundColor")
        hero_after=page.locator(".hero").evaluate("el=>getComputedStyle(el).backgroundColor")
        assert before != after, "Page body must switch theme"
        assert hero_before == hero_after, "Navy hero must retain its visual identity"
        assert page.locator("html").get_attribute("data-theme") in ["dark","light"]
        page.locator(".lang-control").click()
        expect(page.locator("html")).to_have_attribute("lang","en")
        expect(page.locator("#personal h2")).to_have_text("About me")
        page.locator(".lang-control").click()
        page.evaluate("document.documentElement.dataset.theme='light';localStorage.setItem('portfolio-theme','light')")
        page.reload()
        page.locator("#smartticket").scroll_into_view_if_needed()
        page.screenshot(path=str(out/"portfolio-projects.png"))
        page.locator("#hitos").scroll_into_view_if_needed()
        page.screenshot(path=str(out/"portfolio-experiences.png"))
        for project in ("smart-ticket","runtrack","data-insight","flow-agent"):
            page.goto(base+"/demos/"+project+"/index.html")
            expect(page.locator("#return-bar a")).to_be_visible()
            page.screenshot(path=str(out/(project+".png")),full_page=True)
            page.locator("#return-bar a").click()
            expect(page.locator("#proyectos")).to_be_visible()
        assert page.request.get(base+"/assets/Laura_Mora_Alonso_CV.pdf").ok
        mobile=browser.new_page(viewport={"width":390,"height":844},is_mobile=True,has_touch=True)
        mobile.goto(base+"/index.html")
        mobile.locator("#personal").scroll_into_view_if_needed()
        assert mobile.evaluate("document.documentElement.scrollWidth <= window.innerWidth+2")
        mobile.screenshot(path=str(out/"mobile.png"))
        assert not errors, errors
        browser.close()
    print("Photo viewer, project dialogs, direct return links, demos, language, PDF and mobile layout passed.")
finally:
    server.shutdown()
