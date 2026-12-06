# HW02 Pool A — recovered source test basis

Source: HW2/23120252_HW02_AI_DomainTesting_084/features/A. Original IDs and expected results retained; historical design, not HW04 execution evidence.


---
Source: features/A/01_spec_and_oracle.md


# A-FR03 — Đặc tả và test oracle

## 1. Thông tin phân tích

| Trường thông tin | Giá trị |
|---|---|
| Mã phạm vi | `A-FR03` |
| Feature | Quên mật khẩu và đặt lại mật khẩu (2 bước) |
| Nền tảng | Web |
| SUT baseline | Commit `85af3ba875c88283615e22cb108f13e2fccaf0e9` |
| Kỹ thuật sẽ áp dụng | `Domain Testing`, sau đó `Boundary Value Analysis` |
| Trạng thái tài liệu | `REVIEWED — PROJECT SOURCE BASELINE` |
| Thời điểm review | 2026-10-09T17:45:40+07:00 |
| Phạm vi của bước | Chốt rule, nguồn và oracle; chưa thiết kế hoặc thực thi test case |

## 2. Kết luận về nguồn test oracle

`SHOP/README.md` là test oracle nghiệp vụ chính vì phần mở đầu của file xác định
rõ đây là **System Requirements Specification**, mô tả **yêu cầu nghiệp vụ đúng**
và được dùng để thiết kế test case trước khi kiểm thử implementation. Phần hướng
dẫn kiểm thử trong `SHOP/setup_guide.md` tiếp tục yêu cầu bám sát SRS và cho biết
SUT được cố ý cài nhiều bug.

Thứ tự sử dụng nguồn:

1. `SHOP/README.md`: oracle cho business rule, GUI rule và security rule.
2. `SHOP/api_specification.md`: contract về endpoint, request và response đã công bố.
3. `SHOP/setup_guide.md`: cách chạy SUT và xác nhận vai trò của SRS.
4. Source code, database schema và smoke evidence: xác định đường thực thi,
   actual implementation và discrepancy; không ghi đè oracle trong SRS.

Hai README trong `frontend-web` và `frontend-admin` chỉ là nội dung mặc định của
Vite, không bổ sung business rule. Không tìm thấy file Markdown nào khác trong
`SHOP` chứa rule cho FR-03.

## 3. Phạm vi source review

| Nhóm | Nội dung đã review | Kết quả dùng cho A-FR03 |
|---|---|---|
| Toàn bộ Markdown | Năm file `.md` trong `SHOP` | Xác định SRS, API contract, cách chạy và loại hai README mặc định khỏi nguồn nghiệp vụ |
| Backend | `backend/server.js`, `backend/database.js`, package/config liên quan | Xác định hai endpoint, cách sinh/lưu/xóa OTP, schema và cách cập nhật mật khẩu |
| Frontend Web | Router, `ForgotPassword.jsx`, `Register.jsx` và cấu trúc ứng dụng | Xác định form hai bước, validation hiện tại, điều hướng và các control thực có |
| Mobile | Các đoạn forgot/reset password trong `frontend-mobile/App.js` | Đối chiếu dùng chung Backend; không dùng làm oracle hoặc evidence thay cho Web |
| Toàn dự án | Inventory 63 file, quét toàn bộ tham chiếu `forgot-password`, `reset-password`, OTP và reset token | Không phát hiện thêm rule FR-03 ngoài SRS/API nêu trên |
| Không dùng làm rule | Ảnh/static asset, SQLite runtime, `node_modules`, package lock | Không chứa đặc tả nghiệp vụ; không dùng làm oracle |

Repo `SHOP` có thay đổi runtime/local setup tại thời điểm review. Baseline nghiệp
vụ vẫn được gắn với commit nêu ở mục 1; thay đổi API URL Mobile không ảnh hưởng
oracle Web của A-FR03.

## 4. Luồng chức năng chuẩn theo SRS

### Bước 1 — Yêu cầu OTP

1. Người dùng nhập email hợp lệ đã đăng ký.
2. Hệ thống sinh OTP ngẫu nhiên gồm đúng 6 chữ số.
3. Trong môi trường demo, OTP được hiển thị trực tiếp trên màn hình thay cho việc
   gửi email.
4. Giao diện hiển thị Step Indicator, ví dụ `Bước 1 / 2`, và có nút quay lại
   trang đăng nhập.

### Bước 2 — Đặt lại mật khẩu

1. Người dùng nhập OTP, mật khẩu mới và xác nhận mật khẩu mới.
2. OTP phải thuộc đúng email đã yêu cầu, còn hiệu lực và chưa được sử dụng.
3. Mật khẩu mới phải thỏa chính sách mật khẩu mạnh của FR-01.
4. Mật khẩu mới và xác nhận mật khẩu phải khớp nhau.
5. Khi đặt lại thành công, OTP bị vô hiệu hóa và mật khẩu không được lưu dưới
   dạng plaintext.

## 5. Đặc tả input và miền dữ liệu

| ID | Input/trạng thái | Miền hợp lệ | Miền không hợp lệ | Boundary/quan hệ | Oracle |
|---|---|---|---|---|---|
| `A-IN-01` | Email | String đúng định dạng email và đã đăng ký | Rỗng; sai định dạng; đúng định dạng nhưng chưa đăng ký | Membership trong tập email đã đăng ký; min/max length không được SRS quy định | FR-03 bước 1; FR-22 yêu cầu `type="email"` |
| `A-IN-02` | OTP | String gồm đúng 6 chữ số, đúng email, còn hạn, chưa dùng | Rỗng; dài khác 6; chứa ký tự không phải số; sai giá trị; thuộc email khác; hết hạn; đã dùng | Length = 6; quan hệ OTP–email; expiry; one-time | FR-03; SEC-07 |
| `A-IN-03` | Mật khẩu mới | Ít nhất 8 ký tự; có ít nhất 1 chữ hoa, 1 chữ thường, 1 chữ số và 1 ký tự trong `@ $ ! % * ? &` | Rỗng; length < 8; thiếu bất kỳ nhóm bắt buộc nào | Min length = 8; số lượng tối thiểu mỗi nhóm = 1; max length không được quy định | FR-01 được FR-03 viện dẫn |
| `A-IN-04` | Xác nhận mật khẩu mới | Trùng hoàn toàn với mật khẩu mới hợp lệ | Rỗng hoặc khác mật khẩu mới | Quan hệ equality với `A-IN-03` | FR-03 bước 2 |
| `A-ST-01` | Trạng thái OTP | Đã phát hành cho đúng email, còn hiệu lực, chưa dùng | Chưa phát hành; sai email; hết hạn; đã dùng | Chuyển trạng thái khi phát hành, hết hạn và dùng thành công | FR-03; SEC-07 |

Không tự thêm giới hạn tối đa hoặc normalization rule vì SRS không quy định.
Việc so sánh mật khẩu xác nhận được kiểm thử theo chuỗi người dùng nhập.

## 6. Business rule và expected result

| Rule ID | Điều kiện/kích thích | Expected result dùng làm oracle | Nguồn | Trạng thái review |
|---|---|---|---|---|
| `A-R01` | Email đúng định dạng và đã đăng ký | Tạo OTP ngẫu nhiên đúng 6 chữ số; demo hiển thị OTP; chuyển sang bước 2 | FR-03; API spec 1.3 | `CONFIRMED` |
| `A-R02` | Email rỗng, sai định dạng hoặc chưa đăng ký | Từ chối yêu cầu; không chuyển sang bước 2; hiển thị lỗi phía trên nút submit | FR-03 precondition; FR-22 | `CONFIRMED`; exact message/status không được quy định |
| `A-R03` | Hiển thị luồng hai bước | Có Step Indicator rõ ràng và nút quay lại trang đăng nhập | FR-03; FR-22 | `CONFIRMED` |
| `A-R04` | OTP đúng, đúng email, còn hạn, chưa dùng; hai mật khẩu hợp lệ và khớp | Đặt lại thành công; mật khẩu được lưu không plaintext; OTP bị vô hiệu hóa | FR-03; SEC-01; SEC-07 | `CONFIRMED`; redirect/response text không được quy định |
| `A-R05` | OTP sai format/value, thuộc email khác, hết hạn hoặc đã dùng | Từ chối; mật khẩu hiện có không thay đổi; hiển thị lỗi | FR-03; SEC-07; FR-22 | `CONFIRMED`; exact message/status không được quy định |
| `A-R06` | Mật khẩu mới ngắn hơn 8 hoặc thiếu nhóm ký tự bắt buộc | Từ chối; mật khẩu hiện có không thay đổi | FR-01 được FR-03 viện dẫn | `CONFIRMED` |
| `A-R07` | Xác nhận mật khẩu rỗng hoặc không khớp | Từ chối; mật khẩu hiện có không thay đổi | FR-03 | `CONFIRMED` |
| `A-R08` | Dùng lại OTP sau lần reset thành công | Từ chối lần dùng lại | SEC-07 | `CONFIRMED` |
| `A-R09` | OTP đã hết hạn | Từ chối reset | SEC-07 | `CONFIRMED`; duration không được quy định |
| `A-R10` | Render các trường bắt buộc | Mỗi label bắt buộc có ký hiệu `*` | FR-22 | `CONFIRMED` |
| `A-R11` | Render email và password | Email dùng `type="email"`; password dùng `type="password"` | FR-22 | `CONFIRMED` |
| `A-R12` | Có validation error | Lỗi xuất hiện phía trên nút submit | FR-22 | `CONFIRMED` |
| `A-R13` | Render trang | Dùng tiếng Việt và có đúng một thẻ `<h1>` mô tả trang | FR-21 | `CONFIRMED` |
| `A-R14` | Di chuyển focus bằng Tab | Focus đi từ trên xuống dưới, trái sang phải | FR-21 | `CONFIRMED` |

## 7. API contract

| Endpoint | Request theo API spec | Success response được mô tả | Phần SRS/API không quy định |
|---|---|---|---|
| `POST /api/forgot-password` | `email` | HTTP 200 với `message` và `resetToken`; ví dụ `123456` | Error status/message cho email không hợp lệ |
| `POST /api/reset-password` | `email`, `resetToken`, `newPassword` | Không ghi trong API spec | Success/error status và message |

