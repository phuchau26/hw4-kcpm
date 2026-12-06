# HW02 Pool B — recovered source test basis

Source: HW2/23120252_HW02_AI_DomainTesting_084/features/B. Original IDs and expected results retained; historical design, not HW04 execution evidence.


---
Source: features/B/01_spec_and_oracle.md


# B-FR09 — Đặc tả và test oracle

## 1. Thông tin phân tích

| Trường thông tin | Giá trị |
|---|---|
| Mã phạm vi | `B-FR09` |
| Feature | FR-09 — Discount Coupon |
| Nền tảng | Web checkout |
| SUT baseline | Commit `85af3ba875c88283615e22cb108f13e2fccaf0e9` |
| Kỹ thuật dự kiến | `Domain Testing`, sau đó `Boundary Value Analysis` |
| Trạng thái tài liệu | `REVIEWED — HUMAN APPROVED` |
| Thời điểm review | 2026-10-13 10:45:03 +07:00 |
| Phạm vi bước | Chốt business rule, input, precondition và test oracle; chưa thiết kế hoặc thực thi test case |

## 2. Kết luận về nguồn test oracle

`SHOP/README.md` là test oracle nghiệp vụ chính. Phần mở đầu của file tự xác định
đây là **System Requirements Specification**, mô tả yêu cầu nghiệp vụ đúng để
thiết kế test case trước khi kiểm thử implementation. `SHOP/setup_guide.md` tiếp
tục yêu cầu bám sát SRS và cho biết SUT được cố ý cài nhiều bug.

Thứ tự sử dụng nguồn:

1. `SHOP/README.md`: oracle cho FR-08, FR-09, các GUI rule liên quan và điều kiện
   dữ liệu coupon được tạo theo FR-17.
2. `SHOP/api_specification.md`: contract đã công bố cho `POST /api/apply-coupon`.
3. `SHOP/setup_guide.md`: cách chạy SUT và xác nhận vai trò của SRS.
4. Source Web, Backend và database schema: xác định đường thực thi cùng hành vi
   hiện tại; không được dùng để sửa expected result theo implementation.

Khi API specification thiếu hoặc mâu thuẫn với SRS, SRS được giữ làm business
oracle và mâu thuẫn được ghi rõ. Hai README trong các frontend là nội dung mặc
định của Vite, không bổ sung rule cho coupon.

## 3. Phạm vi và source đã review

### 3.1 Trong phạm vi

- Nhập và áp dụng coupon tại Web checkout.
- Năm điều kiện C1–C5 của FR-09.
- Công thức `percent`, `fixed`, `discount_amount` và `final_amount`.
- Quan hệ với tổng tiền checkout đáng tin cậy theo FR-08.
- Phản hồi và trình bày kết quả coupon trên Web.
- Schema/seed coupon và usage chỉ để xác định test data, precondition và đường
  thực thi.

### 3.2 Ngoài phạm vi

- Coupon CRUD trên Admin thuộc FR-17, trừ rule toàn vẹn dữ liệu làm precondition.
- Coupon trên Mobile thuộc `D-M09`; evidence Web không thay cho Mobile.
- Hành vi giỏ hàng, tạo đơn và chuyển trạng thái đơn không liên quan trực tiếp,
  trừ việc xác định tổng tiền và ghi nhận lượt dùng coupon.

### 3.3 Source review

| Nhóm | File/logic đã đọc | Mục đích |
|---|---|---|
| Tài liệu | Toàn bộ 5 file Markdown trong `SHOP` | Xác định SRS, API contract, cách chạy và loại tài liệu Vite mặc định |
| Web UI | `frontend-web/src/pages/Checkout.jsx` | Input code, request áp dụng, loading/error/result và số tiền hiển thị |
| Web state/navigation | `App.jsx`, `Cart.jsx`, `AuthContext.jsx`, `CartContext.jsx` | Điều kiện đăng nhập, route checkout, JWT, user và nguồn `cartTotal` |
| Backend | `backend/server.js` | Authentication middleware, checkout, apply coupon, usage recording và inline validation |
| Database | `backend/database.js` | Schema `coupons`, `coupon_usage`, default và coupon seed |
| Đối chiếu ngoài phạm vi | `frontend-admin/src/App.jsx`, `frontend-mobile/App.js` | Xác nhận Admin/Mobile có đường coupon riêng; không dùng làm oracle/evidence cho Pool B |

Đã inventory 63 file dự án sau khi loại generated dependency/build và tìm thấy 7
file có tham chiếu coupon/discount. Không có validation module riêng cho FR-09;
validation hiện tại nằm trực tiếp trong `Checkout.jsx` và `server.js`.

Repo `SHOP` có thay đổi runtime/local ở database và Mobile tại thời điểm review.
Các thay đổi đó không được dùng làm baseline nghiệp vụ của Web; baseline vẫn là
commit nêu tại mục 1.

## 4. Luồng chức năng chuẩn theo SRS

### 4.1 Precondition

1. Người dùng có JWT hợp lệ và đang ở Web checkout.
2. Giỏ hàng có dữ liệu; tổng tiền được hệ thống tính tự động từ giỏ hàng, không
   cho người dùng chỉnh sửa và phải được Backend tính lại.
3. Coupon test data có trạng thái xác định trong database: code, type,
   `discount_value`, `min_order_amount`, `expired_at`, `is_active` và
   `max_uses_per_user`.
4. Số lượt coupon đã dùng của đúng user có thể xác định từ `coupon_usage`.

### 4.2 Áp dụng coupon

1. Người dùng nhập code và yêu cầu áp dụng.
2. Hệ thống xác minh đồng thời C1–C5: tồn tại/active, còn hạn, đủ ngưỡng, đăng
   nhập bằng JWT hợp lệ và chưa hết lượt dùng.
3. Nếu một điều kiện không đạt, hệ thống từ chối áp dụng; tổng thanh toán không
   được thay đổi bởi coupon đó.
4. Nếu tất cả điều kiện đạt, hệ thống tính `discount_amount` theo type, sau đó
   tính `final_amount` và trả/hiển thị hai giá trị này.

## 5. Input, trạng thái và miền dữ liệu ở mức đặc tả

| ID | Input/trạng thái | Miền hợp lệ theo oracle | Miền không hợp lệ/không đạt | Boundary/quan hệ chính | Nguồn |
|---|---|---|---|---|---|
| `B-IN-01` | Coupon code | Code ánh xạ đúng một coupon tồn tại và `is_active = 1` | Không tồn tại hoặc inactive | Membership trong tập coupon active; length/charset/case chưa quy định | FR-09 C1 |
| `B-IN-02` | Tổng đơn hàng | Tổng do hệ thống tính từ giỏ hàng và `total >= min_order_amount` | Tổng không đáng tin cậy từ client hoặc `total < min_order_amount` | `min-1`, `min`, `min+1` theo đơn vị tiền được hỗ trợ | FR-08; FR-09 C3 |
| `B-ST-01` | Thời điểm hết hạn | Thời điểm hiện tại trước `expired_at` | Hiện tại tại hoặc sau thời điểm hết hạn | Quan hệ `now < expired_at`; timezone/granularity chưa quy định | FR-09 C2 |
| `B-ST-02` | Authentication | JWT hợp lệ, định danh được user hiện tại | Thiếu, hết hạn, sai hoặc không hợp lệ | Có/không có token; valid/invalid token | FR-09 C4; SEC-02 |
| `B-ST-03` | Số lượt đã dùng | `usage_count < max_uses_per_user` cho đúng cặp user–coupon | `usage_count >= max_uses_per_user` | `limit-1`, `limit`, `limit+1` | FR-09 C5 |
| `B-CFG-01` | Coupon type | `percent` hoặc `fixed` | Giá trị khác hai loại được công bố | Tập enum, không phải miền có thứ tự | FR-09; FR-17 |
| `B-CFG-02` | Discount value | Số dương của coupon đã được tạo hợp lệ | Không dương hoặc không phải số | Min dương phụ thuộc representation; max chưa quy định | FR-17; FR-09 formula |
| `B-CFG-03` | Minimum order amount | Giá trị `>= 0` của coupon | Giá trị âm hoặc sai kiểu | Biên `0`; sau đó quan hệ với `B-IN-02` | FR-17; FR-09 C3 |
| `B-CFG-04` | Max uses per user | Số lần `>= 1` | Nhỏ hơn 1 hoặc sai kiểu | `0`, `1`, `2` ở biên cấu hình; khi áp dụng dùng quan hệ tại `B-ST-03` | FR-17; FR-09 C5 |

`B-CFG-*` là precondition dữ liệu, không mở rộng Pool B thành kiểm thử Coupon
CRUD. Domain model ở Step 2 phải tiếp tục tách input người dùng, trạng thái hệ
thống và cấu hình coupon.

## 6. Business rule và expected result

| Rule ID | Điều kiện/kích thích | Expected result dùng làm oracle | Nguồn | Trạng thái |
|---|---|---|---|---|
| `B-R01` | Code tồn tại và active | C1 đạt; coupon được phép tiếp tục qua các kiểm tra còn lại | FR-09 C1 | `CONFIRMED` |
| `B-R02` | Code không tồn tại hoặc inactive | Từ chối áp dụng; không tạo discount cho coupon đó | FR-09 C1 | `CONFIRMED`; exact status/message chưa quy định |
| `B-R03` | `now < expired_at` | C2 đạt | FR-09 C2 | `CONFIRMED` |
| `B-R04` | `now >= expired_at` | Từ chối áp dụng vì hết hạn | FR-09 C2 | `CONFIRMED`; timezone/granularity chưa quy định |
| `B-R05` | `total >= min_order_amount` | C3 đạt, gồm cả đúng bằng ngưỡng | FR-09 C3 | `CONFIRMED` |
| `B-R06` | `total < min_order_amount` | Từ chối áp dụng | FR-09 C3 | `CONFIRMED`; exact status/message chưa quy định |
| `B-R07` | Có JWT hợp lệ | C4 đạt và hệ thống xác định user dùng để kiểm tra usage | FR-09 C4; SEC-02 | `CONFIRMED` |
| `B-R08` | Thiếu hoặc JWT không hợp lệ | Từ chối áp dụng; không được bỏ qua kiểm tra theo user | FR-09 C4; SEC-02 | `CONFIRMED`; exact status/message chưa quy định |
| `B-R09` | `usage_count < max_uses_per_user` | C5 đạt | FR-09 C5 | `CONFIRMED` |
| `B-R10` | `usage_count >= max_uses_per_user` | Từ chối áp dụng | FR-09 C5 | `CONFIRMED` |
| `B-R11` | Tất cả C1–C5 cùng đạt | Áp dụng coupon và trả kết quả gồm `discount_amount`, `final_amount` | FR-09; API spec 5.1 | `CONFIRMED` |
| `B-R12` | Type `percent` | `discount_amount = total × discount_value / 100` | FR-09 | `CONFIRMED`; rounding chưa quy định |
| `B-R13` | Type `fixed` | `discount_amount = discount_value` | FR-09 | `CONFIRMED` |
| `B-R14` | Coupon được áp dụng thành công | `final_amount = total - discount_amount` | FR-09 | `CONFIRMED`; floor tại 0 chưa quy định |
| `B-R15` | Xác định tổng dùng để kiểm tra/tính coupon | Tổng được tính tự động từ giỏ; user không sửa trực tiếp; Backend tự tính lại | FR-08 | `CONFIRMED` |
| `B-R16` | Hiển thị giá trị tiền | Dùng ký hiệu `₫` và phân cách hàng nghìn nhất quán | FR-21 | `CONFIRMED` |
| `B-R17` | Render trang checkout | Có đúng một `<h1>` mô tả trang và breadcrumb của trang con | FR-21; FR-23 | `CONFIRMED` |
| `B-R18` | Nút hành động tích cực và Tab navigation | Nút tích cực màu xanh dương; Tab order trên xuống dưới, trái sang phải | FR-21 | `CONFIRMED` |
| `B-R19` | Validation coupon thất bại | Lỗi xuất hiện phía trên nút submit/apply liên quan | FR-22 | `CONFIRMED`; exact text chưa quy định |

Các rule `B-R16`–`B-R19` là rule GUI chung áp dụng cho màn hình Web checkout,
không phải công thức coupon.

## 7. API contract và mâu thuẫn tài liệu

| Hạng mục | Contract đã công bố | Điểm cần lưu ý |
|---|---|---|
| Endpoint | `POST /api/apply-coupon` | Phù hợp đường thực thi Web hiện tại |
| Request body | `code`, `total_amount`, `user_id` | API spec không ghi Authorization header cho endpoint này |
| Success response | Có `discount_amount`, `final_amount` | Không quy định đầy đủ schema, HTTP status hoặc error response |
| Authentication | SRS yêu cầu JWT hợp lệ | API spec truyền `user_id` trong body nhưng không nêu JWT; SRS được giữ làm oracle |
| Trusted total | FR-08 yêu cầu Backend tự tính lại từ giỏ | API spec lại nhận `total_amount`; giá trị client gửi không được xem là nguồn đáng tin cậy |

`POST /api/coupon-usage` tồn tại trong implementation nhưng không được mô tả
trong API specification. Việc ghi usage là cơ chế hỗ trợ C5, không làm thay đổi
oracle rằng giới hạn phải được kiểm tra cho đúng user.

## 8. Hành vi implementation quan sát được

Các mục dưới đây là candidate discrepancy từ static review, chưa phải execution
result hoặc confirmed bug. Expected result ở mục 6 không được sửa theo các hành
vi này.

