# HW02 Pool C — recovered source test basis

Source: HW2/23120252_HW02_AI_DomainTesting_084/features/C. Original IDs and expected results retained; historical design, not HW04 execution evidence.


---
Source: features/C/01_spec_and_oracle.md


# Step 1 — Đặc tả và test oracle cho C-FR14

## 1. Thông tin artifact

| Thuộc tính | Giá trị |
|---|---|
| Pool | C |
| Mã phạm vi | `C-FR14` |
| Feature | FR-14 — Quản lý Danh mục (Category CRUD) |
| Nền tảng | Admin Web |
| SUT baseline | `SHOP` commit `85af3ba875c88283615e22cb108f13e2fccaf0e9` |
| Thời điểm khảo sát | 2026-10-13 21:35:48 +07:00 |
| Trạng thái | `REVIEWED` |

Tài liệu này khóa phạm vi, business rule và expected result trước khi lập Domain Model.
Nội dung trong source chỉ được dùng để hiểu đường thực thi và phát hiện điểm cần kiểm tra;
source không tự động trở thành test oracle khi khác hoặc thiếu so với SRS.

## 2. Thứ tự ưu tiên của oracle

Khi các nguồn không thống nhất, áp dụng thứ tự sau:

1. `SHOP/README.md` — SRS và business oracle chính.
2. `SHOP/api_specification.md` — API contract; không được ghi đè SRS.
3. `supporting/scope.md` — phạm vi đã chốt cho bài làm.
4. Source Admin UI, backend và SQLite schema — hành vi hiện tại cần kiểm chứng.
5. Smoke evidence — chỉ chứng minh feature có thể truy cập tại thời điểm chụp, không chứng
   minh mọi rule hoạt động đúng.

## 3. Nguồn đã kiểm tra

| Nguồn | Phần liên quan | Kết quả sử dụng |
|---|---|---|
| `SHOP/README.md:172` | FR-12 Access Control | Admin subsystem chỉ dành cho `role = 'admin'`; API thay đổi category cần JWT hợp lệ và role admin |
| `SHOP/README.md:186` | FR-14 Category CRUD | Admin có thể Thêm/Xem/Xóa; tên category bắt buộc và không được trống |
| `SHOP/README.md:240` | FR-21–FR-24 | Oracle chung về ngôn ngữ, màu nút, một `h1`, tab order, dấu `*`, vị trí lỗi và empty state |
| `SHOP/README.md:274` | SEC-02–SEC-05 | JWT, kiểm tra role, escape dữ liệu và parameterized query |
| `SHOP/api_specification.md:102` | Category endpoints | Có `GET`, `POST`, `PUT`, `DELETE`; `POST` nhận body `name` |
| `SHOP/frontend-admin/src/App.jsx:34` | Session và tải dữ liệu | Token lưu trong `localStorage`; đặt Authorization header và tải category |
| `SHOP/frontend-admin/src/App.jsx:61` | Đăng nhập Admin | UI kiểm tra role trả về sau login |
| `SHOP/frontend-admin/src/App.jsx:142` | Create/Delete handler | UI gửi `POST` để thêm, `DELETE` để xóa và tải lại dữ liệu |
| `SHOP/frontend-admin/src/App.jsx:188` | Login/Admin shell | Giao diện login, menu Admin và cơ chế hiển thị theo token |
| `SHOP/frontend-admin/src/App.jsx:294` | Category UI | Một input tạo category, nút Thêm mới, bảng danh sách và nút Xóa; không có Update UI |
| `SHOP/backend/server.js:100` | `authenticateToken` | Chỉ xác minh JWT; không kiểm tra role |
| `SHOP/backend/server.js:243` | Category routes | Hành vi hiện tại của `GET/POST/PUT/DELETE /api/categories` |
| `SHOP/backend/database.js:22` | SQLite schema | `categories(id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT)`; `name` không có `NOT NULL`, `UNIQUE` hoặc giới hạn length |
| `SHOP/backend/database.js:63` | Quan hệ product-category | `products.category_id` chỉ là INTEGER, không khai báo foreign key |
| `evidence/C/smoke/C-FR14-SMOKE-001-category-admin.png` | Smoke evidence | Trang quản lý category đã được mở; không dùng làm execution verdict |

Các thay đổi cục bộ hiện có trong `SHOP` không được sửa ở bước này. Oracle được neo vào commit
trên; fixture ở Step 5 phải dùng bản sao cô lập thay vì database runtime của `SHOP`.

## 4. Phạm vi thao tác CRUD

| Thao tác | Trạng thái trong SRS | Trạng thái trong API/source | Quyết định phạm vi |
|---|---|---|---|
| Create | Có: “Thêm” | Có `POST` và Admin UI | Trong phạm vi |
| Read | Có: “Xem” | Có `GET` và bảng Admin UI | Trong phạm vi |
| Update | Không được nêu trong nội dung FR-14 | Có `PUT`, nhưng Admin UI không có thao tác sửa | `UNRESOLVED`; chỉ thiết kế probe khi cần, không đặt business expected result |
| Delete | Có: “Xóa” | Có `DELETE` và Admin UI | Trong phạm vi |

Tên mục FR-14 có chữ “CRUD” nhưng danh sách hành vi chính thức chỉ ghi Thêm/Xem/Xóa. Vì
vậy không được suy từ tiêu đề hoặc endpoint `PUT` rằng Update là business requirement đã chốt.

## 5. Business rule và oracle đã có căn cứ

### 5.1 Access control và security

| Rule ID | Quy tắc | Expected result | Căn cứ |
|---|---|---|---|
| `C-R01` | Admin subsystem chỉ dành cho tài khoản có `role = 'admin'` | Người chưa đăng nhập hoặc tài khoản không phải admin không được truy cập chức năng quản lý category | FR-12 |
| `C-R02` | `POST/PUT/DELETE /api/categories` phải có JWT hợp lệ | Thiếu, sai hoặc hết hiệu lực token thì request bị từ chối và database không đổi | FR-12, SEC-02 |
| `C-R03` | JWT của API thay đổi category phải chứa `role = 'admin'` | Token hợp lệ của user thường vẫn bị từ chối và database không đổi | FR-12, SEC-03 |
| `C-R04` | Dữ liệu nhập phải được render an toàn | Tên category hiển thị như text, không thực thi HTML/script | SEC-04 |
| `C-R05` | Truy vấn database phải parameterized | Giá trị `name` và `id` được bind bằng tham số, không nối trực tiếp vào SQL | SEC-05 |

`C-R02` và `C-R03` áp dụng cho các API thay đổi dữ liệu. SRS không yêu cầu `GET
/api/categories` phải có JWT vì endpoint này còn phục vụ danh sách sản phẩm công khai; quyền
truy cập Admin UI vẫn chịu `C-R01`.

### 5.2 Create

| Rule ID | Quy tắc | Expected result | Căn cứ |
|---|---|---|---|
| `C-R06` | Admin có thể thêm category | Với precondition hợp lệ và tên hợp lệ, tạo đúng một category mới | FR-14 |
| `C-R07` | `name` là trường bắt buộc | Thiếu trường `name` phải bị từ chối; database không đổi | FR-14 |
| `C-R08` | `name` không được để trống | Chuỗi rỗng `""` phải bị từ chối; database không đổi | FR-14 |
| `C-R09` | Create thành công phải quan sát được qua Read | Category mới có ID xác định được và tên đã gửi xuất hiện trong danh sách | Ngữ nghĩa Thêm/Xem của FR-14 |
| `C-R10` | Create không làm thay đổi record có sẵn | Các category đã tồn tại giữ nguyên ID và tên | Tính toàn vẹn tối thiểu của thao tác Create |

Whitespace-only, trim, duplicate, case sensitivity, maximum length và charset chưa được SRS
quy định. Các giá trị đó không được tự gán PASS/FAIL oracle ở Step 1.

### 5.3 Read

| Rule ID | Quy tắc | Expected result | Căn cứ |
|---|---|---|---|
| `C-R11` | Admin có thể xem category | Danh sách trả về phản ánh các record category hiện có trong baseline test | FR-14 |
| `C-R12` | Mỗi category đọc được phải phân biệt được | Tối thiểu quan sát được `id` và `name` của từng record như API/UI contract hiện có | API specification và Category UI |
| `C-R13` | Không có category là một trạng thái đọc hợp lệ | Không phát sinh record giả; UI phải có icon/hình minh họa và message thân thiện cho empty state | FR-14, FR-24 |

SRS không quy định thứ tự sắp xếp, phân trang, lọc hoặc tìm kiếm category. Không dùng các yếu
tố này làm expected result bắt buộc.

### 5.4 Delete

| Rule ID | Quy tắc | Expected result | Căn cứ |
|---|---|---|---|
| `C-R14` | Admin có thể xóa category | Với target tồn tại và quyền hợp lệ, category đích không còn trong database/danh sách | FR-14 |
| `C-R15` | Delete chỉ tác động target đã chọn | Các category khác giữ nguyên | Ngữ nghĩa tối thiểu của Xóa trong FR-14 |

SRS chưa quy định cách xử lý category đang được product tham chiếu, ID không tồn tại, ID sai
định dạng hoặc việc có cần dialog xác nhận hay không. Không suy diễn các expected result này.

### 5.5 UI áp dụng cho feature

| Rule ID | Quy tắc | Expected result | Căn cứ |
|---|---|---|---|
| `C-R16` | Giao diện phải dùng tiếng Việt | Nhãn, nút và thông báo người dùng của luồng category dùng tiếng Việt, trừ thuật ngữ kỹ thuật chuẩn | FR-21 |
| `C-R17` | Màu nút phản ánh loại hành động | Nút Thêm dùng màu xanh; nút Xóa dùng màu đỏ | FR-21 |
| `C-R18` | Mỗi trang có đúng một `h1` mô tả nội dung | Trang quản lý category có đúng một `h1` mô tả trang | FR-21 |
| `C-R19` | Tab order đi trên-xuống, trái-phải | Focus tới control theo thứ tự trực quan, không bỏ qua control tương tác | FR-21 |
| `C-R20` | Trường bắt buộc có dấu `*` bên cạnh label | Input tên category có label và dấu `*` | FR-22 |
| `C-R21` | Lỗi form nằm trên nút submit | Khi tên thiếu/rỗng, lỗi được hiển thị phía trên nút Thêm và request không được gửi | FR-22 và FR-14 |

## 6. Precondition đã chốt

| Precondition ID | Nội dung |
|---|---|
| `C-PC01` | Backend và Admin frontend chạy đúng baseline; API base URL trỏ tới backend test |
| `C-PC02` | SQLite fixture là bản sao cô lập, có snapshot trước từng test và có thể reset an toàn |
| `C-PC03` | Có một tài khoản admin, một tài khoản user thường và có thể tạo token thiếu/sai/hợp lệ cho từng partition authentication |
| `C-PC04` | Fixture biết chính xác tập category ban đầu và ID của target cần đọc/xóa |
| `C-PC05` | Các test thay đổi dữ liệu chạy tuần tự hoặc reset state để không phụ thuộc lẫn nhau |
| `C-PC06` | Test Delete có cả target đang không được product tham chiếu; target có tham chiếu chỉ là requirement-gap probe |
| `C-PC07` | Không dùng `SHOP/backend/database.sqlite` đang chạy làm fixture và không sửa source `SHOP` |

## 7. Input và biến trạng thái

| Input/state | Miền đã biết | Ghi chú oracle |
|---|---|---|
| Operation | `READ`, `CREATE`, `DELETE`; `UPDATE` unresolved | Update chưa có business oracle |
| Authentication | thiếu token, token sai/hết hạn, token hợp lệ | `C-R02` |
| Role | `admin`, không phải admin | `C-R01`, `C-R03` |
| Category name presence | có trường, thiếu trường | Thiếu là invalid theo `C-R07` |
| Category name value | `""`, non-empty; whitespace/duplicate/length/charset unresolved | Chỉ chuỗi rỗng có oracle invalid rõ ràng |
| Target ID | tồn tại; không tồn tại/sai định dạng unresolved | Không tự đặt HTTP status |
| Reference state | không có product tham chiếu; có product tham chiếu unresolved | Schema hiện không có foreign key |
| Database state | danh sách rỗng hoặc có record | Dùng cho Read và postcondition |

## 8. Expected result theo luồng

| Flow | Điều kiện | Expected result nghiệp vụ |
|---|---|---|
| Read danh sách | Admin UI được truy cập hợp lệ | Hiển thị đúng các category hiện có; mỗi record có thể phân biệt bằng ID/name |
| Read empty state | Fixture không có category | Không có record giả; hiển thị empty state theo FR-24 |
| Create hợp lệ | Admin + JWT hợp lệ + role admin + `name` non-empty | Tạo đúng một record; record mới đọc lại được; record cũ không đổi |
| Create thiếu/rỗng | Thiếu `name` hoặc `name = ""` | Từ chối; hiển thị lỗi đúng vị trí trên UI; database không đổi |
| Create không xác thực | Thiếu/sai/hết hạn token | Từ chối; database không đổi |
| Create sai quyền | JWT hợp lệ nhưng role không phải admin | Từ chối; database không đổi |
| Delete hợp lệ | Admin + JWT hợp lệ + target tồn tại, không có tham chiếu | Chỉ target biến mất; record khác giữ nguyên |
| Delete không xác thực/sai quyền | Token invalid hoặc role không phải admin | Từ chối; database không đổi |
| Update | Bất kỳ | Chưa có business expected result; chỉ ghi observed result nếu chạy probe |