`confirmPassword` là field UI bắt buộc theo SRS. API có thể chỉ nhận
`newPassword` sau khi UI đã so khớp hai trường; oracle end-to-end là hệ thống phải
từ chối khi hai giá trị không khớp, không phụ thuộc validation đặt ở layer nào.

## 8. Discrepancy của implementation cần kiểm thử

Các mục dưới đây là candidate nonconformance từ static review/smoke evidence,
chưa thay thế kết quả test execution và chưa được tự động ghi thành bug report.

| ID | Oracle | Implementation quan sát được | Nguồn quan sát |
|---|---|---|---|
| `A-D01` | OTP đúng 6 chữ số | Backend sinh 4 chữ số; Web ghi “Mã OTP (4 số)”; smoke evidence hiển thị `7870` | `server.js` forgot-password; `ForgotPassword.jsx`; `A-FR03-SMOKE-002` |
| `A-D02` | Bước 2 có `confirmPassword` | Web không render hoặc gửi trường xác nhận | `ForgotPassword.jsx` |
| `A-D03` | Password chứa ký tự đặc biệt trong tập SRS | Regex Web yêu cầu whitespace và chỉ cho chữ/số/whitespace | `ForgotPassword.jsx` |
| `A-D04` | OTP có thời hạn | Schema chỉ có `reset_token`, không có expiry; endpoint không kiểm tra thời gian | `database.js`; `server.js` |
| `A-D05` | Có Step Indicator và nút về login | Web thiếu Step Indicator; nút “Quay lại” đưa từ bước 2 về bước 1 | `ForgotPassword.jsx` |
| `A-D06` | Email dùng `type="email"` | Web dùng `type="text"` | `ForgotPassword.jsx` |
| `A-D07` | Password không lưu plaintext | Backend ghi trực tiếp `newPassword` vào cột `password` | `server.js`; `database.js` |
| `A-D08` | Label bắt buộc có `*` | Các label FR-03 không có ký hiệu `*` | `ForgotPassword.jsx` |
| `A-D09` | Trang có đúng một `<h1>` | Trang dùng `<h2>` và không có `<h1>` | `ForgotPassword.jsx`; `App.jsx` |
| `A-D10` | Lỗi nằm phía trên submit | Web dùng `alert()` cho lỗi ở cả hai bước | `ForgotPassword.jsx` |
| `A-D11` | Nút hành động tích cực màu xanh dương | Nút reset password ở bước 2 dùng màu xanh lá | `ForgotPassword.jsx` |
| `A-D12` | Password policy phải được thực thi end-to-end | Backend reset không validation `newPassword`; client có thể bị bypass | `server.js` |

Implementation có hai hành vi phù hợp cần lưu ý: query reset ghép email với token,
và token được đặt `NULL` sau reset thành công. Điều này hỗ trợ liên kết OTP–email
và one-time use, nhưng vẫn cần execution test để xác nhận observable behavior.

## 9. Boundary candidate cho Step 3

Danh sách này chỉ đánh dấu biên từ SRS, chưa phải test case:

- OTP length: `5`, `6`, `7`; tại length 6 tách miền toàn số và có ký tự khác số.
- Password length: `7`, `8`, `9`, giữ các nhóm ký tự khác hợp lệ để cô lập biến.
- Với từng nhóm ký tự bắt buộc: `0` và `1`, giữ các nhóm còn lại hợp lệ.
- Confirm password: bằng hoàn toàn và khác đúng một ký tự.
- OTP expiry: SRS yêu cầu có expiry nhưng không cho duration, nên chưa thể đặt
  mốc thời gian ngay dưới/tại/ngay trên biên.

Không đặt boundary cho max email/password length hoặc OTP lifetime cụ thể vì dự
án không cung cấp các giá trị đó.

## 10. Các giá trị không được dự án quy định

Các nội dung sau được đánh dấu `NOT SPECIFIED`, không còn coi là câu hỏi chặn
toàn bộ Step 2:

- Duration cụ thể và quy tắc inclusive/exclusive của OTP expiry.
- Max length của email và password.
- Exact HTTP error status/message cho phần lớn invalid partition.
- Điều hướng hoặc success message sau reset.
- Hành vi nghiệp vụ bắt buộc khi xin OTP mới; implementation hiện ghi đè token cũ.

Test case không được tự tạo expected value cho các nội dung trên. Có thể kiểm thử
phần rule đã xác định hoặc ghi `Assumption`/`Not Testable` cho phần phụ thuộc giá
trị còn thiếu.


---
Source: features/A/02_domain_model.md


# A-FR03 — Domain model

## 1. Thông tin tài liệu

| Trường thông tin | Giá trị |
|---|---|
| Mã phạm vi | `A-FR03` |
| Feature | Quên mật khẩu và đặt lại mật khẩu (2 bước) |
| Đầu vào | `01_spec_and_oracle.md` ở trạng thái `REVIEWED — PROJECT SOURCE BASELINE` |
| Kỹ thuật | Equivalence Partitioning trong Domain Testing |
| Trạng thái | `REVIEWED — HUMAN APPROVED` |
| Người review | [REDACTED_PERSONAL_DATA] (`23120252`) |
| Ngày review | 2026-10-12 |
| Mục tiêu | Chia input, quan hệ và trạng thái thành các partition có thể truy vết; chưa chọn boundary value hoặc viết test case |

## 2. Nguyên tắc mô hình hóa

- Mỗi characteristic được chia thành các partition loại trừ nhau trong chính
  characteristic đó.
- Các characteristic độc lập được giữ riêng để tránh tạo partition chồng lấn.
  Ví dụ format OTP, quan hệ OTP–email và lifecycle OTP là ba chiều khác nhau.
- Một luồng hợp lệ là phép hội của tất cả valid partition bắt buộc.
- Khi khảo sát một invalid partition ở bước thiết kế test case, các characteristic
  còn lại sẽ dùng nominal valid value để cô lập nguyên nhân.
- Không tạo max length, OTP lifetime hoặc exact error message vì spec đánh dấu
  các giá trị này là `NOT SPECIFIED`.

## 3. Domain của Bước 1 — Yêu cầu OTP

### 3.1 Email syntax (`ES`)

| Partition ID | Phân loại | Mô tả miền | Representative data sơ bộ | Expected class | Rule |
|---|---|---|---|---|---|
| `ES-V1` | Valid | Chuỗi không rỗng và thỏa HTML5 email format | `test@eshop.com` | Có thể tiếp tục kiểm tra membership | `A-R01`, `A-R11` |
| `ES-I1` | Invalid | Giá trị rỗng | `""` | Reject; giữ ở Bước 1 | `A-R02` |
| `ES-I2` | Invalid | Không rỗng nhưng sai email format | `test-at-eshop` | Reject; giữ ở Bước 1 | `A-R02`, `A-R11` |

SRS không cung cấp min/max length nên không tạo partition dựa trên độ dài email.

### 3.2 Email membership (`EM`)

Characteristic này chỉ được đánh giá khi email thuộc `ES-V1`.

| Partition ID | Phân loại | Mô tả miền | Representative data sơ bộ | Expected class | Rule |
|---|---|---|---|---|---|
| `EM-V1` | Valid | Email tồn tại trong tập user đã đăng ký | `test@eshop.com` | Tạo OTP và chuyển sang Bước 2 | `A-R01` |
| `EM-I1` | Invalid | Email đúng format nhưng không tồn tại | `notfound@eshop.com` | Reject; không tạo OTP | `A-R02` |

### 3.3 Predicate hợp lệ của Bước 1

```text
STEP1_VALID = ES-V1 ∧ EM-V1
```

`ES-I1`, `ES-I2` hoặc `EM-I1` đều làm yêu cầu OTP không hợp lệ. Không cần kết hợp
`EM` với `ES-I1/ES-I2` vì membership không có ý nghĩa khi syntax chưa hợp lệ.

## 4. Domain của Bước 2 — OTP

### 4.1 OTP presence và format (`OF`)

Các partition được phân loại theo thứ tự: empty → numeric length → character set,
nhằm bảo đảm một input chỉ thuộc một partition format.

| Partition ID | Phân loại | Mô tả miền | Representative data sơ bộ | Expected class | Rule |
|---|---|---|---|---|---|
| `OF-V1` | Valid | Đúng 6 ký tự và cả 6 đều là chữ số | `123456` | Tiếp tục kiểm tra value/binding/lifecycle | `A-R04` |
| `OF-I1` | Invalid | Rỗng | `""` | Reject reset | `A-R05` |
| `OF-I2` | Invalid | Không rỗng, chỉ gồm số nhưng length khác 6 | `1234` | Reject reset | `A-R05` |
| `OF-I3` | Invalid | Length bằng 6 nhưng có ít nhất một ký tự không phải số | `12A456` | Reject reset | `A-R05` |
| `OF-I4` | Invalid | Length khác 6 và đồng thời có ký tự không phải số | `12A4` | Reject reset | `A-R05` |

### 4.2 OTP value (`OV`)

Characteristic này chỉ được đánh giá khi OTP thuộc `OF-V1`.

| Partition ID | Phân loại | Mô tả miền | Expected class | Rule |
|---|---|---|---|---|
| `OV-V1` | Valid | Giá trị trùng OTP hiện hành đã phát hành | Tiếp tục kiểm tra binding/lifecycle | `A-R04` |
| `OV-I1` | Invalid | Đúng format nhưng không trùng OTP hiện hành | Reject reset | `A-R05` |

OTP hợp lệ phải lấy từ response/demo display của lượt chạy; `123456` chỉ là dữ
liệu minh họa format, không được hard-code làm valid OTP khi execution.

### 4.3 Quan hệ OTP–email (`OB`)

| Partition ID | Phân loại | Mô tả miền | Expected class | Rule |
|---|---|---|---|---|
| `OB-V1` | Valid | OTP được phát hành cho đúng email đang reset | Tiếp tục kiểm tra lifecycle | `A-R04` |
| `OB-I1` | Invalid | OTP hợp lệ về format/value nhưng thuộc email khác | Reject reset | `A-R05` |

### 4.4 OTP lifecycle (`OL`)