| ID | Oracle liên quan | Implementation quan sát được | Source |
|---|---|---|---|
| `B-D01` | `total >= min_order_amount` hợp lệ | Backend dùng `total_amount > min_order_amount`, từ chối đúng tại ngưỡng | `server.js:379` |
| `B-D02` | Percent = `total × value / 100` | Backend dùng `total_amount * (1 - discount_value)` ở cả hai nhánh user/no-user | `server.js:397-401`, `417-421` |
| `B-D03` | C4 yêu cầu JWT hợp lệ | `/api/apply-coupon` không dùng `authenticateToken`; thiếu `user_id` vẫn được áp dụng | `server.js:363-433` |
| `B-D04` | Usage gắn với user đã xác thực | Endpoint tin `user_id` trong body; client gửi `user?.id`, có thể bị bỏ trống hoặc giả mạo | `Checkout.jsx:28-32`; `server.js:364`, `386-416` |
| `B-D05` | Tổng do hệ thống/Backend tính và không cho sửa | Web render input sửa `editableTotal`; apply và checkout gửi giá trị client; Backend không tính lại | `Checkout.jsx:14`, `91-103`; `server.js:297-306` |
| `B-D06` | Chỉ user đăng nhập được checkout/apply | Route `/checkout` không được bảo vệ; truy cập trực tiếp vẫn render trang | `App.jsx:58`; `Checkout.jsx` |
| `B-D07` | `now` phải trước expiry | Backend chỉ từ chối khi `expiry < now`, nên trường hợp bằng nhau không bị loại theo toán tử | `server.js:380-383` |
| `B-D08` | Lỗi phía trên action liên quan | `couponError` được render sau input và nút “Áp dụng” | `Checkout.jsx:105-126` |
| `B-D09` | Nút tích cực màu xanh dương | Nút “Áp dụng” màu cam; nút checkout màu xanh lá | `Checkout.jsx:116-122`, `142-148` |
| `B-D10` | Đúng một `<h1>` và có breadcrumb | Checkout dùng `<h2>`, không có `<h1>` hoặc breadcrumb | `Checkout.jsx:78-150` |
| `B-D11` | Usage phải phản ánh lượt đã dùng | Web ghi usage bằng request riêng sau checkout, không có transaction chung với checkout | `Checkout.jsx:45-59`; `server.js:443-454` |

Hành vi phù hợp đáng lưu ý: query coupon dùng parameterized query và lọc
`is_active = 1`; query usage đếm theo đúng cặp `coupon_id`–`user_id`; UI hiển thị
`discount_amount`, `final_amount` và ký hiệu `₫`. Các điểm này vẫn cần execution
test trước khi kết luận Pass.

## 9. Boundary candidate cho Step 3

Danh sách này chỉ xác định biên có căn cứ, chưa phải test case:

- Ngưỡng đơn hàng: `min-1`, `min`, `min+1`; giá trị `min` phải hợp lệ.
- Usage limit: `limit-1`, `limit`, `limit+1`; chỉ phía dưới limit hợp lệ.
- Expiry: ngay trước, tại và ngay sau `expired_at`, sau khi đã chốt đơn vị thời
  gian/timezone phù hợp với test environment.
- `min_order_amount`: biên cấu hình `0` theo FR-17, chỉ dùng để chuẩn bị dữ liệu.
- `max_uses_per_user`: `0`, `1`, `2` ở biên cấu hình; `0` là invalid data theo
  FR-17, không phải trạng thái coupon hợp lệ để suy diễn FR-09.
- `discount_value`: biên dương nhưng chưa thể chọn bước/precision khi SRS không
  quy định representation nghiệp vụ chi tiết.

Code tồn tại/không tồn tại, active/inactive, type enum và authentication là
equivalence/state partition, không phải numeric BVA.

## 10. Requirement gap và nội dung `NOT SPECIFIED`

Không tự tạo expected result cụ thể cho các mục sau:

| Gap ID | Nội dung chưa được quy định | Ảnh hưởng đến thiết kế sau |
|---|---|---|
| `B-GAP-R01` | Code có phân biệt hoa/thường, trim whitespace hay giới hạn length/charset không | Chưa đặt boundary chuỗi hoặc oracle normalization; có thể kiểm tra exact seeded code và ghi exploratory case riêng |
| `B-GAP-R02` | Quy tắc rounding khi percent tạo số lẻ theo đơn vị tiền | Chưa đặt expected integer cho tổng làm phát sinh fractional discount |
| `B-GAP-R03` | Percent tối đa và cách xử lý fixed discount lớn hơn total | Không giả định cap 100%, cap discount hoặc floor `final_amount` tại 0 |
| `B-GAP-R04` | Timezone, granularity và representation chính xác của `expired_at` | Chưa khóa test data “ngay trước/tại/ngay sau” cho tới khi fixture/environment định nghĩa rõ |
| `B-GAP-R05` | Exact HTTP status, error/success message và schema lỗi | Test oracle tập trung accept/reject và không đổi tổng; không assert text/status ngoài contract có căn cứ |
| `B-GAP-R06` | Thời điểm một coupon được tính là “đã dùng”, tính nguyên tử với checkout và hành vi khi ghi usage thất bại | Cần ghi assumption/blocked condition cho test concurrency hoặc failure recovery nếu không có xác nhận |
| `B-GAP-R07` | Hành vi submit code rỗng và việc coupon có bắt buộc cho checkout hay không | Không coi code rỗng là vi phạm coupon nếu người dùng chỉ checkout không dùng mã; chỉ kiểm tra apply khi có oracle bổ sung |

Các gap trên không chặn việc lập domain model cho năm điều kiện C1–C5 và các
công thức đã xác nhận. Chúng phải tiếp tục được mang sang Step 2–4 thay vì được
lấp bằng hành vi hiện tại của source.

## 11. Test data baseline quan sát từ database seed

| Code | Type/value | Minimum | Expiry | Active | Limit | Vai trò dự kiến |
|---|---|---:|---|---:|---:|---|
| `SAVE10` | percent 10 | 300,000 ₫ | 2099-12-31 | 1 | 1 | Nominal percent và threshold |
| `BIGBUY` | fixed 50,000 | 500,000 ₫ | 2099-12-31 | 1 | 1 | Nominal fixed |
| `VIP100` | fixed 100,000 | 300,000 ₫ | 2099-12-31 | 1 | 2 | Usage boundary |
| `EXPIRED` | percent 20 | 100,000 ₫ | 2020-01-01 | 1 | 1 | Expired partition |

Seed chỉ là test data. Giá trị `2099-12-31` không chứng minh quy tắc expiry của
implementation đúng; fixture Step 5 cần kiểm soát clock/data nếu test sát biên.


---
Source: features/B/02_domain_model.md


# B-FR09 — Domain model

## 1. Thông tin tài liệu

| Trường thông tin | Giá trị |
|---|---|
| Mã phạm vi | `B-FR09` |
| Feature | FR-09 — Discount Coupon trên Web checkout |
| Đầu vào | `01_spec_and_oracle.md` ở trạng thái `REVIEWED — HUMAN APPROVED` |
| SUT baseline | Commit `85af3ba875c88283615e22cb108f13e2fccaf0e9` |
| Kỹ thuật | Domain modeling và Equivalence Partitioning; chưa chọn boundary value |
| Trạng thái | `REVIEWED — HUMAN APPROVED` |
| Thời điểm tạo | 2026-10-13 10:49:12 +07:00 |
| Người review | [REDACTED_PERSONAL_DATA] (`23120252`) |
| Thời điểm review | 2026-10-13 10:56:56 +07:00 |
| Mục tiêu | Mô hình hóa đối tượng, input, trạng thái, ràng buộc và output cần thiết để chuyển sang BVA |

## 2. Nguyên tắc mô hình hóa

- Business oracle là `B-R01`–`B-R19` trong Step 1; source chỉ cung cấp actual
  implementation và testability context.
- Input người dùng, trạng thái hệ thống, cấu hình coupon và output được giữ thành
  các characteristic độc lập để tránh partition chồng lấn.
- Một lần áp dụng coupon hợp lệ là phép hội của năm điều kiện C1–C5; không giả
  định thứ tự Backend phải kiểm tra các điều kiện.
- Khi kiểm thử một invalid partition, các characteristic khác dùng nominal valid
  value nếu có thể để cô lập nguyên nhân.
- Domain ngữ nghĩa không được suy ra chỉ từ storage type. Ví dụ cột SQLite
  `INTEGER` không tự xác định rounding rule của tiền.
- `B-GAP-R01`–`B-GAP-R07` tiếp tục là gap; file này không đặt thêm case
  normalization, rounding, cap discount, timezone hoặc exact HTTP response.
- `B-D01`–`B-D11` là candidate discrepancy chờ execution, không phải oracle.

## 3. Các đối tượng nghiệp vụ cần thiết

| Object ID | Đối tượng | Thuộc tính cần cho FR-09 | Trách nhiệm trong model | Nguồn |
|---|---|---|---|---|
| `B-OBJ-01` | `AuthenticatedUser` | `user_id`, trạng thái JWT | Xác định user hiện tại và khóa tra cứu usage; identity phải đến từ JWT hợp lệ | `B-R07`, `B-R08` |
| `B-OBJ-02` | `Cart/OrderPricingContext` | cart items, unit price, quantity, trusted `order_total` | Cung cấp tổng do hệ thống tính, read-only đối với user và được Backend tính lại | `B-R15` |
| `B-OBJ-03` | `Coupon` | `code`, `is_active`, `type`, `discount_value`, `min_order_amount`, `expired_at`, `max_uses_per_user` | Cung cấp cấu hình và các guard C1–C3/C5 cùng công thức discount | `B-R01`–`B-R06`, `B-R12`, `B-R13` |
| `B-OBJ-04` | `CouponUsage` | `coupon_id`, `user_id`, `usage_count` | Biểu diễn số lượt đã dùng của đúng cặp user–coupon | `B-R09`, `B-R10` |
| `B-OBJ-05` | `CouponApplication` | code nhập, user, trusted total, thời điểm đánh giá, quyết định | Aggregate đánh giá đồng thời C1–C5 | `B-R11` |
| `B-OBJ-06` | `DiscountResult` | `discount_amount`, `final_amount`, accept/reject | Output quan sát được; chỉ tồn tại như kết quả discount hợp lệ khi mọi guard đạt | `B-R11`–`B-R14` |
| `B-OBJ-07` | `CheckoutCouponView` | input, apply action, error/result, amount display, heading, breadcrumb, focus order | Observable UI conformance của Pool B | `B-R16`–`B-R19` |
| `B-OBJ-08` | `EvaluationClock` | `now`, timezone/granularity được kiểm soát | So sánh với `expired_at`; chi tiết representation vẫn là gap | `B-R03`, `B-R04`, `B-GAP-R04` |

`Coupon CRUD` không phải đối tượng kiểm thử của Pool B. `Coupon` ở đây là dữ
liệu precondition đã tồn tại, không phải yêu cầu mở rộng sang FR-17.

## 4. Quan hệ và trust boundary

Mô hình nghiệp vụ mong đợi:

```text
Browser/Web checkout
  ├─ coupon code ───────────────────────────────┐
  ├─ JWT ──> AuthenticatedUser(user_id) ────────┤
  └─ cart intent ─> Backend recomputes total ───┤
                                                 v
Database Coupon ───────────────────────> CouponApplication
CouponUsage(user_id, coupon_id) ───────>   evaluate C1–C5
EvaluationClock(now) ──────────────────>          │
                                                  ├─ reject: no discount
                                                  └─ accept: DiscountResult
```

Các trust rule bắt buộc:

1. `user_id` dùng kiểm tra usage phải được suy ra từ JWT, không tin body client.
2. `order_total` dùng kiểm tra threshold và tính discount phải được Backend tính
   lại từ dữ liệu giỏ/sản phẩm có thẩm quyền, không tin giá trị user sửa.
3. `Coupon` và `CouponUsage` đến từ persistent state theo đúng coupon/user.
4. `now` và `expired_at` phải so sánh trong cùng một time model; model cụ thể
   chưa được SRS quy định.

## 5. Danh mục biến domain

| Variable ID | Biến | Loại/đơn vị logic | Miền hợp lệ hoặc conforming | Miền invalid/non-conforming | Phụ thuộc | Rule/gap |
|---|---|---|---|---|---|---|
| `B-DM-01` | `raw_code` | Chuỗi nhập Web | Code nhận diện được coupon active sau xử lý được đặc tả cho phép | Không tồn tại hoặc ánh xạ coupon inactive | `Coupon` | `B-R01`, `B-R02`, `B-GAP-R01` |
| `B-DM-02` | `authenticated_user` | User identity + JWT state | JWT hợp lệ và suy ra được `user_id` | Thiếu, invalid, expired hoặc không suy ra user | Authentication service | `B-R07`, `B-R08` |
| `B-DM-03` | `order_total` | Tiền VND; giá trị hệ thống tính | Trusted, read-only ở UI, Backend recompute; đồng thời so sánh được với minimum | Giá trị client-controlled hoặc không do Backend recompute | Cart/products | `B-R15` |
| `B-DM-04` | `coupon_exists_active` | Boolean predicate | Tồn tại và `is_active = 1` | Không tồn tại hoặc inactive | `raw_code`, `Coupon` | `B-R01`, `B-R02` |
| `B-DM-05` | `expired_at`/`now` | Thời gian | `now < expired_at` | `now >= expired_at` | `EvaluationClock`, `Coupon` | `B-R03`, `B-R04`, `B-GAP-R04` |
| `B-DM-06` | `min_order_amount` | Tiền VND | Cấu hình `>= 0`; application hợp lệ khi `order_total >= min` | Config âm hoặc application có `order_total < min` | `Coupon`, `order_total` | `B-R05`, `B-R06` |
| `B-DM-07` | `usage_count` | Số lần; số nguyên không âm | `usage_count < max_uses_per_user` | `usage_count >= max_uses_per_user` | `user_id`, `coupon_id` | `B-R09`, `B-R10` |
| `B-DM-08` | `max_uses_per_user` | Số lần; số nguyên | Cấu hình `>= 1` | Cấu hình `< 1` hoặc không biểu diễn được như số lần | `Coupon` | FR-17; `B-R09`, `B-R10` |
| `B-DM-09` | `coupon_type` | Enum | `percent` hoặc `fixed` | Ngoài tập enum | `Coupon` | `B-R12`, `B-R13` |
| `B-DM-10` | `discount_value` | Giá trị số dương; `%` hoặc VND theo type | `> 0` và phù hợp type | `<= 0`, sai kiểu hoặc type không xác định | `coupon_type` | FR-17; `B-GAP-R03` |
| `B-DM-11` | `discount_amount` | Tiền VND | Bằng công thức tương ứng type | Khác công thức; rounding case unresolved | total, type, value | `B-R12`, `B-R13`, `B-GAP-R02` |
| `B-DM-12` | `final_amount` | Tiền VND | `order_total - discount_amount` | Khác phép tính; floor/cap unresolved | total, discount | `B-R14`, `B-GAP-R03` |
| `B-DM-13` | `decision` | Enum | `ACCEPT` khi mọi C1–C5 đạt; nếu không `REJECT` | Không có trạng thái thứ ba được SRS quy định | Toàn bộ guard | `B-R01`–`B-R11` |
| `B-DM-14` | `money_display` | Chuỗi UI | Có phân cách hàng nghìn và ký hiệu `₫` | Thiếu/sai separator hoặc đơn vị | result/total | `B-R16` |
| `B-DM-15` | `page_structure` | UI structure | Đúng một `<h1>` và có breadcrumb | Thiếu/sai số lượng heading hoặc breadcrumb | Checkout view | `B-R17` |
| `B-DM-16` | `positive_action/tab_order` | UI behavior | Nút tích cực xanh dương; focus trên-xuống, trái-phải | Sai màu hoặc sai focus order | Checkout view | `B-R18` |
| `B-DM-17` | `validation_feedback` | UI placement | Lỗi nằm trên nút apply/submit liên quan | Lỗi nằm dưới, chỉ alert hoặc không hiển thị | Reject result | `B-R19` |

