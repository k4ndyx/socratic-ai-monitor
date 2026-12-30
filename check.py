
from playwright.sync_api import sync_playwright
from datetime import datetime
from zoneinfo import ZoneInfo

URL = "https://socraticaihocvan.io.vn/"
EXPECTED = "Socratic AI Tutor"

print("Thoi gian:", datetime.now(
    ZoneInfo("Asia/Ho_Chi_Minh")
).strftime("%d/%m/%Y %H:%M:%S"))
print("URL:", URL)

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)

    for attempt in range(1, 4):
        page = browser.new_page()
        try:
            response = page.goto(
                URL,
                wait_until="domcontentloaded",
                timeout=120000
            )
            page.wait_for_timeout(8000)

            status = response.status if response else None
            content = page.locator("body").inner_text()

            print("HTTP:", status)

            if status and status < 400 and EXPECTED in content:
                print("KET LUAN: WEBSITE HOAT DONG")
                break

            print("Lan", attempt, ": Chua xac nhan")
            print("Noi dung:", content[:500])

        except Exception as e:
            print("Lan", attempt, ": LOI")
            print(str(e)[:500])

        finally:
            page.close()

    else:
        print("KET LUAN: KHONG XAC MINH DUOC WEBSITE")

    browser.close()