| Partition ID | Phân loại | Mô tả miền trạng thái | Expected class | Rule |
|---|---|---|---|---|
| `OL-V1` | Valid | Đã phát hành, còn hạn và chưa dùng | Có thể reset nếu các input khác hợp lệ | `A-R04` |
| `OL-I1` | Invalid | Chưa từng phát hành hoặc không có token hiện hành | Reject reset | `A-R05` |
| `OL-I2` | Invalid | Đã hết hạn | Reject reset | `A-R09` |
| `OL-I3` | Invalid | Đã dùng thành công và bị vô hiệu hóa | Reject reuse | `A-R08` |

Duration cụ thể của `OL-V1 → OL-I2` là `NOT SPECIFIED`; Step 3 không được tự đặt
boundary thời gian.

## 5. Domain của mật khẩu mới

### 5.1 Presence và length (`PL`)

| Partition ID | Phân loại | Mô tả miền | Representative data sơ bộ | Expected class | Rule |
|---|---|---|---|---|---|
| `PL-V1` | Valid | Length ≥ 8 | `Valid123!` | Tiếp tục kiểm tra composition | `A-R04`, `A-R06` |
| `PL-I1` | Invalid | Rỗng | `""` | Reject reset | `A-R06` |
| `PL-I2` | Invalid | Không rỗng và length < 8 | `Ab1!` | Reject reset | `A-R06` |

Không có partition “quá dài” vì SRS không cung cấp max length.

### 5.2 Character composition

Mỗi nhóm ký tự là một characteristic nhị phân độc lập. Password hợp lệ phải thuộc
valid partition của cả bốn nhóm.

| Characteristic | Valid partition | Invalid partition | Rule |
|---|---|---|---|
| Uppercase (`PU`) | `PU-V1`: có ≥ 1 chữ hoa | `PU-I1`: không có chữ hoa | `A-R06` |
| Lowercase (`PW`) | `PW-V1`: có ≥ 1 chữ thường | `PW-I1`: không có chữ thường | `A-R06` |
| Digit (`PD`) | `PD-V1`: có ≥ 1 chữ số | `PD-I1`: không có chữ số | `A-R06` |
| Allowed special (`PS`) | `PS-V1`: có ≥ 1 ký tự trong `@ $ ! % * ? &` | `PS-I1`: không có ký tự nào trong tập cho phép | `A-R06` |

Một ký tự đặc biệt ngoài tập cho phép, ví dụ `#`, không làm thỏa `PS-V1`. Nếu
password đồng thời chứa `!` và `#`, điều kiện special vẫn hợp lệ nhờ `!`; SRS
không cấm ký tự bổ sung nên không tạo invalid partition chỉ vì có `#`.

### 5.3 Predicate mật khẩu hợp lệ

```text
PASSWORD_VALID = PL-V1 ∧ PU-V1 ∧ PW-V1 ∧ PD-V1 ∧ PS-V1
```

## 6. Domain của xác nhận mật khẩu (`PC`)

| Partition ID | Phân loại | Mô tả miền | Expected class | Rule |
|---|---|---|---|---|
| `PC-V1` | Valid | Không rỗng và trùng hoàn toàn với mật khẩu mới | Tiếp tục reset | `A-R04`, `A-R07` |
| `PC-I1` | Invalid | Rỗng | Reject reset | `A-R07` |
| `PC-I2` | Invalid | Không rỗng nhưng khác mật khẩu mới | Reject reset | `A-R07` |

Equality được đánh giá trên chuỗi nhập thực tế; spec không định nghĩa trim,
case-folding hoặc normalization.

## 7. Composite domain của Bước 2

```text
OTP_VALID      = OF-V1 ∧ OV-V1 ∧ OB-V1 ∧ OL-V1
PASSWORD_VALID = PL-V1 ∧ PU-V1 ∧ PW-V1 ∧ PD-V1 ∧ PS-V1
CONFIRM_VALID  = PC-V1

STEP2_VALID = OTP_VALID ∧ PASSWORD_VALID ∧ CONFIRM_VALID
```

| Composite class | Điều kiện | Expected class | Rule |
|---|---|---|---|
| `S2-V1` | `STEP2_VALID` | Reset thành công; token bị vô hiệu hóa; password không lưu plaintext | `A-R04` |
| `S2-I1` | Có bất kỳ invalid OTP partition | Reject; password hiện có không đổi | `A-R05`, `A-R08`, `A-R09` |
| `S2-I2` | OTP hợp lệ nhưng có bất kỳ invalid password partition | Reject; password hiện có không đổi | `A-R06` |
| `S2-I3` | OTP/password hợp lệ nhưng `PC-I1` hoặc `PC-I2` | Reject; password hiện có không đổi | `A-R07` |

Thứ tự `S2-I1 → S2-I2 → S2-I3` là quy tắc cô lập lỗi khi thiết kế test, không
phải yêu cầu về thứ tự validation của implementation.

## 8. State model của OTP

| State ID | Trạng thái | Event vào | Event ra/expected transition | Rule |
|---|---|---|---|---|
| `OS-0` | Chưa có OTP hiện hành | Khởi tạo hoặc chưa từng yêu cầu OTP | Yêu cầu OTP hợp lệ → `OS-1` | `A-R01` |
| `OS-1` | Active | OTP được phát hành | Reset hợp lệ → `OS-3`; hết hạn → `OS-2` | `A-R04`, `A-R09` |
| `OS-2` | Expired | Vượt thời hạn | Reset bị từ chối; yêu cầu OTP mới có thể tạo `OS-1` | `A-R09` |
| `OS-3` | Consumed | Reset thành công | Mọi reuse bị từ chối | `A-R08` |

Hành vi bắt buộc khi yêu cầu OTP mới trong `OS-1` là `NOT SPECIFIED`. Source hiện
ghi đè token cũ, nhưng hành vi đó không được nâng thành oracle.

## 9. Domain conformance của UI và output

Các mục này không phải user-input partition nhưng là observable conformance domain
của cùng feature.

| Dimension ID | Conforming domain | Non-conforming domain | Rule |
|---|---|---|---|
| `UI-STEP` | Có Step Indicator rõ ràng | Thiếu hoặc không thể hiện bước hiện tại | `A-R03` |
| `UI-BACK` | Có nút về trang login | Thiếu hoặc điều hướng sang nơi khác | `A-R03` |
| `UI-REQ` | Mọi label bắt buộc có `*` | Thiếu `*` ở ít nhất một label bắt buộc | `A-R10` |
| `UI-TYPE` | Email `type=email`, password `type=password` | Sai type ở ít nhất một field | `A-R11` |
| `UI-ERROR` | Lỗi nằm phía trên submit | Lỗi ở dưới submit, chỉ alert hoặc không hiển thị | `A-R12` |
| `UI-H1` | Đúng một `<h1>` mô tả trang | Không có hoặc có nhiều hơn một `<h1>` | `A-R13` |
| `UI-LANG` | Nội dung giao diện tiếng Việt | Nội dung người dùng thấy không nhất quán ngôn ngữ | `A-R13` |
| `UI-TAB` | Tab order trên-xuống, trái-phải | Focus order khác yêu cầu | `A-R14` |
| `OUT-HASH` | Password được lưu không plaintext | Password lưu plaintext | `A-R04`, SEC-01 |
| `OUT-OTP` | OTP bị vô hiệu hóa sau reset | OTP còn dùng lại được | `A-R04`, `A-R08` |

## 10. Nominal baseline cho thiết kế test sau này

Baseline chỉ phục vụ việc giữ các biến còn lại hợp lệ; chưa phải test case:

| Biến | Nominal valid data/quy tắc lấy dữ liệu |
|---|---|
| Email | `test@eshop.com`, tài khoản seed đã đăng ký |
| OTP | OTP đúng 6 chữ số lấy từ chính response/demo display của lượt yêu cầu hiện tại |
| Mật khẩu mới | `Valid123!` |
| Xác nhận mật khẩu | Trùng chính xác với mật khẩu mới |
| OTP state | Active, đúng email, chưa dùng |

Không dùng OTP `7870` trong smoke evidence làm nominal value vì nó thuộc actual
implementation 4 số, trái oracle 6 số.

## 11. Traceability từ rule tới domain

| Rule | Domain/partition bao phủ |
|---|---|
| `A-R01` | `ES-V1`, `EM-V1`, `OS-0 → OS-1` |
| `A-R02` | `ES-I1`, `ES-I2`, `EM-I1` |
| `A-R03` | `UI-STEP`, `UI-BACK` |
| `A-R04` | `OTP_VALID`, `PASSWORD_VALID`, `PC-V1`, `S2-V1`, `OUT-HASH`, `OUT-OTP` |
| `A-R05` | `OF-I1`–`OF-I4`, `OV-I1`, `OB-I1`, `OL-I1` |
| `A-R06` | `PL-I1`, `PL-I2`, `PU-I1`, `PW-I1`, `PD-I1`, `PS-I1` |
| `A-R07` | `PC-I1`, `PC-I2` |
| `A-R08` | `OL-I3`, `OS-3`, `OUT-OTP` |
| `A-R09` | `OL-I2`, `OS-2` |
| `A-R10` | `UI-REQ` |
| `A-R11` | `ES` format, `UI-TYPE` |
| `A-R12` | `UI-ERROR` |
| `A-R13` | `UI-H1`, `UI-LANG` |
| `A-R14` | `UI-TAB` |

## 12. Quy tắc chuyển sang BVA và test case

- Step 3 mới chọn giá trị ngay dưới/tại/ngay trên boundary; file này chỉ xác định
  partition và vị trí có boundary.
- Mỗi invalid partition cần ít nhất một candidate test ở Step 4, trừ khi được gộp
  có giải thích hoặc không thể thực thi do `NOT SPECIFIED`.
- Test negative phải thay đổi một characteristic chính so với nominal baseline
  khi có thể, tránh nhiều invalid condition làm mơ hồ nguyên nhân.
- Quan hệ OTP–email, OTP lifecycle và password–confirm phải có test riêng vì
  không thể bao phủ đầy đủ bằng input format đơn lẻ.
- UI/output conformance được thiết kế test riêng, không trộn vào equivalence class
  của input nếu không cần thiết.