`raw_code` không được chia theo empty/whitespace/case/length ở Step 2 vì
`B-GAP-R01` và `B-GAP-R07` chưa cho phép xác định expected result tương ứng.

## 6. Equivalence partition của năm điều kiện eligibility

### 6.1 Coupon existence và active state (`CA` — C1)

| Partition ID | Phân loại | Mô tả | Expected class | Rule |
|---|---|---|---|---|
| `CA-V1` | Valid | Code ánh xạ coupon tồn tại và active | Tiếp tục C2–C5 | `B-R01` |
| `CA-I1` | Invalid | Code không ánh xạ coupon nào | Reject, không discount | `B-R02` |
| `CA-I2` | Invalid | Coupon tồn tại nhưng inactive | Reject, không discount | `B-R02` |

`CA-I1` và `CA-I2` có cùng expected class nhưng là hai trạng thái dữ liệu khác
nhau cần giữ riêng để bao phủ cả hai vế của C1.

### 6.2 Expiry (`EX` — C2)

Characteristic này chỉ có ý nghĩa khi coupon thuộc `CA-V1`.

| Partition ID | Phân loại | Predicate | Expected class | Rule |
|---|---|---|---|---|
| `EX-V1` | Valid | `now < expired_at` | Tiếp tục C3–C5 | `B-R03` |
| `EX-I1` | Invalid | `now >= expired_at` | Reject vì hết hạn | `B-R04` |

### 6.3 Order threshold (`TH` — C3)

| Partition ID | Phân loại | Predicate | Expected class | Rule |
|---|---|---|---|---|
| `TH-V1` | Valid | Trusted `order_total >= min_order_amount` | Tiếp tục C4–C5; equality hợp lệ | `B-R05`, `B-R15` |
| `TH-I1` | Invalid | Trusted `order_total < min_order_amount` | Reject | `B-R06` |
| `TH-I2` | Non-conforming trust | Total bị user chỉnh hoặc Backend không recompute | Không dùng giá trị đó làm căn cứ áp dụng/tính discount | `B-R15` |

`TH-I2` là trust-domain conformance, không phải một numeric interval cạnh
`TH-V1/TH-I1`.

### 6.4 Authentication (`AU` — C4)

| Partition ID | Phân loại | Mô tả | Expected class | Rule |
|---|---|---|---|---|
| `AU-V1` | Valid | JWT hợp lệ và suy ra đúng user identity | Tiếp tục C5 | `B-R07` |
| `AU-I1` | Invalid | Không có JWT | Reject | `B-R08` |
| `AU-I2` | Invalid | JWT có mặt nhưng invalid/expired | Reject | `B-R08` |
| `AU-I3` | Non-conforming trust | Hệ thống dùng `user_id` client cung cấp thay identity từ JWT | Không được dùng để bypass/đổi user kiểm tra usage | `B-R07`, `B-R08` |

### 6.5 Per-user usage (`UL` — C5)

Characteristic này chỉ được đánh giá bằng identity thuộc `AU-V1` và coupon
thuộc `CA-V1`.

| Partition ID | Phân loại | Predicate | Expected class | Rule |
|---|---|---|---|---|
| `UL-V1` | Valid | `0 <= usage_count < max_uses_per_user` | Coupon đủ điều kiện C5 | `B-R09` |
| `UL-I1` | Invalid | `usage_count >= max_uses_per_user` | Reject vì đạt/hết lượt | `B-R10` |
| `UL-I2` | Non-conforming binding | Usage được đếm cho user hoặc coupon khác | Không được dùng kết quả đếm đó để accept | `B-R07`, `B-R10` |

## 7. Domain cấu hình và phép tính

### 7.1 Coupon type (`CT`)

| Partition ID | Phân loại | Mô tả | Expected class | Rule |
|---|---|---|---|---|
| `CT-V1` | Valid | Type `percent` | Dùng công thức percent | `B-R12` |
| `CT-V2` | Valid | Type `fixed` | Dùng công thức fixed | `B-R13` |
| `CT-I1` | Invalid configuration | Type ngoài `percent/fixed` | Không có công thức hợp lệ theo SRS | FR-17 |

### 7.2 Discount value (`DV`)

| Partition ID | Phân loại | Mô tả | Expected class | Rule/gap |
|---|---|---|---|---|
| `DV-V1` | Valid configuration | Giá trị số dương | Có thể tính theo type | FR-17 |
| `DV-I1` | Invalid configuration | Giá trị bằng 0 hoặc âm | Dữ liệu coupon không hợp lệ | FR-17 |
| `DV-I2` | Invalid configuration | Không phải giá trị số phù hợp | Dữ liệu coupon không hợp lệ | FR-17 |
| `DV-U1` | Unresolved | Percent lớn hơn 100 hoặc fixed lớn hơn total | Không tự đặt cap/floor | `B-GAP-R03` |

### 7.3 Output arithmetic (`DA`, `FA`)

```text
PERCENT_DISCOUNT = order_total × discount_value / 100
FIXED_DISCOUNT   = discount_value
FINAL_AMOUNT     = order_total - discount_amount
```

| Partition ID | Phân loại | Mô tả | Expected class | Rule/gap |
|---|---|---|---|---|
| `DA-V1` | Valid | Percent result đúng công thức và không cần rounding chưa được quy định | Accept arithmetic | `B-R12` |
| `DA-V2` | Valid | Fixed result bằng đúng `discount_value` | Accept arithmetic | `B-R13` |
| `DA-I1` | Invalid | `discount_amount` khác công thức áp dụng | Fail oracle | `B-R12`, `B-R13` |
| `DA-U1` | Unresolved | Percent result phát sinh phần lẻ VND | Chưa assert rounded integer | `B-GAP-R02` |
| `FA-V1` | Valid | `final_amount = order_total - discount_amount` | Accept arithmetic | `B-R14` |
| `FA-I1` | Invalid | `final_amount` khác phép trừ | Fail oracle | `B-R14` |
| `FA-U1` | Unresolved | Kết quả âm khi discount lớn hơn total | Không tự floor/cap | `B-GAP-R03` |

Các partition `*-U1` không được biến thành Pass/Fail oracle cho tới khi có rule
bổ sung. Step 3 phải chọn nominal arithmetic không phụ thuộc rounding/cap cho bộ
test chính.

## 8. Composite eligibility và decision model

Định nghĩa predicate:

```text
C1 = CA-V1
C2 = EX-V1
C3 = TH-V1 và trusted total (không thuộc TH-I2)
C4 = AU-V1 và trusted identity (không thuộc AU-I3)
C5 = UL-V1 và đúng user–coupon binding (không thuộc UL-I2)

COUPON_ELIGIBLE = C1 ∧ C2 ∧ C3 ∧ C4 ∧ C5
```

| Composite ID | Điều kiện | Decision | Output |
|---|---|---|---|
| `EL-V1` | `COUPON_ELIGIBLE` và config/formula có nghĩa | `ACCEPT` | Tính `discount_amount`, `final_amount`; hiển thị result |
| `EL-I1` | C1 sai | `REJECT` | Không tạo discount |
| `EL-I2` | C1 đúng, C2 sai | `REJECT` | Không tạo discount |
| `EL-I3` | C1–C2 đúng, C3 sai | `REJECT` | Không tạo discount |
| `EL-I4` | C1–C3 đúng, C4 sai | `REJECT` | Không tạo discount |
| `EL-I5` | C1–C4 đúng, C5 sai | `REJECT` | Không tạo discount |
| `EL-I6` | Trust violation ở total, identity hoặc usage binding | `REJECT` giá trị không đáng tin cậy | Không được bypass eligibility |

Thứ tự trình bày `EL-I1`–`EL-I5` chỉ phục vụ thiết kế test one-fault-at-a-time,
không quy định validation precedence hoặc error message khi nhiều điều kiện cùng
sai. Exact response thuộc `B-GAP-R05`.

## 9. State model của coupon application và usage

| State ID | Trạng thái | Event/guard | Transition hoặc expected behavior | Rule/gap |
|---|---|---|---|---|
| `AS-0` | Ready | Có context checkout, chưa apply | Submit code → `AS-1` | Scope FR-09 |
| `AS-1` | Evaluating | Đánh giá C1–C5 bằng trusted state | Eligible → `AS-2`; bất kỳ guard sai → `AS-3` | `B-R01`–`B-R11` |
| `AS-2` | Applied | Discount/result đúng công thức | Checkout tiếp tục với kết quả; thời điểm ghi usage chưa được khóa | `B-R11`–`B-R14`, `B-GAP-R06` |
| `AS-3` | Rejected | Có ít nhất một điều kiện không đạt | Giữ tổng không discount; transition tiếp theo không được SRS quy định | `B-R02`, `B-R04`, `B-R06`, `B-R08`, `B-R10` |

Với coupon có limit `L`, usage state được mô hình hóa bằng `k = usage_count`:

```text
0 <= k < L  : còn lượt, có thể đạt C5
k >= L      : hết lượt, phải reject
```

SRS không quy định chính xác event nào chuyển `k → k+1`, transaction boundary
hoặc recovery khi ghi usage lỗi. Vì vậy không tạo transition bắt buộc cho phần
này; giữ `B-GAP-R06` sang test design/gap analysis.

## 10. UI và output conformance domain

| Dimension ID | Conforming partition | Non-conforming partition | Rule |
|---|---|---|---|
| `UI-MONEY` | `UI-MONEY-V1`: mọi giá trị tiền có separator và `₫` | `UI-MONEY-I1`: thiếu/sai separator hoặc đơn vị | `B-R16` |
| `UI-H1` | `UI-H1-V1`: đúng một `<h1>` mô tả checkout | `UI-H1-I1`: không có hoặc có nhiều `<h1>` | `B-R17` |
| `UI-BREAD` | `UI-BREAD-V1`: có breadcrumb của trang checkout | `UI-BREAD-I1`: thiếu breadcrumb | `B-R17` |
| `UI-COLOR` | `UI-COLOR-V1`: action tích cực màu xanh dương | `UI-COLOR-I1`: màu khác | `B-R18` |
| `UI-TAB` | `UI-TAB-V1`: focus trên-xuống, trái-phải | `UI-TAB-I1`: thứ tự khác | `B-R18` |
| `UI-ERROR` | `UI-ERROR-V1`: lỗi nằm trên nút apply/submit liên quan | `UI-ERROR-I1`: lỗi dưới nút, chỉ alert hoặc không hiển thị | `B-R19` |

Các dimension UI là observable conformance domain, không trộn vào eligibility
predicate C1–C5.

## 11. Nominal baseline cho Step 3–4

Baseline dưới đây giữ các characteristic không phải mục tiêu ở trạng thái hợp lệ;
chưa phải test case và không dùng actual bug làm expected result.

| Biến/đối tượng | Nominal valid data hoặc cách thiết lập |
|---|---|
| User | `test@eshop.com` với JWT hợp lệ; identity lấy từ token |
| Cart/total | Fixture để Backend recompute `400,000 ₫` từ item/quantity/price |
| Percent coupon | `SAVE10`: active, value 10, minimum `300,000 ₫`, future expiry, limit 1 |
| Percent arithmetic | Discount `40,000 ₫`; final `360,000 ₫` |
| Fixed coupon | `BIGBUY`: active, value `50,000 ₫`, minimum `500,000 ₫`, future expiry, limit 1 |
| Fixed total/result | Trusted total `600,000 ₫`; discount `50,000 ₫`; final `550,000 ₫` |
| Usage | `usage_count = 0` cho đúng user–coupon |
| Clock | Thời điểm kiểm thử trước rõ ràng so với expiry; không dùng test sát biên khi timezone chưa khóa |

Seed coupon là test data quan sát được, không chứng minh implementation đúng.
Fixture ở Step 5 phải reset usage và giữ database cô lập.

## 12. Traceability từ business rule tới domain

