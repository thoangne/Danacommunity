/**
 * Knex Migration: 2026121501_insert_artisan_dang_nang_tu_portrait.js
 * 1. Bổ sung cột story_title và story_content vào bảng artisans để lưu bài viết chân dung đầy đủ.
 * 2. Thêm hồ sơ & bài viết chân dung nghệ nhân Đàng Năng Tự – "Nối nghiệp mẹ, giữ hồn đất".
 *
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */

const ARTISAN_SLUG = "nghe-nhan-dang-nang-tu";

const STORY_TITLE = "Đàng Năng Tự – Nối nghiệp mẹ, giữ hồn đất";

const STORY_CONTENT = `Có những người đến với nghề bằng đam mê, có người đến với nghề bởi truyền thống gia đình. Còn với nghệ nhân Đàng Năng Tự, con đường đến với gốm bắt đầu từ một người phụ nữ – mẹ anh, nghệ nhân Đàng Thị Phan.

Sinh năm 1981, lớn lên trong không gian làng gốm Chăm Bàu Trúc, Tự có những ký ức tuổi thơ gắn liền với đất, với những chiếc chum, chiếc nồi và đôi bàn tay thoăn thoắt của mẹ. Ngày ấy, gốm không chỉ là công việc mưu sinh của gia đình mà còn là một phần tự nhiên trong cuộc sống. Đất được mang về, nhào nặn, tạo hình rồi đem nung. Những công đoạn tưởng chừng bình dị ấy đã trở thành một phần ký ức mà Tự mang theo suốt cuộc đời.

Trong những câu chuyện Tự kể về nghề gốm, người đầu tiên anh nhắc đến luôn là mẹ.

Mẹ anh, nghệ nhân Đàng Thị Phan, là người đã gắn bó với đất và nghề qua năm tháng. Từ mẹ, Tự nhìn thấy sự kiên nhẫn của một người thợ, sự tỉ mỉ trong từng động tác và cả những nhọc nhằn phía sau mỗi sản phẩm gốm. Có lẽ khi còn nhỏ, anh chưa thể hiểu hết giá trị của những điều mình nhìn thấy. Nhưng những hình ảnh ấy cứ âm thầm ở lại, trở thành một phần sâu thẳm trong ký ức.

Tự là người con trai duy nhất theo mẹ nối nghiệp gốm. Giữa những lựa chọn của cuộc sống, anh đã tiếp tục con đường mà mẹ mình từng đi. Đó không đơn thuần là việc học lại một nghề truyền thống, mà còn là cách anh gìn giữ những điều mẹ đã trao truyền. Mỗi lần chạm tay vào đất, mỗi lần tạo hình một sản phẩm, những ký ức về mẹ dường như lại trở về.

Với Tự, đất không chỉ là nguyên liệu để làm nên một sản phẩm. Đất còn mang theo ký ức của gia đình, của người mẹ và của những tháng ngày anh lớn lên bên nghề. Những thao tác làm gốm có thể được học hỏi, những kỹ thuật có thể được truyền dạy, nhưng tình cảm và ký ức mà một người thợ gửi vào nghề lại là điều rất riêng.

Có lẽ vì thế, khi nói về gốm, Tự không bắt đầu bằng câu chuyện về kỹ thuật, cũng không bắt đầu bằng những sản phẩm mình đã làm ra. Anh bắt đầu bằng câu chuyện về mẹ.

Bởi trước khi trở thành một nghệ nhân, anh đã từng là một đứa trẻ ngồi nhìn mẹ làm gốm. Trước khi biết cách tạo hình đất, anh đã biết yêu nghề qua những tháng ngày quan sát đôi bàn tay của mẹ. Và trước khi hiểu rằng mình đang tiếp nối một di sản, anh đã mang theo hình bóng mẹ trong từng ký ức về làng nghề.

Ngày nay, khi tiếp tục gắn bó với nghề gốm, Đàng Năng Tự không chỉ đang làm ra những sản phẩm từ đất. Anh còn đang tiếp nối một câu chuyện gia đình, nơi người mẹ trao truyền cho người con không chỉ kỹ thuật làm nghề mà còn cả tình yêu, sự nhẫn nại và trách nhiệm với nghề truyền thống.

**Có những di sản được lưu giữ trong sách vở, có những di sản được bảo tồn trong bảo tàng. Nhưng cũng có những di sản sống trong ký ức của một người con, được truyền từ đôi bàn tay của mẹ sang đôi bàn tay của con. Với Đàng Năng Tự, hành trình giữ nghề gốm có lẽ bắt đầu và luôn trở về từ một điều giản dị: mẹ.**`;

