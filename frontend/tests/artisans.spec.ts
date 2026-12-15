import { test, expect, type Page } from "@playwright/test";

const MOCK_ARTISANS = [
  {
    id: 5,
    name: "Nghệ nhân Đàng Năng Tự",
    slug: "nghe-nhan-dang-nang-tu",
    title: "Nghệ nhân Gốm Bàu Trúc",
    experience: "Sinh năm 1981 • Nối nghiệp mẹ, giữ hồn đất",
    years_of_dedication: 0,
    village: "Làng gốm Bàu Trúc",
    specialty: "Gốm thủ công Chăm Bàu Trúc",
    achievements: [
      "Sinh năm 1981, trưởng thành trong không gian làng gốm Chăm Bàu Trúc",
      "Người con trai duy nhất theo mẹ – nghệ nhân Đàng Thị Phan – nối nghiệp gốm",
      "Gìn giữ và tiếp nối kỹ thuật, sự nhẫn nại cùng ký ức gia đình qua từng sản phẩm đất nung",
    ],
    workshop_location: "Làng gốm Chăm Bàu Trúc, Thị trấn Phước Dân, Ninh Phước",
    quote: "“Mỗi lần kể về gốm, người đầu tiên tôi nhớ đến luôn là mẹ.”",
    bio: "Sinh năm 1981, lớn lên trong không gian làng gốm Chăm Bàu Trúc, nghệ nhân Đàng Năng Tự là người con trai duy nhất theo mẹ – nghệ nhân Đàng Thị Phan – nối nghiệp gốm. Với anh, đất không chỉ là nguyên liệu làm nên sản phẩm mà còn mang theo ký ức gia đình, tình yêu, sự nhẫn nại và trách nhiệm với nghề truyền thống.",
    story_title: "Đàng Năng Tự – Nối nghiệp mẹ, giữ hồn đất",
    story_content: `Có những người đến với nghề bằng đam mê, có người đến với nghề bởi truyền thống gia đình. Còn với nghệ nhân Đàng Năng Tự, con đường đến với gốm bắt đầu từ một người phụ nữ – mẹ anh, nghệ nhân Đàng Thị Phan.

Sinh năm 1981, lớn lên trong không gian làng gốm Chăm Bàu Trúc, Tự có những ký ức tuổi thơ gắn liền với đất, với những chiếc chum, chiếc nồi và đôi bàn tay thoăn thoắt của mẹ.

**Có những di sản được lưu giữ trong sách vở, có những di sản được bảo tồn trong bảo tàng. Nhưng cũng có những di sản sống trong ký ức của một người con, được truyền từ đôi bàn tay của mẹ sang đôi bàn tay của con. Với Đàng Năng Tự, hành trình giữ nghề gốm có lẽ bắt đầu và luôn trở về từ một điều giản dị: mẹ.**`,
    schedule: "Làng gốm Bàu Trúc • Đón khách tham quan & trải nghiệm theo lịch hẹn",
    avatar_image: "/images/artisans/dang-nang-tu-gom-bau-truc.jpg",
    hands_image: null,
    badge_class: "bg-primary text-on-primary",
    is_active: true,
    product_count: 0,
  },
  {
    id: 1,
    name: "Muk Đàng Thị Phan",
    slug: "muk-dang-thi-phan",
    title: "Nghệ nhân Ưu tú Bàu Trúc",
    experience: "58 năm giữ lửa • Đệ nhất bàn tay vàng gốm mẹ",
    years_of_dedication: 58,
    village: "Làng gốm Bàu Trúc",
    specialty: "Gốm đất nung lộ thiên không bàn xoay",
    achievements: [
      "Nghệ nhân Ưu tú được Chủ tịch nước phong tặng",
      "Đại diện Việt Nam trình diễn di sản tại UNESCO Paris",
    ],
    workshop_location: "Khu phố Bàu Trúc, Thị trấn Phước Dân, Ninh Phước",
    quote: "“Người Chăm làm gốm bằng đôi chân đi giật lùi, xoay quanh chiếc trụ đất.”",
    bio: "Muk Phan là một trong những nghệ nhân tiêu biểu đại diện Việt Nam tham gia trình diễn tại trụ sở UNESCO Paris.",
    story_title: null,
    story_content: null,
    schedule: "Lớp truyền dạy & Đón khách: Thứ Bảy & Chủ Nhật hàng tuần",
    avatar_image: null,
    hands_image: "/images/dana-life/IMG_9911.JPG",
    badge_class: "bg-primary text-on-primary",
    is_active: true,
    product_count: 1,
  },
  {
    id: 3,
    name: "Nghệ nhân Đàng Xem",
    slug: "nghe-nhan-dang-xem",
    title: "Bậc Thầy Chế Tác Nhạc Cụ Chăm",
    experience: "48 năm giữ nhịp • Truyền nhân thanh âm thiêng Katê",
    years_of_dedication: 48,
    village: "Làng Chăm Hữu Đức",
    specialty: "Chế tác trọn bộ nhạc khí: Kèn Saranai, Trống Paranưng & Ginăng",
    achievements: ["Bậc thầy chế tác nhạc cụ nghi lễ tiêu biểu vùng Panduranga"],
    workshop_location: "Thôn Hữu Đức, Xã Phước Hữu, Huyện Ninh Phước",
    quote: "“Kèn Saranai làm từ gỗ mun, kẹp dăm lá buông thiêng.”",
    bio: "Nghệ nhân Đàng Xem là bậc thầy hiếm hoi nắm giữ bí quyết chế tác thủ công trọn vẹn bộ ba nhạc khí nghi lễ Chăm.",
    story_title: null,
    story_content: null,
    schedule: "Không gian diễn xướng Hữu Đức • Đón khách theo lịch hẹn trước",
    avatar_image: "/images/dana-life/IMG_9901.JPG",
    hands_image: "/images/dana-life/IMG_9901.JPG",
    badge_class: "bg-primary text-on-primary",
    is_active: true,
    product_count: 0,
  },
  {
    id: 2,
    name: "Nghệ nhân Phú Thị Mỡ",
    slug: "nghe-nhan-phu-thi-mo",
    title: "Nghệ nhân Thổ cẩm Mỹ Nghiệp",
    experience: "45 năm dệt khung • Bậc thầy đồ án hoa văn Katê",
    years_of_dedication: 45,
    village: "Làng dệt Mỹ Nghiệp",
    specialty: "Dệt luồn hoa văn cổ hoàng cung & Thảo mộc tự nhiên",
    achievements: ["Phục dựng thành công 20+ mẫu hoa văn Champa thế kỷ XVII"],
    workshop_location: "Hợp tác xã Thổ cẩm Mỹ Nghiệp, Ninh Phước, Ninh Thuận",
    quote: "“Hoa văn quả trám, hình thần Shiva hay chim công không chỉ để đẹp.”",
    bio: "Bà Phú Thị Mỡ đã phục dựng thành công hơn 20 mẫu hoa văn hoàng cung Champa thế kỷ XVII.",
    story_title: null,
    story_content: null,
    schedule: "Hợp tác xã Dệt Mỹ Nghiệp • Đón khách các ngày trong tuần",
    avatar_image: null,
    hands_image: "/images/dana-life/IMG_3237.JPG",
    badge_class: "bg-secondary text-on-secondary",
    is_active: true,
    product_count: 0,
  },
  {
    id: 4,
    name: "Nghệ nhân Đàng Năng Xoay",
    slug: "nghe-nhan-dang-nang-xoay",
    title: "Nghệ nhân Điêu Khắc Gốm Phù Điêu",
    experience: "42 năm tạo tác • Phục dựng mỹ thuật đền tháp",
    years_of_dedication: 42,
    village: "Làng gốm Bàu Trúc",
    specialty: "Điêu khắc phù điêu thần thoại Champa & Gốm mỹ nghệ cổ vật",
    achievements: ["Giải thưởng Tinh hoa Làng nghề Gốm Việt Nam"],
    workshop_location: "Xưởng điêu khắc gốm mỹ nghệ, Làng Bàu Trúc, Ninh Thuận",
    quote: "“Từng thớ đất sét sông Quao qua bàn tay miết không cần bàn xoay.”",
    bio: "Nghệ nhân Đàng Năng Xoay nổi tiếng với tài nghệ kết hợp gốm Bàu Trúc cùng điêu khắc Champa cổ.",
    story_title: null,
    story_content: null,
    schedule: "Xưởng gốm mỹ nghệ Bàu Trúc • Đón khách tham quan hàng ngày",
    avatar_image: null,
    hands_image: "/images/dana-life/IMG_9898.JPG",
    badge_class: "bg-secondary text-on-secondary",
    is_active: true,
    product_count: 0,
  },
];