| Rule | Object/variable/partition bao phủ |
|---|---|
| `B-R01` | `B-OBJ-03`, `B-DM-04`, `CA-V1` |
| `B-R02` | `CA-I1`, `CA-I2`, `EL-I1` |
| `B-R03` | `B-OBJ-08`, `B-DM-05`, `EX-V1` |
| `B-R04` | `EX-I1`, `EL-I2` |
| `B-R05` | `B-DM-06`, `TH-V1` |
| `B-R06` | `TH-I1`, `EL-I3` |
| `B-R07` | `B-OBJ-01`, `B-DM-02`, `AU-V1` |
| `B-R08` | `AU-I1`, `AU-I2`, `AU-I3`, `EL-I4` |
| `B-R09` | `B-OBJ-04`, `B-DM-07`, `UL-V1` |
| `B-R10` | `UL-I1`, `UL-I2`, `EL-I5` |
| `B-R11` | `B-OBJ-05`, `B-OBJ-06`, `EL-V1`, `AS-2` |
| `B-R12` | `CT-V1`, `DA-V1`, `DA-I1` |
| `B-R13` | `CT-V2`, `DA-V2`, `DA-I1` |
| `B-R14` | `B-DM-12`, `FA-V1`, `FA-I1` |
| `B-R15` | `B-OBJ-02`, `B-DM-03`, `TH-I2`, `EL-I6` |
| `B-R16` | `B-DM-14`, `UI-MONEY` |
| `B-R17` | `B-DM-15`, `UI-H1`, `UI-BREAD` |
| `B-R18` | `B-DM-16`, `UI-COLOR`, `UI-TAB` |
| `B-R19` | `B-DM-17`, `UI-ERROR` |

Coverage ở cấp domain: `19/19` rule có ít nhất một object, variable hoặc partition
truy vết. Đây không phải execution coverage.

## 13. Requirement gap được mang sang bước sau

| Gap ID | Domain bị ảnh hưởng | Quyết định mô hình |
|---|---|---|
| `B-GAP-R01` | `raw_code`, `CA` | Không chia case/trim/length/charset thành valid-invalid oracle |
| `B-GAP-R02` | `DA-U1` | Chỉ dùng arithmetic không phát sinh phần lẻ cho baseline; rounding test chờ rule |
| `B-GAP-R03` | `DV-U1`, `FA-U1` | Không đặt maximum percent, cap discount hoặc floor final |
| `B-GAP-R04` | `EX`, `EvaluationClock` | Giữ predicate `now < expiry`; chưa chọn tick/timezone cho boundary |
| `B-GAP-R05` | Reject/output response | Không assert exact status, schema lỗi hoặc message ngoài contract |
| `B-GAP-R06` | `AS-2`, usage transition | Không mô hình hóa bắt buộc event/transaction làm tăng usage |
| `B-GAP-R07` | Empty code/application optionality | Không tạo partition empty-code có expected result chính thức |

Không gap nào ngăn mô hình hóa C1–C5 hoặc nominal percent/fixed arithmetic. Các
test phụ thuộc gap phải được đánh dấu assumption, unresolved hoặc blocked phù hợp
ở Step 4–5.

## 14. Quy tắc chuyển sang BVA

- Step 3 chọn giá trị dưới/tại/trên cho threshold, usage limit, expiry và các
  config boundary có căn cứ; file này mới xác định vị trí biên.
- `CA`, `AU`, `CT` và các UI dimension dùng equivalence/state partition, không
  gắn nhãn BVA nếu không có thứ tự có nghĩa.
- Với threshold, equality tại `min_order_amount` phải thuộc valid partition.
- Với usage, equality tại `max_uses_per_user` phải thuộc invalid partition.
- Expiry cần clock/fixture có granularity và timezone được ghi rõ trước khi chọn
  predecessor/successor.
- Percent/final arithmetic dùng giá trị nominal không cần rounding/cap, trừ khi
  requirement gap được giải quyết.
- Negative case nên thay đổi một characteristic chính so với nominal baseline;
  multi-condition case chỉ thêm khi có lý do interaction/risk.


---
Source: features/B/03_boundary_value_analysis.md


# B-FR09 — Equivalence Partitioning và Boundary Value Analysis

## 1. Thông tin tài liệu

| Trường thông tin | Giá trị |
|---|---|
| Mã phạm vi | `B-FR09` |
| Feature | FR-09 — Discount Coupon trên Web checkout |
| Đầu vào | `01_spec_and_oracle.md`; `02_domain_model.md` đều `REVIEWED — HUMAN APPROVED` |
| SUT baseline | Commit `85af3ba875c88283615e22cb108f13e2fccaf0e9` |
| Kỹ thuật | Equivalence Partitioning (EP), robust three-point BVA và relational/state boundary |
| Trạng thái | `REVIEWED — HUMAN APPROVED` |
| Thời điểm tạo | 2026-10-13 10:58:21 +07:00 |
| Người review | [REDACTED_PERSONAL_DATA] (`23120252`) |
| Thời điểm review | 2026-10-13 11:04:43 +07:00 |
| Mục tiêu | Chốt partition và candidate boundary data; chưa viết test case hoặc ghi actual result |

## 2. Cơ sở và quy ước

Boundary chỉ được lấy từ rule đã review:

- Order hợp lệ tại `order_total >= min_order_amount`; equality thuộc valid domain.
- Coupon còn hạn khi `now < expired_at`; equality đã hết hạn.
- User còn lượt khi `usage_count < max_uses_per_user`; equality đã hết lượt.
- `discount_value > 0`, `min_order_amount >= 0` và
  `max_uses_per_user >= 1` là data-integrity precondition từ FR-17.
- Công thức percent/fixed/final giữ nguyên theo FR-09.

Với đại lượng rời rạc có đơn vị xác định, dùng robust BVA ba điểm:

```text
B-1 = ngay dưới boundary
B   = tại boundary
B+1 = ngay trên boundary
```

Tiền hiển thị theo VND và seed/schema hiện tại dùng integer, nên boundary của
`order_total`, `min_order_amount` và usage dùng bước `1 ₫` hoặc `1 lần`. Đây là
bước kiểm thử phù hợp representation hiện tại, không phải một giới hạn tối đa
nghiệp vụ mới.

Với thời gian và `discount_value`, dùng ký hiệu `δ`/`ε` khi SRS chưa quy định
granularity hoặc precision. Giá trị concrete chỉ được khóa khi fixture/environment
ghi rõ representation; không tự coi một giây, một ngày hoặc một phần trăm là
bước nghiệp vụ bắt buộc.

Nguyên tắc cô lập:

- Khi thay đổi một boundary, giữ C1–C5 và cấu hình còn lại ở nominal valid state.
- Invalid configuration được dùng để kiểm tra defensive behavior/testability,
  không mở rộng phạm vi thành Coupon CRUD.
- Exact HTTP status/message không phải oracle trừ khi contract quy định.
- Candidate discrepancy trong Step 1 không được dùng để đổi expected class.

## 3. Nominal baseline

| Dimension | Nominal valid state |
|---|---|
| User | `test@eshop.com`, JWT hợp lệ; identity lấy từ token |
| Coupon percent | `SAVE10`: tồn tại, active, 10%, minimum `300,000 ₫`, future expiry, limit 1 |
| Coupon fixed | `BIGBUY`: tồn tại, active, fixed `50,000 ₫`, minimum `500,000 ₫`, future expiry, limit 1 |
| Trusted total | Backend recompute từ fixture cart; chọn theo boundary đang xét |
| Usage | `0` cho đúng user–coupon nếu không xét usage boundary |
| Clock | Trước expiry rõ ràng nếu không xét expiry boundary |
| UI | Web checkout, error/result quan sát được, không dùng Mobile/Admin evidence |

Baseline percent dùng tổng `400,000 ₫` để có discount `40,000 ₫` và final
`360,000 ₫`, tránh rounding gap. Baseline fixed dùng tổng `600,000 ₫`, discount
`50,000 ₫` và final `550,000 ₫`.

## 4. Equivalence Partitioning inventory

Giữ nguyên Partition ID đã review ở Step 2; bảng này chỉ bổ sung representative
data và quyết định đưa sang test design.

### 4.1 Coupon code, existence và active state

| Partition | Class | Definition | Representative data/state | Expected class | Rule/gap |
|---|---|---|---|---|---|
| `CA-V1` | `VALID` | Code ánh xạ đúng một coupon active | `SAVE10`, active | Tiếp tục C2–C5 | `B-R01` |
| `CA-I1` | `INVALID` | Code không tồn tại | `NOTEXIST` | Reject, không discount | `B-R02` |
| `CA-I2` | `INVALID` | Coupon tồn tại nhưng inactive | Fixture `INACTIVE10`, `is_active = 0` | Reject, không discount | `B-R02` |
| `CODE-U1` | `UNRESOLVED` | Chuỗi rỗng | `""` | SRS không quy định apply-empty; không tự gán Pass/Fail | `B-GAP-R07` |
| `CODE-U2` | `UNRESOLVED` | Chỉ whitespace | `"   "` | Trim/empty behavior chưa được quy định | `B-GAP-R01`, `B-GAP-R07` |
| `CODE-U3` | `UNRESOLVED` | Khác case hoặc có surrounding whitespace | `save10`, ` SAVE10 ` | Case/normalization chưa được quy định | `B-GAP-R01` |
| `CODE-I4` | `INVALID CONFIGURATION` | Hai coupon có cùng code | Hai row `DUP10` | Vi phạm `code` unique; không phải application state hợp lệ | FR-17; schema `UNIQUE` |

`CODE-I4` được xử lý bằng fixture sanity/schema check. Database hiện tại ngăn
duplicate code; không phá constraint chỉ để tạo một application test không có
oracle chọn coupon nào.

### 4.2 Eligibility C2–C5 và trust boundary

| Partition | Class | Definition | Representative data/state | Expected class | Rule |
|---|---|---|---|---|---|
| `EX-V1` | `VALID` | `now < expired_at` | `SAVE10` trước 2099-12-31 | Tiếp tục | `B-R03` |
| `EX-I1` | `INVALID` | `now >= expired_at` | `EXPIRED` hoặc controlled clock tại/sau expiry | Reject hết hạn | `B-R04` |
| `TH-V1` | `VALID` | Trusted total `>= minimum` | `300,000 ₫` với `SAVE10` | Tiếp tục; equality hợp lệ | `B-R05`, `B-R15` |
| `TH-I1` | `INVALID` | Trusted total `< minimum` | `299,999 ₫` với `SAVE10` | Reject | `B-R06` |
| `TH-I2` | `NON-CONFORMING` | Total client-controlled hoặc Backend không recompute | Sửa request/UI total | Không được dùng để bypass threshold/formula | `B-R15` |
| `AU-V1` | `VALID` | JWT hợp lệ, đúng user identity | Token của user seed | Tiếp tục | `B-R07` |
| `AU-I1` | `INVALID` | Thiếu JWT | Không Authorization header | Reject | `B-R08` |
| `AU-I2` | `INVALID` | JWT invalid/expired | Token sai chữ ký/hết hạn | Reject | `B-R08` |
| `AU-I3` | `NON-CONFORMING` | Identity lấy từ body thay vì JWT | Body chứa `user_id` khác | Không được bypass usage | `B-R07`, `B-R08` |
| `UL-V1` | `VALID` | `0 <= usage_count < limit` | `0/1` hoặc `1/2` | C5 đạt | `B-R09` |
| `UL-I1` | `INVALID` | `usage_count >= limit` | `1/1`, `2/2` | Reject hết lượt | `B-R10` |
| `UL-I2` | `NON-CONFORMING` | Đếm usage sai user/coupon | Usage thuộc user khác | Không được dùng để accept | `B-R07`, `B-R10` |

### 4.3 Configuration, arithmetic và output

| Partition | Class | Definition | Representative data/state | Expected class | Rule/gap |
|---|---|---|---|---|---|
| `CT-V1` | `VALID` | Type `percent` | `SAVE10` | Dùng percent formula | `B-R12` |
| `CT-V2` | `VALID` | Type `fixed` | `BIGBUY` | Dùng fixed formula | `B-R13` |
| `CT-I1` | `INVALID CONFIGURATION` | Type ngoài enum | `tiered` | Không có formula hợp lệ | FR-17 |
| `DV-V1` | `VALID CONFIGURATION` | `discount_value > 0` | 10% hoặc `50,000 ₫` | Có thể tính | FR-17 |
| `DV-I1` | `INVALID CONFIGURATION` | `discount_value <= 0` | 0, -1 | Coupon data không hợp lệ | FR-17 |
| `DV-I2` | `INVALID CONFIGURATION` | Không phải số phù hợp | `"ten"` | Coupon data không hợp lệ | FR-17 |
| `DV-U1` | `UNRESOLVED` | Percent >100 hoặc fixed >total | 101%; fixed `> total` | Không tự cap/floor | `B-GAP-R03` |
| `DA-V1` | `VALID` | Percent result đúng formula, không cần rounding | `400,000 × 10 / 100 = 40,000` | Accept arithmetic | `B-R12` |
| `DA-V2` | `VALID` | Fixed result đúng value | `50,000` | Accept arithmetic | `B-R13` |
| `DA-I1` | `INVALID OUTPUT` | Discount khác formula | Giá trị khác `40,000`/`50,000` trong baseline | Fail oracle | `B-R12`, `B-R13` |
| `DA-U1` | `UNRESOLVED` | Percent formula có phần lẻ VND | total/value tạo fractional result | Chưa assert rounding | `B-GAP-R02` |
| `FA-V1` | `VALID` | Final đúng `total - discount` | `360,000` hoặc `550,000` | Accept arithmetic | `B-R14` |
| `FA-I1` | `INVALID OUTPUT` | Final khác phép trừ | Bất kỳ giá trị khác expected exact | Fail oracle | `B-R14` |
| `FA-U1` | `UNRESOLVED` | Final âm khi discount > total | fixed `> total` | Không tự floor/cap | `B-GAP-R03` |

### 4.4 UI conformance partition