---
Source: features/A/03_boundary_value_analysis.md


# A-FR03 — Boundary Value Analysis

## 1. Thông tin tài liệu

| Trường thông tin | Giá trị |
|---|---|
| Mã phạm vi | `A-FR03` |
| Feature | Quên mật khẩu và đặt lại mật khẩu (2 bước) |
| Đầu vào | `01_spec_and_oracle.md`; `02_domain_model.md` ở trạng thái `REVIEWED — HUMAN APPROVED` |
| Kỹ thuật | Boundary Value Analysis (BVA), kết hợp Equivalence Partitioning đã chốt ở Step 2 |
| Trạng thái | `REVIEWED` |
| Người yêu cầu review | [REDACTED_PERSONAL_DATA] (`23120252`) |
| Ngày review | 2026-10-12 |
| Mục tiêu | Chọn dữ liệu ngay dưới, tại và ngay trên các boundary có căn cứ từ SRS; chưa viết test case hoặc ghi actual result |

## 2. Cơ sở và quy ước BVA

Các boundary trong tài liệu này chỉ được lấy từ business rule đã xác nhận trong
`01_spec_and_oracle.md`:

- OTP phải gồm đúng 6 chữ số.
- Mật khẩu mới phải có ít nhất 8 ký tự.
- Mật khẩu phải có ít nhất 1 chữ hoa, 1 chữ thường, 1 chữ số và 1 ký tự trong
  tập `@ $ ! % * ? &`.
- Xác nhận mật khẩu phải trùng hoàn toàn với mật khẩu mới.

Áp dụng robust BVA ba điểm cho đại lượng có thứ tự:

```text
B-1 = ngay dưới boundary
B   = tại boundary
B+1 = ngay trên boundary
```

Với điều kiện `length = 6`, miền hợp lệ chỉ có đúng boundary 6 nên chọn
`5, 6, 7`. Với điều kiện `length >= 8`, chọn `7, 8, 9`. Với điều kiện số lượng
ký tự thuộc một nhóm `count >= 1`, chọn `0, 1, 2`.

Nguyên tắc cô lập biến:

- Khi thay đổi một boundary của password, giữ các nhóm ký tự còn lại hợp lệ.
- Khi thay đổi số lượng của một nhóm ký tự, giữ tổng length bằng 8 để không làm
  lẫn lỗi composition với lỗi minimum length.
- OTP hợp lệ phải lấy từ chính lượt yêu cầu hiện tại, không hard-code một giá trị
  minh họa làm OTP đúng.
- Các giá trị ở đây là test data candidate. Procedure, precondition đầy đủ và
  expected result chi tiết sẽ được viết ở Step 4.

## 3. Nominal baseline

| Biến | Giá trị/quy tắc nominal | Lý do |
|---|---|---|
| Email | `test@eshop.com`, tài khoản seed đã đăng ký | Thuộc `ES-V1 ∧ EM-V1` |
| OTP hiện hành | Ký hiệu `T`: OTP 6 chữ số lấy từ response/demo display của chính lượt chạy | Thuộc `OF-V1 ∧ OV-V1 ∧ OB-V1 ∧ OL-V1` nếu SUT tuân thủ SRS |
| Mật khẩu mới | `Aa1!bbbb` | Dài 8; có đúng 1 chữ hoa, ít nhất 1 chữ thường, đúng 1 chữ số và đúng 1 special hợp lệ |
| Xác nhận mật khẩu | Trùng chính xác với mật khẩu mới | Thuộc `PC-V1` |
| Trạng thái OTP | Active, gắn đúng email, chưa dùng | Thuộc `OL-V1 ∧ OB-V1` |

`T` không phải chuỗi cố định. Nếu hệ thống chỉ phát hành OTP 4 chữ số như static
review dự đoán, precondition cho các candidate cần OTP hợp lệ theo oracle không
đạt; kết quả đó phải được ghi ở execution như một nonconformance, không đổi
boundary từ 6 thành 4.

## 4. Inventory boundary

| Boundary ID | Characteristic | Rule | Boundary | Điểm chọn | Có thể thiết kế |
|---|---|---|---:|---|---|
| `A-B01` | OTP length | `A-R01`, `A-R04`, `A-R05` | `length = 6` | `5, 6, 7` | Có |
| `A-B02` | Password length | `A-R04`, `A-R06` | `length >= 8` | `7, 8, 9` | Có |
| `A-B03` | Số chữ hoa | `A-R04`, `A-R06` | `count >= 1` | `0, 1, 2` | Có |
| `A-B04` | Số chữ thường | `A-R04`, `A-R06` | `count >= 1` | `0, 1, 2` | Có |
| `A-B05` | Số chữ số | `A-R04`, `A-R06` | `count >= 1` | `0, 1, 2` | Có |
| `A-B06` | Số allowed special | `A-R04`, `A-R06` | `count >= 1` | `0, 1, 2` | Có |
| `A-B07` | Password–confirm equality | `A-R04`, `A-R07` | Equality boundary | Equal / lệch tối thiểu | Có, relational boundary |
| `A-B08` | OTP expiry time | `A-R09` | Duration chưa được quy định | Không thể chọn `t-1, t, t+1` | Chưa thể định lượng |
| `A-B09` | Email length | `A-R01`, `A-R02` | Min/max chưa được quy định | Không có | Không tạo boundary |
| `A-B10` | Password max length | `A-R04`, `A-R06` | Max chưa được quy định | Không có | Không tạo boundary |

## 5. Boundary của OTP length — `A-B01`

Giả sử `T = t1t2t3t4t5t6` là OTP 6 chữ số đang active của email nominal.

| Data ID | Vị trí | Dữ liệu candidate | Length | Partition dự kiến | Expected class | Rule |
|---|---|---|---:|---|---|---|
| `A-B01-LOW` | `B-1` | `t1t2t3t4t5` | 5 | `OF-I2` | Reject reset; password cũ không đổi | `A-R05` |
| `A-B01-ON` | `B` | `T` | 6 | `OF-V1`; các chiều OTP khác giữ valid | Có thể reset khi password/confirm hợp lệ | `A-R04` |
| `A-B01-HIGH` | `B+1` | `T` + `0` | 7 | `OF-I2` | Reject reset; password cũ không đổi | `A-R05` |

Các candidate 5 và 7 chữ số đồng thời không thể trùng token hiện hành. Đây là
ràng buộc tự nhiên giữa `OF` và `OV`, không phải lý do loại bỏ boundary length.
Khi đánh giá lỗi, oracle tối thiểu là yêu cầu phải bị từ chối; không yêu cầu SUT
phải báo chính xác “sai độ dài” vì exact error message không được quy định.

Các trường hợp dài 6 nhưng có ký tự không phải số (`12A456`) và khác giá trị
OTP hiện hành thuộc Equivalence Partitioning (`OF-I3`, `OV-I1`), không phải điểm
BVA mới. Chúng sẽ được đưa vào test design ở Step 4 để bao phủ partition.

## 6. Boundary của password length — `A-B02`

Ba chuỗi dưới đây đều có chữ hoa, chữ thường, chữ số và allowed special; chỉ
length thay đổi quanh boundary 8.

| Data ID | Vị trí | Password candidate | Length | Partition dự kiến | Expected class | Rule |
|---|---|---|---:|---|---|---|
| `A-B02-LOW` | `B-1` | `Aa1!bbb` | 7 | `PL-I2` | Reject reset; password cũ không đổi | `A-R06` |
| `A-B02-ON` | `B` | `Aa1!bbbb` | 8 | `PL-V1 ∧ PU-V1 ∧ PW-V1 ∧ PD-V1 ∧ PS-V1` | Password hợp lệ về policy | `A-R04`, `A-R06` |
| `A-B02-HIGH` | `B+1` | `Aa1!bbbbb` | 9 | Cùng valid partitions như trên | Password hợp lệ về policy | `A-R04`, `A-R06` |

Không chọn điểm gần max length vì SRS không quy định max. Empty password vẫn
phải được kiểm thử theo `PL-I1` ở Step 4 nhưng không phải điểm lân cận boundary 8.

## 7. Boundary số lượng nhóm ký tự bắt buộc

Mọi candidate trong mục này có length đúng 8. Mỗi bảng chỉ làm thay đổi số lượng
của nhóm đang xét; các nhóm bắt buộc còn lại vẫn hiện diện.

### 7.1 Chữ hoa — `A-B03`

| Data ID | Vị trí | Password candidate | Số chữ hoa | Partition dự kiến | Expected class |
|---|---|---|---:|---|---|
| `A-B03-LOW` | `B-1` | `aa1!bbbb` | 0 | `PU-I1` | Reject reset |
| `A-B03-ON` | `B` | `Aa1!bbbb` | 1 | `PU-V1` | Hợp lệ theo boundary chữ hoa |
| `A-B03-HIGH` | `B+1` | `AAa1!bbb` | 2 | `PU-V1` | Hợp lệ theo boundary chữ hoa |

### 7.2 Chữ thường — `A-B04`

| Data ID | Vị trí | Password candidate | Số chữ thường | Partition dự kiến | Expected class |
|---|---|---|---:|---|---|
| `A-B04-LOW` | `B-1` | `AA1!BBBB` | 0 | `PW-I1` | Reject reset |
| `A-B04-ON` | `B` | `Aa1!BBBB` | 1 | `PW-V1` | Hợp lệ theo boundary chữ thường |
| `A-B04-HIGH` | `B+1` | `Aaa1!BBB` | 2 | `PW-V1` | Hợp lệ theo boundary chữ thường |

### 7.3 Chữ số — `A-B05`

| Data ID | Vị trí | Password candidate | Số chữ số | Partition dự kiến | Expected class |
|---|---|---|---:|---|---|
| `A-B05-LOW` | `B-1` | `AaB!cccc` | 0 | `PD-I1` | Reject reset |
| `A-B05-ON` | `B` | `Aa1!bbbb` | 1 | `PD-V1` | Hợp lệ theo boundary chữ số |
| `A-B05-HIGH` | `B+1` | `Aa12!bbb` | 2 | `PD-V1` | Hợp lệ theo boundary chữ số |

### 7.4 Allowed special — `A-B06`

