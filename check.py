
from playwright.sync_api import sync_playwright
from datetime import datetime
from zoneinfo import ZoneInfo

URL = "https://socraticaihocvan.io.vn/"
KEYWORDS = ["Socratic AI Tutor", "Gia sư gợi mở", "Trò chuyện"]

print("Thoi gian:", datetime.now(
    ZoneInfo("Asia/Ho_Chi_Minh")
).strftime("%d/%m/%Y %H:%M:%S"))

print("URL:", URL)

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    success = False

    for attempt in range(1, 3):
        page = browser.new_page()

        try:
            response = page.goto(
                URL,
                wait_until="domcontentloaded",
                timeout=60000
            )

            print("\nLAN:", attempt)
            print("HTTP:", response.status if response else None)
            print("TITLE:", page.title())

            for second in range(20):
                for frame in page.frames:
                    try:
                        text = frame.locator("body").inner_text(
                            timeout=2000
                        )

                        if all(k in text for k in KEYWORDS):
                            print("FRAME:", frame.url)
                            print("NOI DUNG:", text[:500])
                            print("KET LUAN: WEBSITE HOAT DONG")
                            success = True
                            break

                    except Exception:
                        pass

                if success:
                    break

                page.wait_for_timeout(1000)

            if success:
                break

            print("CHUA NHAN DIEN DUOC GIAO DIEN")

        except Exception as e:
            print("LOI:", str(e)[:500])

        finally:
            page.close()

    if not success:
        print("KET LUAN: KHONG XAC MINH DUOC WEBSITE")

    browser.close()