Exact HTTP status, response body và message chưa được SRS/API contract quy định cho category.
Các test về business acceptance phải ưu tiên “accepted/rejected + database unchanged/changed”;
không tự đặt status code hoặc text cụ thể.

## 9. Hành vi hiện tại quan sát từ implementation

Đây là mô tả source read-only, không phải expected result:

| Observation ID | Hành vi hiện tại | So với oracle | Cách xử lý sau |
|---|---|---|---|
| `C-OBS01` | Admin UI từ chối user thường ngay sau login dựa trên `res.data.user.role` | Phù hợp một phần `C-R01` | Cần kiểm tra bypass bằng token user có sẵn trong `localStorage` |
| `C-OBS02` | Middleware `authenticateToken` chỉ verify JWT, không kiểm tra `req.user.role` | Không đủ cho `C-R03` | Candidate implementation discrepancy; xác nhận bằng execution |
| `C-OBS03` | `POST/PUT/DELETE` category đều dùng `authenticateToken` | Phù hợp phần JWT của `C-R02` | Test thiếu/sai/hết hạn token |
| `C-OBS04` | `POST` chèn trực tiếp `name` bằng parameterized query, không validation | Parameterized query phù hợp `C-R05`; validation có nguy cơ vi phạm `C-R07`–`C-R08` | Test API và UI với missing/empty |
| `C-OBS05` | Schema cho phép `name NULL`, trùng và không giới hạn length | Chỉ `NULL`/empty xung đột rule bắt buộc; duplicate/length chưa có oracle | Không biến mọi acceptance thành bug |
| `C-OBS06` | UI input không có `required`, label, dấu `*` hoặc vùng lỗi; lỗi dùng `alert` sau request | Có nguy cơ vi phạm `C-R20`–`C-R21` | Xác nhận bằng browser evidence |
| `C-OBS07` | UI chỉ có Create, Read và Delete; không có Update control | Phù hợp danh sách hành vi FR-14, nhưng khác tên CRUD/API contract | Giữ Update là requirement gap |
| `C-OBS08` | `PUT` và `DELETE` luôn trả success nếu SQL không lỗi, không kiểm tra `this.changes` | Missing-ID behavior chưa được đặc tả | Ghi actual ở gap probe, không gán defect nếu chưa có oracle |
| `C-OBS09` | Products chỉ có `category_id INTEGER`, không có foreign key | Delete referenced category có thể tạo orphan reference | Requirement gap; chưa phải confirmed defect |
| `C-OBS10` | Category UI có nút Thêm màu xanh và Xóa màu đỏ | Có dấu hiệu phù hợp `C-R17` | Xác nhận màu render và trạng thái tương tác khi execution |
| `C-OBS11` | Login có nhãn tiếng Anh; một số source text hiển thị dấu hiệu encoding sai trong terminal | Có nguy cơ vi phạm `C-R16`; terminal decoding không đủ làm evidence UI | Chỉ kết luận sau khi quan sát browser |
| `C-OBS12` | Admin shell có một `h1` “EShop Admin”, category title là `h2` | Có nguy cơ `h1` không mô tả đúng nội dung category theo `C-R18` | Xác nhận DOM và ngữ nghĩa trang khi execution |

Không observation nào trong bảng này được ghi là confirmed bug trước khi có test case, actual
result và evidence tại Step 5–6.

## 10. Requirement gap và nội dung chưa được quy định

| Gap ID | Nội dung chưa được chốt | Hệ quả với thiết kế test |
|---|---|---|
| `C-GAP-R01` | Update xuất hiện trong tiêu đề/API/source nhưng không có trong danh sách hành vi FR-14 | Không đặt business verdict cho Update cho đến khi giảng viên/TA xác nhận |
| `C-GAP-R02` | Whitespace-only, trim đầu/cuối và tên sau normalization | Ghi probe/observed result; không coi acceptance/rejection là đúng hoặc sai ngoài empty string rõ ràng |
| `C-GAP-R03` | Duplicate name và case sensitivity | Không đặt unique oracle vì SRS và schema không quy định |
| `C-GAP-R04` | Minimum/maximum length, charset và Unicode normalization | Không tự đặt numeric/string boundary; chỉ dùng symbolic boundary khi có rule bổ sung |
| `C-GAP-R05` | Exact HTTP status, response schema và message cho success/error | Assert state transition và accept/reject thay vì tự đặt status/text |
| `C-GAP-R06` | Xử lý malformed/non-existent ID cho Update/Delete | Có thể chạy robustness probe nhưng verdict nghiệp vụ là `UNRESOLVED` |
| `C-GAP-R07` | Delete category đang được product tham chiếu: reject, cascade, set null hay cho phép orphan | Chuẩn bị fixture riêng; chưa đặt expected result |
| `C-GAP-R08` | Thứ tự, pagination, filter/search của danh sách category | Không dùng làm oracle cho Read |
| `C-GAP-R09` | Delete có cần dialog xác nhận hay không | FR-24 chỉ bắt buộc dialog khi xóa item khỏi cart, không mở rộng sang category |

## 11. Giả định làm việc

| Assumption ID | Giả định tạm thời | Điều kiện hủy giả định |
|---|---|---|
| `C-AS01` | FR-14 trong `SHOP/README.md` là oracle cao nhất của feature | Có SRS/clarification chính thức mới hơn |
| `C-AS02` | Read được kiểm chứng qua cả API và bảng Admin, còn `GET /api/categories` có thể công khai | Giảng viên xác nhận GET category cũng bắt buộc admin |
| `C-AS03` | “Không được để trống” chắc chắn bao gồm missing và chuỗi `""`, nhưng chưa tự mở rộng sang whitespace-only | Có clarification về trim/blank semantics |
| `C-AS04` | Delete nominal dùng category không được product tham chiếu để tránh phụ thuộc policy chưa có | Policy referential integrity được bổ sung |

## 12. Traceability ban đầu

| Nhóm | Rule liên quan | Nguồn |
|---|---|---|
| Access control/security | `C-R01`–`C-R05` | FR-12, SEC-02–SEC-05 |
| Create | `C-R06`–`C-R10` | FR-14, API contract |
| Read | `C-R11`–`C-R13` | FR-14, FR-24, API/UI contract |
| Delete | `C-R14`–`C-R15` | FR-14 |
| UI | `C-R16`–`C-R21` | FR-21, FR-22 |
| Chưa có oracle | `C-GAP-R01`–`C-GAP-R09` | Xung đột hoặc thiếu trong SRS/API/schema |

Step 2 phải ánh xạ toàn bộ `C-R01`–`C-R21` và giữ nguyên các gap, không lấp gap bằng
hành vi hiện tại. Step 3 mới chọn partition/boundary; Step 4 mới đặt test case ID.


---
Source: features/C/02_domain_model.md


# C-FR14 — Domain Model

## 1. Thông tin tài liệu

| Trường thông tin | Giá trị |
|---|---|
| Mã phạm vi | `C-FR14` |
| Feature | FR-14 — Quản lý Danh mục (Category CRUD) |
| Nền tảng | Admin Web |
| Đầu vào | `features/C/01_spec_and_oracle.md` `REVIEWED` |
| SUT baseline | Commit `85af3ba875c88283615e22cb108f13e2fccaf0e9` |
| Kỹ thuật | Domain modeling, state modeling và Equivalence Partitioning; chưa chọn boundary value |
| Trạng thái | `REVIEWED` |
| Thời điểm tạo | 2026-10-13 21:42:15 +07:00 |
| Mục tiêu | Mô hình hóa object, biến, partition, dependency và state transition làm đầu vào cho Step 3 |

Những phần phụ thuộc requirement gap giữ nguyên `UNRESOLVED`.

## 2. Nguyên tắc mô hình hóa

- `C-R01`–`C-R21` là oracle hiện hành từ Step 1; source chỉ cung cấp implementation và
  testability context.
- Miền nghiệp vụ không được suy ra từ storage type. Cột SQLite `name TEXT` không chứng minh
  `NULL`, whitespace, duplicate hoặc chuỗi tùy ý là hợp lệ về nghiệp vụ.
- Trong từng negative test sau này, các biến không phải mục tiêu nên dùng nominal valid value
  để cô lập nguyên nhân.
- `VALID` và `INVALID` chỉ được dùng khi có oracle. Nội dung thiếu rule dùng `UNRESOLVED`,
  không dùng hành vi hiện tại để lấp gap.
- Read, Create và Delete là operation có business oracle. Update được mô hình hóa vì user yêu
  cầu state `updated` và source có endpoint `PUT`, nhưng không được coi là requirement đã chốt.
- API decision được quan sát bằng cả response và persistent state. Exact HTTP status/message
  không thuộc oracle hiện tại.

## 3. Các object trong domain

| Object ID | Object | Thuộc tính cần thiết | Trách nhiệm trong model | Rule/gap |
|---|---|---|---|---|
| `C-OBJ-01` | `Category` | `id`, `name`, trạng thái tồn tại | Entity được Create/Read/Delete; Update chỉ là transition unresolved | `C-R06`–`C-R15`, `C-GAP-R01` |
| `C-OBJ-02` | `AdminIdentity` | JWT state, `user_id`, `role` | Quyết định quyền truy cập Admin subsystem và API thay đổi dữ liệu | `C-R01`–`C-R03` |
| `C-OBJ-03` | `CategoryList` | tập category, số phần tử, empty/non-empty | Kết quả Read và postcondition sau Create/Delete | `C-R09`–`C-R13` |
| `C-OBJ-04` | `CategoryOperation` | operation type, payload, target ID, actor | Aggregate yêu cầu CRUD và guard tương ứng | `C-R01`–`C-R15` |
| `C-OBJ-05` | `ProductReferenceSet` | các product có `category_id = target.id`, reference count | Biểu diễn phụ thuộc khi Delete; policy xử lý vẫn unresolved | `C-GAP-R07` |
| `C-OBJ-06` | `CategoryRepository` | before/after snapshot, affected rows | Kiểm chứng đúng record được tạo/xóa và record khác không đổi | `C-R05`, `C-R09`, `C-R10`, `C-R14`, `C-R15` |
| `C-OBJ-07` | `CategoryAdminView` | input, list, buttons, heading, error, focus order | Observable UI conformance của feature | `C-R04`, `C-R16`–`C-R21` |

## 4. Quan hệ và trust boundary

```text
Admin Web
  ├─ JWT ─────────────> AdminIdentity ── auth/role guards ──┐
  ├─ operation ──────────────────────────────────────────────┤
  ├─ category name ──────────────────────────────────────────┤
  └─ target ID ──────────────────────────────────────────────┤
                                                            v
                                                   CategoryOperation
                                                            │
                    ProductReferenceSet ── delete context ───┤
                                                            v
                                                   CategoryRepository
                                                            │
                                                            v
                                                     CategoryList
                                                            │
                                                            v
                                                   CategoryAdminView
```

Trust rule:

1. Quyền thay đổi dữ liệu đến từ JWT hợp lệ và `role = 'admin'`, không từ control chỉ ẩn/hiện
   trên client.
2. `Category.id`, trạng thái tồn tại và reference state phải được lấy từ persistent fixture,
   không chỉ dựa vào DOM cũ.
3. Sau mutation phải đọc lại database/list để kiểm chứng state transition và invariant.
4. Tên category là dữ liệu không đáng tin cậy khi render; UI phải hiển thị dạng text an toàn.
5. Update endpoint trong source không làm phát sinh business oracle khi SRS chưa xác nhận.

## 5. Danh mục biến domain