| Data ID | Vị trí | Password candidate | Số allowed special | Partition dự kiến | Expected class |
|---|---|---|---:|---|---|
| `A-B06-LOW` | `B-1` | `Aa1bbbbb` | 0 | `PS-I1` | Reject reset |
| `A-B06-ON` | `B` | `Aa1!bbbb` | 1 | `PS-V1` | Hợp lệ theo boundary special |
| `A-B06-HIGH` | `B+1` | `Aa1!?bbb` | 2 | `PS-V1` | Hợp lệ theo boundary special |

Tất cả candidate trong các bảng `A-B03`–`A-B06` truy vết tới `A-R06`; các điểm
hợp lệ chỉ dẫn tới reset thành công khi OTP và confirm cũng hợp lệ theo `A-R04`.

## 8. Relational boundary password–confirm — `A-B07`

Equality không có thứ tự số học để xác định `B-1/B/B+1`. Vì vậy áp dụng
relational boundary: tại quan hệ equality và lệch tối thiểu một edit, trong khi
password mới giữ nguyên và hợp lệ.

| Data ID | Quan hệ | New password | Confirm password | Partition dự kiến | Expected class | Rule |
|---|---|---|---|---|---|---|
| `A-B07-ON` | Trùng hoàn toàn | `Aa1!bbbb` | `Aa1!bbbb` | `PC-V1` | Confirm hợp lệ | `A-R04` |
| `A-B07-SUB` | Khác đúng 1 ký tự | `Aa1!bbbb` | `Aa1!bbbc` | `PC-I2` | Reject reset; password cũ không đổi | `A-R07` |
| `A-B07-CASE` | Khác case tại 1 ký tự | `Aa1!bbbb` | `aa1!bbbb` | `PC-I2` | Reject reset; password cũ không đổi | `A-R07` |
| `A-B07-DEL` | Thiếu đúng 1 ký tự | `Aa1!bbbb` | `Aa1!bbb` | `PC-I2` | Reject reset; password cũ không đổi | `A-R07` |

Confirm rỗng thuộc `PC-I1` và sẽ được bao phủ bằng Equivalence Partitioning ở
Step 4; nó không phải “ngay dưới” equality boundary theo nghĩa số học.

## 9. Boundary chưa thể định lượng hoặc không tồn tại trong spec

| Characteristic | Quyết định | Lý do và cách xử lý ở Step 4 |
|---|---|---|
| OTP expiry (`A-B08`) | `NOT QUANTIFIABLE` | SRS yêu cầu OTP hết hạn phải bị từ chối nhưng không cho lifetime hoặc quy tắc inclusive/exclusive. Bao phủ state `OL-I2` nếu fixture/API cho phép tạo token expired; không tự đặt phút/giây. |
| Email length (`A-B09`) | `NO SPECIFIED BOUNDARY` | SRS không cho min/max length. Dùng EP cho rỗng, sai format, đúng format đã đăng ký/chưa đăng ký. |
| Password max length (`A-B10`) | `NO SPECIFIED BOUNDARY` | Chỉ có minimum 8; không suy diễn max từ UI, database hay implementation. |
| OTP numeric value | `CATEGORICAL/RELATIONAL` | OTP là string 6 chữ số phải trùng token hiện hành, không phải miền số có min/max nghiệp vụ. Dùng `OV-V1/OV-I1`; không coi `000000` và `999999` là boundary value bắt buộc. |
| Allowed special set | `SET MEMBERSHIP` | Tập ký tự được liệt kê nhưng không có thứ tự. Count boundary được bao phủ ở `A-B06`; ký tự trong/ngoài tập được bao phủ bằng EP ở Step 4. |
| OTP reuse | `STATE TRANSITION` | Bao phủ `OS-1 → OS-3` rồi thử reuse theo `A-R08`, không mô hình hóa thành numeric boundary. |
| UI rules | `CONFORMANCE DOMAIN` | Indicator, label, input type, error position, `<h1>`, ngôn ngữ và Tab order là kiểm tra categorical/structural, không phải BVA. |

## 10. Traceability từ rule tới BVA

| Rule | BVA coverage | Ghi chú |
|---|---|---|
| `A-R01` | `A-B01-ON` | Kiểm tra OTP được phát hành có length 6; tính ngẫu nhiên không phải numeric boundary đã định lượng |
| `A-R02` | Không có BVA định lượng | Email dùng các partition `ES-I1`, `ES-I2`, `EM-I1` ở Step 4 |
| `A-R03` | Không áp dụng BVA | UI conformance |
| `A-R04` | `A-B01-ON`, `A-B02-ON/HIGH`, các điểm `ON/HIGH` của `A-B03`–`A-B06`, `A-B07-ON` | Chỉ đạt success class khi toàn bộ composite predicate hợp lệ |
| `A-R05` | `A-B01-LOW/HIGH` | Các OTP invalid partition khác dùng EP |
| `A-R06` | `A-B02`–`A-B06` | Bao phủ minimum length và minimum count của bốn nhóm |
| `A-R07` | `A-B07` | Relational boundary và EP cho confirm rỗng |
| `A-R08` | Không áp dụng numeric BVA | State transition/use-once test |
| `A-R09` | `A-B08 — NOT QUANTIFIABLE` | Cần fixture hoặc thông tin lifetime để chọn mốc thời gian |
| `A-R10` | Không áp dụng BVA | UI conformance |
| `A-R11` | Không áp dụng BVA | Email syntax và input type dùng EP/inspection |
| `A-R12` | Không áp dụng BVA | Vị trí lỗi là UI conformance |
| `A-R13` | Không áp dụng BVA | Heading và ngôn ngữ là structural/categorical |
| `A-R14` | Không áp dụng BVA | Tab order là sequence conformance |

## 11. Quy tắc chuyển dữ liệu BVA thành test case

Ở Step 4:

1. Tạo test case cho từng điểm `LOW`, `ON`, `HIGH` của `A-B01`–`A-B06`, nhưng
   có thể tái sử dụng một nominal success case khi cùng một data value xuất hiện.
2. Không tuyên bố nhiều coverage độc lập chỉ vì cùng chuỗi `Aa1!bbbb` nằm tại
   nhiều boundary; traceability phải chỉ rõ các boundary được quan sát trong case.
3. Với negative case, giữ OTP active và confirm khớp candidate password trừ khi
   chính quan hệ confirm là biến đang kiểm thử.
4. Expected result không dùng exact status/message nếu SRS/API không quy định;
   chỉ yêu cầu accept/reject, không đổi password cũ và vị trí lỗi theo UI rule.
5. Tách kiểm tra security output (`OUT-HASH`) và one-time OTP (`OUT-OTP`) khỏi
   input boundary để nguyên nhân pass/fail rõ ràng.
6. Đưa các invalid partition không phải boundary (`OF-I1`, `OF-I3`, `OF-I4`,
   `OV-I1`, `OB-I1`, `OL-I1`–`OL-I3`, `PL-I1`, `PC-I1`) vào bộ test EP.
7. Nếu SUT phát hành OTP 4 số, ghi actual result và evidence ở Step 5; không sửa
   data design thành boundary 3/4/5.


---
Source: features/A/04_test_cases.md


# A-FR03 — Test case design

## 1. Thông tin tài liệu

| Trường thông tin | Giá trị |
|---|---|
| Mã phạm vi | `A-FR03` |
| Feature | Quên mật khẩu và đặt lại mật khẩu (2 bước) |
| Nền tảng | Web |
| Đầu vào | `01_spec_and_oracle.md`, `02_domain_model.md`, `03_boundary_value_analysis.md` đã review |
| Kỹ thuật | Equivalence Partitioning, Boundary Value Analysis, state transition và UI conformance |
| Số test case thiết kế | 38 (`A-TC-001`–`A-TC-038`) |
| Trạng thái | `REVIEWED` |
| Người yêu cầu review | [REDACTED_PERSONAL_DATA] (`23120252`) |
| Ngày review | 2026-10-12 |
| Phạm vi bước | Thiết kế test; chưa thực thi, chưa gán Pass/Fail và chưa xác nhận bug |

## 2. Quy tắc thiết kế

- Mỗi negative case cô lập một invalid partition hoặc một boundary chính khi có
  thể; các characteristic còn lại dùng nominal valid value.
- Các điểm BVA dùng đúng dữ liệu đã review trong `03_boundary_value_analysis.md`.
- Không dùng actual behavior của source code làm expected result.
- Không yêu cầu exact error message/status khi SRS/API không quy định; oracle
  tối thiểu là accept/reject, state transition và việc password cũ có đổi hay không.
- `NOT RUN` chỉ là trạng thái thiết kế. Pass/Fail/Blocked thực tế và evidence được
  ghi ở Step 5.
- Case `A-TC-014` được thiết kế nhưng chưa thể định lượng thời gian do SRS không
  công bố OTP lifetime; không tự đặt một số phút/giây.

## 3. Test data và fixture

| ID | Dữ liệu/fixture | Quy tắc sử dụng |
|---|---|---|
| `E1` | Tài khoản đã đăng ký, có quyền đăng nhập và biết password hiện tại | Tài khoản chính; ghi lại password gốc trước execution |
| `E2` | Tài khoản đã đăng ký thứ hai | Dùng kiểm tra OTP–email binding |
| `E3` | Email đúng format nhưng chưa đăng ký | Không được tạo OTP |
| `T1` | Token kiểm soát `654321`, gắn với `E1`, active và chưa dùng | Fixture Step 2; đáp ứng oracle 6 chữ số |
| `T2` | Token kiểm soát `123456`, gắn với `E2`, active và chưa dùng | Fixture kiểm tra cross-email |
| `P8` | `Aa1!bbbb` | Nominal password tại length 8 |
| `P-old` | Password hiện tại của `E1` trước mỗi case | Phải còn dùng được sau mọi negative case |

### 3.1 Nguyên tắc fixture

1. Với test Bước 1, để SUT tự sinh OTP nhằm quan sát output thật.
2. Với test Bước 2, trước tiên yêu cầu OTP qua Web để UI chuyển sang Bước 2,
   sau đó mới ghi trực tiếp `reset_token = T1` cho `E1` trong database test.
   Thứ tự này tránh endpoint forgot-password ghi đè fixture 6 chữ số bằng token
   do implementation tự sinh.