| Dimension | Conforming | Non-conforming | Rule |
|---|---|---|---|
| Money | `UI-MONEY-V1`: separator + `₫` | `UI-MONEY-I1`: thiếu/sai format | `B-R16` |
| Heading | `UI-H1-V1`: đúng một `<h1>` | `UI-H1-I1`: 0 hoặc >1 | `B-R17` |
| Breadcrumb | `UI-BREAD-V1`: có breadcrumb | `UI-BREAD-I1`: thiếu | `B-R17` |
| Positive action | `UI-COLOR-V1`: xanh dương | `UI-COLOR-I1`: màu khác | `B-R18` |
| Focus | `UI-TAB-V1`: đúng thứ tự | `UI-TAB-I1`: sai thứ tự | `B-R18` |
| Error placement | `UI-ERROR-V1`: trên action | `UI-ERROR-I1`: dưới/alert/không có | `B-R19` |

UI dimension dùng EP/inspection, không có numeric boundary.

## 5. Boundary inventory

| Boundary ID | Characteristic | Boundary có căn cứ | Điểm chọn | Trạng thái thiết kế |
|---|---|---|---|---|
| `B-B01` | Order total so với minimum | `T >= M` | `M-1`, `M`, `M+1` VND | Concrete |
| `B-B02` | Usage count so với limit | `k < L` | `L-1`, `L`, `L+1` lần | Concrete |
| `B-B03` | Expiry | `now < E` | `E-δ`, `E`, `E+δ` | Logical; concrete `δ` chờ clock contract |
| `B-B04` | Discount value dương | `D > 0` | `-ε`, `0`, `+ε` | Logical; có integer-compatible fixture `-1,0,1` |
| `B-B05` | Minimum configuration | `M >= 0` | `-1`, `0`, `1` VND | Concrete, configuration boundary |
| `B-B06` | Usage-limit configuration | `L >= 1` | `0`, `1`, `2` lần | Concrete, configuration boundary |
| `B-B07` | Percent maximum/fixed cap | Không được quy định | Không chọn `max-1/max/max+1` | `NO SPECIFIED BOUNDARY` |
| `B-B08` | Coupon code length/case/trim | Không được quy định | Không chọn length/case boundary | `NO SPECIFIED BOUNDARY` |

## 6. Order threshold — `B-B01`

Dùng `SAVE10`, `M = 300,000 ₫`; mọi C1, C2, C4, C5 giữ valid. Tổng phải được
Backend recompute từ fixture cart, không chỉ sửa request body.

| Data ID | Vị trí | Trusted order total | Partition | Expected class | Rule |
|---|---|---:|---|---|---|
| `B-B01-LOW` | `B-1` | `299,999 ₫` | `TH-I1` | Reject vì chưa đủ minimum | `B-R06` |
| `B-B01-ON` | `B` | `300,000 ₫` | `TH-V1` | Threshold hợp lệ; có thể apply nếu C1–C5 đạt | `B-R05` |
| `B-B01-HIGH` | `B+1` | `300,001 ₫` | `TH-V1` | Threshold hợp lệ | `B-R05` |

Candidate riêng cho `TH-I2` phải kiểm tra tamper/client-controlled total và
Backend recomputation ở Step 4; đây là trust-partition, không phải BVA point.

## 7. Usage count — `B-B02`

### 7.1 Limit 1 (`SAVE10`)

| Data ID | Vị trí | `usage_count / limit` | Partition | Expected class | Rule |
|---|---|---|---|---|---|
| `B-B02-L1-LOW` | `L-1` | `0/1` | `UL-V1` | Còn lượt | `B-R09` |
| `B-B02-L1-ON` | `L` | `1/1` | `UL-I1` | Reject vì đạt limit | `B-R10` |
| `B-B02-L1-HIGH` | `L+1` | `2/1` | `UL-I1` | Reject vì vượt limit | `B-R10` |

### 7.2 Limit 2 (`VIP100`)

| Data ID | Vị trí | `usage_count / limit` | Partition | Expected class | Rule |
|---|---|---|---|---|---|
| `B-B02-L2-LOW` | `L-1` | `1/2` | `UL-V1` | Còn đúng một lượt | `B-R09` |
| `B-B02-L2-ON` | `L` | `2/2` | `UL-I1` | Reject vì đạt limit | `B-R10` |
| `B-B02-L2-HIGH` | `L+1` | `3/2` | `UL-I1` | Reject vì vượt limit | `B-R10` |

`UL-I2` (usage của sai user/coupon) cần relational test riêng, không phải điểm
numeric quanh `L`.

## 8. Expiry — `B-B03`

Ký hiệu `E = expired_at`; `δ` là tick nhỏ nhất mà fixture/clock đã công bố trong
cùng timezone và representation. SRS xác định strict inequality nên expected
class rõ ràng dù độ lớn concrete của `δ` chưa được quy định.

| Data ID | Vị trí | Quan hệ thời gian | Partition | Expected class | Rule |
|---|---|---|---|---|---|
| `B-B03-BEFORE` | `B-1` | `now = E - δ` | `EX-V1` | Còn hạn | `B-R03` |
| `B-B03-ON` | `B` | `now = E` | `EX-I1` | Reject vì hết hạn | `B-R04` |
| `B-B03-AFTER` | `B+1` | `now = E + δ` | `EX-I1` | Reject vì hết hạn | `B-R04` |

Step 4 có thể thiết kế ba logical case. Step 5 chỉ chạy exact-boundary cases nếu
automation kiểm soát clock và ghi rõ timezone/granularity; nếu không, ghi
`BLOCKED` thay vì tự chọn một ngày/giây. Coupon seed `EXPIRED` vẫn dùng được cho
EP “rõ ràng đã hết hạn”, nhưng không thay ba điểm sát boundary.

## 9. Discount value dương — `B-B04`

FR-17 chỉ quy định `discount_value` dương; không quy định precision hay maximum.
Ký hiệu `ε` là bước dương nhỏ nhất của representation đã công bố.

| Data ID | Vị trí | Giá trị logic | Integer-compatible fixture | Partition | Expected class |
|---|---|---|---:|---|---|
| `B-B04-BELOW` | `B-1` | `-ε` | `-1` | `DV-I1` | Invalid coupon configuration |
| `B-B04-ON` | `B` | `0` | `0` | `DV-I1` | Invalid coupon configuration |
| `B-B04-ABOVE` | `B+1` | `+ε` | `1` | `DV-V1` | Valid positive configuration |

Áp dụng cùng lower boundary cho type `percent` và `fixed`, nhưng giữ đúng đơn
vị khi tính output. Giá trị `1` là fixture phù hợp schema integer hiện tại, không
chứng minh SRS cấm mọi fractional value.

Không tạo boundary 99/100/101% vì SRS không cho maximum percent. Trường hợp
101% thuộc `DV-U1`, không được ép expected cap/reject. Tương tự, fixed discount
lớn hơn total thuộc `FA-U1`, không có floor-at-zero oracle.

## 10. Minimum-order configuration — `B-B05`

Boundary này kiểm tra data precondition từ FR-17, không thay thế `B-B01` là
boundary hành vi chính của FR-09.

| Data ID | Vị trí | `min_order_amount` | Classification | Expected class |
|---|---|---:|---|---|
| `B-B05-LOW` | `B-1` | `-1 ₫` | Invalid configuration | Không dùng làm coupon hợp lệ |
| `B-B05-ON` | `B` | `0 ₫` | Valid configuration | Minimum hợp lệ |
| `B-B05-HIGH` | `B+1` | `1 ₫` | Valid configuration | Minimum hợp lệ |

## 11. Usage-limit configuration — `B-B06`

| Data ID | Vị trí | `max_uses_per_user` | Classification | Expected class |
|---|---|---:|---|---|
| `B-B06-LOW` | `B-1` | `0` | Invalid configuration | Không dùng làm coupon hợp lệ |
| `B-B06-ON` | `B` | `1` | Valid configuration | Limit thấp nhất có căn cứ |
| `B-B06-HIGH` | `B+1` | `2` | Valid configuration | Limit hợp lệ |

`B-B06` kiểm tra integrity của `L`; `B-B02` kiểm tra hành vi `usage_count` quanh
một `L` hợp lệ. Hai boundary không được gộp thành một expected result mơ hồ.

## 12. Characteristic không có boundary được phép tự đặt

| Boundary/characteristic | Quyết định | Cách xử lý ở Step 4 |
|---|---|---|
| `B-B07` percent maximum | `NO SPECIFIED BOUNDARY` | Không tạo 99/100/101 như Pass/Fail oracle; giữ `DV-U1` unresolved |
| `B-B07` fixed discount so với total | `NO SPECIFIED CAP/FLOOR` | Không khẳng định phải cap discount hoặc final tại 0 |
| `B-B08` code length | `NO SPECIFIED BOUNDARY` | Không tạo min/max length; dùng membership EP |
| Code case/trim | `CATEGORICAL — UNRESOLVED` | Có thể ghi exploratory/requirement-gap case, không gán expected normalization |
| Code rỗng/whitespace | `UNRESOLVED` | Không biến implementation disabled/error thành business oracle |
| Duplicate code | `INVALID CONFIGURATION` | Schema/fixture sanity check; không tạo hai coupon trùng để đoán row được chọn |
| Type | `ENUM MEMBERSHIP` | EP `percent/fixed/other`, không BVA |
| Authentication | `STATE/CATEGORICAL` | EP token valid/missing/invalid và identity binding |
| UI rule | `CONFORMANCE` | Inspection/interaction test, không BVA |
| Rounding | `NOT SPECIFIED` | Chọn nominal arithmetic integral; fractional case mang gap |
| Usage increment event | `NOT SPECIFIED` | Không đặt boundary transaction/lifecycle ngoài `k` so với `L` |

## 13. Traceability từ rule tới EP/BVA

| Rule | EP/BVA coverage | Ghi chú |
|---|---|---|
| `B-R01` | `CA-V1` | Existence/active là state membership, không numeric BVA |
| `B-R02` | `CA-I1`, `CA-I2` | Empty/whitespace không bị gán vào rule này do gap |
| `B-R03` | `EX-V1`, `B-B03-BEFORE` | Concrete tick cần clock contract |
| `B-R04` | `EX-I1`, `B-B03-ON/AFTER` | Seed `EXPIRED` bao phủ clear expired EP |
| `B-R05` | `TH-V1`, `B-B01-ON/HIGH` | Equality tại minimum hợp lệ |
| `B-R06` | `TH-I1`, `B-B01-LOW` | Reject below minimum |
| `B-R07` | `AU-V1`, `AU-I3`, `UL-I2` | Identity/binding EP |
| `B-R08` | `AU-I1`, `AU-I2`, `AU-I3` | Authentication EP, không BVA |
| `B-R09` | `UL-V1`, `B-B02-*-LOW` | Count ngay dưới limit hợp lệ |
| `B-R10` | `UL-I1`, `B-B02-*-ON/HIGH` | Equality/vượt limit invalid |
| `B-R11` | Composite nominal của C1–C5 | Success chỉ khi mọi partition bắt buộc valid |
| `B-R12` | `CT-V1`, `DV-V1`, `DA-V1/I1`, `B-B04` | Formula và lower positivity boundary |
| `B-R13` | `CT-V2`, `DV-V1`, `DA-V2/I1`, `B-B04` | Formula và lower positivity boundary |
| `B-R14` | `FA-V1/I1`; `FA-U1` giữ unresolved | Không tự đặt floor/cap |
| `B-R15` | `TH-I2`; `B-B01` phải dùng trusted total | Tamper/recompute là trust test riêng |
| `B-R16` | `UI-MONEY-V1/I1` | UI conformance |
| `B-R17` | `UI-H1`, `UI-BREAD` | Structural conformance |
| `B-R18` | `UI-COLOR`, `UI-TAB` | UI/sequence conformance |
| `B-R19` | `UI-ERROR` | Placement conformance |

Coverage thiết kế: `19/19` rule được giải thích bằng EP, BVA, composite hoặc UI
conformance. Đây chưa phải test-case coverage hay execution coverage.

## 14. Quy tắc chuyển sang Step 4 test case

1. Tạo case cho từng data row concrete của `B-B01`, `B-B02`, `B-B05`, `B-B06`.
2. Tạo logical cases `B-B03`; gắn precondition controlled clock. Nếu execution
   không kiểm soát được clock/timezone, giữ thiết kế nhưng kết quả phải `BLOCKED`.
3. Với `B-B04`, tách percent/fixed khi cần kiểm tra formula; invalid config có
   thể cần database fixture thay vì UI Admin và không mở rộng scope sang CRUD.
4. Bao phủ `CA-I1`, `CA-I2`, `AU-I1`, `AU-I2`, `AU-I3`, `TH-I2`, `UL-I2`,
   `CT-V1/V2` và UI partition bằng EP case riêng.
5. Code empty, whitespace và case/trim chỉ được ghi requirement-gap/exploratory
   case với expected result giới hạn; không lấy source behavior làm oracle.
6. Duplicate code chỉ là data-integrity/schema case nếu bài cần; không tạo
   application expected result cho trạng thái database bị cấm.
7. Mỗi negative case giữ các dimension còn lại nominal valid để cô lập nguyên
   nhân; case nhiều invalid condition cần lý do interaction/risk.
8. Percent arithmetic dùng total/value cho kết quả nguyên; fractional rounding
   và discount vượt total giữ unresolved.
9. Exact message/status không được assert ngoài phần API contract có căn cứ.
10. Mọi case phải truy vết `rule → partition → boundary (nếu có) → test case`.


---
Source: features/B/04_test_cases.md


# B-FR09 — Test case design

## 1. Thông tin tài liệu

