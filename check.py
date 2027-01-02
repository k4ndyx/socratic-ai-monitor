
"""Monitor https://socratic-ai-web.streamlit.app/
(exit 0 = verified, 1 = failed, 2 = monitor error or not configured).
"""

import os
import sys
import time
from datetime import datetime
from zoneinfo import ZoneInfo

from playwright.sync_api import Error as PlaywrightError
from playwright.sync_api import TimeoutError as PlaywrightTimeout
from playwright.sync_api import sync_playwright


URL = os.getenv(
    "MONITOR_URL",
    "https://socratic-ai-web.streamlit.app/"
)

ATTEMPTS = int(os.getenv("MONITOR_ATTEMPTS", "3"))
NAV_TIMEOUT = float(os.getenv("MONITOR_NAV_TIMEOUT", "45"))
RENDER_TIMEOUT = float(os.getenv("MONITOR_RENDER_TIMEOUT", "90"))
RETRY_DELAY = float(os.getenv("MONITOR_RETRY_DELAY", "10"))


# --- Application identity (observed on the live site) ---

APP_SELECTOR = (
    os.getenv("MONITOR_APP_SELECTOR")
    or 'iframe[title="app.socramind"]'
).strip()

APP_TEXT = (
    os.getenv("MONITOR_APP_TEXT")
    or "Đăng nhập Email"
).strip()


# --- Generic Streamlit checks ---

STREAMLIT_ROOT = '[data-testid="stApp"]'
EXCEPTION_BOX = '[data-testid="stException"]'

ERROR_TEXTS = (
    "This app has encountered an error",
    "Error running app",
    "having trouble loading the",
    "You do not have access to this app",
)

SLEEP_TEXT = "This app has gone to sleep"


class CheckFailed(Exception):
    pass


class ConfigError(Exception):
    pass


def log(message):
    print(message, flush=True)


def navigate(page):
    try:
        response = page.goto(
            URL,
            wait_until="domcontentloaded",
            timeout=NAV_TIMEOUT * 1000
        )

    except PlaywrightTimeout:
        raise CheckFailed(
            f"Hết thời gian chờ khi tải trang ({NAV_TIMEOUT:g}s)"
        )

    except PlaywrightError as error:
        detail = str(error).splitlines()[0]

        if "ERR_NAME_NOT_RESOLVED" in detail:
            kind = "Lỗi DNS"
        elif "ERR_CONNECTION" in detail or "ERR_INTERNET" in detail:
            kind = "Lỗi kết nối"
        else:
            kind = "Lỗi điều hướng"

        raise CheckFailed(f"{kind}: {detail}")

    if response is None:
        raise CheckFailed("Không nhận được phản hồi HTTP")

    log(f"HTTP status: {response.status}")

    if not 200 <= response.status < 300:
        raise CheckFailed(
            f"HTTP không hợp lệ: {response.status}"
        )


def inspect(page):
    """Inspect all frames and return application health information."""

    root = False
    selector_found = False
    text_found = False

    for frame in page.frames:
        try:
            text = frame.locator("body").inner_text(timeout=2000)

            for marker in ERROR_TEXTS:
                if marker in text:
                    return (
                        root,
                        False,
                        False,
                        f"Màn hình lỗi: “{marker}”"
                    )

            if SLEEP_TEXT in text:
                return (
                    root,
                    False,
                    False,
                    "Ứng dụng đang ngủ (cần đánh thức thủ công)"
                )

            if frame.locator(EXCEPTION_BOX).locator(
                "visible=true"
            ).count():
                return (
                    root,
                    False,
                    False,
                    "Ứng dụng hiển thị exception của Streamlit"
                )

            root = (
                root
                or frame.locator(STREAMLIT_ROOT)
                .locator("visible=true")
                .count() > 0
            )

            if APP_TEXT and APP_TEXT in text:
                text_found = True

        except PlaywrightError:
            continue

        if APP_SELECTOR:
            try:
                if frame.locator(APP_SELECTOR).locator(
                    "visible=true"
                ).count():
                    selector_found = True

            except PlaywrightError as error:
                if "selector" in str(error).lower():
                    raise ConfigError(
                        f"MONITOR_APP_SELECTOR không hợp lệ: "
                        f"{APP_SELECTOR!r}"
                    )

    return root, selector_found, text_found, None