const MOCK_PRODUCTS = [
  {
    id: "sp-01",
    name: "Bình Gốm Cổ Men Khói Bàu Trúc",
    slug: "binh-gom-co-men-khoi-bau-truc",
    category_id: "gom-bau-truc",
    category_label: "Gốm Bàu Trúc",
    village: "Làng gốm Bàu Trúc",
    artisan_id: 1,
    artisan_name: "Muk Đàng Thị Phan",
    price_estimate: "1.250.000 ₫",
    raw_price: 1250000,
    images: [],
    is_featured: true,
  },
];

async function mockArtisanApis(page: Page) {
  await page.route("**/api/craft/artisans*", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        success: true,
        data: MOCK_ARTISANS,
        pagination: { total: MOCK_ARTISANS.length, page: 1, limit: 100 },
      }),
    });
  });

  await page.route("**/api/craft/products*", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        success: true,
        data: MOCK_PRODUCTS,
        pagination: { total: MOCK_PRODUCTS.length, page: 1, limit: 100 },
      }),
    });
  });
}

test.describe("Trang Chân dung Nghệ nhân (/nghe-nhan)", () => {
  test.beforeEach(async ({ page }) => {
    await mockArtisanApis(page);
  });

  test("Hiển thị đầy đủ Hero, bộ lọc làng nghề, danh sách nghệ nhân và ảnh chân dung Đàng Năng Tự", async ({
    page,
  }) => {
    const pageErrors: Error[] = [];
    page.on("pageerror", (err) => pageErrors.push(err));

    await page.goto("/nghe-nhan");

    // 1. Hero section
    await expect(
      page.getByRole("heading", { name: "Ký Ức Sống Trong Đôi Bàn Tay" })
    ).toBeVisible();

    // 2. Danh sách 5 nghệ nhân + Đàng Năng Tự hiển thị đầu tiên
    const cards = page.locator("article[id^='artisan-']");
    await expect(cards).toHaveCount(5);

    const tuCard = page.locator("#artisan-5");
    await expect(tuCard).toBeVisible();
    await expect(tuCard.getByRole("heading", { name: "Nghệ nhân Đàng Năng Tự" })).toBeVisible();
    await expect(tuCard.getByText("Đàng Năng Tự – Nối nghiệp mẹ, giữ hồn đất")).toBeVisible();
    await expect(
      tuCard.getByText("“Mỗi lần kể về gốm, người đầu tiên tôi nhớ đến luôn là mẹ.”")
    ).toBeVisible();

    // 3. Ảnh chân dung thực tế tải thành công (naturalWidth > 0)
    const portraitImg = tuCard.locator('img[alt="Nghệ nhân Đàng Năng Tự"]');
    await expect(portraitImg).toBeVisible();
    const naturalWidth = await portraitImg.evaluate(
      (img: HTMLImageElement) => img.naturalWidth
    );
    expect(naturalWidth).toBeGreaterThan(0);

    // 4. Bộ lọc theo danh mục nghề hoạt động chính xác
    await page.getByRole("button", { name: /Nghệ Nhân Gốm/ }).click();
    await expect(cards).toHaveCount(3);
    await expect(tuCard).toBeVisible();

    await page.getByRole("button", { name: /Nghệ Nhân Dệt/ }).click();
    await expect(cards).toHaveCount(1);
    await expect(page.locator("#artisan-2")).toBeVisible();

    await page.getByRole("button", { name: /Nghệ nhân dân gian/ }).click();
    await expect(cards).toHaveCount(1);
    await expect(page.locator("#artisan-3")).toBeVisible();

    await page.getByRole("button", { name: /Tất cả nghệ nhân/ }).click();
    await expect(cards).toHaveCount(5);

    expect(pageErrors).toEqual([]);
  });

  test("Modal 'Đọc bài viết chân dung' mở ổn định (không tắt bật), đóng được bằng X, Esc, nút Đóng và click nền", async ({
    page,
  }) => {
    const pageErrors: Error[] = [];
    page.on("pageerror", (err) => pageErrors.push(err));

    await page.goto("/nghe-nhan");

    const readBtn = page.getByRole("button", { name: "Đọc bài viết chân dung" });
    await expect(readBtn).toBeVisible();

    // 1. Click mở modal và kiểm tra KHÔNG bị tự đóng / tắt bật sau 700ms (kể cả trong React StrictMode)
    await readBtn.click();

    const dialog = page.getByTestId("artisan-story-dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAttribute("open", "");
    await expect(page).toHaveURL(/story=nghe-nhan-dang-nang-tu/);

    await page.waitForTimeout(700);
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAttribute("open", "");

    // Kiểm tra nội dung bài viết đầy đủ trong modal
    await expect(
      dialog.getByRole("heading", { name: "Đàng Năng Tự – Nối nghiệp mẹ, giữ hồn đất" })
    ).toBeVisible();
    await expect(
      dialog.getByText(/con đường đến với gốm bắt đầu từ một người phụ nữ/)
    ).toBeVisible();
    await expect(
      dialog.getByText(/Có những di sản được lưu giữ trong sách vở/)
    ).toBeVisible();

    // 2. Đóng bằng nút X trên header modal -> đóng hẳn, không bật lại
    await dialog.getByRole("button", { name: "Đóng bài viết" }).click();
    await expect(dialog).toHaveCount(0);
    await expect(page).not.toHaveURL(/story=/);
    await page.waitForTimeout(400);
    await expect(dialog).toHaveCount(0);

    // 3. Mở lại và đóng bằng phím Escape
    await readBtn.click();
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await expect(page).not.toHaveURL(/story=/);

    // 4. Mở lại và đóng bằng nút "Đóng" ở footer modal
    await readBtn.click();
    await expect(dialog).toBeVisible();
    await dialog.getByRole("button", { name: "Đóng", exact: true }).click();
    await expect(dialog).toHaveCount(0);

    // 5. Mở lại và đóng bằng light-dismiss (click vào vùng backdrop bên ngoài modal)
    await readBtn.click();
    await expect(dialog).toBeVisible();
    await page.mouse.click(10, 10);
    await expect(dialog).toHaveCount(0);

    expect(pageErrors).toEqual([]);
  });

  test("Deep-link /nghe-nhan?story=nghe-nhan-dang-nang-tu tự mở modal và chuyển sang Đặt hẹn mượt mà", async ({
    page,
  }) => {
    await page.goto("/nghe-nhan?story=nghe-nhan-dang-nang-tu");

    const storyDialog = page.getByTestId("artisan-story-dialog");
    await expect(storyDialog).toBeVisible();
    await page.waitForTimeout(500);
    await expect(storyDialog).toBeVisible();

    // Chuyển từ Story Modal sang Booking Modal
    await storyDialog
      .getByRole("button", { name: "Đặt hẹn ghé thăm xưởng" })
      .click();

    await expect(storyDialog).toHaveCount(0);
    const bookingDialog = page.getByTestId("artisan-booking-dialog");
    await expect(bookingDialog).toBeVisible();
    await expect(bookingDialog.getByText("Nghệ nhân Đàng Năng Tự")).toBeVisible();

    // Điền và gửi form đặt hẹn
    await bookingDialog.getByPlaceholder("Ví dụ: Trần Thị Mai").fill("Nguyễn Văn An");
    await bookingDialog.getByPlaceholder("09xx xxx xxx").fill("0912345678");
    await bookingDialog.getByRole("button", { name: "Xác nhận đặt lịch hẹn" }).click();

    await expect(page.getByText("Đăng ký lịch hẹn thành công!")).toBeVisible();
    await expect(bookingDialog).toHaveCount(0);
  });

  test("Workshop section mở modal đặt hẹn với đúng loại hình trải nghiệm và CTA điều hướng đúng", async ({
    page,
  }) => {
    await page.goto("/nghe-nhan");

    // Bấm đăng ký workshop đầu tiên (Làng Bàu Trúc)
    const workshopButtons = page.getByRole("button", { name: "Đăng ký →" });
    await expect(workshopButtons).toHaveCount(3);
    await workshopButtons.first().click();

    const bookingDialog = page.getByTestId("artisan-booking-dialog");
    await expect(bookingDialog).toBeVisible();
    await expect(
      bookingDialog.locator("select").nth(1)
    ).toHaveValue("Lớp học vuốt gốm không bàn xoay Bàu Trúc");

    await bookingDialog.getByRole("button", { name: "Hủy" }).click();
    await expect(bookingDialog).toHaveCount(0);

    // Kiểm tra CTA links
    await expect(
      page.getByRole("link", { name: "Xem Tour Làng Nghề" })
    ).toHaveAttribute("href", "/tour");
    await expect(
      page.getByRole("link", { name: "Xem Sản Phẩm Di Sản" })
    ).toHaveAttribute("href", "/san-pham");
  });

  test("Responsive mobile (390x844): không tràn ngang và modal chân dung hoạt động mượt", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/nghe-nhan");

    await expect(page.locator("#artisan-5")).toBeVisible();

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 2
    );
    expect(hasHorizontalOverflow).toBe(false);

    await page.getByRole("button", { name: "Đọc bài viết chân dung" }).click();
    const dialog = page.getByTestId("artisan-story-dialog");
    await expect(dialog).toBeVisible();
    await page.waitForTimeout(500);
    await expect(dialog).toBeVisible();

    const box = await dialog.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.width).toBeLessThanOrEqual(390);

    await dialog.getByRole("button", { name: "Đóng bài viết" }).click();
    await expect(dialog).toHaveCount(0);
  });

  test("Xử lý an toàn khi danh sách trống (không lỗi runtime)", async ({ page }) => {
    const pageErrors: Error[] = [];
    page.on("pageerror", (err) => pageErrors.push(err));

    await page.route("**/api/craft/artisans*", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ success: true, data: [], pagination: { total: 0, page: 1, limit: 100 } }),
      });
    });

    await page.goto("/nghe-nhan");
    await expect(
      page.getByText("Không tìm thấy nghệ nhân thuộc danh mục này.")
    ).toBeVisible();
    expect(pageErrors).toEqual([]);
  });
});