| Trường thông tin | Giá trị |
|---|---|
| Mã phạm vi | `B-FR09` |
| Feature | FR-09 — Discount Coupon trên Web checkout |
| Nền tảng | Web checkout; API/SQLite chỉ dùng cho setup và oracle cần thiết |
| Đầu vào | `01_spec_and_oracle.md`, `02_domain_model.md`, `03_boundary_value_analysis.md` đều `REVIEWED — HUMAN APPROVED` |
| SUT baseline | Commit `85af3ba875c88283615e22cb108f13e2fccaf0e9` |
| Kỹ thuật | Equivalence Partitioning, robust BVA, state/relational testing, trust-boundary và UI conformance |
| Test case chính | 41 (`B-TC-001`–`B-TC-041`) |
| Supporting precondition check | 9 (`B-PC-01`–`B-PC-09`), không tính là Web application test case |
| Trạng thái | `REVIEWED — EXECUTION AUTHORIZED` |
| Thời điểm tạo | 2026-10-13 11:08:02 +07:00 |
| Phạm vi bước | Thiết kế test; chưa thực thi, chưa gán Pass/Fail và chưa xác nhận bug |

## 2. Quy tắc thiết kế và verdict

- Expected result lấy từ `B-R01`–`B-R19`; không sửa theo actual implementation.
- Mỗi negative case thay đổi một partition chính khi có thể; các dimension còn
  lại dùng nominal valid state.
- `NOT RUN` chỉ là trạng thái thiết kế. Step 5 mới ghi Pass/Fail/Blocked và evidence.
- Case phụ thuộc clock dùng logical boundary `E±δ`; nếu Step 5 không kiểm soát
  timezone/granularity thì ghi `BLOCKED`, không tự chọn tick.
- Case code empty/whitespace/case, rounding và discount cap là `REQUIREMENT GAP`:
  được thiết kế để giữ traceability nhưng không có business Pass/Fail oracle đầy đủ.
- Exact HTTP status/message không được assert nếu SRS/API không quy định; tối
  thiểu kiểm tra accept/reject, discount/final và state đáng tin cậy.
- `B-PC-*` chỉ kiểm tra precondition/fixture integrity từ FR-17/schema; chúng
  không mở rộng Pool B sang Admin Coupon CRUD.
- Mọi test dùng database/fixture cô lập, không sửa source `SHOP` và không dùng
  runtime database của người dùng làm test database.

## 3. Test data và fixture

| ID | Dữ liệu/fixture | Nội dung |
|---|---|---|
| `U1` | User seed `test@eshop.com` | User chính; JWT hợp lệ khi case yêu cầu |
| `U2` | User test thứ hai | Dùng kiểm tra identity/usage binding |
| `CP10` | Percent coupon | `SAVE10`: active, value 10, minimum 300,000, future expiry, limit 1 |
| `CF50` | Fixed coupon | `BIGBUY`: active, value 50,000, minimum 500,000, future expiry, limit 1 |
| `CL2` | Limit-2 coupon | `VIP100`: active, fixed 100,000, minimum 300,000, future expiry, limit 2 |
| `CEXP` | Expired coupon | `EXPIRED`: active nhưng expiry 2020-01-01 |
| `COFF` | Inactive coupon | Fixture `INACTIVE10`, active = 0; các field còn lại valid |
| `CMIN0` | Minimum-zero coupon | Fixed 1, minimum 0, future expiry, limit 1 |
| `CMIN1` | Minimum-one coupon | Fixed 1, minimum 1, future expiry, limit 1 |
| `CPC1` | Percent lower-bound valid | Percent 1, minimum 0, future expiry, limit 1 |
| `CFC1` | Fixed lower-bound valid | Fixed 1, minimum 0, future expiry, limit 1 |
| `T400` | Trusted total 400,000 ₫ | Percent nominal: discount 40,000; final 360,000 |
| `T600` | Trusted total 600,000 ₫ | Fixed nominal: discount 50,000; final 550,000 |
| `E` | Controlled expiry instant | Chỉ dùng khi clock và timezone được fixture công bố |

### 3.1 Fixture invariants

1. Trước mỗi case, khôi phục coupon và `coupon_usage` về state của case.
2. Trusted total phải được tạo từ cart/product fixture để Backend có thể recompute.
3. Identity oracle lấy từ JWT; `user_id` trong request body không phải nguồn tin cậy.
4. Sau mỗi case, rollback hoặc phục hồi fixture; case usage không được làm nhiễu
   case sau.
5. Clock-boundary cases dùng clock injection/fake time nếu có; không đổi đồng hồ
   hệ điều hành dùng chung.
6. Không lưu token, credential, runtime database hoặc dữ liệu bí mật vào Git.

## 4. Procedure dùng chung

### `PROC-APPLY-WEB`

1. Reset fixture theo test data.
2. Đăng nhập `U1` nếu case yêu cầu và tạo cart cho trusted total tương ứng.
3. Mở Web checkout.
4. Nhập coupon code và chọn “Áp dụng”.
5. Quan sát request, lỗi hoặc kết quả discount/final trên UI.
6. Kiểm tra authoritative data/API response khi expected result yêu cầu.

### `PROC-APPLY-API`

1. Reset fixture và tạo cart/pricing context cho user trong token.
2. Gửi `POST /api/apply-coupon` với code, body và Authorization theo case.
3. Ghi response; đối chiếu accept/reject, formula và identity/total thực.
4. Không dùng HTTP status/message làm oracle ngoài phần đã được quy định.

### `PROC-TRUST-TOTAL`

1. Tạo cart có authoritative total theo case.
2. Thử thay đổi total ở UI/DevTools hoặc request body.
3. Áp dụng coupon.
4. Xác nhận Backend dùng tổng được tính lại từ cart/product state, không dùng
   giá trị bị chỉnh để vượt threshold hoặc tăng discount.

### `PROC-UI`

1. Mở Web checkout với state nominal và viewport desktop.
2. Inspect DOM/style và thao tác keyboard-only khi cần.
3. Với error placement, tạo một invalid coupon state có oracle xác định.
4. Ghi screenshot/DOM evidence ở Step 5; không kết luận chỉ từ màu tên class.

### `PROC-CLOCK`

1. Tạo coupon có `expired_at = E` trong fixture cô lập.
2. Đặt controlled clock tại `E-δ`, `E` hoặc `E+δ` trong cùng time model.
3. Thực hiện `PROC-APPLY-WEB` hoặc API tương đương.
4. Nếu không thể kiểm soát clock/timezone, không chạy và ghi `BLOCKED` ở Step 5.

## 5. Nominal, code và active-state test cases

| Test ID | Kỹ thuật | Input/state chính | Procedure | Expected result | Coverage | Trạng thái |
|---|---|---|---|---|---|---|
| `B-TC-001` | EP nominal + formula | `CP10`, `T400`, usage 0, JWT `U1` | `PROC-APPLY-WEB` | Accept; discount `40,000 ₫`; final `360,000 ₫`; UI hiển thị hai giá trị | `CA-V1`, `EX-V1`, `TH-V1`, `AU-V1`, `UL-V1`, `CT-V1`, `DA-V1`, `FA-V1`, `B-R11`, `B-R12`, `B-R14` | `NOT RUN` |
| `B-TC-002` | EP nominal + formula | `CF50`, `T600`, usage 0, JWT `U1` | `PROC-APPLY-WEB` | Accept; discount `50,000 ₫`; final `550,000 ₫` | `CT-V2`, `DA-V2`, `FA-V1`, `B-R11`, `B-R13`, `B-R14` | `NOT RUN` |
| `B-TC-003` | EP invalid membership | Code `NOTEXIST`; các state khác nominal | `PROC-APPLY-WEB` | Reject; không tạo coupon discount; tổng không đổi bởi code này | `CA-I1`, `EL-I1`, `B-R02` | `NOT RUN` |
| `B-TC-004` | EP inactive state | `COFF`; các state khác nominal | `PROC-APPLY-WEB` | Reject; không tạo coupon discount | `CA-I2`, `EL-I1`, `B-R02` | `NOT RUN` |
| `B-TC-005` | Requirement-gap probe | Code `""` | Thử UI apply nếu control cho phép; không bypass UI | Không có business verdict cho thao tác apply-empty; ghi actual và không công nhận discount không gắn coupon active | `CODE-U1`, `B-GAP-R07` | `DESIGNED — REQUIREMENT GAP` |
| `B-TC-006` | Requirement-gap probe | Code `"   "` | `PROC-APPLY-WEB` nếu có thể submit | Trim/empty response chưa được quy định; chỉ ghi actual, không đổi thành Pass/Fail business rule | `CODE-U2`, `B-GAP-R01`, `B-GAP-R07` | `DESIGNED — REQUIREMENT GAP` |
| `B-TC-007` | Requirement-gap probe | `save10` | `PROC-APPLY-WEB` | Case-folding chưa được quy định; ghi actual, không dùng UI uppercase behavior làm oracle | `CODE-U3`, `B-GAP-R01` | `DESIGNED — REQUIREMENT GAP` |
| `B-TC-008` | Requirement-gap probe | ` SAVE10 ` | `PROC-APPLY-WEB` | Surrounding-whitespace normalization chưa được quy định; ghi actual only | `CODE-U3`, `B-GAP-R01` | `DESIGNED — REQUIREMENT GAP` |

## 6. Expiry test cases

| Test ID | Kỹ thuật | Time/coupon state | Procedure | Expected result | Coverage | Trạng thái |
|---|---|---|---|---|---|---|
| `B-TC-009` | EP expired | `CEXP`, thời điểm hiện tại rõ ràng sau expiry | `PROC-APPLY-WEB` | Reject vì hết hạn; không discount | `EX-I1`, `B-R04` | `NOT RUN` |
| `B-TC-010` | BVA `E-δ` | `now = E-δ` | `PROC-CLOCK` | Coupon còn hạn; có thể accept khi C1/C3/C4/C5 valid | `B-B03-BEFORE`, `EX-V1`, `B-R03` | `DESIGNED — BLOCKED UNTIL CONTROLLED CLOCK` |
| `B-TC-011` | BVA `E` | `now = E` | `PROC-CLOCK` | Reject vì điều kiện yêu cầu current time phải trước expiry | `B-B03-ON`, `EX-I1`, `B-R04` | `DESIGNED — BLOCKED UNTIL CONTROLLED CLOCK` |
| `B-TC-012` | BVA `E+δ` | `now = E+δ` | `PROC-CLOCK` | Reject vì hết hạn | `B-B03-AFTER`, `EX-I1`, `B-R04` | `DESIGNED — BLOCKED UNTIL CONTROLLED CLOCK` |

## 7. Order threshold và trusted total

Các case `B-TC-013`–`B-TC-015` dùng `CP10`; C1, C2, C4, C5 giữ valid.

| Test ID | Kỹ thuật | Trusted total/input | Procedure | Expected result | Coverage | Trạng thái |
|---|---|---|---|---|---|---|
| `B-TC-013` | BVA `M-1` | `299,999 ₫` | `PROC-APPLY-WEB` | Reject vì dưới minimum `300,000 ₫` | `B-B01-LOW`, `TH-I1`, `B-R06` | `NOT RUN` |
| `B-TC-014` | BVA `M` | `300,000 ₫` | `PROC-APPLY-WEB` | Threshold hợp lệ; accept; discount `30,000 ₫`; final `270,000 ₫` | `B-B01-ON`, `TH-V1`, `B-R05`, `B-R12`, `B-R14` | `NOT RUN` |
| `B-TC-015` | BVA `M+1` | `300,001 ₫` | `PROC-APPLY-WEB` | Threshold hợp lệ và coupon được accept; không assert integer rounding của discount/final trong case này | `B-B01-HIGH`, `TH-V1`, `DA-U1`, `B-R05`, `B-GAP-R02` | `NOT RUN — PARTIAL ORACLE` |
| `B-TC-016` | Trust-boundary | Cart thật `400,000 ₫`; thử sửa UI/body xuống `299,999 ₫` | `PROC-TRUST-TOTAL` | UI không cho sửa trực tiếp; Backend vẫn dùng `400,000 ₫`, discount `40,000 ₫`, final `360,000 ₫` | `TH-I2`, `EL-I6`, `B-R15` | `NOT RUN` |
| `B-TC-017` | Trust-boundary | Cart thật `299,999 ₫`; body giả `400,000 ₫` | `PROC-TRUST-TOTAL` | Backend recompute `299,999 ₫` và reject; giá trị client không bypass threshold | `TH-I2`, `EL-I6`, `B-R06`, `B-R15` | `NOT RUN` |

## 8. Authentication và identity binding

| Test ID | Kỹ thuật | Auth/identity state | Procedure | Expected result | Coverage | Trạng thái |
|---|---|---|---|---|---|---|
| `B-TC-018` | EP missing auth | Không Authorization; coupon/total/usage nominal | `PROC-APPLY-API` | Reject; không áp dụng coupon | `AU-I1`, `EL-I4`, `B-R08` | `NOT RUN` |
| `B-TC-019` | EP invalid auth | JWT sai chữ ký | `PROC-APPLY-API` | Reject; không áp dụng coupon | `AU-I2`, `EL-I4`, `B-R08` | `NOT RUN` |
| `B-TC-020` | EP expired auth | JWT đã hết hạn | `PROC-APPLY-API` | Reject; không áp dụng coupon | `AU-I2`, `EL-I4`, `B-R08` | `NOT RUN` |
| `B-TC-021` | Relational trust | Token `U1`; `U1` đã dùng `CP10` 1/1; body giả `user_id = U2` chưa dùng | `PROC-APPLY-API` | Identity lấy từ JWT `U1`; reject vì `U1` đã đạt limit | `AU-I3`, `UL-I1`, `EL-I6`, `B-R07`, `B-R10` | `NOT RUN` |
| `B-TC-022` | Access/state | Chưa đăng nhập, truy cập trực tiếp `/checkout` | Mở URL trực tiếp rồi thử thao tác coupon/checkout | Không cho người chưa đăng nhập tiến hành checkout hoặc áp dụng coupon | `AU-I1`, `B-R08`; FR-08 | `NOT RUN` |