def describe(page):
    """Print page diagnostics to help identify application elements."""

    log("--- Chẩn đoán trang ---")
    log(f"Tiêu đề: {page.title()!r}")

    for frame in page.frames:
        try:
            text = " ".join(
                frame.locator("body").inner_text(timeout=2000).split()
            )

            ids = frame.eval_on_selector_all(
                "[data-testid]",
                "els => [...new Set(els.map(e => e.dataset.testid))].slice(0, 20)"
            )

            titles = frame.eval_on_selector_all(
                "iframe",
                "els => els.map(e => e.title)"
            )

            log(f"Frame: {frame.url.split('?')[0]}")
            log(f"  Văn bản: {text[:300]!r}")
            log(f"  data-testid: {ids}")
            log(f"  iframe title: {titles}")

        except PlaywrightError:
            continue


def wait_for_app(page):
    deadline = time.monotonic() + RENDER_TIMEOUT

    configured = bool(APP_SELECTOR or APP_TEXT)
    healthy_count = 0
    root = False

    while time.monotonic() < deadline:
        root, selector_found, text_found, error = inspect(page)

        if error:
            describe(page)
            raise CheckFailed(error)

        identity = (
            (not APP_SELECTOR or selector_found)
            and (not APP_TEXT or text_found)
        )

        if root and identity:
            healthy_count += 1
        else:
            healthy_count = 0

        if healthy_count >= (2 if configured else 8):
            if configured:
                return "Streamlit và nội dung ứng dụng đã xác minh"

            describe(page)

            raise ConfigError(
                "Streamlit hiển thị nhưng CHƯA cấu hình tiêu chí "
                "nhận diện ứng dụng "
                "(MONITOR_APP_SELECTOR / MONITOR_APP_TEXT)"
            )

        page.wait_for_timeout(2000)

    describe(page)

    missing = (
        "chưa thấy khung Streamlit"
        if not root
        else "không thấy nội dung nhận diện ứng dụng"
    )

    raise CheckFailed(
        f"Sau {RENDER_TIMEOUT:g}s: {missing}; "
        f"URL cuối: {page.url.split('?')[0]}"
    )


def check_once(browser):
    context = browser.new_context()

    try:
        page = context.new_page()
        navigate(page)

        return wait_for_app(page)

    finally:
        context.close()


def main():
    now = datetime.now(
        ZoneInfo("Asia/Ho_Chi_Minh")
    )

    log(
        f"Thời gian kiểm tra: "
        f"{now:%Y-%m-%d %H:%M:%S %Z (UTC%z)}"
    )

    log(f"URL: {URL}")

    log(
        f"Tiêu chí ứng dụng: "
        f"selector={APP_SELECTOR!r}, text={APP_TEXT!r}"
    )

    try:
        with sync_playwright() as playwright:

            try:
                browser = playwright.chromium.launch()

            except PlaywrightError as error:
                log(
                    "Kết quả xác minh: THẤT BẠI\n"
                    f"Nguyên nhân: không mở được trình duyệt: {error}"
                )
                return 2

            try:
                for attempt in range(1, ATTEMPTS + 1):
                    log(
                        f"--- Lần thử {attempt}/{ATTEMPTS} ---"
                    )

                    started = time.monotonic()

                    try:
                        detail = check_once(browser)

                    except ConfigError as error:
                        log(
                            "Kết quả xác minh: CHƯA XÁC MINH\n"
                            f"Nguyên nhân: {error}"
                        )
                        return 2

                    except CheckFailed as error:
                        reason = str(error)

                    except PlaywrightError as error:
                        reason = (
                            "Cấu trúc trang hoặc trình duyệt "
                            f"bất thường: {error}"
                        )

                    else:
                        log(
                            f"Thời gian tải: "
                            f"{time.monotonic() - started:.1f}s"
                        )

                        log(
                            f"Trạng thái Streamlit: đã hiển thị "
                            f"({detail})"
                        )

                        log("Kết quả xác minh: THÀNH CÔNG")
                        return 0

                    log(
                        f"Thời gian tải: "
                        f"{time.monotonic() - started:.1f}s"
                    )

                    log(f"Nguyên nhân thất bại: {reason}")

                    if attempt < ATTEMPTS:
                        time.sleep(RETRY_DELAY)

            finally:
                browser.close()

    except Exception as error:
        log(
            "Kết quả xác minh: THẤT BẠI\n"
            f"Nguyên nhân: lỗi của trình giám sát: {error!r}"
        )
        return 2

    log("Kết quả xác minh: THẤT BẠI")
    return 1


if __name__ == "__main__":
    sys.exit(main())