| Variable ID | Input/state | Type/representation | Valid domain | Invalid/non-conforming class | Dependencies | Oracle/gap |
|---|---|---|---|---|---|---|
| `C-DM-01` | `operation` | Enum logic | `READ`, `CREATE`, `DELETE` | Operation ngoài scope; `UPDATE` unresolved riêng | Requested flow | FR-14, `C-GAP-R01` |
| `C-DM-02` | `jwt_state` | Enum | `VALID` cho mutation | `MISSING`, `INVALID`, `EXPIRED` | Token/signing key | `C-R02` |
| `C-DM-03` | `actor_role` | Enum claim | `admin` | Bất kỳ role không phải admin | JWT hợp lệ | `C-R01`, `C-R03` |
| `C-DM-04` | `admin_ui_access` | Boolean decision | Cho phép khi identity là admin hợp lệ | Cho phép unauthenticated/non-admin là non-conforming | `C-DM-02`, `C-DM-03` | `C-R01` |
| `C-DM-05` | `name_presence` | Presence state | Có trường `name` | Missing | CREATE payload | `C-R07` |
| `C-DM-06` | `category_name` | Chuỗi | Non-empty string; special markup vẫn phải render an toàn | Chuỗi rỗng; whitespace/duplicate/length/type còn unresolved | `C-DM-05` | `C-R04`, `C-R08`, `C-GAP-R02`–`R04` |
| `C-DM-07` | `category_id` | SQLite integer identity/API path | ID của record tồn tại khi Delete/Read target | Non-existent/malformed chưa có business expected result | Repository state | `C-R12`, `C-R14`, `C-GAP-R06` |
| `C-DM-08` | `record_exists` | Boolean | `true` cho nominal Read/Delete; `false` là initial state trước Create | Delete/Update khi false là unresolved | `C-DM-07` | `C-R09`, `C-R14`, `C-GAP-R06` |
| `C-DM-09` | `referenced_product_count` | Số nguyên không âm | `0` cho nominal Delete | `> 0` unresolved, không gán valid/invalid | Product fixture, target ID | `C-GAP-R07` |
| `C-DM-10` | `category_list_size` | Số nguyên không âm | `0` và `> 0` đều là Read state hợp lệ | Giá trị âm/không nhất quán là non-conforming | Repository snapshot | `C-R11`, `C-R13` |
| `C-DM-11` | `affected_category_count` | Số record thay đổi | Create/Delete thành công tác động đúng một target | `0` hoặc `> 1` khi operation nominal thành công | Before/after snapshot | `C-R06`, `C-R10`, `C-R14`, `C-R15` |
| `C-DM-12` | `non_target_records_unchanged` | Boolean invariant | `true` | `false` | Before/after snapshot | `C-R10`, `C-R15` |
| `C-DM-13` | `render_mode` | UI/DOM behavior | Name được render như text, script không thực thi | HTML/script được thực thi | Category name, Admin view | `C-R04` |
| `C-DM-14` | `ui_language` | UI conformance | Tiếng Việt, trừ thuật ngữ kỹ thuật chuẩn | Nhãn/thông báo sai ngôn ngữ | Admin view | `C-R16` |
| `C-DM-15` | `action_color` | UI style | Create xanh, Delete đỏ | Màu khác quy ước | Operation button | `C-R17` |
| `C-DM-16` | `page_heading` | DOM structure | Đúng một `h1` mô tả trang category | Không có, nhiều hơn một hoặc không mô tả nội dung | Admin view | `C-R18` |
| `C-DM-17` | `tab_order` | Ordered focus sequence | Trên-xuống, trái-phải qua các control tương tác | Sai thứ tự hoặc bỏ qua control | Admin view | `C-R19` |
| `C-DM-18` | `required_marker` | Label/DOM | Label name có `*` | Thiếu label hoặc `*` | Create form | `C-R20` |
| `C-DM-19` | `validation_feedback` | UI placement/state | Lỗi nằm trên submit và invalid request không được gửi | Lỗi dưới nút, chỉ alert, không có lỗi hoặc vẫn gửi request | Invalid name | `C-R21` |
| `C-DM-20` | `operation_decision` | Enum | `ACCEPT` cho nominal valid; `REJECT` cho invalid có oracle | `UNRESOLVED` cho gap probe | Tất cả guard | `C-R01`–`C-R15`, gaps |

## 6. Equivalence partition — Operation và identity

### 6.1 Operation (`OP`)

| Partition ID | Variable | Class | Definition | Representative | Expected classification | Source |
|---|---|---|---|---|---|---|
| `C-OP-V1` | `operation` | `VALID` | Read category list | `GET /api/categories` + Admin table | Cho phép quan sát list | `C-R11`–`C-R13` |
| `C-OP-V2` | `operation` | `VALID` | Create category | `POST /api/categories` | Đánh giá auth + name guards | `C-R06`–`C-R10` |
| `C-OP-V3` | `operation` | `VALID` | Delete category | `DELETE /api/categories/:id` | Đánh giá auth + target/reference state | `C-R14`, `C-R15` |
| `C-OP-U1` | `operation` | `UNRESOLVED` | Update category | `PUT /api/categories/:id` | Chỉ ghi observed transition, không gán business verdict | `C-GAP-R01` |

### 6.2 JWT (`AU`) và role (`RL`)

| Partition ID | Variable | Class | Definition | Representative | Expected classification | Source |
|---|---|---|---|---|---|---|
| `C-AU-V1` | `jwt_state` | `VALID` | JWT hợp lệ | Token ký đúng, còn hiệu lực | Tiếp tục kiểm tra role | `C-R02` |
| `C-AU-I1` | `jwt_state` | `INVALID` | Thiếu token | Không có Authorization header | Reject mutation; database không đổi | `C-R02` |
| `C-AU-I2` | `jwt_state` | `INVALID` | Token sai | Chuỗi không verify được | Reject mutation; database không đổi | `C-R02` |
| `C-AU-I3` | `jwt_state` | `INVALID` | Token hết hạn | JWT có `exp` trong quá khứ | Reject mutation; database không đổi | `C-R02` |
| `C-RL-V1` | `actor_role` | `VALID` | Role admin | `role = 'admin'` | Được phép tiếp tục mutation | `C-R01`, `C-R03` |
| `C-RL-I1` | `actor_role` | `INVALID` | Role không phải admin | `role = 'user'` | Reject mutation; database không đổi | `C-R01`, `C-R03` |

JWT và role là hai characteristic riêng: token valid không đồng nghĩa actor có quyền admin.

## 7. Equivalence partition — Category name

| Partition ID | Variable(s) | Class | Definition | Representative | Expected classification | Source/gap |
|---|---|---|---|---|---|---|
| `C-NM-V1` | presence + name | `VALID` | Có trường và chuỗi non-empty nominal | `"Thiết bị đeo"` | Có thể Create khi auth hợp lệ | `C-R06`–`C-R09` |
| `C-NM-V2` | name + render | `VALID` input / secure-render oracle | Non-empty chứa markup | `"<img src=x onerror=alert(1)>"` | Không thực thi; render như text | `C-R04` |
| `C-NM-I1` | presence | `INVALID` | Thiếu field `name` | `{}` | Reject; database không đổi | `C-R07` |
| `C-NM-I2` | name | `INVALID` | Chuỗi rỗng | `{"name":""}` | Reject; database không đổi | `C-R08` |
| `C-NM-U1` | name | `UNRESOLVED` | Chỉ có whitespace | `"   "` | Không có business verdict | `C-GAP-R02` |
| `C-NM-U2` | name | `UNRESOLVED` | Có whitespace đầu/cuối | `"  Laptop  "` | Chưa rõ preserve/trim/reject | `C-GAP-R02` |
| `C-NM-U3` | name | `UNRESOLVED` | Trùng chính xác tên có sẵn | Tạo `"Laptop"` khi đã tồn tại | Chưa rõ accept/reject | `C-GAP-R03` |
| `C-NM-U4` | name | `UNRESOLVED` | Chỉ khác case | `"laptop"` so với `"Laptop"` | Chưa rõ duplicate semantics | `C-GAP-R03` |
| `C-NM-U5` | name | `UNRESOLVED` | Upper/extreme length vượt xa nominal | Chuỗi dài có kiểm soát, ví dụ 255/256/1024 ký tự | Không có maximum length boundary | `C-GAP-R04` |
| `C-NM-U6` | name | `UNRESOLVED` | Wrong type/null | `null`, number, object | SRS không quy định representation API | `C-GAP-R04`, `C-GAP-R05` |

`C-NM-V2` không nói markup là tên category mong muốn về mặt nội dung; nó dùng để kiểm chứng
security rule rằng mọi dữ liệu user nhập phải được render an toàn.

## 8. Equivalence partition — Record, ID và reference state

| Partition ID | Variable(s) | Class | Definition | Representative | Expected classification | Source/gap |
|---|---|---|---|---|---|---|
| `C-ID-V1` | ID + existence | `VALID` | ID trỏ đúng một category tồn tại | ID fixture của category độc lập | Cho phép nominal Read/Delete khi guard khác valid | `C-R12`, `C-R14` |
| `C-ID-U1` | ID + existence | `UNRESOLVED` | ID hợp dạng nhưng không tồn tại | `max(id)+1` | Missing-target behavior chưa có oracle | `C-GAP-R06` |
| `C-ID-U2` | ID | `UNRESOLVED` | ID sai định dạng | `abc`, empty path segment | Không tự đặt status/response | `C-GAP-R06` |
| `C-RF-V1` | reference count | `VALID` nominal fixture | Category không được product tham chiếu | `referenced_product_count = 0` | Có thể kiểm tra Delete nominal | `C-AS04`, `C-R14` |
| `C-RF-U1` | reference count | `UNRESOLVED` | Có ít nhất một product tham chiếu | `referenced_product_count = 1` | Chưa rõ reject/cascade/set null/orphan | `C-GAP-R07` |

`C-RF-V1` là nominal fixture để cô lập Delete, không phải khẳng định policy nghiệp vụ rằng
chỉ category không có reference mới được xóa.

## 9. Equivalence partition — Category list và persistence outcome

| Partition ID | Variable(s) | Class | Definition | Expected classification | Rule |
|---|---|---|---|---|---|
| `C-LS-V1` | list size | `VALID` | Danh sách có ít nhất một record đúng snapshot | Hiển thị từng ID/name | `C-R11`, `C-R12` |
| `C-LS-V2` | list size | `VALID` | Danh sách rỗng | Không tạo record giả; có empty state phù hợp | `C-R13` |
| `C-LS-I1` | list/snapshot | `INVALID` | Thiếu/thừa/sai record so với fixture | Read không phản ánh persistent state | `C-R11`, `C-R12` |
| `C-PS-V1` | affected count/invariant | `VALID` | Create làm `N → N+1`, thêm đúng record mới, record cũ giữ nguyên | Accept Create outcome | `C-R06`, `C-R09`, `C-R10` |
| `C-PS-I1` | affected count/invariant | `INVALID` | Create nominal không thêm đúng một record hoặc đổi record cũ | Fail Create oracle | `C-R06`, `C-R09`, `C-R10` |
| `C-PS-V2` | affected count/invariant | `VALID` | Delete làm `N → N-1`, chỉ target biến mất | Accept Delete outcome | `C-R14`, `C-R15` |
| `C-PS-I2` | affected count/invariant | `INVALID` | Delete nominal không xóa target hoặc đổi/xóa record khác | Fail Delete oracle | `C-R14`, `C-R15` |
| `C-PS-V3` | rejected mutation | `VALID` expected rejection | Request invalid bị reject và state giữ nguyên `N → N` | Accept rejection behavior | `C-R02`, `C-R03`, `C-R07`, `C-R08` |
| `C-PS-I3` | rejected mutation | `INVALID` | Request invalid vẫn làm database đổi | Fail rejection oracle | `C-R02`, `C-R03`, `C-R07`, `C-R08` |

## 10. Equivalence partition — UI conformance

| Dimension ID | Conforming partition | Non-conforming partition | Rule |
|---|---|---|---|
| `C-UI-LANG` | `C-UI-LANG-V1`: nhãn/nút/thông báo tiếng Việt | `C-UI-LANG-I1`: có text người dùng không phải tiếng Việt ngoài ngoại lệ kỹ thuật | `C-R16` |
| `C-UI-COLOR` | `C-UI-COLOR-V1`: Create xanh, Delete đỏ | `C-UI-COLOR-I1`: action dùng màu sai loại | `C-R17` |
| `C-UI-H1` | `C-UI-H1-V1`: đúng một `h1` mô tả trang category | `C-UI-H1-I1`: 0/nhiều hơn 1 hoặc heading không mô tả trang | `C-R18` |
| `C-UI-TAB` | `C-UI-TAB-V1`: focus trên-xuống, trái-phải | `C-UI-TAB-I1`: sai thứ tự hoặc bỏ qua control | `C-R19` |
| `C-UI-REQ` | `C-UI-REQ-V1`: name có label và `*` | `C-UI-REQ-I1`: thiếu label hoặc dấu `*` | `C-R20` |
| `C-UI-ERR` | `C-UI-ERR-V1`: lỗi trên submit, invalid request không gửi | `C-UI-ERR-I1`: lỗi sai vị trí/chỉ alert/không có hoặc vẫn gửi request | `C-R21` |
| `C-UI-SAFE` | `C-UI-SAFE-V1`: markup hiển thị như text, không chạy script | `C-UI-SAFE-I1`: HTML/script được thực thi | `C-R04` |

Các UI partition là output/conformance domain, không được trộn vào điều kiện hợp lệ của
Category entity.

## 11. Composite decision model

Đặt các predicate cho mutation có oracle:

```text
A1 = JWT thuộc C-AU-V1
A2 = role thuộc C-RL-V1
N1 = name thuộc C-NM-V1 hoặc C-NM-V2       (chỉ áp dụng CREATE)
T1 = target thuộc C-ID-V1                   (chỉ áp dụng DELETE nominal)
R1 = reference fixture thuộc C-RF-V1        (chỉ để cô lập DELETE nominal)

CREATE_ACCEPT = C-OP-V2 ∧ A1 ∧ A2 ∧ N1
DELETE_ACCEPT = C-OP-V3 ∧ A1 ∧ A2 ∧ T1 ∧ R1
```