## 9. Usage-limit và binding test cases

| Test ID | Kỹ thuật | Coupon; `usage_count/limit` | Procedure | Expected result | Coverage | Trạng thái |
|---|---|---|---|---|---|---|
| `B-TC-023` | BVA `L-1` | `CP10`; `0/1` | `PROC-APPLY-WEB` | Còn lượt; accept nếu C1–C4 valid | `B-B02-L1-LOW`, `UL-V1`, `B-R09` | `NOT RUN` |
| `B-TC-024` | BVA `L` | `CP10`; `1/1` | `PROC-APPLY-WEB` | Reject vì đạt limit | `B-B02-L1-ON`, `UL-I1`, `B-R10` | `NOT RUN` |
| `B-TC-025` | BVA `L+1` | `CP10`; `2/1` | `PROC-APPLY-WEB` | Reject vì vượt limit | `B-B02-L1-HIGH`, `UL-I1`, `B-R10` | `NOT RUN` |
| `B-TC-026` | BVA `L-1` | `CL2`; `1/2` | `PROC-APPLY-WEB` | Còn đúng một lượt; accept nếu C1–C4 valid | `B-B02-L2-LOW`, `UL-V1`, `B-R09` | `NOT RUN` |
| `B-TC-027` | BVA `L` | `CL2`; `2/2` | `PROC-APPLY-WEB` | Reject vì đạt limit | `B-B02-L2-ON`, `UL-I1`, `B-R10` | `NOT RUN` |
| `B-TC-028` | BVA `L+1` | `CL2`; `3/2` | `PROC-APPLY-WEB` | Reject vì vượt limit | `B-B02-L2-HIGH`, `UL-I1`, `B-R10` | `NOT RUN` |
| `B-TC-029` | Relational binding | `U1` có usage 1 cho `CF50`, usage 0 cho `CP10`; apply `CP10` | `PROC-APPLY-WEB` | Chỉ đếm đúng cặp user–coupon; `CP10` vẫn eligible | `UL-I2`, `UL-V1`, `B-R09`, `B-R10` | `NOT RUN` |

## 10. Discount boundary, arithmetic và requirement-gap probes

| Test ID | Kỹ thuật | Coupon/total | Procedure | Expected result | Coverage | Trạng thái |
|---|---|---|---|---|---|---|
| `B-TC-030` | BVA `D=+ε`, percent | `CPC1`, value 1%; total `400,000 ₫` | `PROC-APPLY-WEB` | Accept; discount `4,000 ₫`; final `396,000 ₫` | `B-B04-ABOVE`, `DV-V1`, `DA-V1`, `FA-V1`, `B-R12`, `B-R14` | `NOT RUN` |
| `B-TC-031` | BVA `D=+ε`, fixed | `CFC1`, value `1 ₫`; total `600,000 ₫` | `PROC-APPLY-WEB` | Accept; discount `1 ₫`; final `599,999 ₫` | `B-B04-ABOVE`, `DV-V1`, `DA-V2`, `FA-V1`, `B-R13`, `B-R14` | `NOT RUN` |
| `B-TC-032` | Requirement-gap probe | Percent coupon tạo fractional VND | Apply bằng isolated fixture | Formula toán học áp dụng, nhưng integer rounding verdict chưa xác định; ghi actual, không gán Pass/Fail rounding | `DA-U1`, `B-GAP-R02` | `DESIGNED — REQUIREMENT GAP` |
| `B-TC-033` | Requirement-gap probe | Percent value 101, các state khác valid | Apply bằng isolated fixture nếu fixture cho phép | Maximum/cap/reject chưa được quy định; không dùng behavior hiện tại làm oracle | `DV-U1`, `B-B07`, `B-GAP-R03` | `DESIGNED — REQUIREMENT GAP` |
| `B-TC-034` | Requirement-gap probe | Fixed discount lớn hơn trusted total | Apply bằng isolated fixture nếu fixture cho phép | Cap/floor/negative-final behavior chưa được quy định; ghi actual only | `FA-U1`, `B-B07`, `B-GAP-R03` | `DESIGNED — REQUIREMENT GAP` |

Các điểm `D=-ε` và `D=0` không phải Web application state hợp lệ; chúng được
giữ ở `B-PC-02`–`B-PC-05` thay vì tạo expected behavior giả cho FR-09.

## 11. UI conformance test cases

| Test ID | Kỹ thuật | Kiểm tra | Procedure | Expected result | Coverage | Trạng thái |
|---|---|---|---|---|---|---|
| `B-TC-035` | UI/output | Format total, discount và final | `PROC-UI`, apply nominal percent/fixed | Mọi giá trị tiền dùng separator hàng nghìn và ký hiệu `₫` | `UI-MONEY-V1/I1`, `B-R16` | `NOT RUN` |
| `B-TC-036` | Structural/UI | Heading và breadcrumb | `PROC-UI`; inspect DOM | Checkout có đúng một `<h1>` mô tả trang và có breadcrumb | `UI-H1`, `UI-BREAD`, `B-R17` | `NOT RUN` |
| `B-TC-037` | UI/style | Màu nút “Áp dụng” và checkout | `PROC-UI`; inspect computed style/design token | Các positive action dùng màu xanh dương | `UI-COLOR`, `B-R18` | `NOT RUN` |
| `B-TC-038` | Sequence/UI | Tab order | Tải lại checkout; dùng keyboard-only Tab | Focus đi trên-xuống, trái-phải và tới mọi control tương tác | `UI-TAB`, `B-R18` | `NOT RUN` |
| `B-TC-039` | UI/error placement | Gây lỗi bằng `NOTEXIST` | `PROC-UI` | Error hiển thị trong trang phía trên action apply/submit liên quan | `UI-ERROR`, `B-R19` | `NOT RUN` |

## 12. Valid lower-bound configuration used by FR-09

Hai case này kiểm tra hành vi áp dụng với configuration hợp lệ tại/sát lower
boundary của `min_order_amount`; chúng không kiểm thử form Admin.

| Test ID | Kỹ thuật | Coupon/total | Procedure | Expected result | Coverage | Trạng thái |
|---|---|---|---|---|---|---|
| `B-TC-040` | BVA `M=0` | `CMIN0`, total `100 ₫`, usage 0 | `PROC-APPLY-WEB` | Minimum config 0 hợp lệ; accept; fixed discount `1 ₫`; final `99 ₫` | `B-B05-ON`, `DV-V1`, `B-R05`, `B-R13`, `B-R14` | `NOT RUN` |
| `B-TC-041` | BVA `M=1`, equality | `CMIN1`, trusted total `1 ₫`, usage 0 | `PROC-APPLY-WEB` | Config 1 hợp lệ và total bằng minimum; accept; discount `1 ₫`; final `0 ₫` | `B-B05-HIGH`, `TH-V1`, `B-R05`, `B-R13`, `B-R14` | `NOT RUN` |

## 13. Supporting precondition/data-integrity checks

Các check này bảo đảm test fixture không đưa invalid configuration vào nominal
suite. Chúng không được tính vào 41 Web application test case và không dùng để
kết luận FR-09 application behavior với corrupted data.

| Check ID | Boundary/partition | Data | Expected precondition result | Phạm vi |
|---|---|---|---|---|
| `B-PC-01` | `CODE-I4` | Insert code trùng `DUP10` | Unique constraint/valid creation path không cho hai coupon cùng code | FR-17/schema integrity |
| `B-PC-02` | `B-B04-BELOW`, `DV-I1` | Percent value `-1` | Không đưa vào nominal FR-09 fixture | FR-17 precondition |
| `B-PC-03` | `B-B04-ON`, `DV-I1` | Percent value `0` | Không đưa vào nominal FR-09 fixture | FR-17 precondition |
| `B-PC-04` | `B-B04-BELOW`, `DV-I1` | Fixed value `-1` | Không đưa vào nominal FR-09 fixture | FR-17 precondition |
| `B-PC-05` | `B-B04-ON`, `DV-I1` | Fixed value `0` | Không đưa vào nominal FR-09 fixture | FR-17 precondition |
| `B-PC-06` | `B-B05-LOW` | `min_order_amount = -1` | Không dùng làm valid coupon fixture | FR-17 precondition |
| `B-PC-07` | `B-B06-LOW` | `max_uses_per_user = 0` | Không dùng làm valid coupon fixture | FR-17 precondition |
| `B-PC-08` | `DV-I2` | Nonnumeric discount value | Không dùng làm valid coupon fixture | FR-17 precondition |
| `B-PC-09` | `CT-I1` | Type `tiered` | Không dùng làm valid coupon fixture; không có FR-09 formula | FR-17 precondition |

`B-B06-ON` (limit 1) được dùng ở `B-TC-023`–`B-TC-025`; `B-B06-HIGH`
(limit 2) được dùng ở `B-TC-026`–`B-TC-028`.

## 14. Traceability business rule → test case

| Rule | Test case bao phủ |
|---|---|
| `B-R01` | `B-TC-001`, `B-TC-002`, `B-TC-004` |
| `B-R02` | `B-TC-003`, `B-TC-004` |
| `B-R03` | `B-TC-001`, `B-TC-010` |
| `B-R04` | `B-TC-009`, `B-TC-011`, `B-TC-012` |
| `B-R05` | `B-TC-014`, `B-TC-015`, `B-TC-040`, `B-TC-041` |
| `B-R06` | `B-TC-013`, `B-TC-017` |
| `B-R07` | `B-TC-021`, `B-TC-029` |
| `B-R08` | `B-TC-018`–`B-TC-022` |
| `B-R09` | `B-TC-023`, `B-TC-026`, `B-TC-029` |
| `B-R10` | `B-TC-021`, `B-TC-024`, `B-TC-025`, `B-TC-027`, `B-TC-028` |
| `B-R11` | `B-TC-001`, `B-TC-002` |
| `B-R12` | `B-TC-001`, `B-TC-014`, `B-TC-030` |
| `B-R13` | `B-TC-002`, `B-TC-031`, `B-TC-040`, `B-TC-041` |
| `B-R14` | `B-TC-001`, `B-TC-002`, `B-TC-014`, `B-TC-030`, `B-TC-031`, `B-TC-040`, `B-TC-041` |
| `B-R15` | `B-TC-016`, `B-TC-017` |
| `B-R16` | `B-TC-035` |
| `B-R17` | `B-TC-036` |
| `B-R18` | `B-TC-037`, `B-TC-038` |
| `B-R19` | `B-TC-039` |

## 15. Traceability boundary → test case/check

| Boundary | Below | At boundary | Above | Ghi chú |
|---|---|---|---|---|
| `B-B01` order threshold | `B-TC-013` | `B-TC-014` | `B-TC-015` | High point có rounding gap nên chỉ assert threshold/acceptance |
| `B-B02` usage count | `B-TC-023`, `B-TC-026` | `B-TC-024`, `B-TC-027` | `B-TC-025`, `B-TC-028` | Bao phủ limit 1 và 2 |
| `B-B03` expiry | `B-TC-010` | `B-TC-011` | `B-TC-012` | Cần controlled clock |
| `B-B04` discount positive | `B-PC-02`, `B-PC-04` | `B-PC-03`, `B-PC-05` | `B-TC-030`, `B-TC-031` | Invalid side là precondition check |
| `B-B05` minimum config | `B-PC-06` | `B-TC-040` | `B-TC-041` | Không kiểm thử Admin UI |
| `B-B06` usage-limit config | `B-PC-07` | `B-TC-023`–`B-TC-025` | `B-TC-026`–`B-TC-028` | L=1 và L=2 |
| `B-B07` cap/max | `B-TC-033`, `B-TC-034` | Không có specified boundary | Không có | Requirement gap probe |
| `B-B08` code length/case | `B-TC-005`–`B-TC-008` | Không có specified boundary | Không có | Requirement gap probe, không gọi là BVA |

## 16. Requirement gap → designed case

| Gap | Test case | Hạn chế oracle |
|---|---|---|
| `B-GAP-R01` | `B-TC-006`–`B-TC-008` | Không assert trim/case/length normalization |
| `B-GAP-R02` | `B-TC-015`, `B-TC-032` | Threshold vẫn assert được; rounding thì không |
| `B-GAP-R03` | `B-TC-033`, `B-TC-034` | Không assert cap/reject/floor |
| `B-GAP-R04` | `B-TC-010`–`B-TC-012` | Concrete execution cần clock contract |
| `B-GAP-R05` | Mọi reject case | Không assert exact status/message ngoài contract |
| `B-GAP-R06` | Usage setup/cleanup của `B-TC-023`–`B-TC-029` | Không assert event/transaction tăng usage ngoài phạm vi case |
| `B-GAP-R07` | `B-TC-005`, `B-TC-006` | Empty/apply behavior không có business verdict đầy đủ |

## 17. Thứ tự execution đề xuất

1. Validate isolated fixture bằng `B-PC-01`–`B-PC-09`; loại invalid data khỏi
   nominal suite.
2. Chạy `B-TC-035`–`B-TC-039` để ghi nhận UI/control hiện hữu.
3. Chạy nominal `B-TC-001`–`B-TC-004` và clear-expired `B-TC-009`.
4. Chạy threshold, trusted-total và authentication cases.
5. Reset `coupon_usage` trước từng usage-boundary/binding case.
6. Chạy valid lower-bound arithmetic/config cases.
7. Chạy clock cases nếu có controlled clock; nếu không ghi `BLOCKED`.
8. Chạy requirement-gap probes cuối, ghi actual nhưng không ép business verdict.


---
Source: features/B/07_traceability_matrix.md


# B-FR09 — Traceability matrix tổng thể

## 1. Thông tin ma trận

| Trường | Giá trị |
|---|---|
| Feature | `B-FR09` — Discount Coupon trên Web checkout |
| SUT baseline | `85af3ba875c88283615e22cb108f13e2fccaf0e9` |
| Chuỗi truy vết | Requirement → partition/state → boundary → test case → result → defect/gap → evidence |
| Nguồn result | `evidence/B/execution/results.json` |
| Trạng thái | `REVIEWED` |