3. Trước mỗi case reset, khôi phục `E1` về `P-old` và tạo token mới, trừ case
   kiểm tra reuse cần giữ state sau lần reset thành công.
4. Sau mỗi success case, khôi phục password và token để case sau độc lập.
5. Không dùng dữ liệu production; không đưa password, token hoặc database chạy
   thử vào Git.

## 4. Procedure dùng chung

### `PROC-REQ` — Yêu cầu OTP qua Web

1. Mở trang Forgot Password trên Web.
2. Nhập email theo test data.
3. Chọn nút lấy OTP.
4. Quan sát lỗi, Step Indicator, việc chuyển bước và OTP demo display.
5. Kiểm tra database khi case yêu cầu xác nhận có/không tạo token.

### `PROC-RESET` — Gửi yêu cầu reset qua Web

1. Khôi phục password của `E1` về `P-old` và mở luồng Forgot Password.
2. Yêu cầu OTP cho `E1` để Web chuyển sang Bước 2.
3. Sau khi Bước 2 đã render, ghi token fixture của test case vào database. Với
   case “không có token”, đặt `reset_token = NULL`; với cross-email, chỉ giữ
   `T2` gắn với `E2`.
4. Nhập OTP, password mới và confirm password theo test data.
5. Submit form.
6. Quan sát accept/reject và thông báo lỗi.
7. Kiểm tra password/token trong database hoặc bằng lần đăng nhập kiểm chứng.

### `PROC-RESET-NEG` — Oracle bổ sung cho negative reset

Thực hiện `PROC-RESET`, sau đó xác nhận yêu cầu bị từ chối và `P-old` vẫn là
password hiện hành. Không khẳng định token có bị giữ lại sau lỗi vì SRS không
quy định hành vi này.

### `PROC-UI` — Kiểm tra UI conformance

Mở cả Bước 1 và Bước 2 ở viewport desktop; kiểm tra DOM bằng DevTools khi cần,
sau đó thao tác keyboard-only cho Tab order. Không suy ra HTML semantics chỉ từ
hình thức trực quan.

## 5. Test case Bước 1 — email và phát hành OTP

| Test ID | Kỹ thuật | Input/điều kiện | Procedure | Expected result | Coverage | Trạng thái |
|---|---|---|---|---|---|---|
| `A-TC-001` | EP + output boundary | Email `E1` hợp lệ, đã đăng ký | `PROC-REQ` | Tạo OTP ngẫu nhiên gồm đúng 6 chữ số, hiển thị trực tiếp trong demo và chuyển sang Bước 2 | `ES-V1`, `EM-V1`, `OS-0→OS-1`, `A-B01-ON`, `A-R01` | `NOT RUN` |
| `A-TC-002` | EP | Email rỗng | `PROC-REQ` | Từ chối, giữ ở Bước 1, hiển thị lỗi phía trên submit và không tạo token | `ES-I1`, `A-R02`, `A-R12` | `NOT RUN` |
| `A-TC-003` | EP | `test-at-eshop` | `PROC-REQ` | HTML5/email validation từ chối; không chuyển bước và không tạo token | `ES-I2`, `A-R02`, `A-R11` | `NOT RUN` |
| `A-TC-004` | EP | Email `E3` đúng format nhưng chưa đăng ký | `PROC-REQ` | Từ chối, giữ ở Bước 1, lỗi phía trên submit và không tạo token | `EM-I1`, `A-R02`, `A-R12` | `NOT RUN` |

`A-TC-001` xác nhận format 6 chữ số, demo display và transition quan sát được.
Một lần chạy không đủ chứng minh phân phối ngẫu nhiên/entropy; kết quả execution
không được ghi “đã chứng minh random” chỉ dựa trên một OTP.

## 6. Test case OTP, binding và lifecycle

Các case negative dùng password/confirm `P8`, trừ khi bảng ghi khác.

| Test ID | Kỹ thuật | OTP/state | Procedure | Expected result | Coverage | Trạng thái |
|---|---|---|---|---|---|---|
| `A-TC-005` | EP + BVA nominal | `T1`, active, đúng `E1`; password/confirm `P8` | `PROC-RESET` | Reset được chấp nhận; password mới hoạt động; token bị vô hiệu hóa | `S2-V1`, `A-B01-ON`, `A-B02-ON`, `A-B03-ON`, `A-B05-ON`, `A-B06-ON`, `A-R04` | `NOT RUN` |
| `A-TC-006` | BVA `B-1` | `65432` — length 5 | `PROC-RESET-NEG` | Từ chối; password hiện tại không đổi | `OF-I2`, `A-B01-LOW`, `A-R05` | `NOT RUN` |
| `A-TC-007` | BVA `B+1` | `6543210` — length 7 | `PROC-RESET-NEG` | Từ chối; password hiện tại không đổi | `OF-I2`, `A-B01-HIGH`, `A-R05` | `NOT RUN` |
| `A-TC-008` | EP | OTP rỗng | `PROC-RESET-NEG` | Từ chối; password hiện tại không đổi | `OF-I1`, `A-R05` | `NOT RUN` |
| `A-TC-009` | EP | `65A321` — length 6, có non-digit | `PROC-RESET-NEG` | Từ chối; password hiện tại không đổi | `OF-I3`, `A-R05` | `NOT RUN` |
| `A-TC-010` | EP | `65A3` — length khác 6 và có non-digit | `PROC-RESET-NEG` | Từ chối; password hiện tại không đổi | `OF-I4`, `A-R05` | `NOT RUN` |
| `A-TC-011` | EP | `999999`, đúng format nhưng khác `T1` | `PROC-RESET-NEG` | Từ chối; password hiện tại không đổi | `OV-I1`, `A-R05` | `NOT RUN` |
| `A-TC-012` | Relational domain | Dùng `T2` của `E2` để reset `E1` | `PROC-RESET-NEG` | Từ chối vì OTP không thuộc email; password của cả hai tài khoản không đổi | `OB-I1`, `A-R05` | `NOT RUN` |
| `A-TC-013` | State partition | `E1` không có token hiện hành; nhập `654321` | `PROC-RESET-NEG` | Từ chối; password hiện tại không đổi | `OL-I1`, `OS-0`, `A-R05` | `NOT RUN` |
| `A-TC-014` | State/boundary gap | OTP của `E1` ở state expired | Chỉ chạy khi có fixture tạo expired token hoặc lifetime chính thức | Từ chối reset; password hiện tại không đổi | `OL-I2`, `OS-2`, `A-B08`, `A-R09` | `DESIGNED — BLOCKED UNTIL FIXTURE/SPEC` |
| `A-TC-015` | State transition | Lần 1 dùng `T1` đặt password thành `P8`; lần 2 dùng lại `T1` nhưng yêu cầu password khác `Aa2!cccc` | `PROC-RESET`, rồi retry token cũ bằng HTTP request thứ hai | Lần đầu thành công; lần hai bị từ chối; password vẫn là `P8`, không đổi thành `Aa2!cccc` | `OL-I3`, `OS-1→OS-3`, `OUT-OTP`, `A-R08` | `NOT RUN` |

## 7. Test case password policy

Mỗi case dùng `T1` active, đúng `E1`; confirm trùng candidate password. Các
candidate valid dự kiến reset thành công; candidate invalid phải bị từ chối.

| Test ID | Kỹ thuật | Password candidate | Expected result | Coverage | Trạng thái |
|---|---|---|---|---|---|
| `A-TC-016` | BVA length `B-1` | `Aa1!bbb` — length 7 | Reject; `P-old` không đổi | `PL-I2`, `A-B02-LOW`, `A-R06` | `NOT RUN` |
| `A-TC-017` | BVA length `B+1` | `Aa1!bbbbb` — length 9 | Accept reset | `PL-V1`, `A-B02-HIGH`, `A-R04` | `NOT RUN` |
| `A-TC-018` | BVA uppercase `B-1` | `aa1!bbbb` — 0 uppercase | Reject; `P-old` không đổi | `PU-I1`, `A-B03-LOW`, `A-R06` | `NOT RUN` |
| `A-TC-019` | BVA uppercase `B+1` | `AAa1!bbb` — 2 uppercase | Accept reset | `PU-V1`, `A-B03-HIGH`, `A-R04` | `NOT RUN` |
| `A-TC-020` | BVA lowercase `B-1` | `AA1!BBBB` — 0 lowercase | Reject; `P-old` không đổi | `PW-I1`, `A-B04-LOW`, `A-R06` | `NOT RUN` |
| `A-TC-021` | BVA lowercase `B` | `Aa1!BBBB` — 1 lowercase | Accept reset | `PW-V1`, `A-B04-ON`, `A-R04` | `NOT RUN` |
| `A-TC-022` | BVA lowercase `B+1` | `Aaa1!BBB` — 2 lowercase | Accept reset | `PW-V1`, `A-B04-HIGH`, `A-R04` | `NOT RUN` |
| `A-TC-023` | BVA digit `B-1` | `AaB!cccc` — 0 digit | Reject; `P-old` không đổi | `PD-I1`, `A-B05-LOW`, `A-R06` | `NOT RUN` |
| `A-TC-024` | BVA digit `B+1` | `Aa12!bbb` — 2 digits | Accept reset | `PD-V1`, `A-B05-HIGH`, `A-R04` | `NOT RUN` |
| `A-TC-025` | BVA special `B-1` | `Aa1bbbbb` — 0 allowed special | Reject; `P-old` không đổi | `PS-I1`, `A-B06-LOW`, `A-R06` | `NOT RUN` |
| `A-TC-026` | BVA special `B+1` | `Aa1!?bbb` — 2 allowed special | Accept reset | `PS-V1`, `A-B06-HIGH`, `A-R04` | `NOT RUN` |
| `A-TC-027` | Set-membership EP | `Aa1#bbbb` — `#` ngoài allowed set và không có allowed special | Reject; `P-old` không đổi | `PS-I1`, `A-R06` | `NOT RUN` |
| `A-TC-028` | EP | Password mới rỗng; confirm rỗng | Reject; `P-old` không đổi | `PL-I1`, `S2-I2`, `A-R06` | `NOT RUN` |