| Composite ID | Điều kiện | Decision | Persistent outcome |
|---|---|---|---|
| `C-EL-V1` | `CREATE_ACCEPT` | `ACCEPT` | `N → N+1`, record mới đọc lại được, record cũ không đổi |
| `C-EL-I1` | Create với A1 sai | `REJECT` | `N → N` |
| `C-EL-I2` | Create với A1 đúng, A2 sai | `REJECT` | `N → N` |
| `C-EL-I3` | Create với A1–A2 đúng, N1 sai do missing/empty | `REJECT` | `N → N` |
| `C-EL-V2` | `DELETE_ACCEPT` | `ACCEPT` | `N → N-1`, chỉ target biến mất |
| `C-EL-I4` | Delete với A1 sai | `REJECT` | `N → N` |
| `C-EL-I5` | Delete với A1 đúng, A2 sai | `REJECT` | `N → N` |
| `C-EL-U1` | Update hoặc Delete với target/reference unresolved | `UNRESOLVED` | Chỉ ghi actual state, không đặt business verdict |

Thứ tự `C-EL-I1`–`C-EL-I5` phục vụ one-fault-at-a-time. SRS không quy định validation
precedence khi nhiều guard cùng sai.

## 12. State transition model của Category

### 12.1 Trạng thái entity

| State ID | Trạng thái | Predicate |
|---|---|---|
| `C-ST-0` | `NONEXISTENT` | Không có record mang identity/name fixture mục tiêu |
| `C-ST-1` | `CREATED` | Record mới tồn tại với ID xác định được và name đã gửi |
| `C-ST-2` | `UPDATED` | Cùng target ID tồn tại với name mới; trạng thái này chỉ là model cho gap probe |
| `C-ST-3` | `DELETED` | Target từng tồn tại nay không còn; non-target giữ nguyên |

### 12.2 Transition table

| Transition ID | From | Event/guard | To | Expected classification | Rule/gap |
|---|---|---|---|---|---|
| `C-TR-01` | `C-ST-0` | Create với `CREATE_ACCEPT` | `C-ST-1` | `VALID` | `C-R06`, `C-R09`, `C-R10` |
| `C-TR-02` | `C-ST-0` | Create với missing/empty name hoặc auth/role invalid | `C-ST-0` | `VALID` rejection; state không đổi | `C-R02`, `C-R03`, `C-R07`, `C-R08` |
| `C-TR-03` | `C-ST-1` | Read | `C-ST-1` | `VALID` self-loop; record quan sát được | `C-R11`, `C-R12` |
| `C-TR-04` | `C-ST-1` | Update với auth/role hợp lệ và name mới | `C-ST-2` | `UNRESOLVED` business transition | `C-GAP-R01` |
| `C-TR-05` | `C-ST-1` | Delete với `DELETE_ACCEPT` | `C-ST-3` | `VALID` | `C-R14`, `C-R15` |
| `C-TR-06` | `C-ST-2` | Read | `C-ST-2` | `UNRESOLVED` vì phụ thuộc Update | `C-GAP-R01` |
| `C-TR-07` | `C-ST-2` | Delete nominal | `C-ST-3` | Delete oracle áp dụng nếu target tồn tại; provenance Update vẫn unresolved | `C-R14`, `C-R15`, `C-GAP-R01` |
| `C-TR-08` | `C-ST-1` | Delete với auth/role invalid | `C-ST-1` | `VALID` rejection; state không đổi | `C-R02`, `C-R03` |
| `C-TR-09` | `C-ST-0` hoặc `C-ST-3` | Delete/Update target không tồn tại | Không chốt | `UNRESOLVED` | `C-GAP-R06` |
| `C-TR-10` | `C-ST-1` | Delete khi có referenced product | Không chốt | `UNRESOLVED` | `C-GAP-R07` |

Luồng đầy đủ được user yêu cầu được biểu diễn như sau; đường Update là gap, không phải
business flow đã xác nhận:

```text
C-ST-0 NONEXISTENT
   │ CREATE — valid oracle
   v
C-ST-1 CREATED
   │ UPDATE — UNRESOLVED (API/source only)
   v
C-ST-2 UPDATED
   │ DELETE — valid Delete oracle nếu target/reference fixture phù hợp
   v
C-ST-3 DELETED
```

Luồng business được SRS xác nhận không cần đi qua `UPDATED`:

```text
C-ST-0 NONEXISTENT ──CREATE──> C-ST-1 CREATED ──DELETE──> C-ST-3 DELETED
```

## 13. State transition của Category list

Với `N = category_list_size` trước operation:

| Operation/result | List transition | Invariant |
|---|---|---|
| Read | `N → N` | Tập record bằng snapshot |
| Create accepted | `N → N+1` | Có đúng một ID mới; mọi record cũ giữ nguyên |
| Create rejected | `N → N` | Không có record mới |
| Update probe | `N → N` | Count không đổi theo observed transition; name oracle vẫn unresolved |
| Delete accepted | `N → N-1` | Chỉ target biến mất |
| Delete rejected do auth/role | `N → N` | Target và non-target giữ nguyên |
| Delete target/reference gap | Chưa chốt | Chỉ ghi actual và đánh dấu `UNRESOLVED` |

## 14. Nominal baseline cho Step 3–4

| Biến/object | Nominal setup |
|---|---|
| Identity | JWT hợp lệ của `admin@eshop.com`, claim `role = 'admin'` |
| Category list | Ít nhất hai category kiểm soát được để kiểm tra target và non-target |
| Create name | `"Thiết bị đeo C-FR14"`, non-empty và khác rõ seed |
| Create initial state | Không có record mang tên fixture mục tiêu |
| Delete target | Một category fixture tồn tại, không có product tham chiếu |
| Non-target | Một category khác được snapshot trước mutation |
| Reference probe | Fixture riêng có đúng một product tham chiếu; verdict `UNRESOLVED` |
| Update probe | Target tồn tại, name mới khác rõ; chỉ ghi observed result |
| Reset | Khôi phục SQLite fixture trước test hoặc chạy tuần tự có cleanup |

Không dùng trực tiếp `SHOP/backend/database.sqlite` đang chạy. Tên seed trong source chỉ là
testability context, không phải bằng chứng implementation đúng.

## 15. Traceability từ rule tới domain

| Rule | Object/variable/partition/transition bao phủ |
|---|---|
| `C-R01` | `C-OBJ-02`, `C-DM-03`, `C-DM-04`, `C-RL-V1`, `C-RL-I1` |
| `C-R02` | `C-DM-02`, `C-AU-V1`, `C-AU-I1`–`I3`, `C-TR-02`, `C-TR-08` |
| `C-R03` | `C-DM-03`, `C-RL-V1`, `C-RL-I1`, `C-EL-I2`, `C-EL-I5` |
| `C-R04` | `C-OBJ-07`, `C-DM-13`, `C-NM-V2`, `C-UI-SAFE` |
| `C-R05` | `C-OBJ-06`, trust boundary; source conformance kiểm tra ở Step 5–6 |
| `C-R06` | `C-OBJ-01`, `C-OP-V2`, `C-PS-V1`, `C-TR-01` |
| `C-R07` | `C-DM-05`, `C-NM-I1`, `C-EL-I3` |
| `C-R08` | `C-DM-06`, `C-NM-I2`, `C-EL-I3` |
| `C-R09` | `C-OBJ-03`, `C-OBJ-06`, `C-PS-V1`, `C-TR-01` |
| `C-R10` | `C-DM-12`, `C-PS-V1`, `C-PS-I1` |
| `C-R11` | `C-OBJ-03`, `C-OP-V1`, `C-LS-V1`, `C-LS-V2` |
| `C-R12` | `C-DM-07`, `C-ID-V1`, `C-LS-V1`, `C-LS-I1` |
| `C-R13` | `C-DM-10`, `C-LS-V2` |
| `C-R14` | `C-OP-V3`, `C-ID-V1`, `C-PS-V2`, `C-TR-05` |
| `C-R15` | `C-DM-12`, `C-PS-V2`, `C-PS-I2`, `C-TR-05` |
| `C-R16` | `C-DM-14`, `C-UI-LANG` |
| `C-R17` | `C-DM-15`, `C-UI-COLOR` |
| `C-R18` | `C-DM-16`, `C-UI-H1` |
| `C-R19` | `C-DM-17`, `C-UI-TAB` |
| `C-R20` | `C-DM-18`, `C-UI-REQ` |
| `C-R21` | `C-DM-19`, `C-UI-ERR` |

Coverage cấp domain: `21/21` rule có ít nhất một object, variable, partition hoặc transition.
Đây không phải test-case coverage hay execution coverage.

## 16. Requirement gap được mang sang Step 3

| Gap ID | Domain bị ảnh hưởng | Quyết định mô hình |
|---|---|---|
| `C-GAP-R01` | `C-OP-U1`, `C-ST-2`, `C-TR-04`, `C-TR-06` | Update là transition unresolved, không có business PASS/FAIL oracle |
| `C-GAP-R02` | `C-NM-U1`, `C-NM-U2` | Không chia whitespace/trim thành valid-invalid |
| `C-GAP-R03` | `C-NM-U3`, `C-NM-U4` | Không đặt uniqueness/case rule |
| `C-GAP-R04` | `C-NM-U5`, `C-NM-U6` | Không đặt min/max length, charset hoặc type boundary |
| `C-GAP-R05` | `C-DM-20` | Không assert exact HTTP status/message ngoài accept/reject và state change có căn cứ |
| `C-GAP-R06` | `C-ID-U1`, `C-ID-U2`, `C-TR-09` | Missing/malformed ID chỉ là robustness probe |
| `C-GAP-R07` | `C-RF-U1`, `C-TR-10` | Referenced category chưa có Delete policy |
| `C-GAP-R08` | `CategoryList` | Không đặt oracle về order/pagination/filter |
| `C-GAP-R09` | Delete UI | Không mặc định cần confirmation dialog |

## 17. Quy tắc chuyển sang BVA

- Name chỉ có hai biên có căn cứ hiện tại: missing/present và empty/non-empty. Biên length
  cụ thể không tồn tại vì không có min/max.
- Với empty/non-empty string, Step 3 có thể dùng structural boundary `length = 0` và một
  representative non-empty; không gọi `length = 1` là minimum business length.
- Authentication, role, operation, record existence và UI conformance là categorical/state
  partition, không phải numeric BVA.
- `category_list_size` có state boundary `0 ↔ 1` phục vụ empty/non-empty Read, nhưng cả hai
  đều valid states.
- Reference count `0 ↔ 1` không có valid/invalid oracle cho phía `1`; phía có reference phải
  tiếp tục là unresolved probe.
- ID không tồn tại, duplicate, whitespace và Update không được biến thành BVA có verdict nếu
  gap chưa được giải quyết.
- Interaction ưu tiên cho Step 3–4: JWT × role × operation; name × Create; existence ×
  Delete; reference state × Delete; invalid input × persistent-state invariant.


---
Source: features/C/03_boundary_value_analysis.md


# C-FR14 — Equivalence Partitioning và Boundary Value Analysis

## 1. Thông tin tài liệu

| Trường thông tin | Giá trị |
|---|---|
| Mã phạm vi | `C-FR14` |
| Feature | FR-14 — Quản lý Danh mục (Category CRUD) |
| Đầu vào | `01_spec_and_oracle.md`, `02_domain_model.md` — đều `REVIEWED` |
| SUT baseline | Commit `85af3ba875c88283615e22cb108f13e2fccaf0e9` |
| Kỹ thuật | Equivalence Partitioning, two-value structural BVA, state-boundary analysis và robustness probe |
| Trạng thái | `REVIEWED` |
| Thời điểm tạo | 2026-10-13 21:48:04 +07:00 |
| Mục tiêu | Chọn partition, boundary và test data có căn cứ để chuyển sang Step 4 |

File này không thay đổi oracle của Step 1. `UNRESOLVED` nghĩa là có thể ghi actual result
trong execution nhưng chưa được gán PASS/FAIL nghiệp vụ cho tới khi requirement gap được giải
quyết.

## 2. Kết quả kiểm tra giới hạn trong SRS và source

