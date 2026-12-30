
from playwright.sync_api import sync_playwright
from datetime import datetime
from zoneinfo import ZoneInfo

URL = "https://socraticaihocvan.io.vn/"
TIMEOUT = 120000

print("Thoi gian:", datetime.now(
    ZoneInfo("Asia/Ho_Chi_Minh")
).strftime("%d/%m/%Y %H:%M:%S"))

print("URL kiem tra:", URL)

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)

    for attempt in range(1, 4):
        page = browser.new_page()

        try:
            response = page.goto(
                URL,
                wait_until="domcontentloaded",
                timeout=TIMEOUT
            )

            page.wait_for_timeout(20000)

            status = response.status if response else None
            final_url = page.url
            title = page.title()
            content = page.locator("body").inner_text(
                timeout=30000
            ).strip()

            print("\nLAN KIEM TRA:", attempt)
            print("HTTP:", status)
            print("URL CUOI:", final_url)
            print("TITLE:", title)
            print("DO DAI NOI DUNG:", len(content))
            print("NOI DUNG:", content[:1000])

            if status and status >= 400:
                print("KET LUAN: LOI HTTP")
                continue

            if len(content) < 100:
                print("KET LUAN: TRANG CHUA TAI DU NOI DUNG")
                continue

            lower_content = content.lower()

            if (
                "socratic" in lower_content
                or "tutor" in lower_content
                or "trò chuyện" in lower_content
                or "chat" in lower_content
            ):
                print("KET LUAN: WEBSITE VA GIAO DIEN DA TAI")
                break

            print("KET LUAN: WEBSITE CO PHAN HOI NHUNG CHUA NHAN DIEN GIAO DIEN")

        except Exception as e:
            print("LAN", attempt, "LOI:")
            print(str(e)[:1000])

        finally:
            page.close()

    browser.close()