`A-TC-005` tái sử dụng nominal `P8` để bao phủ điểm `B` của password length,
uppercase, digit và special. `A-TC-021` riêng biệt bao phủ đúng lowercase count
bằng 1; không khai tăng coverage chỉ vì nominal `P8` có nhiều chữ thường.

Ở `A-TC-028`, password mới rỗng buộc confirm cũng rỗng nếu muốn hai chuỗi bằng
nhau; do đó `PL-I1` và `PC-I1` không thể cô lập hoàn toàn ở UI. `PL-I1` là mục
tiêu chính của case, còn `PC-I1` được kiểm tra riêng bằng `A-TC-029` với password
mới hợp lệ.

## 8. Test case confirm password và security output

| Test ID | Kỹ thuật | Dữ liệu/điều kiện | Procedure | Expected result | Coverage | Trạng thái |
|---|---|---|---|---|---|---|
| `A-TC-029` | EP | New password `P8`; confirm rỗng | `PROC-RESET-NEG` | Từ chối; `P-old` không đổi | `PC-I1`, `A-R07` | `NOT RUN` |
| `A-TC-030` | Relational boundary | New `Aa1!bbbb`; confirm `Aa1!bbbc` | `PROC-RESET-NEG` | Từ chối vì khác đúng một ký tự; `P-old` không đổi | `PC-I2`, `A-B07-SUB`, `A-R07` | `NOT RUN` |
| `A-TC-031` | Relational boundary | New `Aa1!bbbb`; confirm `aa1!bbbb` | `PROC-RESET-NEG` | Từ chối vì khác case; `P-old` không đổi | `PC-I2`, `A-B07-CASE`, `A-R07` | `NOT RUN` |
| `A-TC-032` | Relational boundary | New `Aa1!bbbb`; confirm `Aa1!bbb` | `PROC-RESET-NEG` | Từ chối vì thiếu một ký tự; `P-old` không đổi | `PC-I2`, `A-B07-DEL`, `A-R07` | `NOT RUN` |
| `A-TC-033` | Security/output | Reset hợp lệ với `T1` và `P8`; kiểm tra storage sau success | `PROC-RESET`, sau đó inspect record của `E1` | Password lưu không trùng plaintext `P8`; cơ chế đăng nhập vẫn xác thực password mới | `OUT-HASH`, `A-R04`, SEC-01 | `NOT RUN` |

Điểm equality `A-B07-ON` được bao phủ bởi `A-TC-005`, nơi confirm trùng chính
xác `P8`.

## 9. Test case UI conformance

| Test ID | Kỹ thuật | Kiểm tra | Procedure | Expected result | Coverage | Trạng thái |
|---|---|---|---|---|---|---|
| `A-TC-034` | Structural/UI | Step Indicator và quay lại login | `PROC-UI` ở cả hai bước | Có chỉ báo bước rõ ràng; có control quay lại đúng trang đăng nhập | `UI-STEP`, `UI-BACK`, `A-R03` | `NOT RUN` |
| `A-TC-035` | Structural/UI | Required marker, input type và confirm field | Inspect DOM bằng `PROC-UI` | Mọi field bắt buộc có `*`; email là `type=email`; password/confirm là `type=password`; confirm field tồn tại | `UI-REQ`, `UI-TYPE`, `PC`, `A-R10`, `A-R11` | `NOT RUN` |
| `A-TC-036` | Structural/UI | Vị trí lỗi | Gây lỗi ở Bước 1 và Bước 2 bằng dữ liệu invalid | Lỗi hiển thị trong trang, phía trên nút submit; không chỉ dùng alert và không đặt dưới nút | `UI-ERROR`, `A-R12` | `NOT RUN` |
| `A-TC-037` | Structural/UI | Heading, ngôn ngữ và màu nút positive action | `PROC-UI`; inspect DOM/style | Mỗi trang có đúng một `<h1>` mô tả trang; nội dung tiếng Việt; nút submit/reset dùng màu xanh dương | `UI-H1`, `UI-LANG`, `A-R13`; FR-21 color | `NOT RUN` |
| `A-TC-038` | Sequence/UI | Tab order keyboard-only | Tải lại trang; dùng Tab từ đầu ở cả hai bước | Focus đi từ trên xuống dưới, trái sang phải và tới mọi control tương tác | `UI-TAB`, `A-R14` | `NOT RUN` |

## 10. Traceability business rule → test case

| Rule | Test case bao phủ |
|---|---|
| `A-R01` | `A-TC-001` |
| `A-R02` | `A-TC-002`–`A-TC-004` |
| `A-R03` | `A-TC-034` |
| `A-R04` | `A-TC-005`, `A-TC-017`, `A-TC-019`, `A-TC-021`, `A-TC-022`, `A-TC-024`, `A-TC-026`, `A-TC-033` |
| `A-R05` | `A-TC-006`–`A-TC-013` |
| `A-R06` | `A-TC-016`, `A-TC-018`, `A-TC-020`, `A-TC-023`, `A-TC-025`, `A-TC-027`, `A-TC-028` |
| `A-R07` | `A-TC-029`–`A-TC-032` |
| `A-R08` | `A-TC-015` |
| `A-R09` | `A-TC-014` |
| `A-R10` | `A-TC-035` |
| `A-R11` | `A-TC-003`, `A-TC-035` |
| `A-R12` | `A-TC-002`, `A-TC-004`, `A-TC-036` |
| `A-R13` | `A-TC-037` |
| `A-R14` | `A-TC-038` |

## 11. Traceability boundary → test case

| Boundary | `B-1`/invalid-near | `B` | `B+1`/valid-near |
|---|---|---|---|
| `A-B01` OTP length 6 | `A-TC-006` | `A-TC-001`, `A-TC-005` | `A-TC-007` |
| `A-B02` password length 8 | `A-TC-016` | `A-TC-005` | `A-TC-017` |
| `A-B03` uppercase count 1 | `A-TC-018` | `A-TC-005` | `A-TC-019` |
| `A-B04` lowercase count 1 | `A-TC-020` | `A-TC-021` | `A-TC-022` |
| `A-B05` digit count 1 | `A-TC-023` | `A-TC-005` | `A-TC-024` |
| `A-B06` allowed-special count 1 | `A-TC-025` | `A-TC-005` | `A-TC-026` |
| `A-B07` equality | `A-TC-030`–`A-TC-032` | `A-TC-005` | Không có thứ tự số học |
| `A-B08` expiry | `A-TC-014` khi có fixture/lifetime | Chưa định lượng | Chưa định lượng |
| `A-B09` email length | Không tạo test BVA | Không có boundary trong SRS | Không tạo test BVA |
| `A-B10` password max | Không tạo test BVA | Không có boundary trong SRS | Không tạo test BVA |

## 12. Thứ tự execution đề xuất

1. Chạy `A-TC-034`–`A-TC-038` để ghi nhận control/UI hiện hữu.
2. Chạy `A-TC-001`–`A-TC-004` cho Bước 1.
3. Chuẩn bị token fixture 6 chữ số rồi chạy các negative case OTP.
4. Chạy password/confirm negative case; khôi phục fixture sau mỗi case.
5. Chạy từng success boundary case với token mới và cleanup ngay sau đó.
6. Chạy reuse và storage/security case cuối để tránh state làm nhiễu case khác.
7. Ghi `Blocked` trung thực cho case không có control/fixture; không đổi expected
   result để ép case chạy được.


---
Source: features/A/07_traceability_matrix.md


# A-FR03 — Traceability matrix tổng thể

## 1. Thông tin ma trận

| Trường | Giá trị |
|---|---|
| Feature | `A-FR03` — Quên mật khẩu và đặt lại mật khẩu trên Web |
| SUT baseline | `85af3ba875c88283615e22cb108f13e2fccaf0e9` |
| Chuỗi truy vết | Requirement → partition → boundary → test case → result → defect/gap → evidence |
| Nguồn result | `evidence/A/execution/results.json` |
| Trạng thái | `REVIEWED` |

Ký hiệu `—` nghĩa là kỹ thuật hoặc liên kết đó không áp dụng cho case, không
phải dữ liệu bị bỏ sót. Prefix đầy đủ của screenshot là
`evidence/A/execution/screenshots/`.

## 2. Ma trận theo toàn bộ test case

