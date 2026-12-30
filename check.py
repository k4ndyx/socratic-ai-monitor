
from playwright.sync_api import sync_playwright
from datetime import datetime
from zoneinfo import ZoneInfo

URL = "https://socraticaihocvan.io.vn/"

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

            page.wait_for_timeout(15000)

            status = response.status if response else None
            title = page.title()
            final_url = page.url

            print("\nLAN:", attempt)
            print("HTTP:", status)
            print("URL CUOI:", final_url)
            print("TITLE:", title)

            frames = page.frames
            print("SO FRAME:", len(frames))

            all_text = ""

            for i, frame in enumerate(frames):
                try:
                    text = frame.locator("body").inner_text(
                        timeout=15000
                    ).strip()

                    print("FRAME", i, "URL:", frame.url)
                    print("FRAME", i, "DO DAI:", len(text))
                    print("FRAME", i, "NOI DUNG:", text[:500])

                    all_text += text.lower() + " "

                except Exception as e:
                    print("FRAME", i, "LOI:", str(e)[:300])

            if status and status >= 400:
                print("KET LUAN: LOI HTTP")
                continue

            if (
                "socratic" in all_text
                or "trò chuyện" in all_text
                or "ngữ văn" in all_text
            ):
                print("KET LUAN: WEBSITE VA NOI DUNG DA TAI")
                break

            print("KET LUAN: MAY CHU PHAN HOI NHUNG CHUA DOC DUOC NOI DUNG")

        except Exception as e:
            print("LAN", attempt, "LOI:", str(e)[:1000])

        finally:
            page.close()

    browser.close()