exports.up = async function (knex) {
  const hasArtisans = await knex.schema.hasTable("artisans");
  if (!hasArtisans) return;

  // 1. Thêm cột lưu tiêu đề & nội dung bài viết chân dung (idempotent)
  const hasStoryTitle = await knex.schema.hasColumn("artisans", "story_title");
  if (!hasStoryTitle) {
    await knex.schema.alterTable("artisans", (table) => {
      table.string("story_title", 255).nullable();
    });
  }

  const hasStoryContent = await knex.schema.hasColumn("artisans", "story_content");
  if (!hasStoryContent) {
    await knex.schema.alterTable("artisans", (table) => {
      table.text("story_content").nullable();
    });
  }

  // 2. Đồng bộ sequence id của bảng artisans phòng trường hợp sequence chưa cập nhật
  await knex
    .raw(
      "SELECT setval(pg_get_serial_sequence('artisans', 'id'), COALESCE((SELECT MAX(id) FROM artisans), 1), true);"
    )
    .catch(() => {});

  // 3. Thêm hoặc cập nhật hồ sơ nghệ nhân Đàng Năng Tự
  const payload = {
    name: "Nghệ nhân Đàng Năng Tự",
    slug: ARTISAN_SLUG,
    title: "Nghệ nhân Gốm Bàu Trúc",
    experience: "Sinh năm 1981 • Nối nghiệp mẹ, giữ hồn đất",
    years_of_dedication: 0,
    village: "Làng gốm Bàu Trúc",
    specialty: "Gốm thủ công Chăm Bàu Trúc",
    achievements: JSON.stringify([
      "Sinh năm 1981, trưởng thành trong không gian làng gốm Chăm Bàu Trúc",
      "Người con trai duy nhất theo mẹ – nghệ nhân Đàng Thị Phan – nối nghiệp gốm",
      "Gìn giữ và tiếp nối kỹ thuật, sự nhẫn nại cùng ký ức gia đình qua từng sản phẩm đất nung",
    ]),
    workshop_location: "Làng gốm Chăm Bàu Trúc, Thị trấn Phước Dân, Ninh Phước",
    quote: "“Mỗi lần kể về gốm, người đầu tiên tôi nhớ đến luôn là mẹ.”",
    bio: "Sinh năm 1981, lớn lên trong không gian làng gốm Chăm Bàu Trúc, nghệ nhân Đàng Năng Tự là người con trai duy nhất theo mẹ – nghệ nhân Đàng Thị Phan – nối nghiệp gốm. Với anh, đất không chỉ là nguyên liệu làm nên sản phẩm mà còn mang theo ký ức gia đình, tình yêu, sự nhẫn nại và trách nhiệm với nghề truyền thống.",
    story_title: STORY_TITLE,
    story_content: STORY_CONTENT,
    schedule: "Làng gốm Bàu Trúc • Đón khách tham quan & trải nghiệm theo lịch hẹn",
    avatar_image: "/images/artisans/dang-nang-tu-gom-bau-truc.jpg",
    hands_image: null,
    badge_class: "bg-primary text-on-primary",
    is_active: true,
    updated_at: knex.fn.now(),
  };

  await knex("artisans").insert(payload).onConflict("slug").merge();
};

/**
 * Rollback Migration
 *
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function (knex) {
  const hasArtisans = await knex.schema.hasTable("artisans");
  if (!hasArtisans) return;

  await knex("artisans").where("slug", ARTISAN_SLUG).delete();
};