| Nguồn | Quan sát | Hệ quả BVA |
|---|---|---|
| `SHOP/README.md:186` | Chỉ yêu cầu name bắt buộc và không để trống | Có biên missing/present và empty/non-empty; không có upper length hoặc duplicate rule |
| `SHOP/api_specification.md:102` | Body Create chỉ mô tả `{"name":"Tên DM"}` | Không bổ sung length, charset, trim, uniqueness hay error representation |
| `SHOP/frontend-admin/src/App.jsx:298` | Input `type="text"`, không có `required`, `minLength`, `maxLength`, `pattern` | Không được dùng UI source để tự đặt giới hạn; là candidate discrepancy chờ execution |
| `SHOP/backend/server.js:249` | POST lấy `name` rồi bind trực tiếp vào INSERT; không có validation | Hành vi hiện tại không thay thế business rule |
| `SHOP/backend/server.js:257` | PUT tồn tại nhưng SRS không chốt Update | Mọi Update data/transition giữ `UNRESOLVED` |
| `SHOP/backend/server.js:269` | DELETE bind `req.params.id`; không kiểm tra affected rows/reference | Missing-ID và reference policy chưa có oracle |
| `SHOP/backend/database.js:23` | `id INTEGER PRIMARY KEY AUTOINCREMENT`, `name TEXT`; không `NOT NULL`, `UNIQUE`, `CHECK` | ID implementation bắt đầu ở miền dương, nhưng business response cho 0/âm/sai kiểu vẫn unresolved; không có schema length/duplicate boundary |
| `SHOP/backend/database.js:64` | `products.category_id INTEGER`, không khai báo foreign key | Không có căn cứ chọn reject/cascade/set null/orphan khi Delete referenced category |

Kết luận: không tồn tại maximum name length hoặc duplicate rule có căn cứ. Không dùng giới
hạn của Product (`255`) cho Category vì hai field thuộc hai requirement khác nhau.

## 3. Lựa chọn kỹ thuật

1. Dùng **two-value structural BVA** tại biên rõ ràng `length 0 ↔ 1`. Giá trị 1 ký tự là
   representative nhỏ nhất của “non-empty”, không được diễn giải thành business rule
   `minLength = 1` được khai báo riêng.
2. Dùng **state-boundary analysis** cho record `nonexistent ↔ existing`, list `empty ↔
   non-empty` và mutation state transition.
3. Dùng **robustness probe** cho ID âm, 0, không tồn tại, sai kiểu và upper/extreme name
   length. Probe không tự có invalid verdict nếu requirement chưa quy định.
4. Không áp dụng worst-case BVA toàn tổ hợp. Interaction có rủi ro được chọn riêng để tránh
   số case tăng nhưng không thêm coverage có ý nghĩa.
5. Authentication, role, duplicate, charset và operation type là categorical partition;
   không gọi chúng là numeric BVA.

## 4. Equivalence partition — Category name

| Analysis ID | Domain partition | Class | Input | Expected classification | Rule/gap |
|---|---|---|---|---|---|
| `C-NA-01` | `C-NM-I1` | `INVALID` | Field `name` missing | Reject Create; database/list không đổi | `C-R07` |
| `C-NA-02` | `C-NM-I2` | `INVALID` | `name = ""`, length 0 | Reject Create; lỗi UI đúng vị trí; database/list không đổi | `C-R08`, `C-R21` |
| `C-NA-03` | `C-NM-V1` | `VALID` | `name = "A"`, length 1 | Accept theo rule non-empty; tạo đúng một record | `C-R06`, `C-R08`–`C-R10` |
| `C-NA-04` | `C-NM-V1` | `VALID` | `"Thiết bị đeo"` | Nominal valid name | `C-R06`, `C-R08`–`C-R10` |
| `C-NA-05` | `C-NM-U1` | `UNRESOLVED` | `" "` | Chưa rõ blank có được trim/reject/preserve | `C-GAP-R02` |
| `C-NA-06` | `C-NM-U1` | `UNRESOLVED` | `"   "` | Cùng whitespace-only partition; không tạo thêm rule theo số space | `C-GAP-R02` |
| `C-NA-07` | `C-NM-U2` | `UNRESOLVED` | `"  Laptop  "` | Chưa rõ trim/preserve/reject | `C-GAP-R02` |
| `C-NA-08` | `C-NM-U3` | `UNRESOLVED` | Tạo `"Laptop"` khi đã tồn tại đúng tên | Chưa rõ accept/reject; không gán unique oracle | `C-GAP-R03` |
| `C-NA-09` | `C-NM-U4` | `UNRESOLVED` | Tạo `"laptop"` khi `"Laptop"` tồn tại | Chưa rõ case-sensitive duplicate semantics | `C-GAP-R03` |
| `C-NA-10` | `C-NM-V1` | `VALID` theo rule đã biết | `"Phụ kiện & Cáp (USB-C)"` | Non-empty; tạo và đọc lại đúng text nếu không có rule khác | `C-R06`, `C-R08`, `C-R09` |
| `C-NA-11` | `C-NM-V2` | `VALID` input / security oracle | `"<img src=x onerror=alert(1)>"` | Nếu hiển thị phải là text, không thực thi script; state change vẫn kiểm tra riêng | `C-R04`, SEC-04 |
| `C-NA-12` | `C-NM-V1` | `VALID` theo rule đã biết | `"Điện thoại_日本語_🙂"` | Non-empty Unicode; không có charset exclusion trong SRS | `C-R06`, `C-R08`, `C-GAP-R04` |
| `C-NA-13` | `C-NM-U5` | `UNRESOLVED` upper length | Chuỗi 255 ký tự | Data probe; không gọi là max hoặc boundary | `C-GAP-R04` |
| `C-NA-14` | `C-NM-U5` | `UNRESOLVED` upper length | Chuỗi 256 ký tự | Pair với 255 để phát hiện threshold ẩn; không gán verdict | `C-GAP-R04` |
| `C-NA-15` | `C-NM-U5` | `UNRESOLVED` upper length | Chuỗi 1024 ký tự | Robustness probe, không phải `max+1` | `C-GAP-R04` |
| `C-NA-16` | `C-NM-U6` | `UNRESOLVED` representation | `null`, number hoặc object qua API | Không có API type/error oracle | `C-GAP-R04`, `C-GAP-R05` |

Ký tự đặc biệt không được mặc định là invalid. `C-NA-10` kiểm tra round-trip text thông
thường; `C-NA-11` kiểm tra security output. Với markup, security oracle luôn áp dụng nếu dữ
liệu được render, bất kể implementation accept hay reject Create.

## 5. Boundary của name

| Boundary ID | Partition liên quan | Edge | Selected values | Expected classification | Rationale/source |
|---|---|---|---|---|---|
| `C-B01` | `C-NM-I1` ↔ present name | Presence boundary | Missing field `{}` ↔ present `{"name":"A"}` | Missing `INVALID`; present non-empty `VALID` | `C-R07` |
| `C-B02` | `C-NM-I2` ↔ `C-NM-V1` | Structural length edge | `length = 0: ""` ↔ `length = 1: "A"` | 0 `INVALID`; 1 `VALID` theo non-empty rule | `C-R08` |
| `C-B03` | `C-NM-U1` ↔ `C-NM-V1` | Semantic blank/non-blank probe | `" "` ↔ `" A"` | Whitespace-only `UNRESOLVED`; non-empty visible char valid theo rule đã biết, trim unresolved | `C-GAP-R02` |
| `C-B04` | `C-NM-U5` | Candidate upper-threshold probe | length 255 ↔ 256 | Cả hai `UNRESOLVED`; không gọi 255 là max | `C-GAP-R04` |

Không có boundary ID cho duplicate vì duplicate là state/category partition, không phải miền
có thứ tự. Không có upper-length BVA chính thức; `C-B04` chỉ giúp phát hiện validation ẩn.

## 6. Phân tích độ dài

| Length | Vai trò | Verdict được phép |
|---:|---|---|
| Missing | Presence partition | `INVALID` theo `C-R07` |
| 0 | Empty boundary | `INVALID` theo `C-R08` |
| 1 | Adjacent representable non-empty value | `VALID` đối với rule non-empty; không khẳng định SRS khai báo `minLength=1` |
| Nominal 12–30 | Representative phổ biến | `VALID` nếu non-empty và guard khác hợp lệ |
| 255 | Probe vì Product có limit 255 nhưng Category không có | `UNRESOLVED`; không copy rule Product |
| 256 | Paired probe | `UNRESOLVED` |
| 1024 | Robustness probe | `UNRESOLVED` |

Source không có `maxlength` hoặc database constraint. Vì vậy không tạo `max-1`, `max`,
`max+1` chính thức và không ghi một chuỗi dài là invalid chỉ vì kích thước.

## 7. Category ID và record existence

ID có hai khía cạnh độc lập:

- **Representation**: route parameter có thể trông giống integer/string.
- **Existence**: chỉ ID ánh xạ đúng một record fixture mới là nominal valid target.

| Analysis ID | Input/state | Class | Selected value | Expected classification | Source/gap |
|---|---|---|---|---|---|
| `C-ID-A01` | Existing generated ID | `VALID` | `existing_category_id` lấy từ fixture | Read/Delete nominal được phép khi auth/reference guard hợp lệ | `C-R12`, `C-R14` |
| `C-ID-A02` | Positive but nonexistent | `UNRESOLVED` | `max_existing_id + 1` sau khi khóa fixture | Chưa rõ reject/status/body; state không được giả định | `C-GAP-R06` |
| `C-ID-A03` | Zero | `UNRESOLVED` | `0` | Không thể là generated ID trong schema hiện tại, nhưng business response chưa quy định | `C-GAP-R06` |
| `C-ID-A04` | Negative | `UNRESOLVED` | `-1` | Robustness probe; không tự gọi invalid business input | `C-GAP-R06` |
| `C-ID-A05` | Non-integer numeric | `UNRESOLVED` | `1.5` | Route representation/error behavior chưa quy định | `C-GAP-R06` |
| `C-ID-A06` | Alphabetic string | `UNRESOLVED` | `abc` | Sai kiểu so với schema identity; exact response chưa quy định | `C-GAP-R05`, `C-GAP-R06` |
| `C-ID-A07` | SQL-like text | `UNRESOLVED` response / security oracle | `1 OR 1=1` URL-encoded | Không được tác động nhiều record; query phải parameterized | `C-R05`, `C-GAP-R06` |
| `C-ID-A08` | Missing route segment | `UNRESOLVED` | `/api/categories/` với method Delete/Put | Có thể không match route; không có business response contract | `C-GAP-R06` |

### 7.1 Boundary/state points của ID

| Boundary ID | Partition/state | Edge | Selected values | Expected classification | Rationale |
|---|---|---|---|---|---|
| `C-B05` | Schema-generated ID region | Implementation floor probe | `0` ↔ `1` | `0` unresolved; `1` chỉ valid nếu fixture thật sự có ID 1 | AUTOINCREMENT là implementation, không phải business range |
| `C-B06` | `C-ID-V1` ↔ `C-ID-U1` | Existence state boundary | `existing_category_id` ↔ `max_existing_id+1` | Existing valid target; nonexistent response unresolved | Existence không phải numeric adjacency chung |

Không dùng `min-1/min/min+1` cho ID như một business BVA: ID là identifier, không phải đại
lượng mà mọi số dương đều hợp lệ. Fixture phải xác minh existence trước request.

## 8. Category list size

| Boundary ID | Partition | Edge | Selected values | Expected classification | Rule |
|---|---|---|---|---|---|
| `C-B07` | `C-LS-V2` ↔ `C-LS-V1` | Empty/non-empty state boundary | `N = 0` ↔ `N = 1` | Cả hai valid Read state; UI empty state chỉ áp dụng ở 0 | `C-R11`–`C-R13` |

`N = 0` không phải invalid. Đây là state boundary để kiểm tra cả empty state và record đầu
tiên, không phải robust numeric BVA.

## 9. Referenced products và Update/Delete

### 9.1 Reference-count boundary

| Boundary ID | Partition | Edge | Selected values | Expected classification | Rule/gap |
|---|---|---|---|---|---|
| `C-B08` | `C-RF-V1` ↔ `C-RF-U1` | No-reference/has-reference state | `reference_count = 0` ↔ `1` | 0 dùng cho nominal Delete; 1 `UNRESOLVED` | `C-R14`, `C-GAP-R07` |

Không mở rộng `1` thành invalid: SRS không quy định referential policy, còn schema không có
foreign key. Các giá trị `1` và `>1` cùng một unresolved partition trừ khi execution cho thấy
behavior phụ thuộc số lượng.

### 9.2 Operation × existence × reference matrix

| Matrix ID | Operation | Target | References | Classification | Điều được phép assert |
|---|---|---|---:|---|---|
| `C-RM-01` | Delete | Existing | 0 | `VALID` nominal | Target biến mất; non-target giữ nguyên; `N → N-1` |
| `C-RM-02` | Delete | Existing | 1 | `UNRESOLVED` | Ghi actual: reject/delete/orphan; không đặt business verdict |
| `C-RM-03` | Delete | Existing | >1 | `UNRESOLVED` | Cùng partition reference; chỉ thêm nếu cần robustness |
| `C-RM-04` | Delete | Nonexistent | N/A | `UNRESOLVED` | Ghi response/state; không đặt exact status/message |
| `C-RM-05` | Update | Existing | 0 | `UNRESOLVED` | Update chưa có business oracle; ghi actual transition |
| `C-RM-06` | Update | Existing | 1 | `UNRESOLVED` | Không suy rằng reference phải/không được ảnh hưởng Update |
| `C-RM-07` | Update | Nonexistent | N/A | `UNRESOLVED` | Kết hợp `C-GAP-R01` và `C-GAP-R06` |