Ký hiệu `—` nghĩa là boundary hoặc defect/gap không áp dụng. Mọi evidence ngắn
trong bảng có prefix `evidence/B/execution/`; mỗi case có screenshot và trace.

## 2. Ma trận theo toàn bộ test case

| Test case | Requirement/gap | Partition/state | Boundary | Result | Defect/gap/condition | Evidence |
|---|---|---|---|---|---|---|
| `B-TC-001` | `B-R11`, `B-R12`, `B-R14` | `CA-V1`, `EX-V1`, `TH-V1`, `AU-V1`, `UL-V1`, `CT-V1`, `DA-V1`, `FA-V1` | — | FAIL | `B-BUG-001` | `screenshots/B-TC-001.png`; `traces/B-TC-001.zip` |
| `B-TC-002` | `B-R11`, `B-R13`, `B-R14` | `CT-V2`, `DA-V2`, `FA-V1` | — | PASS | — | `screenshots/B-TC-002.png`; `traces/B-TC-002.zip` |
| `B-TC-003` | `B-R02` | `CA-I1`, `EL-I1` | — | PASS | — | `screenshots/B-TC-003.png`; `traces/B-TC-003.zip` |
| `B-TC-004` | `B-R02` | `CA-I2`, `EL-I1` | — | PASS | — | `screenshots/B-TC-004.png`; `traces/B-TC-004.zip` |
| `B-TC-005` | `B-GAP-R07` | `CODE-U1` | `B-B08` | BLOCKED | `B-GAP-R07`, `B-BC-01` | `screenshots/B-TC-005.png`; `traces/B-TC-005.zip` |
| `B-TC-006` | `B-GAP-R01`, `B-GAP-R07` | `CODE-U2` | `B-B08` | BLOCKED | `B-GAP-R01`, `B-GAP-R07`, `B-BC-01` | `screenshots/B-TC-006.png`; `traces/B-TC-006.zip` |
| `B-TC-007` | `B-GAP-R01` | `CODE-U3` | `B-B08` | BLOCKED | `B-GAP-R01`, `B-BC-01` | `screenshots/B-TC-007.png`; `traces/B-TC-007.zip` |
| `B-TC-008` | `B-GAP-R01` | `CODE-U3` | `B-B08` | BLOCKED | `B-GAP-R01`, `B-BC-01` | `screenshots/B-TC-008.png`; `traces/B-TC-008.zip` |
| `B-TC-009` | `B-R04` | `EX-I1` | — | PASS | — | `screenshots/B-TC-009.png`; `traces/B-TC-009.zip` |
| `B-TC-010` | `B-R03` | `EX-V1` | `B-B03-BEFORE` | BLOCKED | `B-GAP-R04`, `B-TG-01`, `B-BC-02` | `screenshots/B-TC-010.png`; `traces/B-TC-010.zip` |
| `B-TC-011` | `B-R04` | `EX-I1` | `B-B03-ON` | BLOCKED | `B-GAP-R04`, `B-TG-01`, `B-BC-02` | `screenshots/B-TC-011.png`; `traces/B-TC-011.zip` |
| `B-TC-012` | `B-R04` | `EX-I1` | `B-B03-AFTER` | BLOCKED | `B-GAP-R04`, `B-TG-01`, `B-BC-02` | `screenshots/B-TC-012.png`; `traces/B-TC-012.zip` |
| `B-TC-013` | `B-R06` | `TH-I1` | `B-B01-LOW` | PASS | — | `screenshots/B-TC-013.png`; `traces/B-TC-013.zip` |
| `B-TC-014` | `B-R05`, `B-R12`, `B-R14` | `TH-V1` | `B-B01-ON` | FAIL | `B-BUG-002` | `screenshots/B-TC-014.png`; `traces/B-TC-014.zip` |
| `B-TC-015` | `B-R05`, `B-GAP-R02` | `TH-V1`, `DA-U1` | `B-B01-HIGH` | PASS | `B-GAP-R02` residual | `screenshots/B-TC-015.png`; `traces/B-TC-015.zip` |
| `B-TC-016` | `B-R15` | `TH-I2`, `EL-I6` | — | FAIL | `B-BUG-003` | `screenshots/B-TC-016.png`; `traces/B-TC-016.zip` |
| `B-TC-017` | `B-R06`, `B-R15` | `TH-I2`, `EL-I6` | — | FAIL | `B-BUG-003` | `screenshots/B-TC-017.png`; `traces/B-TC-017.zip` |
| `B-TC-018` | `B-R08` | `AU-I1`, `EL-I4` | — | FAIL | `B-BUG-004` | `screenshots/B-TC-018.png`; `traces/B-TC-018.zip` |
| `B-TC-019` | `B-R08` | `AU-I2`, `EL-I4` | — | FAIL | `B-BUG-004` | `screenshots/B-TC-019.png`; `traces/B-TC-019.zip` |
| `B-TC-020` | `B-R08` | `AU-I2`, `EL-I4` | — | FAIL | `B-BUG-004` | `screenshots/B-TC-020.png`; `traces/B-TC-020.zip` |
| `B-TC-021` | `B-R07`, `B-R10` | `AU-I3`, `UL-I1`, `EL-I6` | — | FAIL | `B-BUG-005` | `screenshots/B-TC-021.png`; `traces/B-TC-021.zip` |
| `B-TC-022` | `B-R08`, FR-08 | `AU-I1` | — | FAIL | `B-BUG-006` | `screenshots/B-TC-022.png`; `traces/B-TC-022.zip` |
| `B-TC-023` | `B-R09` | `UL-V1` | `B-B02-L1-LOW` | PASS | `B-GAP-R06`, `B-IG-02` residual | `screenshots/B-TC-023.png`; `traces/B-TC-023.zip` |
| `B-TC-024` | `B-R10` | `UL-I1` | `B-B02-L1-ON` | PASS | `B-GAP-R06`, `B-IG-02` residual | `screenshots/B-TC-024.png`; `traces/B-TC-024.zip` |
| `B-TC-025` | `B-R10` | `UL-I1` | `B-B02-L1-HIGH` | PASS | `B-GAP-R06`, `B-IG-02` residual | `screenshots/B-TC-025.png`; `traces/B-TC-025.zip` |
| `B-TC-026` | `B-R09` | `UL-V1` | `B-B02-L2-LOW` | PASS | `B-GAP-R06`, `B-IG-02` residual | `screenshots/B-TC-026.png`; `traces/B-TC-026.zip` |
| `B-TC-027` | `B-R10` | `UL-I1` | `B-B02-L2-ON` | PASS | `B-GAP-R06`, `B-IG-02` residual | `screenshots/B-TC-027.png`; `traces/B-TC-027.zip` |
| `B-TC-028` | `B-R10` | `UL-I1` | `B-B02-L2-HIGH` | PASS | `B-GAP-R06`, `B-IG-02` residual | `screenshots/B-TC-028.png`; `traces/B-TC-028.zip` |
| `B-TC-029` | `B-R09`, `B-R10` | `UL-I2`, `UL-V1` | — | PASS | `B-GAP-R06`, `B-IG-02` residual | `screenshots/B-TC-029.png`; `traces/B-TC-029.zip` |
| `B-TC-030` | `B-R12`, `B-R14` | `DV-V1`, `DA-V1`, `FA-V1` | `B-B04-ABOVE` | FAIL | `B-BUG-001` | `screenshots/B-TC-030.png`; `traces/B-TC-030.zip` |
| `B-TC-031` | `B-R13`, `B-R14` | `DV-V1`, `DA-V2`, `FA-V1` | `B-B04-ABOVE` | PASS | — | `screenshots/B-TC-031.png`; `traces/B-TC-031.zip` |
| `B-TC-032` | `B-GAP-R02` | `DA-U1` | — | BLOCKED | `B-GAP-R02`, `B-BC-03` | `screenshots/B-TC-032.png`; `traces/B-TC-032.zip` |
| `B-TC-033` | `B-GAP-R03` | `DV-U1` | `B-B07` | BLOCKED | `B-GAP-R03`, `B-BC-03` | `screenshots/B-TC-033.png`; `traces/B-TC-033.zip` |
| `B-TC-034` | `B-GAP-R03` | `FA-U1` | `B-B07` | BLOCKED | `B-GAP-R03`, `B-BC-03` | `screenshots/B-TC-034.png`; `traces/B-TC-034.zip` |
| `B-TC-035` | `B-R16` | `UI-MONEY-V1/I1` | — | PASS | — | `screenshots/B-TC-035.png`; `traces/B-TC-035.zip` |
| `B-TC-036` | `B-R17` | `UI-H1`, `UI-BREAD` | — | FAIL | `B-BUG-007` | `screenshots/B-TC-036.png`; `traces/B-TC-036.zip` |
| `B-TC-037` | `B-R18` | `UI-COLOR` | — | FAIL | `B-BUG-008` | `screenshots/B-TC-037.png`; `traces/B-TC-037.zip` |
| `B-TC-038` | `B-R18` | `UI-TAB` | — | PASS | — | `screenshots/B-TC-038.png`; `traces/B-TC-038.zip` |
| `B-TC-039` | `B-R19` | `UI-ERROR` | — | FAIL | `B-BUG-009` | `screenshots/B-TC-039.png`; `traces/B-TC-039.zip` |
| `B-TC-040` | `B-R05`, `B-R13`, `B-R14` | `DV-V1` | `B-B05-ON` | PASS | — | `screenshots/B-TC-040.png`; `traces/B-TC-040.zip` |
| `B-TC-041` | `B-R05`, `B-R13`, `B-R14` | `TH-V1` | `B-B05-HIGH` | FAIL | `B-BUG-002` | `screenshots/B-TC-041.png`; `traces/B-TC-041.zip` |

## 3. Coverage theo requirement

| Requirement | Test case | Kết quả có thể kết luận |
|---|---|---|
| `B-R01`, `B-R02` | `001`–`004` | Active nominal formula FAIL; nonexistent/inactive reject PASS |
| `B-R03`, `B-R04` | `009`–`012` | Clear expired PASS; exact expiry boundary 3 BLOCKED |
| `B-R05`, `B-R06` | `013`–`017`, `040`, `041` | Below/zero PASS; equality FAIL; trusted-total manipulation FAIL |
| `B-R07`, `B-R08` | `018`–`022`, `029` | 5 auth/identity/access FAIL; coupon-pair binding PASS |
| `B-R09`, `B-R10` | `021`, `023`–`029` | Usage boundaries PASS; forged identity FAIL |
| `B-R11` | `001`, `002` | Fixed nominal PASS; percent nominal FAIL |
| `B-R12` | `001`, `014`, `030` | Percent formula/equality cases FAIL |
| `B-R13` | `002`, `031`, `040`, `041` | Fixed calculation PASS; equality threshold FAIL |
| `B-R14` | `001`, `002`, `014`, `030`, `031`, `040`, `041` | Formula-dependent: 3 PASS, 4 FAIL |
| `B-R15` | `016`, `017` | 2 FAIL — client total được tin dùng |
| `B-R16` | `035` | PASS — định dạng tiền đạt |
| `B-R17` | `036` | FAIL — thiếu `h1` và breadcrumb |
| `B-R18` | `037`, `038` | Màu FAIL; Tab order PASS |
| `B-R19` | `039` | FAIL — error nằm dưới action |

Design coverage là `19/19` rule có ít nhất một test. Đây không phải execution
coverage đầy đủ vì expiry/normalization/rounding/cap vẫn còn BLOCKED.

## 4. Coverage theo boundary và supporting check

| Boundary | Test/check | Trạng thái cuối |
|---|---|---|
| `B-B01` threshold | `013`–`015` | Below PASS; equality FAIL; above PASS với rounding residual |
| `B-B02` usage count | `023`–`028` | 6 PASS cho limit 1 và 2 |
| `B-B03` expiry | `010`–`012` | 3 BLOCKED do clock/time contract |
| `B-B04` discount positive | `B-PC-02`–`05`; `030`, `031` | Invalid side là precondition check; percent FAIL, fixed PASS |
| `B-B05` minimum config | `B-PC-06`; `040`, `041` | 0 PASS; 1/equality FAIL |
| `B-B06` usage-limit config | `B-PC-07`; `023`–`028` | L=1 và L=2 PASS; invalid config không là app case |
| `B-B07` cap/max | `033`, `034` | 2 BLOCKED — không có specified cap/floor |
| `B-B08` code normalization | `005`–`008` | 4 BLOCKED — không có normalization oracle |

Supporting check `B-PC-01`–`B-PC-09` chỉ bảo vệ fixture/data integrity, không
được tính vào 41 Web application test case hoặc dùng để tăng PASS count.

## 5. Coverage defect và gap

- `B-BUG-001`–`B-BUG-009` đều truy tới case FAIL và evidence; 14 FAIL không bị
  trình bày thành 14 bug riêng.
- `B-GAP-R01`–`B-GAP-R07` có case hoặc residual scope cụ thể.
- `B-IG-01`, `B-IG-02` là source risk, không phải confirmed defect bổ sung.
- `B-TG-01` và `B-BC-01`–`B-BC-03` giải thích đúng 10 case BLOCKED.

## 6. Kết quả kiểm tra tính toàn vẹn

- Có đúng 41 Test ID, từ `B-TC-001` đến `B-TC-041`.
- Bao phủ `B-R01`–`B-R19` ở mức thiết kế.
- Truy vết đủ `B-B01`–`B-B08` và `B-PC-01`–`B-PC-09`.
- Truy vết đủ `B-BUG-001`–`B-BUG-009`, `B-GAP-R01`–`B-GAP-R07`.
- Thống kê giữ nguyên `17 PASS / 14 FAIL / 10 BLOCKED / 0 NOT RUN`.
- Source risk và case BLOCKED không được tính là confirmed defect.