| Test case | Requirement | Partition/state | Boundary | Result | Defect/gap | Evidence |
|---|---|---|---|---|---|---|
| `A-TC-001` | `A-R01`, `SEC-07` | `ES-V1`, `EM-V1`, `OS-0→OS-1` | `A-B01-ON` | FAIL | `A-BUG-001`, `A-GAP-CD01` | `evidence/A/execution/screenshots/A-TC-001.png` |
| `A-TC-002` | `A-R02`, `A-R12` | `ES-I1` | — | PASS | — | `evidence/A/execution/screenshots/A-TC-002.png` |
| `A-TC-003` | `A-R02`, `A-R11` | `ES-I2` | — | FAIL | `A-BUG-002`, `A-GAP-CD02` | `evidence/A/execution/screenshots/A-TC-003.png` |
| `A-TC-004` | `A-R02`, `A-R12` | `EM-I1` | — | FAIL | `A-BUG-003`, `A-GAP-CD03` | `evidence/A/execution/screenshots/A-TC-004.png` |
| `A-TC-005` | `A-R04` | `S2-V1`, `OF/OV/OB/OL-V1`, `PC-V1` | `A-B01/02/03/05/06/07-ON` | BLOCKED | `A-BUG-006`, `A-GAP-TS01` | `shared-missing-confirm-password.png` |
| `A-TC-006` | `A-R05` | `OF-I2` | `A-B01-LOW` | BLOCKED | `A-GAP-TS01` | shared blocker |
| `A-TC-007` | `A-R05` | `OF-I2` | `A-B01-HIGH` | BLOCKED | `A-GAP-TS01` | shared blocker |
| `A-TC-008` | `A-R05` | `OF-I1` | — | BLOCKED | `A-GAP-TS01` | shared blocker |
| `A-TC-009` | `A-R05` | `OF-I3` | — | BLOCKED | `A-GAP-TS01` | shared blocker |
| `A-TC-010` | `A-R05` | `OF-I4` | — | BLOCKED | `A-GAP-TS01` | shared blocker |
| `A-TC-011` | `A-R05` | `OV-I1` | — | BLOCKED | `A-GAP-TS01` | shared blocker |
| `A-TC-012` | `A-R05` | `OB-I1` | — | BLOCKED | `A-GAP-TS01` | shared blocker |
| `A-TC-013` | `A-R05` | `OL-I1`, `OS-0` | — | BLOCKED | `A-GAP-TS01` | shared blocker |
| `A-TC-014` | `A-R09`, `SEC-07` | `OL-I2`, `OS-2` | `A-B08` | BLOCKED | `A-GAP-RQ01`, `A-GAP-IM02`, `A-GAP-TS01`, `A-BLOCK-02` | shared blocker + source |
| `A-TC-015` | `A-R08`, `SEC-07` | `OL-I3`, `OS-1→OS-3`, `OUT-OTP` | — | BLOCKED | `A-GAP-TS01` | shared blocker |
| `A-TC-016` | `A-R06` | `PL-I2` | `A-B02-LOW` | BLOCKED | `A-GAP-IM01`, `A-GAP-IM04`, `A-GAP-TS01` | shared blocker + source |
| `A-TC-017` | `A-R04` | `PL-V1` | `A-B02-HIGH` | BLOCKED | `A-GAP-IM01`, `A-GAP-IM04`, `A-GAP-TS01` | shared blocker + source |
| `A-TC-018` | `A-R06` | `PU-I1` | `A-B03-LOW` | BLOCKED | `A-GAP-IM01`, `A-GAP-IM04`, `A-GAP-TS01` | shared blocker + source |
| `A-TC-019` | `A-R04` | `PU-V1` | `A-B03-HIGH` | BLOCKED | `A-GAP-IM01`, `A-GAP-IM04`, `A-GAP-TS01` | shared blocker + source |
| `A-TC-020` | `A-R06` | `PW-I1` | `A-B04-LOW` | BLOCKED | `A-GAP-IM01`, `A-GAP-IM04`, `A-GAP-TS01` | shared blocker + source |
| `A-TC-021` | `A-R04` | `PW-V1` | `A-B04-ON` | BLOCKED | `A-GAP-IM01`, `A-GAP-IM04`, `A-GAP-TS01` | shared blocker + source |
| `A-TC-022` | `A-R04` | `PW-V1` | `A-B04-HIGH` | BLOCKED | `A-GAP-IM01`, `A-GAP-IM04`, `A-GAP-TS01` | shared blocker + source |
| `A-TC-023` | `A-R06` | `PD-I1` | `A-B05-LOW` | BLOCKED | `A-GAP-IM01`, `A-GAP-IM04`, `A-GAP-TS01` | shared blocker + source |
| `A-TC-024` | `A-R04` | `PD-V1` | `A-B05-HIGH` | BLOCKED | `A-GAP-IM01`, `A-GAP-IM04`, `A-GAP-TS01` | shared blocker + source |
| `A-TC-025` | `A-R06` | `PS-I1` | `A-B06-LOW` | BLOCKED | `A-GAP-IM01`, `A-GAP-IM04`, `A-GAP-TS01` | shared blocker + source |
| `A-TC-026` | `A-R04` | `PS-V1` | `A-B06-HIGH` | BLOCKED | `A-GAP-IM01`, `A-GAP-IM04`, `A-GAP-TS01` | shared blocker + source |
| `A-TC-027` | `A-R06` | `PS-I1` (set membership) | — | BLOCKED | `A-GAP-IM01`, `A-GAP-IM04`, `A-GAP-TS01` | shared blocker + source |
| `A-TC-028` | `A-R06` | `PL-I1`, `S2-I2` | — | BLOCKED | `A-GAP-IM04`, `A-GAP-TS01` | shared blocker + source |
| `A-TC-029` | `A-R07` | `PC-I1` | — | BLOCKED | `A-BUG-006`, `A-GAP-TS01` | shared blocker |
| `A-TC-030` | `A-R07` | `PC-I2` | `A-B07-SUB` | BLOCKED | `A-BUG-006`, `A-GAP-TS01` | shared blocker |
| `A-TC-031` | `A-R07` | `PC-I2` | `A-B07-CASE` | BLOCKED | `A-BUG-006`, `A-GAP-TS01` | shared blocker |
| `A-TC-032` | `A-R07` | `PC-I2` | `A-B07-DEL` | BLOCKED | `A-BUG-006`, `A-GAP-TS01` | shared blocker |
| `A-TC-033` | `A-R04`, `SEC-01` | `OUT-HASH` | — | BLOCKED | `A-GAP-IM03`, `A-GAP-TS01` | shared blocker + source |
| `A-TC-034` | `A-R03` | `UI-STEP`, `UI-BACK` | — | FAIL | `A-BUG-004`, `A-GAP-CD04` | `evidence/A/execution/screenshots/A-TC-034.png` |
| `A-TC-035` | `A-R10`, `A-R11`, `A-R07` | `UI-REQ`, `UI-TYPE`, `PC` | — | FAIL | `A-BUG-002`, `A-BUG-005`, `A-BUG-006`; `A-GAP-CD02`, `A-GAP-CD05`, `A-GAP-CD06` | `evidence/A/execution/screenshots/A-TC-035.png` |
| `A-TC-036` | `A-R12` | `UI-ERROR` | — | FAIL | `A-BUG-003`, `A-GAP-CD03` | `evidence/A/execution/screenshots/A-TC-036.png` |
| `A-TC-037` | `A-R13`, FR-21 color | `UI-H1`, `UI-LANG` | — | FAIL | `A-BUG-007`, `A-BUG-008`; `A-GAP-CD07`, `A-GAP-CD08` | `evidence/A/execution/screenshots/A-TC-037.png` |
| `A-TC-038` | `A-R14` | `UI-TAB` | — | FAIL | `A-BUG-006`, `A-GAP-CD06` | `evidence/A/execution/screenshots/A-TC-038.png` |

“shared blocker” là
`evidence/A/execution/screenshots/shared-missing-confirm-password.png`.

## 3. Kiểm soát coverage theo requirement

| Requirement | Test case thiết kế | Kết quả có thể kết luận |
|---|---|---|
| `A-R01` | `001` | FAIL — OTP length |
| `A-R02` | `002`–`004` | 1 PASS, 2 FAIL |
| `A-R03` | `034` | FAIL |
| `A-R04` | `005`, `017`, `019`, `021`, `022`, `024`, `026`, `033` | 8 BLOCKED |
| `A-R05` | `006`–`013` | 8 BLOCKED |
| `A-R06` | `016`, `018`, `020`, `023`, `025`, `027`, `028` | 7 BLOCKED |
| `A-R07` | `029`–`032` và structural check `035` | 4 BLOCKED; confirm control FAIL ở TC035 |
| `A-R08` | `015` | BLOCKED |
| `A-R09` | `014` | BLOCKED |
| `A-R10` | `035` | FAIL |
| `A-R11` | `003`, `035` | FAIL |
| `A-R12` | `002`, `004`, `036` | 1 PASS, 2 FAIL |
| `A-R13` | `037` | FAIL cho `<h1>`; tiếng Việt đạt trong observation |
| `A-R14` | `038` | FAIL do thiếu control confirm |

Coverage thiết kế là `14/14` rule có ít nhất một test case, nhưng đây không phải
coverage thực thi đầy đủ. Chỉ `9/38 = 23.68%` test case đã được thực thi; 29 case
còn lại bị chặn.

## 4. Kiểm soát coverage theo boundary

| Boundary | Trace tới test | Trạng thái cuối |
|---|---|---|
| `A-B01` | `001`, `005`–`007` | Điểm phát hành ON FAIL; reset LOW/ON/HIGH BLOCKED |
| `A-B02` | `005`, `016`, `017` | BLOCKED |
| `A-B03` | `005`, `018`, `019` | BLOCKED |
| `A-B04` | `020`–`022` | BLOCKED |
| `A-B05` | `005`, `023`, `024` | BLOCKED |
| `A-B06` | `005`, `025`, `026` | BLOCKED |
| `A-B07` | `005`, `030`–`032` | BLOCKED; confirm control không tồn tại |
| `A-B08` | `014` | BLOCKED; không định lượng và không có expiry state |
| `A-B09` | Không tạo BVA case | SRS không quy định email min/max |
| `A-B10` | Không tạo BVA case | SRS không quy định password max |

## 5. Kiểm soát defect và gap

| ID | Test case/nguồn truy vết |
|---|---|
| `A-BUG-001` | `A-TC-001` |
| `A-BUG-002` | `A-TC-003`, `035` |
| `A-BUG-003` | `A-TC-004`, `036` |
| `A-BUG-004` | `A-TC-034` |
| `A-BUG-005` | `A-TC-035` |
| `A-BUG-006` | `A-TC-035`, `038`; blocker của `005`–`033` |
| `A-BUG-007` | `A-TC-037` |
| `A-BUG-008` | `A-TC-037` |
| `A-GAP-RQ01` | `A-R09`, `A-B08`, `A-TC-014` |
| `A-GAP-IM01` | `A-R06`, password cases `016`–`027`; static source |
| `A-GAP-IM02` | `A-R09`, `A-TC-014`; static source |
| `A-GAP-IM03` | `SEC-01`, `A-TC-033`; static source |
| `A-GAP-IM04` | `A-R06`, `A-TC-016`–`028`; static source |
| `A-GAP-TS01` | `A-TC-005`–`033`; shared blocker evidence |
| `A-BLOCK-02` | `A-TC-014`; requirement/schema/fixture expiry |

## 6. Kết quả kiểm tra tính toàn vẹn

- Có đúng 38 Test ID, từ `A-TC-001` đến `A-TC-038`.
- Bao phủ `A-R01`–`A-R14` ở mức thiết kế.
- Ghi rõ trạng thái `A-B01`–`A-B10`, kể cả hai boundary không được SRS quy định.
- Truy vết đủ `A-BUG-001`–`A-BUG-008`.
- `PASS/FAIL/BLOCKED` khớp `results.json`.
- Static finding không được tính là execution FAIL.