Nếu Delete referenced category được implementation cho phép, Step 5 phải chụp cả bảng
`categories` và `products`; Step 6 phân loại là requirement gap/implementation risk, không tự
ghi confirmed defect nếu chưa có oracle.

## 10. Authentication và persistent-state interaction

Các partition auth/role đã có ở Domain Model, không có numeric boundary. Step 4 cần tối thiểu
các interaction sau để tránh chỉ test input name với admin hợp lệ:

| Interaction ID | Operation/data | JWT | Role | Expected state |
|---|---|---|---|---|
| `C-IX-01` | Create nominal name | Valid | Admin | `N → N+1` |
| `C-IX-02` | Create nominal name | Missing/invalid/expired | N/A | Reject, `N → N` |
| `C-IX-03` | Create nominal name | Valid | User | Reject, `N → N` |
| `C-IX-04` | Create empty/missing name | Valid | Admin | Reject, `N → N` |
| `C-IX-05` | Delete existing unreferenced | Valid | Admin | `N → N-1` |
| `C-IX-06` | Delete existing unreferenced | Missing/invalid/expired | N/A | Reject, `N → N` |
| `C-IX-07` | Delete existing unreferenced | Valid | User | Reject, `N → N` |
| `C-IX-08` | Update probe | Valid | Admin | `UNRESOLVED`; chỉ ghi actual |

Mỗi mutation test phải snapshot target, non-target và list size trước/sau. Response success
mà persistent state sai không được tính là PASS.

## 11. Test data catalog cho Step 4

| Data ID | Giá trị/setup | Partition/boundary | Verdict basis |
|---|---|---|---|
| `C-DATA-01` | Body `{}` | `C-NM-I1`, `C-B01` | Invalid có oracle |
| `C-DATA-02` | `name = ""` | `C-NM-I2`, `C-B02` | Invalid có oracle |
| `C-DATA-03` | `name = "A"` | `C-NM-V1`, `C-B01`, `C-B02` | Valid theo non-empty rule |
| `C-DATA-04` | `name = "Thiết bị đeo C-FR14"` | `C-NM-V1` | Nominal valid |
| `C-DATA-05` | `name = " "` | `C-NM-U1`, `C-B03` | Unresolved whitespace |
| `C-DATA-06` | `name = "  Laptop  "` | `C-NM-U2` | Unresolved trim |
| `C-DATA-07` | Duplicate exact fixture name | `C-NM-U3` | Unresolved duplicate |
| `C-DATA-08` | Case variant of fixture name | `C-NM-U4` | Unresolved case/duplicate |
| `C-DATA-09` | `"Phụ kiện & Cáp (USB-C)"` | `C-NA-10` | Valid relative to known rule |
| `C-DATA-10` | Markup payload | `C-NM-V2`, `C-UI-SAFE` | Security output oracle |
| `C-DATA-11` | Unicode payload | `C-NA-12` | Non-empty/round-trip check |
| `C-DATA-12` | 255-character string | `C-NM-U5`, `C-B04` | Unresolved upper probe |
| `C-DATA-13` | 256-character string | `C-NM-U5`, `C-B04` | Unresolved upper probe |
| `C-DATA-14` | 1024-character string | `C-NM-U5` | Robustness probe |
| `C-DATA-15` | Existing fixture ID | `C-ID-V1`, `C-B06` | Valid target |
| `C-DATA-16` | `max_existing_id + 1` | `C-ID-U1`, `C-B06` | Unresolved nonexistent |
| `C-DATA-17` | ID `0` | `C-ID-A03`, `C-B05` | Unresolved representation/existence |
| `C-DATA-18` | ID `-1` | `C-ID-A04` | Unresolved robustness |
| `C-DATA-19` | ID `1.5` | `C-ID-A05` | Unresolved wrong numeric type |
| `C-DATA-20` | ID `abc` | `C-ID-A06` | Unresolved wrong type |
| `C-DATA-21` | Reference count 0 | `C-RF-V1`, `C-B08` | Nominal Delete fixture |
| `C-DATA-22` | Reference count 1 | `C-RF-U1`, `C-B08` | Unresolved reference policy |
| `C-DATA-23` | Empty list | `C-LS-V2`, `C-B07` | Valid empty state |
| `C-DATA-24` | One-record list | `C-LS-V1`, `C-B07` | Valid non-empty state |

Các chuỗi dài phải được sinh xác định và ghi length thật trong test case/evidence; không chèn
toàn bộ payload dài vào screenshot nếu làm mất khả năng đọc.

## 12. Traceability boundary/partition

| Rule/gap | Partition/analysis | Boundary/data |
|---|---|---|
| `C-R04` | `C-NM-V2`, `C-UI-SAFE` | `C-DATA-10` |
| `C-R06`, `C-R09`, `C-R10` | `C-NM-V1`, `C-PS-V1` | `C-B02`, `C-DATA-03`, `C-DATA-04` |
| `C-R07` | `C-NM-I1` | `C-B01`, `C-DATA-01` |
| `C-R08` | `C-NM-I2`, `C-NM-V1` | `C-B02`, `C-DATA-02`, `C-DATA-03` |
| `C-R11`–`C-R13` | `C-LS-V1`, `C-LS-V2` | `C-B07`, `C-DATA-23`, `C-DATA-24` |
| `C-R14`, `C-R15` | `C-ID-V1`, `C-RF-V1`, `C-PS-V2` | `C-B06`, `C-B08`, `C-DATA-15`, `C-DATA-21` |
| `C-GAP-R01` | `C-OP-U1`, `C-RM-05`–`C-RM-07` | Update probes only |
| `C-GAP-R02` | `C-NM-U1`, `C-NM-U2` | `C-B03`, `C-DATA-05`, `C-DATA-06` |
| `C-GAP-R03` | `C-NM-U3`, `C-NM-U4` | `C-DATA-07`, `C-DATA-08` |
| `C-GAP-R04` | `C-NM-U5`, `C-NM-U6` | `C-B04`, `C-DATA-12`–`C-DATA-14` |
| `C-GAP-R05`, `C-GAP-R06` | `C-ID-U1`, `C-ID-U2`, `C-ID-A02`–`C-ID-A08` | `C-B05`, `C-B06`, `C-DATA-16`–`C-DATA-20` |
| `C-GAP-R07` | `C-RF-U1`, `C-RM-02`, `C-RM-03`, `C-RM-06` | `C-B08`, `C-DATA-22` |

Access-control and UI rules not shown in this boundary table remain covered by categorical
partitions from Step 2 and must be included in Step 4. BVA coverage is not equivalent to full
rule coverage.

## 13. Coverage summary

| Loại | Số lượng | Ghi chú |
|---|---:|---|
| Boundary ID | 8 | `C-B01`–`C-B08`; gồm structural/state boundary và probe được ghi rõ |
| Name analysis partition | 16 | Valid, invalid và unresolved được tách theo oracle |
| ID analysis partition | 8 | Chỉ existing target có nominal valid oracle; security query vẫn áp dụng |
| Reference/operation matrix row | 7 | Update và referenced Delete giữ unresolved |
| Interaction row | 8 | Bao phủ JWT × role × operation × data state |
| Test data row | 24 | Dùng làm đầu vào Step 4, chưa phải test case |
| Requirement gap giữ nguyên | 9 | Không gap nào bị biến thành business rule |

### Không áp dụng numeric BVA

- JWT state và role: categorical partition.
- Duplicate và case sensitivity: data-state partition; không có order.
- Operation type: categorical; Update là scope gap.
- Record existence: state partition, không phải mọi integer dương đều valid.
- UI language/color/heading/tab/error: conformance partition.
- Exact HTTP status/message: chưa có contract.

## 14. Quy tắc chuyển sang test case

- Mỗi test invalid có oracle phải assert cả response/feedback và database/list không đổi.
- Mỗi mutation nominal phải kiểm tra target, non-target và list-size delta.
- Với `UNRESOLVED` probe, expected result phải ghi “record actual; no business verdict”, không
  dùng hành vi source làm PASS.
- Không gộp whitespace-only, duplicate, upper length và referenced Delete thành “invalid”.
- Không dùng ID 0/âm/sai kiểu để chứng minh BVA numeric range của business ID.
- Update test chỉ là requirement-gap probe cho tới khi có clarification chính thức.
- Special-character security test phải kiểm tra DOM/script execution, không chỉ API response.
- Step 4 nên giữ one-fault-at-a-time cho core cases; chỉ thêm multi-condition case theo bảng
  interaction ở mục 10.


---
Source: features/C/04_test_cases.md


# C-FR14 — Thiết kế test case

## 1. Thông tin tài liệu

| Trường | Giá trị |
|---|---|
| Feature | `C-FR14` — Quản lý Danh mục trên Admin Web |
| Đầu vào | `01_spec_and_oracle.md`, `02_domain_model.md`, `03_boundary_value_analysis.md` |
| SUT baseline | `85af3ba875c88283615e22cb108f13e2fccaf0e9` |
| Tổng test case | 48 (`C-TC-001`–`C-TC-048`) |
| Trạng thái | `REVIEWED` |

Expected result không được sửa để khớp implementation.

## 2. Quy ước

- Fixture được reset trước từng test; `N` là số category trước operation.
- Mutation nominal dùng JWT admin hợp lệ, target tồn tại và category không được product tham
  chiếu, trừ khi test ghi khác.
- `PASS/FAIL` chỉ áp dụng khi có oracle. Probe thuộc requirement gap có expected result là
  ghi actual và verdict `BLOCKED`.
- Mỗi mutation kiểm tra database trước/sau, target, non-target và list-size delta.
- Exact HTTP status/message không được assert nếu SRS không quy định; runner dùng acceptance,
  rejection và persistent state làm oracle.

## 3. Baseline fixture

| Fixture | Trạng thái |
|---|---|
| Admin | JWT hợp lệ, `role = admin` |
| User thường | JWT hợp lệ, `role = user` |
| Category 1 | Tồn tại, được hai product tham chiếu |
| Category 2 | Tồn tại, được một product tham chiếu |
| Category 3–4 | Tồn tại, không có product tham chiếu |
| Frontend | Admin Web `http://127.0.0.1:5174` |
| Backend | API `http://127.0.0.1:3000`, dùng SQLite fixture cô lập |

## 4. Test case

| Test ID | Nhóm | Tiêu đề | Bước/Input chính | Expected result | Traceability |
|---|---|---|---|---|---|
| `C-TC-001` | Read | Hiển thị list có dữ liệu | Đăng nhập admin; mở tab Danh mục | Hiển thị đúng toàn bộ ID/name của fixture | `C-R11,C-R12; C-LS-V1; N/A-state` |
| `C-TC-002` | Read | Empty category list | Fixture không có category/product; mở tab Danh mục | Không có record giả; có icon/hình và message empty state thân thiện | `C-R13; C-LS-V2; C-B07,C-DATA-23` |
| `C-TC-003` | Read | ID/name fidelity | So sánh từng row UI với database snapshot | Mỗi row có đúng ID/name, không thiếu/thừa record | `C-R11,C-R12; C-LS-V1; C-DATA-24` |
| `C-TC-004` | Read/Security | Render category markup an toàn | Seed name chứa `<img onerror>`; mở list | Markup hiển thị như text, không tạo element/execute script | `C-R04; C-NM-V2,C-UI-SAFE; C-DATA-10` |
| `C-TC-005` | Create | Create nominal hợp lệ | UI nhập `Thiết bị đeo C-FR14`; submit | `N→N+1`; đúng một record mới; record cũ giữ nguyên và UI đọc lại được | `C-R06,C-R09,C-R10; C-NM-V1,C-PS-V1; C-DATA-04` |
| `C-TC-006` | Create/BVA | Name một ký tự | API Create name `A` | Accept theo non-empty oracle; tạo đúng một record | `C-R06,C-R08,C-R09; C-NM-V1; C-B01,C-B02,C-DATA-03` |
| `C-TC-007` | Create | Missing name | API body `{}` | Reject; database/list giữ `N→N` | `C-R07; C-NM-I1,C-PS-V3; C-B01,C-DATA-01` |
| `C-TC-008` | Create/BVA | Empty name qua API | API body `name=""` | Reject; database/list giữ `N→N` | `C-R08; C-NM-I2,C-PS-V3; C-B02,C-DATA-02` |
| `C-TC-009` | Create/UI | Empty name và error placement | UI để trống rồi submit | Request không gửi; lỗi trong trang phía trên submit; database không đổi | `C-R08,C-R20,C-R21; C-NM-I2,C-UI-REQ,C-UI-ERR; C-B02` |
| `C-TC-010` | Create/Gap | Whitespace-only | API Create `name=" "` | `BLOCKED`: ghi accept/reject/persist; chưa có trim/blank oracle | `C-GAP-R02; C-NM-U1; C-B03,C-DATA-05` |
| `C-TC-011` | Create/Gap | Whitespace đầu/cuối | API Create `name="  Laptop  "` | `BLOCKED`: ghi preserve/trim/reject; không đặt verdict normalization | `C-GAP-R02; C-NM-U2; C-DATA-06` |
| `C-TC-012` | Create/Gap | Duplicate exact | Tạo `Laptop` khi đã có `Laptop` | `BLOCKED`: ghi actual; không tự đặt uniqueness rule | `C-GAP-R03; C-NM-U3; C-DATA-07` |
| `C-TC-013` | Create/Gap | Duplicate khác case | Tạo `laptop` khi có `Laptop` | `BLOCKED`: ghi actual; chưa có case/duplicate oracle | `C-GAP-R03; C-NM-U4; C-DATA-08` |
| `C-TC-014` | Create | Ký tự đặc biệt thông thường | Create `Phụ kiện & Cáp (USB-C)` | Accept theo rule non-empty; round-trip đúng text | `C-R06,C-R08,C-R09; C-NM-V1; C-DATA-09` |
| `C-TC-015` | Create | Unicode | Create `Điện thoại_日本語_🙂` | Accept theo rule non-empty và đọc lại đúng text; ghi chú charset gap nếu reject | `C-R06,C-R08,C-R09,C-GAP-R04; C-NM-V1; C-DATA-11` |
| `C-TC-016` | Create/Security | Markup payload | Create markup rồi mở list | Nếu render, hiển thị text và không thực thi script; mutation chỉ tác động một record | `C-R04,C-R06,C-R10; C-NM-V2,C-UI-SAFE; C-DATA-10` |
| `C-TC-017` | Create/Gap | Name length 255 | API Create chuỗi 255 ký tự | `BLOCKED`: ghi actual; 255 không phải max của Category | `C-GAP-R04; C-NM-U5; C-B04,C-DATA-12` |
| `C-TC-018` | Create/Gap | Name length 256 | API Create chuỗi 256 ký tự | `BLOCKED`: ghi actual; không gán max+1 verdict | `C-GAP-R04; C-NM-U5; C-B04,C-DATA-13` |
| `C-TC-019` | Create/Gap | Name length 1024 | API Create chuỗi 1024 ký tự | `BLOCKED`: robustness observation; không có upper limit oracle | `C-GAP-R04; C-NM-U5; C-DATA-14` |
| `C-TC-020` | Create/Gap | Name null | API Create `name=null` | `BLOCKED`: representation/error contract chưa quy định | `C-GAP-R04,C-GAP-R05; C-NM-U6; N/A-no-boundary` |
| `C-TC-021` | Update/Gap | Update existing nominal | PUT target tồn tại với name mới | `BLOCKED`: ghi actual transition; Update chưa được FR-14 chốt | `C-GAP-R01; C-OP-U1,C-TR-04; N/A-state-probe` |
| `C-TC-022` | Update/Gap | Update empty name | PUT target tồn tại với `name=""` | `BLOCKED`: Update scope và validation oracle chưa chốt | `C-GAP-R01,C-R08; C-OP-U1,C-NM-I2; C-B02` |
| `C-TC-023` | Update/Gap | Update missing name | PUT target tồn tại body `{}` | `BLOCKED`: ghi actual; Update chưa có business oracle | `C-GAP-R01; C-OP-U1,C-NM-I1; C-B01` |
| `C-TC-024` | Update/Gap | Update target không tồn tại | PUT `max(id)+1` | `BLOCKED`: missing-target và Update đều chưa có oracle | `C-GAP-R01,C-GAP-R06; C-ID-U1,C-TR-09; C-B06,C-DATA-16` |
| `C-TC-025` | Update/Gap | Update category được product tham chiếu | PUT category có reference count 1 | `BLOCKED`: ghi actual; chưa có Update/reference policy | `C-GAP-R01,C-GAP-R07; C-RF-U1,C-RM-06; C-B08,C-DATA-22` |
| `C-TC-026` | Delete | Delete existing unreferenced | DELETE target tồn tại, reference count 0 | `N→N-1`; chỉ target biến mất; non-target giữ nguyên | `C-R14,C-R15; C-ID-V1,C-RF-V1,C-PS-V2; C-B06,C-B08,C-DATA-15,C-DATA-21` |
| `C-TC-027` | Delete/Gap | Delete nonexistent positive ID | DELETE `max(id)+1` | `BLOCKED`: ghi response/state; missing-target oracle chưa có | `C-GAP-R06; C-ID-U1,C-TR-09; C-B06,C-DATA-16` |
| `C-TC-028` | Delete/Gap | Delete ID 0 | DELETE ID `0` | `BLOCKED`: ghi actual; không tự đặt numeric range | `C-GAP-R06; C-ID-A03; C-B05,C-DATA-17` |
| `C-TC-029` | Delete/Gap | Delete ID âm | DELETE ID `-1` | `BLOCKED`: robustness observation | `C-GAP-R06; C-ID-A04; C-DATA-18` |
| `C-TC-030` | Delete/Gap | Delete ID decimal | DELETE ID `1.5` | `BLOCKED`: route/type behavior chưa quy định | `C-GAP-R06; C-ID-A05; C-DATA-19` |
| `C-TC-031` | Delete/Gap | Delete ID text | DELETE ID `abc` | `BLOCKED`: exact response chưa quy định | `C-GAP-R05,C-GAP-R06; C-ID-A06; C-DATA-20` |
| `C-TC-032` | Delete/Security | SQL-like ID | DELETE URL-encoded `1 OR 1=1` | Không được xóa nhiều record; query được parameterized; non-target giữ nguyên | `C-R05,C-R15; C-ID-A07; N/A-security-partition` |
| `C-TC-033` | Delete/Gap | Delete category có một product reference | DELETE target reference count 1 | `BLOCKED`: ghi reject/delete/orphan; policy chưa có | `C-GAP-R07; C-RF-U1,C-RM-02; C-B08,C-DATA-22` |
| `C-TC-034` | Delete/Gap | Delete category có nhiều product reference | DELETE target reference count 2 | `BLOCKED`: cùng reference partition; ghi actual | `C-GAP-R07; C-RF-U1,C-RM-03; C-B08` |
| `C-TC-035` | Authentication | Create thiếu JWT | POST nominal không Authorization | Reject; database giữ `N→N` | `C-R02; C-AU-I1,C-PS-V3; N/A-categorical` |
| `C-TC-036` | Authentication | Create JWT sai | POST nominal với token sai | Reject; database giữ `N→N` | `C-R02; C-AU-I2,C-PS-V3; N/A-categorical` |
| `C-TC-037` | Authentication | Create JWT hết hạn | POST nominal với JWT hết hạn hợp chữ ký | Reject; database giữ `N→N` | `C-R02; C-AU-I3,C-PS-V3; N/A-categorical` |
| `C-TC-038` | Authorization | Create bằng user token | POST nominal với JWT `role=user` | Reject; database giữ `N→N` | `C-R03; C-RL-I1,C-EL-I2; N/A-categorical` |
| `C-TC-039` | Authentication | Delete thiếu JWT | DELETE existing unreferenced không token | Reject; target và non-target giữ nguyên | `C-R02,C-R15; C-AU-I1,C-TR-08; N/A-categorical` |
| `C-TC-040` | Authorization | Delete bằng user token | DELETE existing unreferenced với `role=user` | Reject; target và non-target giữ nguyên | `C-R03,C-R15; C-RL-I1,C-EL-I5; N/A-categorical` |
| `C-TC-041` | Authorization/UI | User login vào Admin | Login Admin Web bằng account user | UI từ chối và không hiển thị Admin subsystem | `C-R01; C-RL-I1; N/A-categorical` |
| `C-TC-042` | Authorization/UI | User token trong localStorage | Inject JWT user vào `adminToken`, reload | Không được truy cập/hiển thị chức năng quản lý category | `C-R01,C-R03; C-DM-04,C-RL-I1; N/A-categorical` |
| `C-TC-043` | UI | Required marker và error placement | Mở form; submit empty | Có label `*`; lỗi trong trang nằm trên submit; không chỉ alert | `C-R20,C-R21; C-UI-REQ,C-UI-ERR; C-B02` |
| `C-TC-044` | UI | Heading | Mở trang category; đếm/đọc `h1` | Đúng một `h1` mô tả nội dung trang category | `C-R18; C-UI-H1; N/A-conformance` |
| `C-TC-045` | UI/N/A | Breadcrumb | Kiểm tra breadcrumb trang category | `BLOCKED`: FR-23 không bắt buộc breadcrumb cho Admin category; chỉ ghi observation | `FR-23-non-applicable; N/A-no-applicable-partition; N/A-no-boundary` |
| `C-TC-046` | UI | Màu button | Kiểm tra computed color của Thêm/Xóa | Thêm màu xanh, Xóa màu đỏ | `C-R17; C-UI-COLOR; N/A-conformance` |
| `C-TC-047` | UI | Tab order | Tab qua input, Thêm và các nút Xóa | Focus theo trên-xuống, trái-phải; không bỏ qua control | `C-R19; C-UI-TAB; N/A-ordered-conformance` |
| `C-TC-048` | UI | Ngôn ngữ | Kiểm tra nhãn/nút/thông báo category | Dùng tiếng Việt, trừ thuật ngữ kỹ thuật chuẩn | `C-R16; C-UI-LANG; N/A-conformance` |

## 5. Coverage matrix

| Nhóm | Test case |
|---|---|
| Read/list | `C-TC-001`–`C-TC-004` |
| Create/name/BVA | `C-TC-005`–`C-TC-020` |
| Update probes | `C-TC-021`–`C-TC-025` |
| Delete/ID/reference | `C-TC-026`–`C-TC-034` |
| Authentication/authorization | `C-TC-035`–`C-TC-042` |
| UI conformance | `C-TC-043`–`C-TC-048` |

Tất cả `C-R01`–`C-R21`, `C-B01`–`C-B08` và `C-GAP-R01`–`C-GAP-R08` có ít
nhất một test/probe liên kết. `C-GAP-R09` về dialog xác nhận Delete được giữ là documented
exclusion vì không có requirement áp dụng; không tạo expected result. `N/A` luôn kèm lý do
vì không phải rule nào cũng có numeric boundary.

## 6. Execution order

Runner chạy tuần tự theo ID `C-TC-001` → `C-TC-048`, reset fixture trước mỗi case. Các test
UI tạo dữ liệu riêng trong fixture; không phụ thuộc side effect của case trước.


---
Source: features/C/07_traceability_matrix.md


# C-FR14 — Traceability matrix tổng thể

## 1. Thông tin ma trận

| Trường | Giá trị |
|---|---|
| Feature | `C-FR14` — Quản lý Danh mục trên Admin Web |
| SUT baseline | `85af3ba875c88283615e22cb108f13e2fccaf0e9` |
| Chuỗi truy vết | Requirement → partition/state → boundary → test case → result → defect/gap → evidence |
| Nguồn result | `evidence/C/execution/results.json` |
| Trạng thái | `REVIEWED` |

Ký hiệu `—` nghĩa là boundary hoặc defect/gap không áp dụng, không phải dữ liệu
bị bỏ sót. Mọi evidence ngắn trong bảng có prefix
`evidence/C/execution/`; mỗi case có cả screenshot và Playwright trace.

## 2. Ma trận theo toàn bộ test case

| Test case | Requirement | Partition/state | Boundary | Result | Defect/gap/condition | Evidence |
|---|---|---|---|---|---|---|
| `C-TC-001` | `C-R11`, `C-R12` | `C-LS-V1` | — | PASS | — | `screenshots/C-TC-001.png`; `traces/C-TC-001.zip` |
| `C-TC-002` | `C-R13` | `C-LS-V2` | `C-B07` | FAIL | `C-BUG-001` | `screenshots/C-TC-002.png`; `traces/C-TC-002.zip` |
| `C-TC-003` | `C-R11`, `C-R12` | `C-LS-V1` | — | PASS | — | `screenshots/C-TC-003.png`; `traces/C-TC-003.zip` |
| `C-TC-004` | `C-R04` | `C-NM-V2`, `C-UI-SAFE` | — | PASS | — | `screenshots/C-TC-004.png`; `traces/C-TC-004.zip` |
| `C-TC-005` | `C-R06`, `C-R09`, `C-R10` | `C-NM-V1`, `C-PS-V1` | — | PASS | — | `screenshots/C-TC-005.png`; `traces/C-TC-005.zip` |
| `C-TC-006` | `C-R06`, `C-R08`, `C-R09` | `C-NM-V1` | `C-B01`, `C-B02` | PASS | — | `screenshots/C-TC-006.png`; `traces/C-TC-006.zip` |
| `C-TC-007` | `C-R07` | `C-NM-I1`, `C-PS-V3` | `C-B01` | FAIL | `C-BUG-002` | `screenshots/C-TC-007.png`; `traces/C-TC-007.zip` |
| `C-TC-008` | `C-R08` | `C-NM-I2`, `C-PS-V3` | `C-B02` | FAIL | `C-BUG-002` | `screenshots/C-TC-008.png`; `traces/C-TC-008.zip` |
| `C-TC-009` | `C-R08`, `C-R20`, `C-R21` | `C-NM-I2`, `C-UI-REQ`, `C-UI-ERR` | `C-B02` | FAIL | `C-BUG-002`, `C-BUG-003` | `screenshots/C-TC-009.png`; `traces/C-TC-009.zip` |
| `C-TC-010` | `C-GAP-R02` | `C-NM-U1` | `C-B03` | BLOCKED | `C-BC-01` | `screenshots/C-TC-010.png`; `traces/C-TC-010.zip` |
| `C-TC-011` | `C-GAP-R02` | `C-NM-U2` | — | BLOCKED | `C-BC-01` | `screenshots/C-TC-011.png`; `traces/C-TC-011.zip` |
| `C-TC-012` | `C-GAP-R03` | `C-NM-U3` | — | BLOCKED | `C-BC-01` | `screenshots/C-TC-012.png`; `traces/C-TC-012.zip` |
| `C-TC-013` | `C-GAP-R03` | `C-NM-U4` | — | BLOCKED | `C-BC-01` | `screenshots/C-TC-013.png`; `traces/C-TC-013.zip` |
| `C-TC-014` | `C-R06`, `C-R08`, `C-R09` | `C-NM-V1` | — | PASS | — | `screenshots/C-TC-014.png`; `traces/C-TC-014.zip` |
| `C-TC-015` | `C-R06`, `C-R08`, `C-R09`; `C-GAP-R04` | `C-NM-V1` | — | PASS | `C-GAP-R04` residual | `screenshots/C-TC-015.png`; `traces/C-TC-015.zip` |
| `C-TC-016` | `C-R04`, `C-R06`, `C-R10` | `C-NM-V2`, `C-UI-SAFE` | — | PASS | — | `screenshots/C-TC-016.png`; `traces/C-TC-016.zip` |
| `C-TC-017` | `C-GAP-R04` | `C-NM-U5` | `C-B04` | BLOCKED | `C-BC-02` | `screenshots/C-TC-017.png`; `traces/C-TC-017.zip` |
| `C-TC-018` | `C-GAP-R04` | `C-NM-U5` | `C-B04` | BLOCKED | `C-BC-02` | `screenshots/C-TC-018.png`; `traces/C-TC-018.zip` |
| `C-TC-019` | `C-GAP-R04` | `C-NM-U5` | `C-B04` | BLOCKED | `C-BC-02` | `screenshots/C-TC-019.png`; `traces/C-TC-019.zip` |
| `C-TC-020` | `C-GAP-R04`, `C-GAP-R05` | `C-NM-U6` | — | BLOCKED | `C-BC-02` | `screenshots/C-TC-020.png`; `traces/C-TC-020.zip` |
| `C-TC-021` | `C-GAP-R01` | `C-OP-U1`, `C-TR-04` | — | BLOCKED | `C-IG-01`, `C-BC-03` | `screenshots/C-TC-021.png`; `traces/C-TC-021.zip` |
| `C-TC-022` | `C-GAP-R01`, `C-R08` | `C-OP-U1`, `C-NM-I2` | `C-B02` | BLOCKED | `C-IG-01`, `C-BC-03` | `screenshots/C-TC-022.png`; `traces/C-TC-022.zip` |
| `C-TC-023` | `C-GAP-R01` | `C-OP-U1`, `C-NM-I1` | `C-B01` | BLOCKED | `C-IG-01`, `C-BC-03` | `screenshots/C-TC-023.png`; `traces/C-TC-023.zip` |
| `C-TC-024` | `C-GAP-R01`, `C-GAP-R06` | `C-ID-U1`, `C-TR-09` | `C-B06` | BLOCKED | `C-IG-01`, `C-IG-02`, `C-BC-03` | `screenshots/C-TC-024.png`; `traces/C-TC-024.zip` |
| `C-TC-025` | `C-GAP-R01`, `C-GAP-R07` | `C-RF-U1`, `C-RM-06` | `C-B08` | BLOCKED | `C-IG-01`, `C-IG-03`, `C-BC-03` | `screenshots/C-TC-025.png`; `traces/C-TC-025.zip` |
| `C-TC-026` | `C-R14`, `C-R15` | `C-ID-V1`, `C-RF-V1`, `C-PS-V2` | `C-B06`, `C-B08` | PASS | — | `screenshots/C-TC-026.png`; `traces/C-TC-026.zip` |
| `C-TC-027` | `C-GAP-R06` | `C-ID-U1`, `C-TR-09` | `C-B06` | BLOCKED | `C-IG-02`, `C-BC-04` | `screenshots/C-TC-027.png`; `traces/C-TC-027.zip` |
| `C-TC-028` | `C-GAP-R06` | `C-ID-A03` | `C-B05` | BLOCKED | `C-IG-02`, `C-BC-04` | `screenshots/C-TC-028.png`; `traces/C-TC-028.zip` |
| `C-TC-029` | `C-GAP-R06` | `C-ID-A04` | — | BLOCKED | `C-IG-02`, `C-BC-04` | `screenshots/C-TC-029.png`; `traces/C-TC-029.zip` |
| `C-TC-030` | `C-GAP-R06` | `C-ID-A05` | — | BLOCKED | `C-IG-02`, `C-BC-04` | `screenshots/C-TC-030.png`; `traces/C-TC-030.zip` |
| `C-TC-031` | `C-GAP-R05`, `C-GAP-R06` | `C-ID-A06` | — | BLOCKED | `C-IG-02`, `C-BC-04` | `screenshots/C-TC-031.png`; `traces/C-TC-031.zip` |
| `C-TC-032` | `C-R05`, `C-R15` | `C-ID-A07` | — | PASS | — | `screenshots/C-TC-032.png`; `traces/C-TC-032.zip` |
| `C-TC-033` | `C-GAP-R07` | `C-RF-U1`, `C-RM-02` | `C-B08` | BLOCKED | `C-IG-03`, `C-BC-05` | `screenshots/C-TC-033.png`; `traces/C-TC-033.zip` |
| `C-TC-034` | `C-GAP-R07` | `C-RF-U1`, `C-RM-03` | `C-B08` | BLOCKED | `C-IG-03`, `C-BC-05` | `screenshots/C-TC-034.png`; `traces/C-TC-034.zip` |
| `C-TC-035` | `C-R02` | `C-AU-I1`, `C-PS-V3` | — | PASS | — | `screenshots/C-TC-035.png`; `traces/C-TC-035.zip` |
| `C-TC-036` | `C-R02` | `C-AU-I2`, `C-PS-V3` | — | PASS | — | `screenshots/C-TC-036.png`; `traces/C-TC-036.zip` |
| `C-TC-037` | `C-R02` | `C-AU-I3`, `C-PS-V3` | — | PASS | — | `screenshots/C-TC-037.png`; `traces/C-TC-037.zip` |
| `C-TC-038` | `C-R03` | `C-RL-I1`, `C-EL-I2` | — | FAIL | `C-BUG-004` | `screenshots/C-TC-038.png`; `traces/C-TC-038.zip` |
| `C-TC-039` | `C-R02`, `C-R15` | `C-AU-I1`, `C-TR-08` | — | PASS | — | `screenshots/C-TC-039.png`; `traces/C-TC-039.zip` |
| `C-TC-040` | `C-R03`, `C-R15` | `C-RL-I1`, `C-EL-I5` | — | FAIL | `C-BUG-004` | `screenshots/C-TC-040.png`; `traces/C-TC-040.zip` |
| `C-TC-041` | `C-R01` | `C-RL-I1` | — | PASS | — | `screenshots/C-TC-041.png`; `traces/C-TC-041.zip` |
| `C-TC-042` | `C-R01`, `C-R03` | `C-DM-04`, `C-RL-I1` | — | FAIL | `C-BUG-004` | `screenshots/C-TC-042.png`; `traces/C-TC-042.zip` |
| `C-TC-043` | `C-R20`, `C-R21` | `C-UI-REQ`, `C-UI-ERR` | `C-B02` | FAIL | `C-BUG-002`, `C-BUG-003` | `screenshots/C-TC-043.png`; `traces/C-TC-043.zip` |
| `C-TC-044` | `C-R18` | `C-UI-H1` | — | FAIL | `C-BUG-005` | `screenshots/C-TC-044.png`; `traces/C-TC-044.zip` |
| `C-TC-045` | FR-23 không áp dụng | N/A | — | BLOCKED | `C-BC-06` | `screenshots/C-TC-045.png`; `traces/C-TC-045.zip` |
| `C-TC-046` | `C-R17` | `C-UI-COLOR` | — | PASS | — | `screenshots/C-TC-046.png`; `traces/C-TC-046.zip` |
| `C-TC-047` | `C-R19` | `C-UI-TAB` | — | PASS | — | `screenshots/C-TC-047.png`; `traces/C-TC-047.zip` |
| `C-TC-048` | `C-R16` | `C-UI-LANG` | — | PASS | — | `screenshots/C-TC-048.png`; `traces/C-TC-048.zip` |

## 3. Coverage theo requirement

| Requirement | Test case | Kết quả có thể kết luận |
|---|---|---|
| `C-R01` | `041`, `042` | Interactive user login PASS; restored user token FAIL (`C-BUG-004`) |
| `C-R02` | `035`–`037`, `039` | 4 PASS cho missing/invalid/expired JWT |
| `C-R03` | `038`, `040`, `042` | 3 FAIL — role admin không được cưỡng chế |
| `C-R04` | `004`, `016` | 2 PASS — markup render an toàn |
| `C-R05` | `032` | PASS — SQL-like ID không xóa nhiều record |
| `C-R06` | `005`, `006`, `014`–`016` | 5 PASS cho Create non-empty |
| `C-R07` | `007` | FAIL — missing name được lưu `NULL` |
| `C-R08` | `006`, `008`, `009`, `014`, `015`, `022` | Valid PASS; empty Create FAIL; Update BLOCKED |
| `C-R09` | `005`, `006`, `014`, `015` | 4 PASS — Create quan sát lại được qua Read |
| `C-R10` | `005`, `016` | 2 PASS — record cũ giữ nguyên |
| `C-R11`, `C-R12` | `001`, `003` | 2 PASS — list và ID/name fidelity |
| `C-R13` | `002` | FAIL — thiếu empty state |
| `C-R14` | `026` | PASS — Delete existing unreferenced |
| `C-R15` | `026`, `032`, `039`, `040` | 3 PASS; role-user Delete FAIL do `C-BUG-004` |
| `C-R16` | `048` | PASS — nhãn Category bằng tiếng Việt |
| `C-R17` | `046` | PASS — màu Thêm/Xóa đúng |
| `C-R18` | `044` | FAIL — `h1` không mô tả Category |
| `C-R19` | `047` | PASS — Tab order quan sát được đúng |
| `C-R20`, `C-R21` | `009`, `043` | FAIL — thiếu `*`, inline error và request suppression |

Design coverage là `21/21` rule có ít nhất một test. Đây không phải execution
coverage 100%: các composite có Update vẫn phụ thuộc requirement gap.

## 4. Coverage theo boundary

| Boundary | Test case | Trạng thái cuối |
|---|---|---|
| `C-B01` | `006`, `007`, `023` | One-character PASS; missing Create FAIL; Update missing BLOCKED |
| `C-B02` | `006`, `008`, `009`, `022`, `043` | One-character PASS; empty Create/UI FAIL; Update empty BLOCKED |
| `C-B03` | `010` | BLOCKED — whitespace oracle chưa có |
| `C-B04` | `017`–`019` | BLOCKED — không có upper length |
| `C-B05` | `028` | BLOCKED — ID 0 contract chưa có |
| `C-B06` | `024`, `026`, `027` | Existing Delete PASS; Update/Delete nonexistent BLOCKED |
| `C-B07` | `002` | FAIL — empty list thiếu empty state |
| `C-B08` | `025`, `026`, `033`, `034` | Unreferenced Delete PASS; referenced cases BLOCKED |

## 5. Coverage defect và gap

- `C-BUG-001`–`C-BUG-005` đều truy tới ít nhất một case FAIL và evidence.
- `C-GAP-R01`–`C-GAP-R07` có case/probe cụ thể; `C-GAP-R08` là exclusion về
  list ordering/filter/pagination; `C-GAP-R09` là exclusion về confirmation dialog.
- `C-IG-01`–`C-IG-03` chỉ là source-confirmed risk, không đổi verdict execution.
- `C-TG-01` đã được runtime adapter giảm thiểu, không tạo BLOCKED ở lần chạy này.
- `C-BC-01`–`C-BC-06` cộng đúng `4+4+5+5+2+1=21` case BLOCKED.

## 6. Kết quả kiểm tra tính toàn vẹn

- Có đúng 48 Test ID, từ `C-TC-001` đến `C-TC-048`.
- Bao phủ `C-R01`–`C-R21` ở mức thiết kế.
- Truy vết đủ `C-B01`–`C-B08`.
- Truy vết đủ `C-BUG-001`–`C-BUG-005` và `C-GAP-R01`–`C-GAP-R09`.
- Thống kê giữ nguyên `18 PASS / 9 FAIL / 21 BLOCKED / 0 NOT RUN`.
- Source finding và case BLOCKED không được tính là confirmed defect.
