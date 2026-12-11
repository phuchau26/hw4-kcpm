# HW04 AI prompt log

This log starts at Project Initialization. Entries must remain truthful and must contain the actual tool/model, `Asia/Saigon (UTC+07:00)` timestamp, verbatim user prompt, final user-visible response, affected paths, and human-review state. Credentials, tokens, and other sensitive values must be redacted and labelled.

## Interaction HW04-I001

- **Tool/model:** OpenAI Codex (model identifier not exposed in the workspace)
- **Date/time:** 2026-12-03, Asia/Saigon (UTC+07:00); exact tool timestamp not available in the prompt context
- **User prompt:** The user supplied the complete task text beginning `# TASK: Initialize HW04 – Automation Testing` in the attached pasted prompt. The task requires direct Project Initialization only: survey the workspace; read the complete HW04 PDF; inspect HW05, HW02, the five official AI Templates, LaTeX, Agent Skills, rules, scripts, and configuration; identify the fixed Pool A/B/C features from HW02; create or complete an independent HW04 project using only reusable structure; preserve the HW05 LaTeX identity and build system while removing HW05 content and evidence; reuse and retarget the AI logging skill; map all five AI Templates and determine exact mandatory/optional files; prepare report, automation, data, browser-report, evidence, bugs, Git, demo, submission, and skill templates; do not implement or execute HW04, fabricate evidence, change other homework, install/select a framework without a decision, commit, push, or create a remote; verify the result and stop after Project Initialization.
- **AI output (verbatim final response):**

  STATUS: PASS — Project Initialization complete; final HW04 execution has not started.

  Created [README.md]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/README.md) under `HW4/23120252_HW04_AI_Automation_000` with the reusable structure, fresh AI records, independent report sources, data placeholders, three fixed feature folders, evidence/bug/demo/submission registries, and two skill locations. No automation script, completed test case, browser run, HTML report, screenshot, bug, video link, self-assessed grade, or Git history was fabricated.

  The confirmed HW02 features are `A-FR03` Forgot/reset password (Web), `B-FR09` Discount coupon (Web checkout), and `C-FR14` Category management (Admin Web). Pool D mobile is excluded. The sources and scope cautions are recorded in [feature_selection.md]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/feature_selection.md).

  The five companion AI Templates were mapped in [template_mapping.md]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/ai/template_mapping.md): AI-02 is mandatory; AI-03 is not separately required by the HW04 PDF; AI-04 and AI-06 do not apply to this homework; AI-05 is an optional privacy control. The exact mandatory standalone AI files are `AI_Audit_Report.md`, `AI_Audit_Report.pdf`, `AI_Critique.md`, and `AI_Critique.pdf`; `prompt_log.md` is the required interaction record and the declaration is prepared inside the audit/main-report appendix. Only the unmodified official AI-02 source was copied into [forms/]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/ai/forms/).

  The LaTeX report system in [report/latex/README.md]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/report/latex/README.md) preserves the HW05 fonts, colors, margins, cover, header/footer, TOC, modular chapters, appendices, and university logo, while removing HW05 content and evidence. XeLaTeX built the main template successfully in two passes as an 18-page PDF; both AI skeleton TeX files also compiled. I rendered and visually checked all 18 main-report pages, then removed temporary build artifacts. MiKTeX emitted only an environment warning about writing its user log; there were no LaTeX compilation errors.

  The HW04 AI logging skill in [SKILL.md]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/skills/hw04-ai-session-log/SKILL.md) was copied and retargeted from HW05 with its workflow and updater dependency preserved; no HW05 path remains in the skill. The automation skill is intentionally only a template until a framework is selected.

  Existing HW05 and HW02 files were not written by this task. HW05 already had pre-existing dirty Git status when inspected, and HW02 is not a Git repository, so those facts are recorded as limitations rather than claimed as clean-baseline proof. No commit or remote repository was created.

  Suitable commit checkpoint: `chore(hw04): initialize automation testing workspace`. I did not commit automatically.
- **Affected paths:** `HW4/23120252_HW04_AI_Automation_000/`
- **Human review state:** PENDING student review; no student verdict has been assigned.

## Interaction HW04-I002

- **Tool/model:** OpenAI Codex (model identifier not exposed in the workspace)
- **Date/time:** 2026-12-03 21:51:44 +07:00, Asia/Saigon (UTC+07:00)
- **User prompt:** `hình như chưa có dự án latex á nha`
- **AI output (verbatim final response):**

  Có dự án LaTeX rồi nha. Nó nằm tại [report/latex/main.tex]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/report/latex/main.tex), kèm `preamble.tex`, các chapter/appendix, logo và [README.md]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/report/latex/README.md).

  Mình vừa kiểm tra trực tiếp: `main.tex` tồn tại và hệ thống LaTeX đã build thành công trước đó. Chưa để lại PDF build vì đây vẫn là giai đoạn khởi tạo; PDF nộp sẽ tạo sau khi có nội dung và minh chứng thật.
- **Affected paths:** `HW4/23120252_HW04_AI_Automation_000/report/latex/` and this log
- **Human review state:** PENDING student review; no student verdict has been assigned.

## Interaction HW04-I003

- **Tool/model:** OpenAI Codex, gpt-6.1-terra
- **Date/time:** 2026-12-04, Asia/Saigon (UTC+07:00); exact time not available
- **User prompt:**

Xác nhận rằng HW2 và HW4 lần lượt là thư mục của bài tập HW02 và HW04.

Working directory: `[REDACTED_WORKSPACE_PATH]`

Các đường dẫn chính xác:
- HW02: `[REDACTED_WORKSPACE_PATH]\HW2`
- HW04: `[REDACTED_WORKSPACE_PATH]\HW4`
- HW05: `[REDACTED_WORKSPACE_PATH]\HW5`
- AI Templates: `[REDACTED_WORKSPACE_PATH]\AI Templates`

Hãy tiếp tục thực hiện Context Recovery & Test Basis Preparation:

- Đọc đề bài HW04.
- Đọc AGENTS.md và kích hoạt bộ skill ghi log trong HW4.
- Khảo sát HW2 để khôi phục chính xác ba web features thuộc Pool A, B và C.
- Trích xuất functional requirements, business rules, test cases, test data và expected results tương ứng.
- Giữ nguyên Test Case ID để đảm bảo traceability.
- Đánh giá sơ bộ khả năng automation và mức độ đáp ứng tối thiểu 12 test cases mỗi feature.
- Chuyển các tài nguyên cần thiết sang HW4, tuân theo cấu trúc thư mục hiện có.
- Kiểm tra 5 mẫu trong thư mục AI Templates và đối chiếu với yêu cầu nộp tài liệu AI của HW04 nếu việc này chưa được thực hiện.

Quy định bắt buộc:
- Chỉ được đọc HW2, HW5 và AI Templates.
- Chỉ được tạo hoặc chỉnh sửa file bên trong HW4.
- Không tạo thêm thư mục HW02 hoặc HW04.
- Không sao chép tài nguyên trùng lặp.
- Không triển khai automation scripts.
- Không tạo kết quả kiểm thử giả.
- Không commit hoặc push.
- Ghi log đầy đủ phiên làm việc này.

Cuối phiên, báo cáo STATUS: PASS / PARTIAL / FAIL, ba features đã khôi phục, thống kê test cases, danh sách file thay đổi, các gaps và blockers.

Thực hiện trực tiếp trên filesystem, không chỉ lập kế hoạch. Dừng lại sau khi hoàn thành việc khôi phục dữ liệu.

- **AI output (verbatim final response):**

STATUS: PARTIAL.

Đã khôi phục ba feature từ HW02: A-FR03 quên/đặt lại mật khẩu (38 test case), B-FR09 áp dụng mã giảm giá tại checkout (41 test case, không tính 9 kiểm tra tiền điều kiện), và C-FR14 quản lý danh mục Admin (48 test case). Các tài liệu nguồn được tập hợp trong `supporting/HW02_A_test_basis.md`, `HW02_B_test_basis.md` và `HW02_C_test_basis.md`, giữ nguyên ID và kết quả kỳ vọng. Đánh giá sơ bộ nằm trong `supporting/context_recovery.md`. Yêu cầu tối thiểu 12 case chuyển thành script cho mỗi feature chưa được đáp ứng; chưa triển khai script hay tạo kết quả chạy.

Các file đã tạo hoặc thay đổi trong `HW4/23120252_HW04_AI_Automation_000`: ba file test basis và `supporting/context_recovery.md`; `ai/prompt_log.md`, `ai/AI_Audit_Report.md` và `ai/AI-02_AI_Audit_Report_Working.docx`. Audit ART002 đang chờ người học duyệt.

Gaps: chưa đọc toàn bộ đề HW04 trong phiên này, chưa kiểm tra tính khả thi từng case hoặc đối chiếu dữ liệu thực thi với SUT. Bảng đối chiếu có sẵn ghi nhận năm mẫu AI-02–AI-06 đã được đọc trước đây; phiên này chỉ kiểm tra bảng đó. Không tìm thấy AGENTS.md trong kết quả tìm kiếm. Không có blocker kỹ thuật được xác nhận; các phần chưa hoàn tất cần tiếp tục trước khi kết luận PASS.

- **Affected paths:** supporting/HW02_A_test_basis.md, supporting/HW02_B_test_basis.md, supporting/HW02_C_test_basis.md, supporting/context_recovery.md, ai/prompt_log.md, ai/AI_Audit_Report.md, ai/AI-02_AI_Audit_Report_Working.docx
- **Human review state:** PENDING HUMAN REVIEW.

## Interaction HW04-I004

- **Tool/model:** OpenAI Codex, gpt-6.1-terra
- **Date/time:** 2026-12-04, Asia/Saigon; exact time not available.
- **User prompt (verbatim):**

# TASK: Finalize Phase 1 – Context Recovery

Tiếp tục từ kết quả Context Recovery hiện tại. Không thực hiện lại những công việc đã hoàn thành nếu không phát hiện lỗi.

Ba features đã khôi phục:

- A-FR03: Forgot Password & Reset Password — 38 test cases.
- B-FR09: Discount Coupons at Checkout — 41 test cases, không tính 9 kiểm tra tiền điều kiện.
- C-FR14: Admin Category Management — 48 test cases.

Thực hiện các công việc sau:

1. Đọc đầy đủ đề HW04, từ trang đầu đến trang cuối. Đối chiếu toàn bộ yêu cầu, deliverables, assessment rubric và anti-AI-cheat constraints với cấu trúc HW4 hiện tại.

2. Kiểm tra lại ba file test basis và context_recovery.md để xác minh tính đầy đủ, chính xác và traceability với HW2. Không sửa expected results gốc nếu chưa có căn cứ.

3. Kiểm tra trực tiếp 5 AI Templates gốc trong `[REDACTED_WORKSPACE_PATH]\AI Templates`. Đối chiếu với bảng mapping hiện có và xác nhận số lượng, loại, định dạng tài liệu AI bắt buộc phải nộp.

4. Kiểm tra bộ AI logging skill đã kế thừa từ HW5, bao gồm các rules, scripts, configuration và dependencies. Xác định việc không tìm thấy AGENTS.md có thực sự ảnh hưởng đến workflow hay không. Không tự tạo AGENTS.md nếu không cần thiết.

5. Kiểm tra trạng thái AI Audit ART002. Không tự đánh dấu sinh viên đã review hoặc approve khi chưa có xác nhận.

6. Đánh giá sơ bộ 127 test cases theo các nhóm:
   - Có khả năng automation qua web UI.
   - Cần kiểm tra thêm trên SUT.
   - Cần external dependency hoặc test environment đặc biệt.
   - Không phù hợp với UI automation.

7. Xác định những thông tin cần thu thập từ SUT trong giai đoạn tiếp theo, đặc biệt là:
   - Phiên bản và môi trường chạy SUT.
   - Cơ chế email và password reset token của FR03.
   - Test data và business rules của FR09.
   - Authentication, authorization và data cleanup của FR14.

8. Cập nhật context_recovery.md với kết quả xác minh và các blocker thực tế.

Giới hạn phạm vi:

- Chỉ chỉnh sửa file bên trong HW4.
- Không thay đổi HW2, HW5 hoặc AI Templates gốc.
- Không viết automation scripts.
- Không tạo execution evidence.
- Không cài đặt framework.
- Không commit hoặc push.
- Tiếp tục ghi log đầy đủ.

Lưu ý về tiêu chí hoàn thành:

STATUS phải được đánh giá theo phạm vi Phase 1 – Context Recovery, không phải toàn bộ HW04.

Việc chưa triển khai 12 automation scripts cho mỗi feature không được coi là blocker của Phase 1, vì đó là công việc của các giai đoạn sau.

Cuối phiên, báo cáo:

- STATUS: PASS / PARTIAL / FAIL.
- Kết quả xác minh dữ liệu kế thừa.
- Thống kê automation readiness theo từng feature.
- Kết quả đối chiếu 5 AI Templates.
- Trạng thái AI logging.
- Các blocker còn lại.
- Mức độ sẵn sàng chuyển sang Phase 2.

Dừng lại sau khi hoàn thành Phase 1.

- **AI output (verbatim final response):**

STATUS: PARTIAL — dữ liệu Phase 1 đã được đối chiếu, nhưng còn các vấn đề về logging và cách hiểu yêu cầu AI-03 cần xử lý.

Đã đọc toàn bộ 8 trang đề HW04. Cả 15 tài liệu nguồn được tập hợp trong ba test basis đều khớp nội dung HW2; xác nhận đủ 38 ID A, 41 ID B và 48 ID C. Expected results gốc được giữ nguyên. Phân loại dưới đây là sơ bộ, chưa chạy SUT:

| Feature | Có thể qua UI | Cần khảo sát thêm | Cần môi trường đặc biệt | Không phù hợp UI thuần theo case gốc |
|---|---:|---:|---:|---:|
| A-FR03 | 8 | 0 | 28 | 2 |
| B-FR09 | 25 | 7 | 3 | 6 |
| C-FR14 | 13 | 8 | 2 | 25 |

Danh sách ID theo từng nhóm, yêu cầu đề và thông tin cần thu thập cho Phase 2 nằm trong `supporting/context_recovery.md`. Các nhóm có thể thay đổi sau khi khảo sát SUT; các oracle còn thiếu không được tự tạo.

Đã đọc trực tiếp AI-02 đến AI-06; thư mục còn có AI-01. Đề yêu cầu AI Audit và AI Critique dạng Markdown + PDF và khai báo AI. AI-03 yêu cầu đính kèm disclosure cho bài có dùng AI, còn danh sách nộp HW04 không nêu riêng file này: cần xác nhận với giảng viên, chưa thể khẳng định là tùy chọn.

ART002 vẫn PENDING HUMAN REVIEW. Skill ghi log có thể hoạt động không cần AGENTS.md, nhưng còn nội dung kế thừa về performance testing; DOCX audit thiếu ART001 và tổng số đang bỏ qua các dòng chờ duyệt. ART003 được ghi là PENDING HUMAN REVIEW. Các điểm này cần được sửa và đối chiếu trước khi dùng audit để nộp.

Có thể chuẩn bị khảo sát SUT cho Phase 2, nhưng chưa nên chốt Phase 1 PASS khi các điểm trên chưa được xử lý. Chưa viết script, chạy kiểm thử, tạo evidence, cài framework, commit hoặc push.

- **Affected paths:** supporting/context_recovery.md; ai/prompt_log.md; ai/AI_Audit_Report.md; ai/AI-02_AI_Audit_Report_Working.docx.
- **Review:** PENDING HUMAN REVIEW.

## Interaction HW04-I005

- **Tool/model:** OpenAI Codex, gpt-6.1-terra
- **Date/time:** 2026-12-04, Asia/Saigon (UTC+07:00); exact time not available.
- **User prompt (verbatim):**

# TASK: Correct AI-03 Template Handling

Điều chỉnh lại phương án xử lý tài liệu AI-03 Disclosure theo yêu cầu của giảng viên.

Giảng viên yêu cầu sinh viên sử dụng trực tiếp file template đã được cung cấp, sao chép file đó và chỉnh sửa nội dung bên trong, không tự thiết kế hoặc tạo lại biểu mẫu.

## Yêu cầu thực hiện

1. Tìm file AI-03 gốc trong thư mục:

   `[REDACTED_WORKSPACE_PATH]\AI Templates`

2. Sao chép trực tiếp file AI-03 gốc vào thư mục `ai/` thuộc project HW4 hiện tại.

3. Giữ nguyên định dạng file gốc, bao gồm:
   - Layout và formatting.
   - Font chữ, cỡ chữ và màu sắc.
   - Header và footer.
   - Các bảng biểu, biểu mẫu và checkbox.
   - Tiêu đề và cấu trúc các mục.
   - Nội dung hướng dẫn và các trường thông tin do giảng viên quy định.
   - Các thành phần khác có sẵn trong template.

4. Chỉ chỉnh sửa nội dung trên bản sao:
   - Điền thông tin sinh viên, giảng viên và môn học dựa trên các tài liệu hiện có.
   - Cập nhật mã bài tập HW04-AI.
   - Cập nhật tên bài tập Automation Testing.
   - Điền các nội dung khai báo đã có căn cứ thực tế.
   - Giữ lại những trường chưa thể hoàn thiện để sinh viên bổ sung sau.

## Quy định bắt buộc

- Phải thực hiện thao tác copy file gốc trên filesystem trước khi chỉnh sửa.
- Không tạo lại file DOCX từ đầu bằng python-docx hoặc công cụ tương đương.
- Được phép sử dụng công cụ chỉnh sửa DOCX trực tiếp trên bản sao.
- Không chuyển đổi template sang LaTeX hoặc Markdown để thay thế file gốc.
- Không dựng lại biểu mẫu dựa trên nội dung đã trích xuất.
- Không tự ý thay đổi thiết kế hoặc cấu trúc template.
- Không chỉnh sửa file gốc của giảng viên.
- Không sao chép nội dung khai báo của HW5 sang HW4.
- Không tạo thông tin hoặc minh chứng giả.

Nếu trước đó đã tạo một phiên bản AI-03 không xuất phát trực tiếp từ file gốc, hãy kiểm tra nội dung cần bảo toàn, sau đó thay thế bằng bản sao chính thức của template. Không duy trì hai phiên bản trùng chức năng.

## Áp dụng chung cho AI Templates

Quy tắc trên cũng áp dụng cho tất cả AI Templates khác được xác định là cần thiết đối với HW04:

**Original Template → File Copy → Content Editing → Verification**

Không sử dụng quy trình tạo lại template từ đầu.

Các phiên bản Markdown hoặc PDF phục vụ yêu cầu submission vẫn cần được chuẩn bị theo đề HW04, nhưng không thay thế bản template gốc đã được sao chép và điền nội dung.

## Verification

Sau khi hoàn thành, báo cáo:

- Đường dẫn file AI-03 gốc.
- Đường dẫn file AI-03 được sao chép.
- Phương pháp sao chép và chỉnh sửa.
- Những nội dung đã cập nhật.
- Những trường thông tin chưa hoàn thiện.
- Kết quả kiểm tra việc bảo toàn định dạng gốc.
- Xác nhận file template gốc không bị thay đổi.
- STATUS: PASS / PARTIAL / FAIL.

Sử dụng AI logging skill để ghi nhận phiên làm việc này.

Chỉ thực hiện trong phạm vi HW4. Không triển khai các automation scripts.

- **AI output (verbatim final response):**

STATUS: PARTIAL — đã sao chép và điền một phần AI-03; chưa kiểm tra được bố cục bằng bản render.

- Template gốc: [AI-03 gốc](<[REDACTED_WORKSPACE_PATH]/AI Templates/[AI-03] - FIT@HCMUS - AI Disclosure Form_En.docx>).
- Bản làm việc: [AI-03 Disclosure]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/ai/AI-03_AI_Disclosure_Form_Working.docx).

Đã dùng thao tác sao chép filesystem trước, sau đó chỉnh sửa các trường trong bản sao. Nội dung đã điền gồm thông tin sinh viên, lớp, HW04-AI, Automation Testing và phần khai báo AI dựa trên log hiện có. Trường giảng viên phụ trách, ngày, loại sử dụng AI, chữ ký, các prompt tiêu biểu nguyên văn và mô tả việc sinh viên tự review còn cần sinh viên bổ sung.

Kiểm tra cấu trúc cho thấy tài liệu giữ 53 đoạn, 2 bảng và 1 section như bản gốc; các thành phần trong gói DOCX ngoài nội dung tài liệu giữ nguyên. Hash SHA-256 của template gốc trước và sau đều là `d5d532e5fcef50bd19aa8882b02180595d6b37ea2b59671b40b6e844f5422ec2`. Chưa có công cụ render phù hợp trong môi trường để kiểm tra trực quan từng trang, nên chưa thể xác nhận đầy đủ layout và font khi hiển thị.

Đã cập nhật mapping theo chỉ dẫn giảng viên và ghi log, audit ART004 ở trạng thái PENDING HUMAN REVIEW. Không triển khai automation scripts.

- **Affected paths:** ai/AI-03_AI_Disclosure_Form_Working.docx, ai/template_mapping.md, ai/prompt_log.md, ai/AI_Audit_Report.md, ai/AI-02_AI_Audit_Report_Working.docx.
- **Human review:** PENDING HUMAN REVIEW.

## Interaction HW04-I006

- **Tool/model:** OpenAI Codex, gpt-6.1-terra
- **Date/time:** 2026-12-04 18:01:14, Asia/Saigon (UTC+07:00); time recorded during work.
- **User prompt (verbatim):**

Chấp nhận kết quả khởi tạo AI-03 hiện tại. Việc kiểm tra trực quan bố cục và hoàn thiện nội dung khai báo sẽ do sinh viên thực hiện sau.

Không tạo lại hoặc tiếp tục chỉnh sửa AI-03 nếu không cần thiết.

Hãy hoàn tất các vấn đề còn tồn đọng trong AI logging infrastructure:

1. Kiểm tra và khôi phục ART001 trong DOCX Audit từ dữ liệu gốc.
2. Đồng bộ các audit entries giữa prompt_log.md, AI_Audit_Report.md và DOCX Audit.
3. Đảm bảo tổng số interactions bao gồm cả entries đang PENDING HUMAN REVIEW.
4. Loại bỏ nội dung performance testing không phù hợp khỏi logging skill, nhưng giữ nguyên cơ chế ghi log dùng chung.
5. Kiểm tra AI-02 cũng được sao chép trực tiếp từ template gốc của giảng viên thay vì tạo lại từ đầu.
6. Bảo toàn toàn bộ lịch sử AI interactions và trạng thái human review thực tế.
7. Kiểm tra hệ thống logging sau khi sửa và ghi nhận phiên làm việc này.

Không tự ý đánh dấu bất kỳ entry nào đã được sinh viên review.

Không khảo sát lại HW2, không tạo thêm tài liệu không cần thiết và không triển khai automation scripts.

Báo cáo STATUS, các lỗi đã sửa, số lượng audit entries, kết quả verification và blocker thực tế nếu còn.

- **AI output (verbatim final response):**

STATUS: PARTIAL — hệ thống đã được sửa và đối chiếu; một hạn chế lịch sử chưa thể khôi phục là prompt của HW04-I001 trong log chỉ được tóm tắt, không phải nguyên văn.

Đã khôi phục ART001 trong DOCX từ bản audit Markdown, giữ nguyên trạng thái PENDING HUMAN REVIEW. Năm artifact ART001–ART005 hiện có trong cả Markdown và DOCX; chúng liên kết với các interaction tương ứng. Có 6 interaction trong prompt log, gồm cả bản ghi chờ review. HW04-I002 là trao đổi thông tin nên không có artifact audit riêng.

Đã sửa updater để tính cả artifact chờ review vào tổng: DOCX và Markdown ghi 5 artifact, cả 5 đang PENDING HUMAN REVIEW. Updater từ chối verdict không nhận diện và khớp chính xác ID. Nội dung performance testing không liên quan đã được thay bằng hướng dẫn automation trong skill và policy.

Verification: danh sách ID và verdict đã được đối chiếu; template AI-02 trong `ai/forms` có SHA-256 trùng file gốc của giảng viên. Bản DOCX làm việc được cập nhật trên bản sao đó. Không thay đổi AI-03, không khảo sát HW2 và không triển khai automation scripts.

Còn cần sinh viên kiểm tra các artifact và bổ sung prompt nguyên văn HW04-I001 nếu còn bản gốc; không có verdict review nào được tự gán. Phần khai báo, thống kê và tài liệu audit cuối cùng vẫn cần hoàn thiện trước khi nộp.

- **Affected paths:** skills/hw04-ai-session-log/SKILL.md, skills/hw04-ai-session-log/references/recording-policy.md, skills/hw04-ai-session-log/scripts/update_ai02.ps1, ai/AI_Audit_Report.md, ai/AI-02_AI_Audit_Report_Working.docx, ai/prompt_log.md.
- **Human review:** PENDING HUMAN REVIEW.

## Interaction HW04-I007

- **Tool/model:** OpenAI Codex (model identifier not exposed)
- **Date/time:** 2026-12-04, Asia/Saigon; exact time not recorded
- **User prompt (verbatim):**

# TASK: Phase 2 – SUT Exploration & Automation Feasibility

## 1. Context

Tiếp tục thực hiện HW04 – Automation Testing (HW04-AI).

Các giai đoạn đã thực hiện:

- Phase 0: Project Initialization.
- Phase 1: Context Recovery từ HW02.
- Phase 1.1: AI Logging Infrastructure Repair.

Thư mục HW4:

`[REDACTED_WORKSPACE_PATH]\HW4`

Thư mục bài làm:

`[REDACTED_WORKSPACE_PATH]\HW4\23120252_HW04_AI_Automation_000`

SUT: EShop

Repository gốc: https://github.com/ttbhanh/eshop-sut

Sinh viên đã clone repository SUT vào HW4. Hãy xác định vị trí repository thực tế và sử dụng trực tiếp bản clone hiện có.

Không clone thêm repository, không tự ý pull, checkout branch khác, reset hoặc thay đổi phiên bản SUT.

Ba features đã được khôi phục từ HW02:

| Pool | Feature | Test cases |
|---|---|---:|
| A | FR03 – Forgot Password & Reset Password | 38 |
| B | FR09 – Discount Coupons at Checkout | 41 |
| C | FR14 – Admin Category Management | 48 |
| Total | | 127 |

Các tài liệu tham chiếu trong bài làm:

- `supporting/HW02_A_test_basis.md`
- `supporting/HW02_B_test_basis.md`
- `supporting/HW02_C_test_basis.md`
- `supporting/context_recovery.md`

Không thực hiện lại những công việc chuẩn bị đã hoàn thành nếu không phát hiện sai sót.

## 2. Objective

Khảo sát SUT thực tế nhằm:

- Hiểu kiến trúc và cách vận hành EShop.
- Xác minh các luồng nghiệp vụ của ba features.
- Xác định môi trường và dependencies cần thiết cho automation testing.
- Đối chiếu 127 test cases kế thừa với implementation thực tế.
- Xác định các test cases có khả năng tự động hóa.
- Chuẩn bị cơ sở kỹ thuật cho Phase 3 – Automation Design.

Giai đoạn này chưa triển khai automation scripts.

## 3. AI Logging — Mandatory

Trước khi bắt đầu:

- Đọc và tuân thủ AI logging skill, rules và policy hiện có trong project HW04.
- Sử dụng hệ thống logging đã được sửa ở Phase 1.1.
- Ghi nhận prompt nguyên văn, AI output, tên công cụ, thời gian và artifact tương ứng.
- Giữ nguyên toàn bộ audit history.
- Không tự gán human review verdict.
- Các artifact mới phải ở trạng thái PENDING HUMAN REVIEW cho đến khi được sinh viên xác nhận.

## 4. Step 1 — Repository Inspection

Xác định repository EShop vừa được clone trong HW4.

Kiểm tra:

- Absolute repository path.
- Git remote URL.
- Current branch.
- Current commit SHA.
- Working tree status.
- README và tài liệu setup.
- Frontend và backend technology stack.
- Database.
- Authentication và authorization mechanism.
- Email service.
- Environment configuration.
- Docker hoặc các phương thức triển khai khác nếu có.
- Seed data và test accounts nếu có.
- Các thư mục chứa source code liên quan đến FR03, FR09 và FR14.

Ghi nhận phiên bản SUT để đảm bảo reproducibility cho toàn bộ quá trình kiểm thử.

Phân biệt rõ repository SUT với project bài làm HW04. Không đưa automation scripts hoặc báo cáo của sinh viên vào source repository SUT một cách tùy tiện.

## 5. Step 2 — Environment Setup & Verification

Đọc kỹ hướng dẫn chính thức của repository trước khi khởi chạy hệ thống.

Kiểm tra môi trường hiện tại:

- Runtime và phiên bản cần thiết.
- Package managers.
- Docker và Docker Compose nếu được sử dụng.
- Database service.
- Các cổng mạng cần thiết.
- Environment variables.
- Email service hoặc mail sandbox.
- Seed data.
- Test accounts.
- Các services đang chạy có thể tái sử dụng.

Ưu tiên sử dụng môi trường và dependencies đã có.

Nếu có thể, khởi chạy SUT bằng quy trình chính thức của repository trong môi trường local dành cho kiểm thử.

Không tự ý thay đổi business logic hoặc sửa source code của SUT để hệ thống chạy được.

Chỉ thực hiện những thao tác setup cần thiết, an toàn và có thể khôi phục. Nếu cần cài đặt công cụ toàn hệ thống, thay đổi cấu hình hệ thống, xóa database hoặc thực hiện thao tác có khả năng mất dữ liệu, hãy dừng thao tác đó và báo rõ blocker.

Xác minh thực tế:

- Frontend có truy cập được không.
- Backend có hoạt động không.
- Database có kết nối được không.
- User frontend và Admin frontend có truy cập được không.
- Test accounts có sử dụng được không.
- Email service có hoạt động không.
- Có lỗi môi trường nào cản trở automation testing không.

Chỉ đánh dấu PASS cho những thành phần đã thực sự kiểm tra thành công.

Nếu chưa thể khởi chạy SUT, tiếp tục khảo sát source code và ghi rõ giới hạn của kết quả.

## 6. Step 3 — Feature Exploration

Khảo sát mỗi feature dựa trên ba nguồn:

1. Functional requirements và test cases từ HW02.
2. Source code của SUT.
3. Hành vi thực tế trên SUT đang chạy.

Phân biệt rõ thông tin được xác nhận từ source code, thông tin được xác nhận bằng thực thi và thông tin chưa được xác minh.

### 6.1. A-FR03 — Forgot Password & Reset Password

Khảo sát:

- Forgot password page.
- Reset password page.
- User account prerequisites.
- Quy trình yêu cầu đặt lại mật khẩu.
- Cơ chế gửi và nhận email.
- Cơ chế tạo, lưu trữ và xác thực reset token.
- Reset URL.
- Token expiration.
- Token reuse và invalidation.
- Password validation rules.
- Error messages.
- Success messages và navigation.
- Trạng thái tài khoản sau khi đặt lại mật khẩu.

Đặc biệt xác định:

- Có mail sandbox hoặc test mailbox hay không.
- Có thể lấy reset link tự động bằng phương thức hợp lệ trong môi trường kiểm thử hay không.
- Có cần fixtures hoặc API hỗ trợ setup test data hay không.
- Có thể kiểm thử token không hợp lệ, hết hạn hoặc đã sử dụng bằng cách nào mà không thay đổi business logic của SUT.
- Những test cases nào cần điều kiện môi trường đặc biệt.

Không vô hiệu hóa security controls hoặc sửa cơ chế xác thực chỉ để test dễ PASS.

### 6.2. B-FR09 — Discount Coupons at Checkout

Khảo sát:

- Cart và checkout prerequisites.
- Authentication requirements.
- Coupon input.
- Apply coupon và remove coupon.
- Coupon validation rules.
- Coupon types.
- Percentage hoặc fixed-amount discount nếu có.
- Minimum order value.
- Maximum discount.
- Coupon expiration.
- Usage limits.
- Coupon eligibility.
- Discount calculation và rounding.
- Thay đổi cart sau khi áp dụng coupon.
- Order total.
- Success và error messages.

Đặc biệt xác định:

- Cách chuẩn bị product và cart data.
- Cách tạo hoặc sử dụng test coupons.
- Cách tính expected discount độc lập với implementation đang được kiểm thử.
- Cách reset test data giữa các test cases.
- Các dependency với checkout, products, orders và coupon administration.

Không lấy kết quả thực tế của SUT rồi sử dụng trực tiếp làm expected result.

### 6.3. C-FR14 — Admin Category Management

Khảo sát:

- Admin authentication.
- Authorization requirements.
- Category listing.
- Create category.
- Update category.
- Delete category.
- Search và filtering nếu có.
- Required fields.
- Input validation.
- Duplicate category handling.
- Category relationships nếu có.
- Các ràng buộc liên quan đến sản phẩm đang thuộc danh mục.
- Confirmation dialogs.
- Success và error messages.

Đặc biệt xác định:

- Cách chuẩn bị admin account.
- Cách tạo category test data độc lập.
- Cách tránh xung đột dữ liệu giữa các test cases.
- Cách cleanup dữ liệu sau kiểm thử.
- Những test cases nào thực sự yêu cầu API hoặc database verification ngoài web UI.

## 7. Step 4 — UI & Locator Exploration

Nếu môi trường hỗ trợ tương tác với trình duyệt, hãy trực tiếp khảo sát giao diện của ba features.

Thu thập thông tin về:

- Page URLs.
- Navigation flow.
- Form fields.
- Buttons.
- Labels.
- Dialogs.
- Tables.
- Notifications.
- Loading states.
- Dynamic elements.
- HTML attributes.
- Accessible roles và names.
- Existing test IDs.

Xác định các locator candidates có căn cứ từ giao diện hoặc source code thực tế.

Ưu tiên locator có tính ổn định, chẳng hạn:

- getByRole.
- getByLabel.
- getByTestId nếu SUT đã cung cấp.
- getByText khi phù hợp.

Chỉ khảo sát và ghi nhận locator candidates. Chưa viết Page Object Models hoặc automation scripts.

Không tự tạo locator dựa trên phỏng đoán.

Nếu không thể kiểm tra DOM thực tế, ghi rõ locator mới chỉ được suy ra từ source code và chưa được xác minh runtime.

## 8. Step 5 — Test Case Feasibility Analysis

Đọc và đối chiếu toàn bộ 127 test cases kế thừa từ HW02.

Kết quả phân loại sơ bộ từ Phase 1:

| Feature | UI-ready | Cần khảo sát | Môi trường đặc biệt | Không phù hợp UI thuần |
|---|---:|---:|---:|---:|
| FR03 | 8 | 0 | 28 | 2 |
| FR09 | 25 | 7 | 3 | 6 |
| FR14 | 13 | 8 | 2 | 25 |

Không mặc định kết quả phân loại trên là chính xác. Cập nhật dựa trên SUT thực tế.

Đối với từng test case, xác định:

- Original Test Case ID.
- Test objective.
- Required prerequisites.
- Required test data.
- Khả năng thực hiện các bước qua web UI.
- External dependencies.
- Expected results và test oracle.
- Assertion candidates.
- Setup và cleanup requirements.
- Automation feasibility.
- Căn cứ phân loại.
- Remaining uncertainty.

Sử dụng các nhóm:

- READY: Có đủ cơ sở để thiết kế UI automation.
- CONDITIONAL: Có thể automation nhưng cần thêm setup, fixtures hoặc dependencies.
- NEEDS INVESTIGATION: Chưa đủ thông tin để kết luận.
- NOT SUITABLE: Không phù hợp với phạm vi UI automation của HW04 theo test case gốc.

Không loại bỏ một test case chỉ vì nó cần API, database hoặc email để chuẩn bị dữ liệu. Phân biệt giữa test setup hỗ trợ và hành vi chính được kiểm thử qua web UI.

Giữ nguyên Test Case ID và expected results của HW02.

Nếu implementation khác với expected results hoặc requirements, ghi nhận discrepancy để sinh viên xem xét. Không sửa expected results theo implementation chỉ để test PASS.

## 9. Step 6 — Automation Readiness

Đề HW04 yêu cầu:

- Tối thiểu 12 automated test cases cho mỗi feature.
- Data-driven testing với CSV hoặc JSON riêng biệt.
- Ít nhất ba assertion patterns khác nhau.
- Mỗi feature chạy trên ít nhất ba browsers.
- Tối thiểu chín feature-browser runs.
- HTML reports hiển thị "Run by: 23120252" và ISO timestamp thực tế.
- Human review và phân tích sai sót của AI.
- Public GitHub repository và tối thiểu tám commits có thay đổi test-script files.

Dựa trên kết quả khảo sát, đánh giá khả năng đáp ứng các yêu cầu trên.

Đặc biệt:

- Xác định FR03 có thể đạt tối thiểu 12 automated cases bằng phương pháp nào.
- Xác định FR09 và FR14 có đủ test cases khả thi không.
- Đề xuất các nhóm test cases đại diện, bao gồm positive, negative và edge cases.
- Xác định các assertion patterns phù hợp.
- Xác định các rủi ro về flaky tests, test isolation, shared state và parallel execution.
- Đánh giá khả năng sử dụng Playwright, là framework được đề bài khuyến nghị.

Chưa chốt danh sách test cases cuối cùng, chưa cài đặt testing framework và chưa triển khai automation architecture. Những quyết định này thuộc Phase 3.

## 10. Step 7 — Documentation

Ghi kết quả vào thư mục `supporting/` của project HW04.

Ưu tiên cập nhật các tài liệu hiện có nếu phù hợp.

Nếu cần, tạo các tài liệu:

- `supporting/sut_exploration.md`: Repository version, architecture, environment, setup, feature flows, dependencies và locator candidates.
- `supporting/automation_feasibility.md`: Phân tích khả năng tự động hóa của 127 test cases.
- `supporting/automation_feasibility.csv`: Bảng phân loại chi tiết theo Test Case ID nếu cần dữ liệu có cấu trúc để sử dụng ở Phase 3.

Không tạo nhiều tài liệu trùng lặp.

Các kết luận quan trọng phải có nguồn tham chiếu:

- Source file path.
- Function, class hoặc component liên quan.
- Test Case ID.
- Runtime observation nếu đã kiểm tra.
- Command output nếu có.

Phân biệt rõ functional requirement, actual implementation và expected behavior.

Không đưa credentials, tokens, reset links còn hiệu lực hoặc secrets vào tài liệu.

## 11. Scope & Constraints

Được phép:

- Đọc source code của SUT.
- Đọc tài liệu HW04 và test basis.
- Kiểm tra Git metadata.
- Khởi chạy SUT theo quy trình chính thức nếu môi trường cho phép.
- Khảo sát web UI.
- Thực hiện các thao tác exploratory cần thiết trên dữ liệu kiểm thử local, có kiểm soát và cleanup phù hợp.
- Tạo hoặc cập nhật tài liệu khảo sát.
- Ghi AI Audit Log.

Không được phép:

- Clone thêm repository SUT.
- Tự ý pull hoặc thay đổi branch, commit của SUT.
- Sửa source code hoặc business logic của SUT.
- Thay đổi expected results gốc của HW02.
- Viết automation scripts.
- Viết Page Object Models.
- Cài đặt Playwright hoặc Selenium.
- Tạo HTML execution reports giả.
- Tạo bug reports dựa trên suy đoán.
- Thay đổi dữ liệu production hoặc môi trường bên ngoài.
- Commit hoặc push.
- Tự gán human review verdict.
- Tự động chuyển sang Phase 3.

## 12. Final Report

Sau khi hoàn thành, trả về báo cáo gồm:

1. STATUS: PASS / PARTIAL / FAIL theo phạm vi Phase 2.

2. SUT information:
   - Repository path.
   - Remote URL.
   - Branch.
   - Commit SHA.
   - Technology stack.

3. Environment status:
   - Frontend.
   - Backend.
   - Database.
   - Email service.
   - Test accounts.
   - Local URLs.
   - Các thành phần đã xác minh thực tế.

4. Feature exploration:
   - FR03.
   - FR09.
   - FR14.
   - Dependencies và rủi ro kỹ thuật của từng feature.

5. Automation feasibility:
   - Thống kê READY, CONDITIONAL, NEEDS INVESTIGATION và NOT SUITABLE cho từng feature.
   - So sánh với kết quả Phase 1.
   - Khả năng đạt tối thiểu 12 cases mỗi feature.

6. Findings:
   - Requirements và implementation discrepancies.
   - Missing test oracles.
   - Environment blockers.
   - Các vấn đề cần sinh viên quyết định.

7. Files created or modified.

8. AI logging status và artifact IDs.

9. Đề xuất nội dung cần sinh viên học và review trước khi bắt đầu Phase 3.

10. Xác nhận không thay đổi source code của SUT và không triển khai automation scripts.

Chỉ báo PASS khi có đủ bằng chứng thực tế đáp ứng phạm vi khảo sát. Nếu chỉ đọc source code mà chưa khởi chạy được SUT, hãy báo PARTIAL và giải thích rõ.

Hãy trực tiếp thực hiện công việc, không chỉ đưa ra kế hoạch.

Dừng lại sau khi hoàn thành Phase 2 để sinh viên review kết quả.

- **AI output (verbatim final response):**

STATUS: PARTIAL — Phase 2 chưa hoàn tất. Mình đã xác định SUT tại `[REDACTED_WORKSPACE_PATH]\HW4\eshop-sut`, remote `https://github.com/ttbhanh/eshop-sut.git`, branch `main`, commit `85af3ba875c88283615e22cb108f13e2fccaf0e9`; working tree sạch khi kiểm tra. Stack là Express/Node.js, SQLite và React/Vite.

Backend tự xóa và tạo lại các bảng khi nạp `backend/database.js`; một database đã tồn tại. Vì bạn yêu cầu dừng thao tác có nguy cơ mất dữ liệu, mình chưa khởi chạy backend. Dependencies cũng chưa được cài trong ba thư mục ứng dụng. Frontend, backend, database, email và tài khoản chưa được xác minh runtime.

Source cho thấy FR03 dùng OTP hiển thị trên UI, không phải reset link; mã được tạo bốn chữ số trong khi SRS yêu cầu sáu. FR09 kiểm tra ngưỡng bằng `>` thay vì `>=` và công thức percent khác SRS. FR14 có UI thêm/xóa, còn API category chỉ kiểm tra token tại các handler được xem. Đây là nhận định từ source, chưa phải kết quả chạy hoặc bug report.

Chưa hoàn thành đối chiếu 127 test cases, thống kê feasibility, khảo sát DOM, tài liệu Phase 2 hay đánh giá đủ 12 case mỗi feature. Không sửa source SUT, không viết automation scripts, không commit. Interaction được ghi trong AI log với trạng thái chờ review; chưa có artifact Phase 2 để gán audit ID.

- **Affected paths:** ai/prompt_log.md (read-only SUT inspection)
- **Human review:** PENDING HUMAN REVIEW.
## Interaction HW04-I008

- **Tool/model:** OpenAI Codex (model identifier not exposed)
- **Date/time:** 2026-12-04, Asia/Saigon; exact time not recorded
- **User prompt (verbatim):**

# TASK: Continue Phase 2 – SUT Environment Setup & Exploration

Tiếp tục từ kết quả Phase 2 hiện tại. Không thực hiện lại những công việc đã hoàn thành.

## 1. SUT Information

- Repository: `[REDACTED_WORKSPACE_PATH]\HW4\eshop-sut`
- Branch: main
- Commit: `85af3ba875c88283615e22cb108f13e2fccaf0e9`
- Stack: Express/Node.js, SQLite, React/Vite.
- Working tree sạch tại lần kiểm tra trước.

## 2. Database Safety

Đã phát hiện backend có cơ chế xóa và tạo lại các bảng khi nạp `backend/database.js`.

Hãy xử lý vấn đề này trước khi khởi chạy backend:

- Xác định chính xác vị trí database và cơ chế khởi tạo database.
- Kiểm tra database hiện có thuộc môi trường demo/test hay chứa dữ liệu cần bảo toàn.
- Tạo bản backup an toàn và xác minh bản backup có thể sử dụng được.
- Kiểm tra khả năng sử dụng database riêng biệt dành cho testing thông qua configuration hoặc environment variables có sẵn.
- Ưu tiên môi trường kiểm thử độc lập, không ảnh hưởng database hiện tại.

Nếu SUT sử dụng đường dẫn database hardcoded và không hỗ trợ cấu hình, có thể sử dụng một bản sao runtime cô lập của SUT nếu cần thiết, nhưng phải giữ nguyên source code và phiên bản đang kiểm thử.

Không tự ý reset database gốc. Nếu không thể cô lập môi trường mà bắt buộc phải reset database hiện tại, hãy báo rõ thao tác cần sinh viên phê duyệt.

Không sửa business logic hoặc cơ chế khởi tạo database của SUT.

## 3. Install SUT Dependencies

Sinh viên cho phép cài đặt các dependencies cần thiết để khởi chạy SUT trong môi trường local.

- Kiểm tra Node.js và npm version.
- Xác định ba thư mục ứng dụng cần cài dependencies.
- Đọc package.json, lock files và README.
- Sử dụng npm ci nếu repository có lock file phù hợp.
- Nếu không có lock file, sử dụng phương thức cài đặt được repository hướng dẫn.
- Không tự ý nâng cấp dependencies.
- Không tự động chạy npm audit fix.
- Không cài đặt global packages nếu không cần thiết.
- Không thay đổi package manifests hoặc lock files ngoài những thay đổi thực sự cần thiết và được giải thích rõ.
- Không cài đặt Playwright hoặc Selenium trong phiên này.

Ghi nhận command, kết quả thực thi và lỗi thực tế nếu có.

## 4. Start SUT

Sau khi đảm bảo database an toàn và dependencies đã sẵn sàng:

- Khởi chạy backend.
- Khởi chạy user frontend.
- Khởi chạy admin frontend.
- Xác minh các services thực sự hoạt động.
- Xác định URLs và ports.
- Kiểm tra database initialization và seed data.
- Xác minh khả năng đăng nhập bằng tài khoản kiểm thử.
- Kiểm tra browser access.
- Ghi nhận chính xác các bước cần thiết để khởi động lại SUT trong những phiên tiếp theo.

Chỉ sử dụng môi trường local dành cho testing.

## 5. Validate Previous Source Findings

Tiếp tục khảo sát các phát hiện từ phiên trước.

### FR03 — Forgot Password & Reset Password

Source inspection cho thấy OTP được hiển thị trên UI và có bốn chữ số, trong khi SRS yêu cầu sáu chữ số.

Hãy xác minh:

- Luồng forgot password và reset password thực tế.
- Cách OTP xuất hiện trên UI.
- OTP length.
- OTP validation.
- Expiration và reuse behavior.
- Password validation.
- Error và success messages.
- Khả năng tự động hóa toàn bộ luồng thông qua web UI.

Đánh giá lại các test cases trước đây được phân loại là cần email hoặc môi trường đặc biệt.

### FR09 — Discount Coupons

Source inspection cho thấy điều kiện kiểm tra ngưỡng sử dụng toán tử `>` thay vì `>=` và công thức percentage discount có khác biệt với SRS.

Hãy khảo sát:

- Điều kiện áp dụng coupon.
- Boundary values.
- Discount calculation.
- Expected behavior theo SRS.
- Actual behavior trên SUT.
- Các điều kiện cần thiết để tái hiện discrepancy.

### FR14 — Admin Category Management

Source inspection cho thấy UI hỗ trợ thêm và xóa category, còn các API handlers đã xem chỉ kiểm tra token.

Hãy xác minh:

- Những thao tác category thực sự được hỗ trợ trên UI.
- Admin authentication.
- Authorization behavior.
- Category validation.
- Duplicate handling.
- Product dependencies.
- Delete restrictions.
- Khả năng setup và cleanup test data.

Phân biệt rõ source findings, runtime observations và confirmed defects.

Không sửa SUT để loại bỏ các discrepancy.

## 6. Complete Remaining Phase 2 Tasks

Tiếp tục thực hiện đầy đủ các yêu cầu còn lại trong prompt Phase 2 trước đó:

- Khảo sát DOM và locator candidates.
- Đối chiếu toàn bộ 127 test cases.
- Cập nhật phân loại automation feasibility.
- Xác định test data, prerequisites và assertion candidates.
- Đánh giá khả năng đạt tối thiểu 12 automated test cases mỗi feature.
- Xác định missing test oracles.
- Ghi nhận các discrepancies giữa SRS, HW02 và implementation thực tế.
- Đề xuất phương án xử lý test isolation và cleanup.

Sử dụng các nhóm phân loại:

- READY.
- CONDITIONAL.
- NEEDS INVESTIGATION.
- NOT SUITABLE.

Không thay đổi expected results của HW02 để phù hợp với implementation hiện tại.

## 7. Documentation

Hoàn thiện các tài liệu:

- `supporting/sut_exploration.md`
- `supporting/automation_feasibility.md`
- `supporting/automation_feasibility.csv` nếu cần.

Ghi lại hướng dẫn khởi chạy SUT để có thể tái sử dụng trong các giai đoạn tiếp theo.

Không tạo tài liệu trùng lặp.

Mọi kết luận quan trọng phải có căn cứ từ SRS, source code, Test Case ID hoặc runtime observation.

## 8. AI Logging

Sử dụng AI logging skill hiện có.

- Ghi prompt và AI output nguyên văn.
- Ghi nhận các artifacts thực tế được tạo.
- Đồng bộ các tài liệu audit.
- Giữ trạng thái PENDING HUMAN REVIEW.
- Không tự gán human review verdict.
- Không đưa credentials hoặc secrets vào log.

## 9. Constraints

- Không clone lại SUT.
- Không sửa source code hoặc business logic của SUT.
- Không thay đổi branch hoặc commit.
- Không viết automation scripts.
- Không viết Page Object Models.
- Không cài đặt automation framework.
- Không tạo execution reports giả.
- Không commit hoặc push.
- Không tự động chuyển sang Phase 3.

Nếu một công việc gặp blocker, tiếp tục thực hiện các công việc độc lập còn lại thay vì dừng toàn bộ Phase 2.

## 10. Final Report

Báo cáo:

1. STATUS: PASS / PARTIAL / FAIL.
2. Database safety và phương án bảo toàn dữ liệu.
3. Dependencies installation results.
4. SUT runtime status và URLs.
5. Kết quả khảo sát FR03, FR09 và FR14.
6. Thống kê automation feasibility của toàn bộ 127 test cases.
7. Khả năng đạt tối thiểu 12 cases mỗi feature.
8. Potential defects và discrepancies đã phát hiện.
9. Những phát hiện đã được xác minh runtime.
10. Files created or modified.
11. AI Audit artifact IDs.
12. Remaining blockers.
13. Readiness for Phase 3.

Hãy thực hiện trực tiếp trên môi trường hiện tại, không chỉ lập kế hoạch.

Dừng lại sau khi hoàn thành Phase 2 để sinh viên review.

- **AI output (verbatim final response):**

STATUS: PARTIAL — SUT đã chạy trong bản sao cô lập, nhưng Phase 2 chưa hoàn thành.

Database gốc được sao lưu bằng SQLite backup; cả bản gốc và bản sao lưu đều qua integrity check. Bản gốc có ba đơn hàng nên mình giữ nguyên. Bản runtime và backup nằm tại `[REDACTED_WORKSPACE_PATH]\HW4\hw04-local-runtime`; backup có thể chứa dữ liệu nhạy cảm, không đưa vào Git hoặc bài nộp.

`npm ci` thành công cho backend và cả hai frontend. Backend `http://localhost:3000`, user `http://127.0.0.1:5173` và admin `http://127.0.0.1:5174` đã trả HTTP 200; đăng nhập hai tài khoản seed thành công qua API. Backend sẽ reset database của bản runtime mỗi lần khởi động. Hướng dẫn và kết quả nằm trong [sut_exploration.md]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/sut_exploration.md).

API runtime xác nhận OTP gồm 4 chữ số; coupon SAVE10 bị từ chối tại ngưỡng 300.000 và cho kết quả tính sai khi tổng là 300.001; tài khoản user thường tạo được category. Các quan sát này chưa xác nhận toàn bộ luồng UI. Công cụ trình duyệt báo host không khả dụng nên DOM và tương tác UI chưa được kiểm tra.

Chưa hoàn thành phân loại 127 test cases, thống kê feasibility, đánh giá 12 case mỗi feature, hoặc `automation_feasibility.md`/CSV. Vì vậy chưa đủ cơ sở để chuyển sang Phase 3. Cần tiếp tục phần khảo sát và đối chiếu còn thiếu.

Đã ghi artifact ART006 vào audit Markdown và DOCX, trạng thái PENDING HUMAN REVIEW; tổng cộng 8 interaction và 6 artifact đang chờ review. Không sửa source SUT gốc, không viết automation scripts, không commit.

- **Affected paths:** supporting/sut_exploration.md, ai/AI_Audit_Report.md, ai/AI-02_AI_Audit_Report_Working.docx, ai/prompt_log.md; isolated runtime and backup in HW4/hw04-local-runtime.
- **Human review:** PENDING HUMAN REVIEW.

## Interaction HW04-I009

- **Tool/model:** OpenAI Codex GPT-6
- **Date/time:** 2026-12-04 18:21:16 +07:00, Asia/Saigon
- **User prompt (verbatim):**

# TASK: Finalize Phase 2 – Automation Feasibility Analysis

Tiếp tục từ kết quả Phase 2 hiện tại. Không thực hiện lại những công việc đã hoàn thành.

## 1. Established Environment

SUT repository:

`[REDACTED_WORKSPACE_PATH]\HW4\eshop-sut`

SUT commit:

`85af3ba875c88283615e22cb108f13e2fccaf0e9`

Isolated runtime:

`[REDACTED_WORKSPACE_PATH]\HW4\hw04-local-runtime`

HW04 project:

`[REDACTED_WORKSPACE_PATH]\HW4\23120252_HW04_AI_Automation_000`

Services đã được xác minh:

- Backend: http://localhost:3000
- User frontend: http://127.0.0.1:5173
- Admin frontend: http://127.0.0.1:5174

Dependencies đã được cài đặt thành công.

Database gốc đã được bảo toàn và sao lưu. Backend sẽ reset database của bản runtime mỗi lần khởi động.

Đọc `supporting/sut_exploration.md` để kế thừa toàn bộ kết quả trước đó.

Không clone lại SUT, không cài lại dependencies, không tạo thêm runtime hoặc database backup nếu không cần thiết.

## 2. Primary Objective

Hoàn thành hai công việc còn thiếu:

1. UI exploration và locator feasibility.
2. Phân loại đầy đủ 127 test cases kế thừa từ HW02.

Đây là mục tiêu chính của phiên làm việc. Không mở rộng sang các công việc chuẩn bị không liên quan.

## 3. Resolve Browser Exploration Blocker

Công cụ trình duyệt tích hợp trước đó báo host không khả dụng.

Hãy kiểm tra các phương án thay thế:

- Trình duyệt local đã cài đặt trên máy.
- Công cụ browser automation hoặc browser debugging có sẵn.
- Khả năng truy cập DOM thông qua môi trường local.
- Khả năng khảo sát React components, JSX, routes, labels và HTML attributes từ source code.

Ưu tiên phương án tận dụng công cụ hiện có.

Nếu browser automation chưa khả dụng, xác định việc cài đặt Playwright trong project HW04 có giải quyết được blocker hay không và báo cáo phương án cụ thể để sinh viên quyết định.

Không cài đặt thêm framework trong phiên này.

Quan trọng: nếu không thể khảo sát DOM runtime, vẫn phải tiếp tục phân tích toàn bộ 127 test cases dựa trên source code, SRS, HW02 và các API observations đã có.

Không được dùng browser blocker làm lý do dừng toàn bộ công việc.

Các locator suy ra từ source code phải được đánh dấu SOURCE-VERIFIED, RUNTIME-UNVERIFIED.

## 4. Complete All 127 Test Case Assessments

Đọc toàn bộ:

- `supporting/HW02_A_test_basis.md`
- `supporting/HW02_B_test_basis.md`
- `supporting/HW02_C_test_basis.md`
- `supporting/context_recovery.md`
- `supporting/sut_exploration.md`

Phân tích từng test case:

- FR03: 38 cases.
- FR09: 41 cases.
- FR14: 48 cases.

Không bỏ sót, gộp hoặc tự ý thay đổi Test Case ID.

Đối với từng case, ghi nhận:

- Feature ID.
- Original Test Case ID.
- Test objective.
- Preconditions.
- Test data requirements.
- Expected result.
- UI automation feasibility.
- Supporting API hoặc database setup nếu cần.
- Assertion candidates.
- Cleanup requirements.
- Evidence source.
- Remaining uncertainty.
- Classification.
- Classification rationale.

Phân loại theo bốn nhóm:

READY:
Có đủ cơ sở kỹ thuật để thiết kế automation.

CONDITIONAL:
Có khả năng automation nhưng cần thêm test setup, fixtures hoặc xác minh runtime.

NEEDS INVESTIGATION:
Chưa đủ thông tin để xác định phương pháp automation.

NOT SUITABLE:
Không phù hợp với phạm vi web UI automation theo test case gốc.

Không đánh đồng NOT SUITABLE với việc test case dự kiến sẽ FAIL.

Một test case có khả năng phát hiện defect vẫn có thể là test case automation phù hợp.

## 5. Reassess FR03

Kết quả runtime trước đó xác nhận SUT sử dụng OTP bốn chữ số thay vì reset link qua email như dự kiến ban đầu.

Hãy đánh giá lại 28 test cases từng được phân loại là cần môi trường đặc biệt.

Xác định:

- Case nào có thể chuyển sang UI automation nhờ OTP được hiển thị trực tiếp.
- Case nào vẫn cần email hoặc môi trường đặc biệt theo yêu cầu gốc.
- Case nào liên quan đến OTP length, invalid OTP, expiration, reuse và password validation.
- Case nào có khả năng phát hiện sự khác biệt giữa SRS và implementation.

Không thay đổi expected results của HW02 để phù hợp với implementation hiện tại.

Mục tiêu là xác định FR03 có ít nhất 12 test cases khả thi hay không.

## 6. Reassess FR09

Các phát hiện runtime hiện có:

- Coupon SAVE10 bị từ chối tại ngưỡng 300.000.
- Discount calculation không đúng theo SRS tại tổng 300.001.

Đối chiếu các phát hiện này với Test Case ID tương ứng trong HW02.

Đặc biệt xem xét:

- Boundary value testing.
- Coupon validity.
- Minimum order value.
- Discount calculation.
- Cart prerequisites.
- Test data setup.
- Coupon application và removal.
- Expected totals.
- Test isolation.

Không tính expected discount dựa trên chính công thức implementation đang được kiểm thử.

Xác định ít nhất 12 test cases có khả năng automation.

## 7. Reassess FR14

Kết quả trước đó cho thấy:

- UI hỗ trợ tạo và xóa category.
- User thông thường có thể gọi API tạo category.

Đánh giá lại 25 test cases từng được phân loại không phù hợp UI thuần.

Phân biệt:

- Test cases có thể thực hiện hoàn toàn qua UI.
- Test cases cần API hoặc database để chuẩn bị dữ liệu nhưng hành vi kiểm thử chính vẫn qua UI.
- Test cases kiểm tra API trực tiếp.
- Test cases yêu cầu chức năng chưa được SUT cung cấp.
- Test cases liên quan đến authorization defects.

Không sử dụng API-only tests để thay thế toàn bộ yêu cầu web frontend automation.

Xác định ít nhất 12 test cases khả thi nếu có đủ căn cứ.

## 8. Prepare Candidate Test Cases for Phase 3

Sau khi phân tích toàn bộ 127 cases, đề xuất danh sách ứng viên cho mỗi feature.

Ưu tiên:

- Positive cases.
- Negative cases.
- Boundary và edge cases.
- Các business rules quan trọng.
- Test cases có khả năng phát hiện defect thực tế.
- Test cases có expected results rõ ràng.
- Test cases có tính ổn định và khả năng tái thực thi.

Đề xuất tối thiểu 12 cases mỗi feature nếu khả thi.

Có thể đề xuất thêm các reserve cases để thay thế khi gặp khó khăn trong Phase 3.

Đây chỉ là candidate selection. Chưa chốt danh sách cuối cùng và chưa triển khai scripts.

## 9. Required Deliverables

Hoàn thành:

### `supporting/automation_feasibility.csv`

Phải chứa đầy đủ 127 test cases, mỗi case một dòng.

Kiểm tra:

- Tổng số data rows bằng 127.
- FR03 có 38 rows.
- FR09 có 41 rows.
- FR14 có 48 rows.
- Không trùng Test Case ID trong cùng feature.
- Không bỏ sót ID gốc.
- Mọi case đều có classification và rationale.

### `supporting/automation_feasibility.md`

Bao gồm:

- Phương pháp phân loại.
- Bảng thống kê kết quả theo feature.
- So sánh với Phase 1.
- Candidate test cases cho từng feature.
- Potential defects và Test Case ID liên quan.
- Missing test oracles.
- Environment dependencies.
- Browser limitations.
- Những quyết định cần sinh viên xác nhận trong Phase 3.

### `supporting/sut_exploration.md`

Chỉ bổ sung các phát hiện mới. Không viết lại các nội dung đã hoàn thành.

## 10. AI Logging

Sử dụng AI logging skill hiện có.

- Ghi đầy đủ prompt và AI output nguyên văn.
- Đăng ký các artifact thực tế.
- Đồng bộ Markdown và DOCX Audit.
- Giữ trạng thái PENDING HUMAN REVIEW.
- Không tự gán verdict.
- Không đưa secrets, database backups hoặc credentials vào log.

## 11. Constraints

- Không sửa source code SUT.
- Không reset database gốc.
- Không thay đổi expected results của HW02.
- Không viết automation scripts.
- Không cài automation framework.
- Không tạo execution evidence giả.
- Không commit hoặc push.
- Không chỉnh sửa các AI Templates không liên quan.

Không tự ý chuyển sang Phase 3.

## 12. Completion Criteria

Phase 2 được coi là hoàn thành phần phân tích khi:

- Đã phân loại đầy đủ 127 test cases.
- CSV và Markdown nhất quán.
- Đã xác định khả năng đạt 12 cases mỗi feature.
- Đã liên kết các phát hiện runtime với requirements và test cases tương ứng.
- Đã ghi nhận những dependencies và uncertainties còn lại.

Nếu browser vẫn không khả dụng, đánh giá riêng:

- FEASIBILITY ANALYSIS: PASS / PARTIAL / FAIL.
- UI RUNTIME VERIFICATION: PASS / PARTIAL / FAIL.

Không đánh giá toàn bộ phần phân tích là chưa hoàn thành chỉ vì chưa xác minh DOM runtime.

## 13. Final Report

Trả về:

1. Overall STATUS.
2. Feasibility Analysis STATUS.
3. UI Runtime Verification STATUS.
4. Tổng số test cases đã phân tích trên 127.
5. Bảng thống kê bốn classification theo feature.
6. Candidate Test Case IDs cho từng feature.
7. Khả năng đáp ứng tối thiểu 12 cases mỗi feature.
8. Những potential defects đáng chú ý.
9. Files created or modified.
10. AI Audit artifact IDs.
11. Remaining blockers.
12. Readiness for Phase 3.

Thực hiện trực tiếp trên filesystem.

Ưu tiên hoàn thành phân tích đủ 127 test cases trong phiên này. Nếu gặp blocker ở một công việc, tiếp tục các công việc độc lập còn lại.

Dừng lại sau khi hoàn thành.

- **AI output (verbatim final response):**

**Overall: PARTIAL · Feasibility analysis: PARTIAL · UI runtime verification: PARTIAL.**

Đã lập bảng cho **127/127 ID**: FR03 có 38, FR09 có 41, FR14 có 48; kiểm tra không có ID thiếu hoặc trùng. Expected result được giữ từ bảng thiết kế HW02. Đây là phân loại sơ bộ cần review: nhiều rationale và hướng dẫn fixture còn áp dụng theo nhóm, chưa đủ chi tiết để coi từng case đã sẵn sàng triển khai.

| Feature | READY | CONDITIONAL | NEEDS INVESTIGATION | NOT SUITABLE |
|---|---:|---:|---:|---:|
| FR03 | 0 | 31 | 5 | 2 |
| FR09 | 0 | 25 | 10 | 6 |
| FR14 | 0 | 16 | 1 | 31 |

Các ứng viên Phase 3 được liệt kê trong [automation_feasibility.md]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/automation_feasibility.md); bảng chi tiết ở [automation_feasibility.csv]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/automation_feasibility.csv). FR09 và FR14 có ít nhất 12 ứng viên có điều kiện. FR03 cũng có hơn 12 ID ứng viên, nhưng chưa chứng minh được 12 case gốc chạy đầy đủ vì giao diện thiếu trường xác nhận mật khẩu và một số case phụ thuộc bước đó.

Chrome cục bộ đã mở được trang quên mật khẩu và checkout; đã quan sát trường coupon và nút áp dụng. Panel danh mục chưa được khảo sát đầy đủ. Các locator chỉ suy ra từ JSX được đánh dấu chưa xác minh runtime trong [sut_exploration.md]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/sut_exploration.md).

Các quan sát API trước đó liên quan đến A-TC-001 (OTP 4 thay vì 6 chữ số), B-TC-014 (từ chối đúng ngưỡng) và C-TC-038 (user token tạo được category). Chúng không phải kết quả chạy hoàn chỉnh các test case UI. Oracle về hết hạn OTP, rounding và một số quy tắc category vẫn cần làm rõ.

Đã cập nhật AI Audit Markdown và DOCX với ART007, trạng thái PENDING HUMAN REVIEW; tổng cộng 9 interaction và 7 artifact đang chờ review. Chưa cài framework, viết scripts, sửa source SUT hoặc commit. Cần review từng case và hoàn tất kiểm chứng fixture/UI trước khi chọn danh sách cuối cùng cho Phase 3.

- **Affected paths:** supporting/automation_feasibility.csv, supporting/automation_feasibility.md, supporting/sut_exploration.md, ai/AI_Audit_Report.md, ai/AI-02_AI_Audit_Report_Working.docx, ai/prompt_log.md.
- **Human review:** PENDING HUMAN REVIEW.

## Interaction HW04-I010

- **Tool/model:** OpenAI Codex GPT-6
- **Date/time:** 2026-12-04 18:28:58 +07:00, Asia/Saigon
- **User prompt (verbatim):**

# TASK: Phase 3 – Playwright Setup & Automation Design

## 1. Context

Tiếp tục HW04 – Automation Testing từ kết quả Phase 2.

Project:

`[REDACTED_WORKSPACE_PATH]\HW4\23120252_HW04_AI_Automation_000`

SUT repository:

`[REDACTED_WORKSPACE_PATH]\HW4\eshop-sut`

SUT commit:

`85af3ba875c88283615e22cb108f13e2fccaf0e9`

Isolated runtime:

`[REDACTED_WORKSPACE_PATH]\HW4\hw04-local-runtime`

Services:

- Backend: http://localhost:3000
- User frontend: http://127.0.0.1:5173
- Admin frontend: http://127.0.0.1:5174

Dependencies của SUT đã được cài đặt.

Database của runtime sẽ được reset khi backend khởi động lại. Database gốc đã được bảo toàn.

Không thực hiện lại Phase 0, Phase 1 hoặc toàn bộ Phase 2.

Đọc các tài liệu hiện có:

- supporting/HW02_A_test_basis.md
- supporting/HW02_B_test_basis.md
- supporting/HW02_C_test_basis.md
- supporting/context_recovery.md
- supporting/sut_exploration.md
- supporting/automation_feasibility.md
- supporting/automation_feasibility.csv
- Đề HW04 và các tài liệu SRS liên quan.

## 2. Objective

Thiết lập Playwright và thiết kế bộ automation tests có khả năng đáp ứng đầy đủ yêu cầu HW04.

Phiên này bao gồm:

- Framework setup.
- Browser installation.
- Runtime locator verification.
- Test case selection.
- Test data design.
- Assertion design.
- Fixture design.
- Test isolation strategy.
- Reporting configuration.

Chưa triển khai toàn bộ automation test suite.

## 3. AI Logging — Mandatory

Đọc và sử dụng bộ AI logging skill hiện có.

- Ghi prompt và output nguyên văn.
- Đăng ký các artifacts thực tế.
- Đồng bộ audit Markdown và DOCX.
- Giữ trạng thái PENDING HUMAN REVIEW.
- Không tự gán verdict cho sinh viên.
- Không đưa secrets hoặc database backups vào log.

## 4. Step 1 — Install Playwright

Sinh viên cho phép cài đặt Playwright và các browser binaries cần thiết cho HW04.

Sử dụng:

- Playwright Test.
- TypeScript.
- Chromium.
- Firefox.
- WebKit.

Cài đặt trong project bài làm HW04, không cài đặt bên trong repository SUT.

Kiểm tra cấu trúc project hiện có trước khi tạo files.

Yêu cầu:

- Có package.json và lock file phù hợp.
- Sử dụng local dependencies.
- Không cài global packages nếu không cần thiết.
- Ghi nhận phiên bản Node.js, npm và Playwright thực tế.
- Không tạo các example tests không liên quan.
- Không đưa node_modules hoặc browser binaries vào Git.
- Không tự ý nâng cấp SUT dependencies.

Thực hiện kiểm tra Playwright và ba browsers đã được cài đặt thành công.

## 5. Step 2 — Verify SUT Runtime Using Playwright

Kiểm tra các services hiện có. Chỉ khởi động lại runtime nếu cần thiết và đã xem xét ảnh hưởng của việc reset database.

Sử dụng Playwright để khảo sát trực tiếp giao diện thay cho browser tool trước đó.

Xác minh:

### FR03

- Forgot password page.
- OTP input và OTP display.
- Reset password form.
- Password validation.
- Sự tồn tại hoặc thiếu trường confirm password.
- Các error và success messages.
- Navigation sau khi reset.

### FR09

- Login flow.
- Product selection.
- Cart.
- Checkout.
- Coupon input và apply action.
- Discount display.
- Order total.
- Error và success messages.

### FR14

- Admin login.
- Navigation đến category management.
- Category listing.
- Create category.
- Delete category.
- Update category nếu được hỗ trợ.
- Validation và confirmation dialogs.

Xác minh locator trực tiếp trên DOM.

Ưu tiên:

- getByRole.
- getByLabel.
- getByTestId nếu có.
- getByText khi phù hợp.

Không tự suy đoán locator.

Có thể sử dụng probe hoặc smoke scripts tối thiểu để xác minh framework và DOM, nhưng phải phân biệt chúng với automation scripts chính thức của HW04.

Không tính các probe này vào 36 test cases hoặc 9 browser runs bắt buộc.

## 6. Step 3 — Finalize Test Case Selection

Sử dụng bảng feasibility của 127 test cases làm nguồn tham chiếu.

Kết quả hiện tại:

| Feature | READY | CONDITIONAL | NEEDS INVESTIGATION | NOT SUITABLE |
|---|---:|---:|---:|---:|
| FR03 | 0 | 31 | 5 | 2 |
| FR09 | 0 | 25 | 10 | 6 |
| FR14 | 0 | 16 | 1 | 31 |

Đánh giá lại các candidate cases dựa trên DOM và runtime thực tế.

Lựa chọn ít nhất 12 test cases khả thi cho mỗi feature.

Ưu tiên:

- Positive testing.
- Negative testing.
- Boundary value analysis.
- Edge cases.
- Business rule verification.
- Test cases có khả năng phát hiện defects.
- Test cases có expected results rõ ràng.

Không chỉ lựa chọn happy-path cases để tối đa hóa tỷ lệ PASS.

Đề xuất thêm reserve cases nếu có.

Đối với từng selected case, xác định:

- Original HW02 Test Case ID.
- Test objective.
- Preconditions.
- Test data.
- UI test steps.
- Expected results.
- Locator candidates.
- Assertion patterns.
- Setup và cleanup.
- Dependencies.
- Automation feasibility rationale.
- SRS hoặc requirement reference.

Giữ nguyên ID và expected results gốc.

Nếu cần điều chỉnh cách thực hiện một test case để phù hợp với automation, ghi rõ adaptation và lý do.

Nếu test case gốc không thể thực hiện đầy đủ vì SUT thiếu chức năng, không tự ý tuyên bố đã automate toàn bộ case.

Nếu không đủ 12 cases phù hợp từ HW02, đề xuất bổ sung test cases mới dựa trên SRS và đúng feature đã chọn. Sử dụng ID riêng, ghi rõ nguồn gốc và chờ sinh viên review trước khi chốt.

Không tự ý thay đổi feature.

## 7. Step 4 — Design Data-Driven Testing

Thiết kế test data lưu trong các file JSON riêng biệt.

Mỗi dataset cần hỗ trợ:

- Test Case ID.
- Test input.
- Preconditions.
- Expected output.
- Expected error hoặc success message.
- Expected state.
- Setup requirements nếu có.

Không hardcode các bộ test data trong automation scripts.

Không lưu credentials thật hoặc secrets trong Git.

Đối với FR03:

- Thiết kế dữ liệu tài khoản kiểm thử.
- OTP cases.
- Password validation cases.
- Phương án reset hoặc restore password giữa các tests.

Đối với FR09:

- Product data.
- Cart data.
- Coupon data.
- Boundary values.
- Expected discount và totals.

Tính expected discount độc lập dựa trên SRS, không sao chép công thức lỗi từ SUT.

Đối với FR14:

- Valid và invalid category names.
- Duplicate category data.
- Category dependencies.
- Unique test data.
- Cleanup requirements.

Chuẩn bị schema và test data có căn cứ. Không tạo dữ liệu giả rồi coi đó là dữ liệu đã được xác minh.

## 8. Step 5 — Design Assertions

Thiết kế ít nhất ba assertion patterns khác nhau cho bộ automation tests.

Xem xét:

- Visibility assertions.
- Text assertions.
- URL assertions.
- Value assertions.
- Count assertions.
- State assertions.

Đối với mỗi selected test case, chỉ rõ assertion nào xác minh expected result.

Không chỉ kiểm tra rằng một button đã được click hoặc một request đã được gửi.

Không sử dụng actual implementation output làm expected result.

Các test cases liên quan đến defects phải giữ đúng oracle theo SRS hoặc HW02.

Đặc biệt xem xét:

- A-TC-001: OTP length.
- B-TC-014: Minimum order boundary.
- C-TC-038: Authorization behavior.

C-TC-038 đã được quan sát qua API. Không tính API-only execution là một UI automation case nếu không có phương pháp kiểm thử qua frontend phù hợp.

## 9. Step 6 — Test Architecture

Thiết kế cấu trúc automation project đơn giản, dễ hiểu và phù hợp với quy mô HW04.

Tham khảo cấu trúc:

- playwright.config.ts
- tests/
- pages/
- fixtures/
- test-data/
- reports/
- supporting/

Điều chỉnh theo cấu trúc HW04 hiện có. Không tạo thư mục trùng chức năng.

Phân tách:

- Test scripts.
- Page interactions.
- Test data.
- Fixtures.
- Configuration.
- Reporting.

Sử dụng Page Object Model ở mức cần thiết. Không overengineering hoặc xây dựng framework phức tạp không phục vụ bài tập.

Thiết kế để sinh viên có thể đọc, hiểu và giải thích từng thành phần khi vấn đáp.

## 10. Step 7 — Test Isolation & Fixtures

Thiết kế cơ chế:

- Independent browser contexts.
- Authentication fixtures.
- Test account setup.
- Unique test data.
- Data cleanup.
- Session management.
- State restoration.

Phân tích shared SQLite database và cơ chế reset khi backend khởi động.

Ban đầu sử dụng một worker và không chạy các test có shared mutable state đồng thời.

Không restart backend giữa các test một cách tùy tiện.

Có thể sử dụng API hoặc database fixtures để chuẩn bị hoặc cleanup dữ liệu nếu có căn cứ kỹ thuật.

Tuy nhiên, hành vi chính của test cases được tính vào yêu cầu HW04 phải kiểm thử web frontend.

Không sửa source code hoặc business logic của SUT để phục vụ fixtures.

## 11. Step 8 — Multi-Browser & Reporting Design

Thiết lập Playwright configuration hỗ trợ:

- Chromium.
- Firefox.
- WebKit.

Thiết kế cách chạy riêng từng feature trên từng browser.

Đảm bảo có thể tạo ít nhất 9 feature-browser HTML reports riêng biệt.

Mỗi report phải có khả năng hiển thị rõ:

- Run by: 23120252
- ISO timestamp của lần chạy thực tế.
- Feature ID.
- Browser.
- Test results.

Thiết kế lưu trữ reports sao cho lần chạy sau không ghi đè evidence cần giữ lại.

Cấu hình screenshot, trace và video khi phù hợp, đặc biệt đối với failed tests.

Chỉ xác minh cơ chế reporting bằng execution thực tế của smoke/probe tests nếu cần.

Không tạo report giả hoặc coi smoke reports là evidence hoàn thành HW04.

## 12. Step 9 — Implementation Roadmap & Git Plan

Đề xuất thứ tự triển khai:

1. FR14 – Category Management.
2. FR09 – Discount Coupons.
3. FR03 – Forgot Password & Reset Password.

Có thể thay đổi thứ tự nếu kết quả khảo sát cung cấp lý do kỹ thuật thuyết phục.

Chia việc triển khai thành các batches nhỏ để sinh viên có thể review từng phần.

Lập kế hoạch tối thiểu 8 meaningful commits có thay đổi test-script files, phù hợp yêu cầu đề HW04.

Không tạo commits giả, không chia commits một cách máy móc chỉ để đủ số lượng.

Chưa commit hoặc push trong Phase 3.

## 13. Required Deliverables

Hoàn thành:

- Playwright installation và configuration.
- Browser installation verification.
- Runtime locator verification.
- Test architecture design.
- Selected test case matrix cho ba features.
- Test data schema và dữ liệu có căn cứ.
- Assertion mapping.
- Fixture và test isolation design.
- Multi-browser reporting configuration hoặc phương án kỹ thuật đã được xác minh.
- Implementation roadmap.

Lưu các tài liệu thiết kế vào supporting/ theo cấu trúc hiện có.

Có thể sử dụng:

- supporting/automation_design.md
- supporting/selected_test_cases.csv

Cập nhật feasibility analysis nếu có phát hiện mới.

Không tạo tài liệu trùng lặp.

## 14. Constraints

Không:

- Sửa source code SUT.
- Reset database gốc.
- Thay đổi SUT commit.
- Thay đổi expected results để test PASS.
- Viết toàn bộ 36 automation scripts trong phiên này.
- Tạo execution evidence giả.
- Tạo bug reports chưa có minh chứng.
- Tự gán human review verdict.
- Commit hoặc push.
- Tự động chuyển sang Phase 4.

## 15. Final Report

Báo cáo:

1. STATUS: PASS / PARTIAL / FAIL theo phạm vi Phase 3.
2. Playwright version và trạng thái cài đặt ba browsers.
3. Kết quả smoke verification thực tế.
4. Các locator đã xác minh và những locator còn chưa xác minh.
5. Selected test cases theo từng feature, kèm ID.
6. Số lượng cases khả thi cho FR03, FR09 và FR14.
7. Test data design.
8. Assertion patterns và mapping.
9. Fixture và test isolation strategy.
10. Reporting configuration.
11. Implementation roadmap và Git commit plan.
12. Files created or modified.
13. AI Audit artifact IDs.
14. Remaining blockers và các quyết định cần sinh viên review.

Không báo PASS nếu chưa thực sự kiểm tra framework hoặc nếu chưa đủ căn cứ xác định test case selection.

Thực hiện trực tiếp trên môi trường hiện tại.

Dừng lại sau khi hoàn thành Phase 3 để sinh viên review trước khi triển khai automation scripts chính thức.

- **AI output (verbatim final response):**

**STATUS: PARTIAL** — Playwright đã được cài và kiểm tra, nhưng thiết kế Phase 3 chưa đủ căn cứ để chốt 36 case hoặc báo hoàn thành.

Playwright Test **1.65.2** chạy được trên Chromium **159.0.8154.6**, Firefox **159.0** và WebKit **27.2**. Probe thực tế mở được các trang quên mật khẩu, checkout và đăng nhập admin trên cả ba; kiểm tra TypeScript cũng thành công. Đây là probe khảo sát, không tính vào 36 test hay chín browser runs.

Chromium đã xác nhận OTP hiển thị **4 chữ số**, form reset có hai input và không tìm thấy trường xác nhận mật khẩu. Probe cũng đăng nhập admin và nhận diện được tiêu đề danh mục, ô tên, nút thêm và các nút xóa. Các luồng mua hàng, tạo/xóa danh mục và reset hoàn chỉnh vẫn chưa được kiểm chứng.

Đã đề xuất 12 ID mỗi feature trong [automation_design.md]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/automation_design.md), cùng ba file JSON thiết kế trong [test-data]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/test-data/README.md). Chúng vẫn là ứng viên, chưa phải 36 case đã xác nhận khả thi; riêng FR03 có các bước gốc phụ thuộc trường xác nhận đang thiếu. JSON giữ expected result HW02 và còn cần mở rộng fixture, input cụ thể và assertion theo từng case.

Cấu hình hiện có ba browser, một worker và thu thập trace/screenshot/video khi lỗi. **Chưa cấu hình hoặc kiểm chứng chín HTML report** có student ID và timestamp; tài liệu mới mô tả phương án. Thiết kế cũng nêu isolation, assertion patterns và tám checkpoint Git dự kiến.

Các file chính đã tạo gồm [playwright.config.ts]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/playwright.config.ts), package/lock, TypeScript config, hai probe, ba JSON thiết kế và tài liệu thiết kế. AI Audit đã cập nhật ART008 vào Markdown và DOCX, trạng thái PENDING HUMAN REVIEW; hiện có 10 interaction và 8 artifact chờ review.

Cần hoàn tất khảo sát end-to-end, fixture và mapping assertion cho từng case, đặc biệt xử lý giới hạn FR03, rồi thực sự kiểm tra reporting trước khi coi Phase 3 đạt. Không sửa source SUT, không reset database gốc, không viết suite chính thức hoặc commit.

- **Affected paths:** package.json, package-lock.json, playwright.config.ts, tsconfig.json, automation/probes/, test-data/*_design.json, supporting/automation_design.md, ai/AI_Audit_Report.md, ai/AI-02_AI_Audit_Report_Working.docx, ai/prompt_log.md.
- **Human review:** PENDING HUMAN REVIEW.

## Interaction HW04-I011

- **Tool/model:** OpenAI Codex GPT-6
- **Date/time:** 2026-12-04 18:36:10 +07:00, Asia/Saigon
- **User prompt (verbatim):**

# TASK: Phase 3.1 – Reporting Infrastructure & FR14 Pilot Implementation

## 1. Context

Tiếp tục HW04 – Automation Testing từ trạng thái Phase 3 hiện tại.

Project:
`[REDACTED_WORKSPACE_PATH]\HW4\23120252_HW04_AI_Automation_000`

SUT runtime:
`[REDACTED_WORKSPACE_PATH]\HW4\hw04-local-runtime`

SUT services:

- Backend: http://localhost:3000
- User frontend: http://127.0.0.1:5173
- Admin frontend: http://127.0.0.1:5174

Playwright Test, TypeScript, Chromium, Firefox và WebKit đã được cài đặt và kiểm tra thành công.

Đã có:

- playwright.config.ts
- package.json và lock file
- TypeScript configuration
- Browser probes
- supporting/automation_design.md
- supporting/automation_feasibility.csv
- supporting/automation_feasibility.md
- Ba JSON datasets thiết kế ban đầu.

Không thực hiện lại những công việc đã hoàn thành.

Từ phiên này, chuyển sang Incremental Implementation thay vì tiếp tục phân tích toàn bộ ba features cùng lúc.

## 2. AI Logging

Sử dụng AI logging skill hiện có ngay từ đầu phiên.

Ghi nhận đầy đủ prompt nguyên văn, AI output, thời gian và các artifacts.

Giữ trạng thái PENDING HUMAN REVIEW. Không tự gán verdict hoặc khai báo sinh viên đã review.

## 3. Step 1 — Complete HTML Reporting Infrastructure

Hoàn thiện Playwright HTML reporting theo yêu cầu HW04.

Mỗi lần chạy một feature trên một browser phải tạo được HTML report riêng biệt.

Report cần hiển thị trực quan:

- Run by: 23120252
- ISO timestamp thực tế của lần chạy.
- Feature ID.
- Browser.
- Test results.

Yêu cầu kỹ thuật:

- Hỗ trợ chạy riêng từng feature và browser.
- Không ghi đè các reports cần giữ lại.
- Timestamp phải được tạo tại thời điểm execution.
- Student ID và timestamp phải thực sự hiển thị khi mở HTML report, không chỉ tồn tại trong configuration.
- Thu thập screenshot, trace và video khi phù hợp.
- Sử dụng Playwright HTML Reporter.
- Ưu tiên giải pháp đơn giản, dễ bảo trì.

Sử dụng probe hiện có hoặc smoke test tối thiểu để kiểm tra reporter thực tế trên ba browsers.

Mở hoặc kiểm tra nội dung HTML được tạo để xác nhận metadata thực sự hiển thị.

Không tạo reports bằng cách dựng kết quả kiểm thử giả.

Các probe reports không được tính vào chín browser runs bắt buộc của HW04.

Ghi lại commands để sinh viên có thể tái thực thi.

## 4. Step 2 — Focus Exclusively on FR14

Feature thí điểm:

C-FR14 — Admin Category Management.

Đọc:

- supporting/HW02_C_test_basis.md
- supporting/automation_design.md
- supporting/automation_feasibility.csv
- supporting/sut_exploration.md
- SRS liên quan đến FR14.
- JSON dataset FR14 hiện có.

Không tiếp tục khảo sát FR03 và FR09 trong phiên này.

Khảo sát đầy đủ luồng quản lý danh mục bằng Playwright:

- Admin login.
- Navigation.
- Category listing.
- Create category.
- Duplicate handling.
- Input validation.
- Delete category.
- Confirmation dialog.
- Success/error notification.
- Data cleanup.

Chỉ kiểm tra các chức năng thực sự tồn tại hoặc các chức năng được yêu cầu trong SRS.

Nếu SUT thiếu chức năng được yêu cầu, ghi nhận discrepancy. Không tự ý sửa SUT.

## 5. Step 3 — Finalize FR14 Test Case Design

Từ 48 test cases kế thừa, đánh giá các candidate IDs hiện có và đề xuất ít nhất 12 case khả thi.

Đối với từng case, hoàn thiện:

- Original Test Case ID.
- Requirement reference.
- Test objective.
- Preconditions.
- Concrete test inputs.
- UI execution steps.
- Expected results.
- Runtime-verified locators hoặc trạng thái chưa xác minh.
- Assertion mapping.
- Setup strategy.
- Cleanup strategy.
- Known limitations.

Ưu tiên sự đa dạng về positive, negative và edge cases.

Không chỉ chọn happy paths.

Không tính API-only cases vào số lượng UI automation bắt buộc.

Không thay đổi expected results để phù hợp với actual implementation.

Nếu cần điều chỉnh test steps để automation, ghi rõ adaptation và bảo toàn test objective.

Nếu không đủ 12 case phù hợp, ghi rõ lý do và đề xuất case bổ sung dựa trên SRS để sinh viên review.

## 6. Step 4 — Implement a Small FR14 Pilot Batch

Triển khai 3 test cases FR14 đầu tiên có căn cứ rõ ràng.

Ưu tiên ba dạng:

- Một positive case.
- Một negative hoặc validation case.
- Một edge hoặc business rule case.

Lựa chọn ID dựa trên tài liệu thực tế, không tự suy đoán.

Đây là automation scripts chính thức đầu tiên của HW04, không phải probe.

Yêu cầu:

- Playwright Test với TypeScript.
- Data-driven testing sử dụng JSON bên ngoài script.
- Giữ original Test Case ID trong tên test.
- Sử dụng locators đã xác minh.
- Assertions xác minh expected behavior thực sự.
- Auto-waiting thay vì fixed timeout không cần thiết.
- Test isolation và cleanup.
- Không hardcode test data.
- Không phụ thuộc vào thứ tự thực thi.
- Không overengineering.

Chỉ tạo Page Objects, fixtures và helpers thực sự cần thiết cho ba cases đầu tiên.

Thiết kế code dễ đọc để sinh viên có thể hiểu và giải thích.

## 7. Step 5 — Execute and Analyse

Chạy ba pilot cases trên Chromium trước.

Đối với mỗi case, ghi nhận:

- Test Case ID.
- Execution status.
- Expected result.
- Actual result.
- Failure reason nếu có.
- Screenshot hoặc trace thực tế khi phù hợp.
- Phân loại lỗi sơ bộ: SUT defect, automation defect, environment issue hoặc test data issue.

Nếu phát hiện automation defect, giải thích nguyên nhân và đề xuất sửa đổi.

Không nới lỏng assertion hoặc sửa expected results để biến FAIL thành PASS.

Có thể chạy pilot trên Firefox và WebKit sau khi Chromium đã được kiểm tra.

Không tuyên bố feature FR14 đã hoàn thành khi mới triển khai ba case.

## 8. Step 6 — Prepare Human Review

Trình bày rõ để sinh viên review:

- Vì sao chọn ba test cases này.
- Test data được đọc từ JSON như thế nào.
- Locators hoạt động như thế nào.
- Fixtures chuẩn bị và dọn dẹp dữ liệu ra sao.
- Assertions xác minh điều gì.
- Những assumptions còn tồn tại.
- Những lỗi hoặc hạn chế trong code do AI tạo.
- Các điểm sinh viên cần kiểm tra hoặc quyết định.

Không tự khai báo các nhận xét của AI là human review.

Dừng lại để sinh viên review trước khi triển khai chín case FR14 còn lại.

## 9. Git

Kiểm tra Git repository, branch và working tree của project bài làm.

Chuẩn bị diff của pilot implementation để sinh viên review.

Đề xuất commit message có ý nghĩa cho batch này.

Không tự ý commit hoặc push trước khi sinh viên xác nhận.

Chỉ các commits thực sự thay đổi test-script files mới được tính vào yêu cầu tối thiểu tám commits.

## 10. Constraints

- Không sửa source code SUT.
- Không thay đổi SUT commit.
- Không reset database gốc.
- Không triển khai FR03 hoặc FR09.
- Không viết toàn bộ FR14 suite trong phiên này.
- Không tạo kết quả kiểm thử giả.
- Không đưa database backup, secrets hoặc credentials vào Git.
- Không thay đổi AI Templates không liên quan.
- Không tự gán human review verdict.
- Không tự động chuyển sang batch tiếp theo.

Nếu một công việc gặp blocker, tiếp tục các công việc độc lập còn lại.

## 11. Final Report

Báo cáo riêng:

1. REPORTING INFRASTRUCTURE: PASS / PARTIAL / FAIL.
2. FR14 TEST DESIGN: PASS / PARTIAL / FAIL.
3. FR14 PILOT IMPLEMENTATION: PASS / PARTIAL / FAIL.
4. Danh sách HTML reports thực tế và kết quả kiểm tra metadata.
5. Danh sách 12 candidate cases FR14.
6. Ba Test Case IDs đã triển khai.
7. Kết quả execution thực tế.
8. Các lỗi phát hiện và nguyên nhân sơ bộ.
9. Files created or modified.
10. Git diff summary và proposed commit message.
11. AI Audit artifact IDs.
12. Những nội dung cần sinh viên human review.
13. Remaining blockers.

Đánh giá trạng thái theo phạm vi từng công việc, không dựa trên việc toàn bộ HW04 đã hoàn thành hay chưa.

Thực hiện trực tiếp trên filesystem và runtime hiện có.

Dừng lại sau batch ba test cases đầu tiên.

- **AI output (verbatim final response):**

**Reporting: PARTIAL · Thiết kế FR14: PARTIAL · Pilot FR14: PASS theo phạm vi ba script.**

Pilot Chromium thực sự chạy ba case:

- **C-TC-005 — PASS:** tạo danh mục hợp lệ, kiểm tra bản ghi mới và dữ liệu cũ.
- **C-TC-015 — PASS:** tên Unicode được lưu và đọc lại.
- **C-TC-009 — FAIL:** UI gửi POST với tên rỗng, trái expected result. Assertion dừng tại đây; các điều kiện lỗi inline và database không đổi chưa được xác nhận trong lần chạy này. Đây là dấu hiệu lỗi validation của SUT cần bạn review.

[Report pilot Chromium]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/reports/html/pilot/C-FR14/chromium/2026-12-04T11-34-42-238Z-srZJOH/index.html) có metadata hiển thị và đính kèm screenshot, video, trace của case fail. Hai case pass đã dọn dữ liệu thử; kiểm tra API sau cleanup cho thấy ba danh mục ban đầu.

Ba report smoke thực tế đã được mở kiểm tra: [Chromium]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/reports/html/probe/C-FR14/chromium/2026-12-04T11-34-31-882Z-2Hs3No/index.html), [Firefox]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/reports/html/probe/C-FR14/firefox/2026-12-04T11-34-31-905Z-R8vtp4/index.html), [WebKit]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/reports/html/probe/C-FR14/webkit/2026-12-04T11-34-31-872Z-uJU64t/index.html). Cả ba hiển thị student ID, ISO timestamp, feature và browser. Chúng không tính vào chín run bắt buộc. Reporting vẫn PARTIAL vì runner pilot hiện chỉ hỗ trợ FR14; hai feature còn lại chưa có suite để kiểm chứng.

Mười hai ứng viên FR14 là **C-TC-001–005, 009, 014–016, 041, 043–044**. Thiết kế vẫn PARTIAL: một số fixture và procedure cần bạn xác nhận trước khi chốt. Chi tiết assertions, dữ liệu JSON, cleanup, locator và giới hạn nằm trong [FR14_pilot_review.md]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/FR14_pilot_review.md); script ở [C-FR14.spec.ts]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/automation/tests/C-FR14.spec.ts).

Trong khảo sát riêng, SUT cho tạo hai danh mục trùng tên và gửi DELETE không hiện dialog; chưa coi duplicate là defect vì oracle chưa quy định. Hai smoke đầu chạy đồng thời từng lỗi do dùng chung thư mục artifacts; đã tách thư mục theo run và chạy lại thành công, các report lỗi được giữ lại.

Git repository là HW4, branch master, đã có nhiều thay đổi và file chưa track từ các phiên trước; git diff --stat chỉ phản ánh file đã track, không bao gồm phần pilot mới chưa track. Không commit. Checkpoint đề xuất: test(fr14): add category pilot and isolated HTML reports.

Đã cập nhật AI Audit Markdown và DOCX với **ART009 — PENDING HUMAN REVIEW**. Bạn cần review oracle C-TC-009, phạm vi cleanup và các ứng viên còn lại trước batch tiếp theo. Không sửa source SUT hoặc reset database gốc.

- **Affected paths:** playwright.config.ts, automation/run-report.cjs, automation/probes/, automation/tests/C-FR14.spec.ts, test-data/C-FR14_pilot.json, supporting/FR14_pilot_review.md, reports/html/, ai/AI_Audit_Report.md, ai/AI-02_AI_Audit_Report_Working.docx, ai/prompt_log.md.
- **Human review:** PENDING HUMAN REVIEW.

## Interaction HW04-I012

- **Tool/model:** OpenAI Codex GPT-6
- **Date/time:** 2026-12-04 18:41:54 +07:00, Asia/Saigon
- **User prompt (verbatim):**

# TASK: FR14 Pilot Review & Refinement

Tiếp tục từ kết quả ba automation tests FR14 đã triển khai.

Không thực hiện lại các bước setup, context recovery, SUT exploration hoặc reporting infrastructure đã hoàn thành.

## 1. Review Existing Automation Scripts

Đọc trực tiếp:

- automation/tests/C-FR14.spec.ts
- Các Page Objects, fixtures và helpers liên quan.
- JSON dataset FR14.
- supporting/FR14_pilot_review.md
- supporting/HW02_C_test_basis.md
- SRS liên quan đến FR14.
- HTML report, screenshot, video và trace của pilot Chromium.

Review từng test case:

- C-TC-005.
- C-TC-015.
- C-TC-009.

Kiểm tra:

- Traceability với HW02.
- Tính chính xác của expected results.
- Locator stability.
- Assertion completeness.
- Data-driven implementation.
- Test isolation.
- Setup và cleanup.
- Khả năng tái thực thi.
- Các assumptions chưa được xác minh.
- Các false positive và false negative có thể xảy ra.

Phải trích dẫn code thực tế khi giải thích, không chỉ nhận xét chung chung.

## 2. Investigate C-TC-009

C-TC-009 hiện FAIL vì UI gửi POST với category name rỗng.

Đối chiếu trực tiếp expected results trong HW02 và SRS để xác định:

- Việc không gửi POST có thực sự là expected requirement hay không.
- Expected validation message là gì.
- Backend có được phép nhận request rồi từ chối hay không.
- Category listing và database có được phép thay đổi hay không.

Không mặc định việc gửi POST là defect nếu requirement chỉ yêu cầu không tạo danh mục rỗng.

Kiểm tra riêng biệt:

- Frontend validation.
- Network request.
- Backend response.
- Inline validation message.
- Category listing.
- Database hoặc persistent state.

Phân biệt các điều kiện bắt buộc theo specification với các quan sát bổ sung về implementation.

## 3. Improve Assertion Strategy

Đánh giá việc sử dụng hard assertions trong C-TC-009.

Nếu nhiều expected results có thể được kiểm tra độc lập, đề xuất sử dụng soft assertions để thu thập đầy đủ evidence mà không dừng test quá sớm.

Không thay thế tất cả hard assertions bằng soft assertions một cách máy móc.

Các điều kiện tiên quyết cần thiết cho việc thực hiện test vẫn phải sử dụng cơ chế fail-fast phù hợp.

Không:

- Xóa assertion hợp lệ chỉ để test PASS.
- Nới lỏng expected results.
- Thay đổi oracle theo actual implementation.
- Che giấu SUT defects bằng try/catch.
- Đánh dấu expected failure chỉ để cải thiện thống kê PASS.

Nếu phát hiện assertion ban đầu không có căn cứ từ requirement, giải thích rõ và sửa dựa trên oracle chính thức.

## 4. Verify Cleanup

Kiểm tra cleanup của cả ba tests, đặc biệt là C-TC-009.

Đảm bảo:

- Cleanup vẫn được thực hiện khi assertion thất bại.
- Không xóa category có sẵn trong seed data.
- Chỉ xóa dữ liệu do test tạo ra.
- Không để dữ liệu tồn dư ảnh hưởng đến các test sau.
- Không reset database gốc.
- Không sử dụng tên category trùng nhau làm định danh cleanup nếu có nguy cơ xóa nhầm.

Xác minh trạng thái dữ liệu trước và sau execution.

## 5. Refine and Re-execute

Thực hiện các chỉnh sửa có căn cứ sau khi review.

Giữ lại thông tin về phiên bản script trước và sau khi sửa thông qua diff hoặc tài liệu review.

Chạy lại ba pilot tests trên:

1. Chromium.
2. Firefox.
3. WebKit.

Chạy tuần tự nếu các tests sử dụng shared mutable state.

Tạo HTML reports thực tế, mỗi browser có thư mục riêng biệt.

Kiểm tra metadata:

- Run by: 23120252.
- ISO timestamp.
- Feature ID.
- Browser.

Không ghi đè report pilot ban đầu.

Các runs này vẫn là pilot runs, chưa phải final feature-browser runs của HW04.

## 6. Defect Evidence

Nếu C-TC-009 tiếp tục phát hiện sai lệch có căn cứ:

- Ghi rõ requirement reference.
- Test Case ID.
- Reproduction steps.
- Expected result.
- Actual result.
- Environment.
- Browser.
- Screenshot và trace thực tế.
- Các điều kiện đã xác minh và chưa xác minh.

Chỉ chuẩn bị defect evidence hoặc bug report draft.

Không tự ý tạo GitHub Issue hoặc tuyên bố defect đã được sinh viên xác nhận.

## 7. Prepare Human Review Package

Tạo hoặc cập nhật tài liệu review hiện có.

Trình bày rõ:

- Code trước và sau khi chỉnh sửa.
- Vấn đề trong AI-generated script ban đầu.
- Nguyên nhân.
- Phương án cải thiện.
- Kết quả thực thi sau khi sửa.
- Những điểm cần sinh viên review.
- Những câu hỏi kỹ thuật sinh viên cần hiểu trước khi approve.

Phân biệt AI self-review với Human Review.

Không tự viết nhận xét dưới danh nghĩa sinh viên.

## 8. Git Checkpoint

Kiểm tra:

- Git repository root.
- Current branch.
- Tracked và untracked files.
- Existing changes.
- .gitignore.
- Nguy cơ đưa SUT repository, runtime, database backups, node_modules hoặc secrets vào Git.

Chuẩn bị danh sách chính xác các file thuộc pilot checkpoint.

Không sử dụng git add . một cách máy móc.

Đề xuất commit message:

test(fr14): add and refine data-driven category pilot tests

Không commit hoặc push khi chưa được sinh viên xác nhận.

## 9. AI Logging

Sử dụng logging skill hiện có.

- Ghi đầy đủ prompt và output.
- Đăng ký artifact thực tế.
- Đồng bộ Markdown và DOCX.
- Giữ ART009 và artifact mới ở trạng thái PENDING HUMAN REVIEW nếu chưa có xác nhận của sinh viên.

## 10. Final Report

Báo cáo:

1. REVIEW STATUS: PASS / PARTIAL / FAIL.
2. Các vấn đề phát hiện trong ba scripts.
3. Oracle chính xác của C-TC-009.
4. Những thay đổi code và lý do.
5. Kết quả execution trên ba browsers.
6. Kết quả cleanup verification.
7. HTML reports và defect evidence.
8. Git checkpoint file list.
9. AI Audit artifact IDs.
10. Những nội dung cần sinh viên review và quyết định.

Chỉ thực hiện trong phạm vi ba pilot cases hiện có.

Không triển khai thêm FR14 cases, FR09 hoặc FR03.

Dừng lại để sinh viên thực hiện Human Review và xác nhận Git checkpoint.

- **AI output (verbatim final response):**

**REVIEW STATUS: PARTIAL.** Đã review và chỉnh ba test, chạy lại trên ba browser; còn hai rủi ro trong assertion cần sinh viên xem trước khi approve.

Oracle C-TC-009 cần phân biệt: **HW02 yêu cầu không gửi POST**, còn SRS FR-14 chỉ yêu cầu tên không rỗng và FR-22 yêu cầu lỗi nằm trên nút submit. SRS không quy định thông điệp chính xác và không cấm backend nhận rồi từ chối request. Mình giữ assertion no-POST theo HW02, đồng thời kiểm tra riêng state và giao diện.

Mỗi browser đều cho kết quả **C-TC-005 PASS, C-TC-015 PASS, C-TC-009 FAIL**. Với C-TC-009, backend trả 200 và số category qua API tăng từ 3 lên 4. Cleanup vẫn chạy sau assertion thất bại; kiểm tra SQLite trực tiếp sau ba run chỉ còn các ID ban đầu 1, 2, 3.

Các report pilot mới, không ghi đè report cũ: [Chromium]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/reports/html/pilot/C-FR14/chromium/2026-12-04T11-41-14-964Z-5btLnL/index.html), [Firefox]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/reports/html/pilot/C-FR14/firefox/2026-12-04T11-41-22-833Z-tEWKf4/index.html), [WebKit]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/reports/html/pilot/C-FR14/webkit/2026-12-04T11-41-29-868Z-zzmQgE/index.html). Metadata của cả ba đã được kiểm tra hiển thị; report có screenshot và trace thực tế.

Trong [script đã chỉnh]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/automation/tests/C-FR14.spec.ts), các kiểm tra độc lập của C-TC-009 dùng soft assertions; cleanup dùng ID trả về từ POST của chính test thay vì tìm theo tên rỗng. [Tài liệu review]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/FR14_pilot_review.md) ghi trước/sau, defect evidence draft và danh sách file checkpoint.

Cần review hai giới hạn: locator thông báo dựa trên từ khóa nên có thể bỏ sót cách diễn đạt hợp lệ; ở Firefox assertion số dòng có thể chạy trước khi UI cập nhật, nên kết quả đó chưa chứng minh danh sách giữ nguyên. Nếu response bị mất sau khi server tạo dữ liệu, cleanup cũng không thể xác định ID an toàn và cần kiểm tra thủ công.

Git root là HW4, branch master; SUT và runtime/backup là các thư mục untracked ngoài phạm vi .gitignore của project, nên không dùng git add . ở root. Danh sách chính xác file đề xuất nằm trong tài liệu review. Chưa stage, commit hay push; commit đề xuất: test(fr14): add and refine data-driven category pilot tests.

AI Audit đã đồng bộ ART010; ART009 và ART010 đều **PENDING HUMAN REVIEW**. Chưa tạo GitHub Issue hay nhận xét dưới danh nghĩa sinh viên.

- **Affected paths:** automation/tests/C-FR14.spec.ts, supporting/FR14_pilot_review.md, reports/html/pilot/C-FR14/, ai/AI_Audit_Report.md, ai/AI-02_AI_Audit_Report_Working.docx, ai/prompt_log.md.
- **Human review:** PENDING HUMAN REVIEW.

## Interaction HW04-I013

- **Tool/model:** OpenAI Codex GPT-6
- **Date/time:** 2026-12-04 18:49:38 +07:00, Asia/Saigon
- **User prompt (verbatim):**

# TASK: Finalize FR14 Pilot & Prepare Git Checkpoint 1

Tiếp tục từ ART009 và ART010.



Ba automation tests hiện có:

- C-TC-005: PASS trên cả ba browsers.
- C-TC-015: PASS trên cả ba browsers.
- C-TC-009: FAIL trên cả ba browsers do SUT cho phép tạo danh mục tên rỗng.

Không thực hiện lại các công việc đã hoàn thành.

## 1. Fix Remaining Automation Risks

Chỉ tập trung xử lý các rủi ro đã phát hiện trong lần review trước.

### 1.1. Validation message assertion

Kiểm tra locator thông báo validation của C-TC-009.

- Đối chiếu yêu cầu vị trí thông báo trong SRS FR-22.
- Xác minh cấu trúc DOM thực tế.
- Ưu tiên xác định vùng hiển thị lỗi và quan hệ với form hoặc submit button.
- Không phụ thuộc vào một số từ khóa tùy ý nếu SRS không quy định nội dung thông báo chính xác.
- Không nới lỏng assertion đến mức chấp nhận bất kỳ thông báo nào.
- Nếu không tồn tại locator đủ căn cứ, ghi rõ limitation.

### 1.2. UI synchronization

Khắc phục rủi ro assertion số dòng chạy trước khi React cập nhật UI, đặc biệt trên Firefox.

- Sử dụng Playwright auto-retrying assertions hoặc chờ tín hiệu hoàn thành operation có căn cứ.
- Phân biệt network completion với UI rendering completion.
- Không sử dụng fixed sleep hoặc tăng timeout một cách tùy tiện.
- Không coi assertion về số dòng là đáng tin cậy nếu chưa xác minh trạng thái UI ổn định.

### 1.3. Cleanup resilience

Kiểm tra tình huống server đã tạo category nhưng client không nhận được response chứa ID.

- Đề xuất hoặc triển khai cơ chế nhận diện dữ liệu do chính test tạo ra nếu có thể thực hiện an toàn.
- Không xóa dữ liệu seed hoặc dữ liệu không xác định được nguồn gốc.
- Nếu không thể cleanup tự động một cách an toàn, báo lỗi cleanup rõ ràng và cung cấp hướng dẫn xử lý thủ công.

Không overengineering cho tình huống chưa có phương án đáng tin cậy.

## 2. Regression Verification

Sau khi chỉnh sửa:

- Chạy lại ba cases trên Chromium, Firefox và WebKit.
- Chạy tuần tự để tránh xung đột shared database.
- Xác minh trạng thái database trước và sau khi chạy.
- Tạo HTML reports mới, không ghi đè evidence cũ.
- Kiểm tra Student ID và ISO timestamp.

C-TC-009 được phép tiếp tục FAIL nếu nguyên nhân là defect của SUT.



Không sửa expected results, bỏ assertions hoặc đánh dấu expected failure để làm đẹp tỷ lệ PASS.

## 3. Prepare Defect Evidence

Hoàn thiện bug report draft cho lỗi tạo danh mục tên rỗng.



Phân biệt:

- Vi phạm yêu cầu SRS.
- Vi phạm expected result bổ sung của HW02.
- Actual behavior quan sát được.
- Evidence trên ba browsers.

Không khẳng định lỗi về thông báo validation hoặc UI state nếu chưa đủ bằng chứng.



Chưa tạo GitHub Issue.

## 4. Prepare Git Checkpoint 1

Git root hiện tại là HW4, branch master.



Kiểm tra .gitignore tại đúng Git root và đề xuất các exclusion cần thiết để tránh đưa lên repository:

- SUT repository.
- Isolated runtime.
- Database backups.
- node_modules.
- Browser binaries.
- Secrets và credentials.
- Temporary files.

Không bỏ qua các HTML reports và evidence bắt buộc cần nộp hoặc công khai.



Xác định chính xác các file thuộc checkpoint đầu tiên, bao gồm test scripts, datasets, configuration và các helpers cần thiết.



Không sử dụng git add . tại root.



Chuẩn bị:

- Git status.
- Danh sách file cần stage.
- Diff summary, kể cả file untracked.
- Lệnh git add với đường dẫn cụ thể.
- Proposed commit message:

test(fr14): add and refine data-driven category pilot tests



Không stage, commit hoặc push khi sinh viên chưa xác nhận.

## 5. Human Review

Cập nhật tài liệu review hiện có với:

- Vấn đề trước khi sửa.
- Code trước và sau khi sửa.
- Lý do chỉnh sửa.
- Kết quả verification.
- Những hạn chế còn lại.
- Danh sách câu hỏi sinh viên cần tự kiểm tra.

Không tự approve ART009, ART010 hoặc artifact mới.

## 6. AI Logging

Sử dụng logging skill hiện có.



Ghi nhận đầy đủ phiên làm việc và đồng bộ audit documents.

## 7. Final Report

Báo cáo:

- AUTOMATION REFINEMENT STATUS.
- REGRESSION VERIFICATION STATUS.
- GIT CHECKPOINT READINESS.
- Kết quả ba cases trên ba browsers.
- Kết quả cleanup.
- Defect evidence.
- Files modified.
- Danh sách file và lệnh stage dự kiến.
- AI Audit artifact IDs.
- Remaining limitations.

Chỉ thực hiện trong phạm vi ba pilot cases hiện tại.



Dừng lại sau khi chuẩn bị Git Checkpoint 1 để sinh viên review và xác nhận commit.

- **AI output (verbatim final response):**

**Automation refinement: PARTIAL · Regression verification: PASS · Git checkpoint: sẵn sàng để review, chưa stage.** Refinement còn giới hạn vì SUT không có vùng lỗi ngữ nghĩa rõ ràng; locator hiện tại không bao quát được mọi cách hiển thị hợp lệ. Nhánh xử lý mất response cũng chưa được thử bằng fault injection.

Ba browser chạy tuần tự, mỗi browser cho cùng kết quả:

| Case | Chromium | Firefox | WebKit |
|---|---|---|---|
| C-TC-005 | PASS | PASS | PASS |
| C-TC-015 | PASS | PASS | PASS |
| C-TC-009 | FAIL | FAIL | FAIL |

C-TC-009 gửi POST và nhận HTTP 200; API tăng từ 3 lên 4 category. Sau reload, test đợi các ID từ API xuất hiện trước khi so sánh UI, và cả ba browser đều thấy ID mới. Cleanup xóa ID do chính response trả về; SQLite trước và sau toàn bộ regression đều có ba ID gốc và integrity check đạt. Nếu response bị mất, script dừng với cảnh báo kiểm tra thủ công thay vì đoán dữ liệu cần xóa.

Report mới: [Chromium]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/reports/html/pilot/C-FR14/chromium/2026-12-04T11-48-58-505Z-ASdnfC/index.html), [Firefox]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/reports/html/pilot/C-FR14/firefox/2026-12-04T11-49-06-652Z-HRkijS/index.html), [WebKit]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/reports/html/pilot/C-FR14/webkit/2026-12-04T11-49-16-288Z-r7uo6x/index.html). Đã kiểm tra student ID và ISO timestamp hiển thị. Đây vẫn là pilot runs.

Đã tạo [bug report draft]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/bugs/FR14-empty-category-draft.md): SRS yêu cầu tên không rỗng; HW02 bổ sung kỳ vọng không gửi POST. Việc không tìm thấy vùng lỗi theo locator hiện tại chỉ là quan sát có giới hạn, chưa kết luận bao quát mọi cấu trúc thông báo.

Các file phiên này gồm [C-FR14.spec.ts]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/automation/tests/C-FR14.spec.ts), [FR14_pilot_review.md]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/FR14_pilot_review.md), bug draft và AI audit/log. Tài liệu review có diff ý tưởng trước/sau, giới hạn cleanup và câu hỏi cho sinh viên.

Git root HW4, branch master, không có root .gitignore; SUT và runtime/backup đang untracked. Project đang ignore HTML reports, vì vậy cần chọn cách lưu hoặc công khai **các report và evidence cuối cùng** sau khi kiểm tra secrets; không coi pilot là chín run cuối. Root exclusions được đề xuất trong tài liệu review, chưa áp dụng.

Danh sách checkpoint và lệnh dự kiến, chạy từ thư mục project **sau khi bạn review và xác nhận**:

```powershell
git add -- package.json package-lock.json tsconfig.json playwright.config.ts automation/run-report.cjs automation/tests/C-FR14.spec.ts automation/probes/reporting.config.ts automation/probes/reporting.probe.spec.ts test-data/C-FR14_pilot.json supporting/HW02_C_test_basis.md supporting/FR14_pilot_review.md bugs/FR14-empty-category-draft.md ai/AI_Audit_Report.md ai/AI-02_AI_Audit_Report_Working.docx ai/prompt_log.md
```

Nhiều file trong danh sách còn untracked nên không xuất hiện trong git diff --stat; audit/log cũng chứa lịch sử trước đó cần review. Chưa stage, commit hay push. Commit đề xuất: `test(fr14): add and refine data-driven category pilot tests`.

AI Audit đã đồng bộ **ART011**; ART009, ART010 và ART011 vẫn **PENDING HUMAN REVIEW**. Tổng cộng 13 interaction và 11 artifact đang chờ review.

- **Affected paths:** automation/tests/C-FR14.spec.ts, supporting/FR14_pilot_review.md, bugs/FR14-empty-category-draft.md, reports/html/pilot/C-FR14/, ai/AI_Audit_Report.md, ai/AI-02_AI_Audit_Report_Working.docx, ai/prompt_log.md.
- **Human review:** PENDING HUMAN REVIEW.

## Interaction HW04-I014

- **Tool/model:** OpenAI Codex GPT-6
- **Date/time:** 2026-12-04 19:03:29 +07:00, Asia/Saigon
- **User prompt (verbatim):**

# TASK: FR14 Git Checkpoint 1 & Batch 2 Implementation

## 1. Context

Tiếp tục HW04 từ kết quả ART011.

FR14 pilot hiện có:

- C-TC-005: PASS trên cả ba browsers.
- C-TC-015: PASS trên cả ba browsers.
- C-TC-009: FAIL do SUT cho phép tạo danh mục tên rỗng.

Regression verification đã đạt. Các giới hạn về validation locator và cleanup khi mất response đã được ghi nhận.

Không tiếp tục tối ưu pilot nếu không phát hiện vấn đề ảnh hưởng trực tiếp đến batch tiếp theo.

## 2. Git Safety

Git root:

`[REDACTED_WORKSPACE_PATH]\HW4`

Branch hiện tại: master.

Project:

`[REDACTED_WORKSPACE_PATH]\HW4\23120252_HW04_AI_Automation_000`

Kiểm tra Git status, branch, existing changes và staged files trước khi thực hiện.

Tạo hoặc bổ sung root .gitignore với các exclusion cần thiết cho:

- eshop-sut/
- hw04-local-runtime/
- Database backups.
- node_modules.
- Browser binaries.
- Secrets và credentials.
- Temporary artifacts.

Bảo toàn các quy tắc ignore hiện có.

Không sử dụng git add . tại Git root.

Không đưa source repository SUT, runtime hoặc database backup vào commit.

Kiểm tra dữ liệu nhạy cảm trong tất cả files chuẩn bị stage, đặc biệt là AI logs và test data.

Không loại bỏ vĩnh viễn các HTML reports và evidence cuối cùng mà đề HW04 yêu cầu công khai.

## 3. Create Git Checkpoint 1

Sinh viên cho phép tạo local commit cho pilot FR14 đã được kiểm tra.

Sử dụng danh sách checkpoint trong supporting/FR14_pilot_review.md làm cơ sở.

Chỉ stage những file thực sự thuộc checkpoint, bao gồm:

- Playwright configuration.
- Package manifests và lock file.
- Test script C-FR14.spec.ts.
- Reporting runner.
- Các dependencies và helpers cần thiết.
- Pilot JSON dataset.
- Các tài liệu và defect evidence phù hợp, sau khi kiểm tra dữ liệu nhạy cảm.

Kiểm tra staged diff trước khi commit.

Commit message:

test(fr14): add and refine data-driven category pilot tests

Xác minh commit SHA, danh sách file trong commit và git status sau commit.

Không push remote.

Việc cho phép Git commit không đồng nghĩa với việc sinh viên đã approve các AI Audit artifacts. Không thay đổi human review verdict nếu chưa có xác nhận riêng.

## 4. FR14 Batch 2 — Implement Four Additional Test Cases

Danh sách 12 ứng viên FR14 hiện tại:

C-TC-001–005, C-TC-009, C-TC-014–016, C-TC-041, C-TC-043–044.

Đã triển khai:

- C-TC-005.
- C-TC-009.
- C-TC-015.

Chọn thêm bốn test cases từ các ứng viên còn lại.

Ưu tiên những cases:

- Có expected results rõ ràng.
- Có fixture khả thi.
- Có locator đã xác minh hoặc có thể xác minh trực tiếp.
- Bao phủ các business rules chưa được kiểm thử.
- Có khả năng tái thực thi độc lập.

Không tự suy đoán nội dung test case dựa trên ID. Đọc trực tiếp test basis và SRS trước khi lựa chọn.

## 5. Step-by-Step Implementation

Đối với từng case:

1. Đọc test case gốc và requirement tương ứng.
2. Xác định test oracle.
3. Xác định preconditions và test data.
4. Xác minh UI flow và locators.
5. Bổ sung dữ liệu vào JSON dataset.
6. Thiết kế assertions.
7. Triển khai automation script.
8. Thực thi trên Chromium.
9. Phân tích kết quả.
10. Ghi nhận vấn đề cần sinh viên review.

Giữ nguyên Test Case ID và expected results gốc.

Nếu phát hiện requirement không rõ ràng hoặc chức năng chưa tồn tại trong SUT, ghi rõ discrepancy.

Không tự sửa oracle để phù hợp với actual implementation.

## 6. Quality Requirements

Kế thừa kiến trúc pilot hiện có.

- Data-driven testing bằng JSON riêng biệt.
- Sử dụng Playwright TypeScript.
- Ưu tiên stable locators.
- Sử dụng auto-retrying assertions.
- Không thêm fixed timeout tùy tiện.
- Đảm bảo test isolation.
- Cleanup bằng định danh an toàn.
- Không xóa seed data.
- Không phụ thuộc thứ tự thực thi.
- Không che giấu SUT defects.
- Không overengineering.

Refactor code dùng chung nếu thực sự cần thiết, nhưng không làm thay đổi hành vi kiểm thử đã được xác minh của ba pilot cases.

## 7. Execute Batch 2

Chạy bảy FR14 test cases, gồm ba pilot và bốn cases mới.

Chạy Chromium trước để phát hiện lỗi automation và kiểm tra regression.

Nếu framework và fixtures hoạt động ổn định, tiếp tục chạy Firefox và WebKit theo thứ tự tuần tự.

Tạo HTML reports thực tế.

Xác minh:

- Student ID.
- ISO timestamp.
- Feature ID.
- Browser.
- Test results.
- Evidence khi test fail.
- Database state trước và sau execution.

Các reports này vẫn là intermediate runs, chưa phải final FR14 reports.

Phân biệt:

- SUT defect.
- Automation defect.
- Environment issue.
- Test data issue.
- Unresolved oracle.

Không yêu cầu tất cả tests phải PASS nếu SUT thực sự có lỗi.

## 8. Documentation & Human Review

Cập nhật tài liệu review FR14 hiện có hoặc tạo tài liệu batch riêng nếu cần thiết.

Ghi rõ:

- Bốn Test Case IDs mới.
- Lý do lựa chọn.
- Test data.
- Assertion mapping.
- Fixture và cleanup.
- Kết quả thực thi.
- Các lỗi AI-generated code phát hiện trong quá trình review.
- Code changes và lý do.
- Những vấn đề cần sinh viên xác nhận.

Không tự viết human review dưới danh nghĩa sinh viên.

Cập nhật bug report drafts nếu phát hiện defect mới có evidence.

Chưa tạo GitHub Issues.

## 9. AI Logging

Sử dụng AI logging skill hiện có.

Ghi đầy đủ prompt, output, artifacts và thời gian thực tế.

Đồng bộ Markdown và DOCX Audit.

Giữ các artifact chưa được sinh viên review ở trạng thái PENDING HUMAN REVIEW.

## 10. Scope

- Không sửa source SUT.
- Không reset database gốc.
- Không thay đổi feature selection.
- Không triển khai FR03 hoặc FR09.
- Không triển khai năm FR14 cases còn lại.
- Không tạo evidence giả.
- Không push remote.
- Không tự tạo commit thứ hai trước khi sinh viên review Batch 2.

## 11. Final Report

Báo cáo:

1. GIT CHECKPOINT 1: STATUS và commit SHA thực tế.
2. BATCH 2 IMPLEMENTATION: PASS / PARTIAL / FAIL.
3. Bốn Test Case IDs mới.
4. Tổng số FR14 cases đã triển khai.
5. Kết quả execution theo browser.
6. Các defects phát hiện.
7. Cleanup verification.
8. HTML reports.
9. Files created or modified.
10. AI Audit artifact IDs.
11. Những nội dung cần sinh viên review.
12. Proposed Git Checkpoint 2.

Mục tiêu của phiên này là có một local Git commit hợp lệ và tổng cộng bảy automation test cases FR14.

Thực hiện trực tiếp trên filesystem.

Dừng lại sau Batch 2.

- **AI output (verbatim final response):**

**Git Checkpoint 1: PASS** — đã tạo local commit `9ebb5d7953d3367cd8491ae4c400f9714a31f57a`, message `test(fr14): add and refine data-driven category pilot tests`. Không push; việc commit không thay đổi trạng thái review của AI artifacts. Root .gitignore đã được tạo để loại SUT, runtime và dữ liệu cục bộ nhạy cảm.

**Batch 2: PASS theo phạm vi bốn script mới, chờ human review.** Đã thêm C-TC-001, C-TC-003, C-TC-014 và C-TC-044; tổng cộng có **7 FR14 cases**. Trên mỗi browser, kết quả thực tế là **5 PASS / 2 FAIL**:

| Case | Chromium | Firefox | WebKit |
|---|---|---|---|
| C-TC-001, 003, 005, 014, 015 | PASS | PASS | PASS |
| C-TC-009, 044 | FAIL | FAIL | FAIL |

C-TC-009 tiếp tục phát hiện category tên rỗng được tạo. C-TC-044 phát hiện h1 là “EShop Admin” thay vì mô tả danh mục; đây là draft cần review. Trong quá trình tự review, mình đã sửa assertion 044 từ so khớp nguyên văn sang tìm nội dung liên quan danh mục vì HW02 không yêu cầu đúng một câu cố định. Cách nhận diện bằng từ khóa vẫn là heuristic cần sinh viên đánh giá.

Các report trung gian có metadata hiển thị và evidence lỗi: [Chromium]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/reports/html/pilot/C-FR14/chromium/2026-12-04T12-01-26-897Z-luTQvt/index.html), [Firefox]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/reports/html/pilot/C-FR14/firefox/2026-12-04T12-01-45-017Z-1YRdnP/index.html), [WebKit]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/reports/html/pilot/C-FR14/webkit/2026-12-04T12-02-06-496Z-lVptAh/index.html). SQLite runtime trước và sau chuỗi chạy đều có ba category gốc; integrity check đạt.

Đã cập nhật [script]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/automation/tests/C-FR14.spec.ts), [dataset]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/test-data/C-FR14_pilot.json), [tài liệu review]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/FR14_pilot_review.md) và [heading defect draft]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/bugs/FR14-heading-draft.md). C-TC-003 đọc SQLite runtime ở chế độ read-only; C-TC-014 dùng UUID và cleanup theo ID. Không sửa SUT hay reset database gốc.

AI Audit đã đồng bộ **ART012 — PENDING HUMAN REVIEW**. Bạn cần review oracle heading, adaptation UUID, fixture SQLite và các failure traces. Đề xuất Checkpoint 2 sau review: `test(fr14): add category listing and heading coverage`. Chưa stage hoặc tạo commit thứ hai.

- **Affected paths:** HW4/.gitignore; automation/tests/C-FR14.spec.ts; test-data/C-FR14_pilot.json; supporting/FR14_pilot_review.md; bugs/FR14-heading-draft.md; reports/html/pilot/C-FR14/; ai/AI_Audit_Report.md; ai/AI-02_AI_Audit_Report_Working.docx; ai/prompt_log.md.
- **Human review:** PENDING HUMAN REVIEW.

## Interaction HW04-I015

- **Tool/model:** OpenAI Codex GPT-6
- **Date/time:** 2026-12-04 19:11:17 +07:00, Asia/Saigon
- **User prompt (verbatim):**

# TASK: FR14 Batch 2 Review & Git Checkpoint 2 Preparation

## 1. Context

Tiếp tục HW04 – Automation Testing từ ART012.

Git checkpoint gần nhất:

- Commit: `9ebb5d7953d3367cd8491ae4c400f9714a31f57a`
- Message: `test(fr14): add and refine data-driven category pilot tests`

FR14 hiện có 7 automation test cases:

| Test Case | Chromium | Firefox | WebKit |
|---|---|---|---|
| C-TC-001 | PASS | PASS | PASS |
| C-TC-003 | PASS | PASS | PASS |
| C-TC-005 | PASS | PASS | PASS |
| C-TC-009 | FAIL | FAIL | FAIL |
| C-TC-014 | PASS | PASS | PASS |
| C-TC-015 | PASS | PASS | PASS |
| C-TC-044 | FAIL | FAIL | FAIL |

Không thực hiện lại setup, SUT exploration, context recovery hoặc pilot refinement đã hoàn thành.

## 2. Review Batch 2

Đọc trực tiếp:

- `automation/tests/C-FR14.spec.ts`
- `test-data/C-FR14_pilot.json`
- `supporting/HW02_C_test_basis.md`
- `supporting/FR14_pilot_review.md`
- `supporting/automation_design.md`
- SRS liên quan đến FR14.
- HTML reports và failure evidence của Batch 2.
- Các bug report drafts liên quan.

Tập trung review bốn test cases mới:

- C-TC-001.
- C-TC-003.
- C-TC-014.
- C-TC-044.

Kiểm tra test oracle, traceability, locator stability, assertion completeness, test data, fixtures, isolation và cleanup.

Mọi nhận xét quan trọng phải dựa trên code hoặc tài liệu thực tế.

## 3. Investigate C-TC-044 — Heading Oracle

Đây là vấn đề cần ưu tiên.

Actual h1 hiện tại là "EShop Admin". Assertion đang sử dụng từ khóa liên quan đến danh mục.

Hãy:

- Đọc nguyên văn test case C-TC-044 trong HW02.
- Đối chiếu với SRS và các yêu cầu UI liên quan.
- Xác định chính xác test objective.
- Xác định yêu cầu áp dụng cho h1, page heading, section heading hay accessible heading.
- Kiểm tra toàn bộ heading hierarchy trong DOM thực tế.
- Xác định liệu một heading khác trên trang có thể đáp ứng yêu cầu hay không.
- Đánh giá heuristic hiện tại có thể gây false positive hoặc false negative không.

Nếu assertion có căn cứ, giữ lại hoặc cải thiện theo requirement.

Nếu assertion đang áp đặt một yêu cầu không tồn tại trong SRS hoặc HW02, sửa assertion và giải thích lý do.

Nếu oracle không đủ rõ ràng, đánh dấu UNRESOLVED ORACLE và báo cáo để sinh viên quyết định.

Không khẳng định đây là SUT defect chỉ vì h1 có nội dung "EShop Admin".

Cập nhật `bugs/FR14-heading-draft.md` theo mức độ bằng chứng thực tế.

Không sửa expected result chỉ để test PASS.

## 4. Review C-TC-003 — SQLite Verification

Kiểm tra việc đọc SQLite ở chế độ read-only.

Xác minh:

- Database được đọc đúng là database thuộc isolated runtime.
- Không truy cập hoặc thay đổi database gốc.
- Dữ liệu UI được so sánh với đúng dữ liệu lưu trữ.
- Database connection được đóng đúng cách.
- Không có race condition ảnh hưởng đến kết quả.
- Test vẫn thực hiện hành vi kiểm thử chính qua web frontend.
- Database verification không thay thế UI assertion bắt buộc.

Giải thích vì sao cần database verification và liệu phương pháp này có phù hợp với test objective gốc hay không.

Không thay thế database verification bằng phương pháp khác nếu không có lý do kỹ thuật.

## 5. Review C-TC-014 — UUID Adaptation

Đọc test input và test objective gốc.

Kiểm tra việc sử dụng UUID:

- Có bảo toàn test objective không.
- Có thay đổi equivalence partition hoặc boundary value đang được kiểm thử không.
- Có làm thay đổi độ dài hoặc character constraints của input không.
- Có làm mất ý nghĩa của test data gốc không.
- Có thực sự cần thiết để tránh collision không.

Nếu UUID adaptation hợp lệ, ghi rõ rationale.

Nếu không hợp lệ, đề xuất hoặc thực hiện phương án tạo dữ liệu unique nhưng vẫn bảo toàn test objective.

Xác minh cleanup chỉ xóa record thuộc test hiện tại.

## 6. Review C-TC-001

Kiểm tra:

- Preconditions.
- Admin authentication.
- Navigation.
- Locator.
- Expected results.
- Assertion coverage.
- Test independence.

Đảm bảo case này không chỉ kiểm tra rằng trang đã mở mà còn xác minh đầy đủ mục tiêu của test case gốc.

## 7. Preserve Existing Pilot Cases

Đảm bảo các chỉnh sửa không làm thay đổi hành vi đúng của:

- C-TC-005.
- C-TC-009.
- C-TC-015.

C-TC-009 đã có bằng chứng SUT cho phép tạo category tên rỗng.

Không:

- Sửa source SUT.
- Xóa assertion hợp lệ.
- Đánh dấu expected failure để làm đẹp thống kê.
- Tiếp tục tối ưu các giới hạn đã được ghi nhận nếu chúng không ảnh hưởng đến Batch 2.

## 8. Apply Necessary Refinements

Chỉ chỉnh sửa code khi có căn cứ rõ ràng từ quá trình review.

Đối với mỗi thay đổi, ghi nhận:

- Original AI-generated implementation.
- Vấn đề phát hiện.
- Requirement hoặc bằng chứng liên quan.
- Code trước và sau.
- Lý do chỉnh sửa.
- Ảnh hưởng đến test behavior.

Phân biệt AI self-review với Human Review.

Không viết nhận xét dưới danh nghĩa sinh viên.

## 9. Regression Execution

Nếu có thay đổi ảnh hưởng đến test behavior, chạy lại toàn bộ 7 FR14 test cases trên:

1. Chromium.
2. Firefox.
3. WebKit.

Chạy tuần tự để tránh xung đột shared SQLite database.

Kiểm tra:

- Kết quả thực thi từng case.
- Screenshot và trace khi lỗi.
- HTML report metadata.
- Student ID và ISO timestamp.
- Database state trước và sau execution.
- Cleanup verification.

Không ghi đè reports trước đó.

Nếu không có thay đổi ảnh hưởng đến test behavior, có thể sử dụng execution evidence hiện có và giải thích lý do không cần chạy lại.

Không yêu cầu tất cả test cases phải PASS nếu SUT có defect thực tế.

## 10. Prepare Git Checkpoint 2

Kiểm tra Git repository tại:

`[REDACTED_WORKSPACE_PATH]\HW4`

Branch hiện tại: master.

Xác minh:

- Commit trước đó tồn tại.
- Working tree status.
- Staged và unstaged changes.
- Untracked files.
- Root .gitignore.
- Những file thay đổi thực sự thuộc Batch 2.

Chuẩn bị danh sách chính xác các file cần stage.

Không sử dụng `git add .`.

Không đưa vào checkpoint:

- Source repository SUT.
- Isolated runtime.
- Database backups.
- node_modules.
- Browser binaries.
- Secrets hoặc credentials.
- Temporary artifacts.

Kiểm tra dữ liệu nhạy cảm trong AI logs, datasets và evidence trước khi đề xuất stage.

Proposed commit message:

`test(fr14): add category listing and heading coverage`

Có thể điều chỉnh commit message nếu kết quả review làm thay đổi phạm vi thực tế.

Không stage, commit hoặc push trong phiên này.

## 11. Prepare FR14 Batch 3

Năm test cases ứng viên còn lại:

- C-TC-002.
- C-TC-004.
- C-TC-016.
- C-TC-041.
- C-TC-043.

Chỉ đọc và xác định sơ bộ:

- Test objective.
- Dependencies.
- Fixture requirements.
- Khả năng triển khai.
- Những blocker có thể gặp.

Không viết năm automation scripts này trong phiên hiện tại.

Nếu một case không khả thi, đề xuất reserve case từ 48 test cases FR14 đã kế thừa, kèm lý do và requirement reference.

## 12. Documentation & AI Logging

Cập nhật:

- `supporting/FR14_pilot_review.md` hoặc tài liệu review tương đương hiện có.
- JSON dataset nếu có điều chỉnh cần thiết.
- Bug report drafts nếu kết luận thay đổi.
- AI prompt log.
- AI Audit Markdown và DOCX.

Sử dụng bộ logging skill hiện có.

Ghi đầy đủ prompt và output nguyên văn.

Giữ ART012 và artifact mới ở trạng thái PENDING HUMAN REVIEW cho đến khi sinh viên thực sự review.

Không tự approve các artifacts trước đó.

## 13. Scope

Không:

- Thực hiện lại toàn bộ Phase 2 hoặc Phase 3.
- Sửa source code SUT.
- Reset database gốc.
- Thay đổi SUT commit.
- Triển khai thêm năm FR14 cases.
- Triển khai FR03 hoặc FR09.
- Tạo GitHub Issues.
- Tạo execution evidence giả.
- Stage, commit hoặc push.
- Tự động chuyển sang Batch 3.

## 14. Final Report

Báo cáo ngắn gọn nhưng đầy đủ:

1. BATCH 2 REVIEW: PASS / PARTIAL / FAIL.
2. Kết luận oracle của C-TC-044, kèm căn cứ.
3. Kết quả review SQLite verification của C-TC-003.
4. Kết quả review UUID adaptation của C-TC-014.
5. Kết quả review C-TC-001.
6. Các vấn đề phát hiện và code changes.
7. Regression results nếu có chạy lại.
8. Database cleanup verification.
9. Trạng thái hai bug report drafts hiện có.
10. Git Checkpoint 2 readiness.
11. Danh sách file và lệnh stage đề xuất.
12. Feasibility sơ bộ của năm cases Batch 3.
13. AI Audit artifact IDs.
14. Những điểm thực sự cần sinh viên xác nhận.

Không coi việc SUT có defect là blocker của automation implementation.

Không kéo dài review để xử lý các hạn chế nhỏ không ảnh hưởng đến tính đúng đắn của test.

Thực hiện trực tiếp trên filesystem và SUT runtime hiện có.

Dừng lại sau khi hoàn thành Batch 2 Review và chuẩn bị Git Checkpoint 2.

- **AI output (verbatim final response):**

**BATCH 2 REVIEW: PARTIAL — chờ sinh viên xác nhận cách hiểu C-TC-044 và review checkpoint.** Không có thay đổi hành vi test, nên mình giữ evidence regression hiện có: mỗi browser 5 PASS, 2 FAIL; không chạy lại suite.

C-TC-044 có căn cứ kiểm tra **h1**, không chỉ accessible heading bất kỳ: HW02 yêu cầu một h1 mô tả trang category; SRS FR-21 yêu cầu h1 mô tả nội dung trang. DOM thực tế có h1 “EShop Admin” và h2 “Quản lý Danh mục”. H2 mô tả section nhưng không phải h1; việc coi tab category là một “trang” riêng trong SPA vẫn cần làm rõ. Assertion từ khóa có thể sai với tiêu đề hợp lệ khác hoặc tiêu đề gây hiểu nhầm. Mình đã cập nhật [heading draft]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/bugs/FR14-heading-draft.md) thành discrepancy tiềm năng, chưa xác nhận defect.

C-TC-003 đọc SQLite runtime **read-only** và đóng kết nối trong finally; UI vẫn là đối tượng được assert. Snapshot DB và API hiện có cùng ba dòng, nhưng điều đó không chứng minh tuyệt đối backend đang dùng đúng file nếu có cấu hình hoặc liên kết đường dẫn khác; snapshot và UI cũng không atomic khi có writer ngoài. C-TC-014 thêm UUID giữ nhóm ký tự đặc biệt nhưng thay đổi tên và độ dài gốc; đây là adaptation cần review. C-TC-001 kiểm tra từng ID/name và số dòng, nhưng dùng API hiện tại làm fixture nên không độc lập hoàn toàn.

Không sửa ba pilot cases hoặc source SUT. [Empty-category draft]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/bugs/FR14-empty-category-draft.md) giữ trạng thái chờ review. Trạng thái SQLite lúc kiểm tra: ba dòng, integrity ok; không có mutation hoặc cleanup mới trong phiên này.

Batch 3 sơ bộ: C-TC-002 cần fixture danh mục/sản phẩm rỗng và phục hồi an toàn; C-TC-004/016 cần payload markup cô lập và cleanup theo ID; C-TC-041 cần user/session độc lập; C-TC-043 cần xác định locator lỗi và cleanup khi SUT nhận dữ liệu rỗng. Cả năm đều có điều kiện, chưa cần thay bằng reserve case.

**Checkpoint 2: chuẩn bị xong để review, chưa stage.** HEAD vẫn là `9ebb5d7953d3367cd8491ae4c400f9714a31f57a`; các thay đổi cũ ngoài Batch 2 được giữ riêng. Từ thư mục project, lệnh dự kiến sau khi bạn cho phép:

```powershell
git add -- automation/tests/C-FR14.spec.ts test-data/C-FR14_pilot.json supporting/FR14_pilot_review.md bugs/FR14-heading-draft.md ai/AI_Audit_Report.md ai/AI-02_AI_Audit_Report_Working.docx ai/prompt_log.md
```

Commit đề xuất: `test(fr14): add category listing and heading coverage`. Rà soát mẫu secrets trên file text và DOCX không phát hiện mẫu đã kiểm tra, nhưng không thay thế review. **Trace Chromium chứa dữ liệu liên quan xác thực; không công khai nguyên trạng trước khi rà soát và che thông tin nhạy cảm.** Report/evidence cuối vẫn cần được bảo toàn theo yêu cầu nộp bài.

Chi tiết căn cứ, giới hạn và diff summary ở [FR14_pilot_review.md]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/FR14_pilot_review.md). AI Audit đã đồng bộ **ART013**, còn ART012 và ART013 đều **PENDING HUMAN REVIEW**. Chưa stage, commit, push hoặc tạo GitHub Issue.

- **Affected paths:** supporting/FR14_pilot_review.md, bugs/FR14-heading-draft.md, ai/AI_Audit_Report.md, ai/AI-02_AI_Audit_Report_Working.docx, ai/prompt_log.md.
- **Human review:** PENDING HUMAN REVIEW.

## Interaction HW04-I016

- **Tool/model:** OpenAI Codex GPT-6
- **Date/time:** 2026-12-04 19:28:30 +07:00, Asia/Saigon
- **User prompt (verbatim):**

# TASK: Git Checkpoint 2 & Complete FR14 Automation Suite

## 1. Context

Tiếp tục HW04 – Automation Testing từ ART013.

Project:

`[REDACTED_WORKSPACE_PATH]\HW4\23120252_HW04_AI_Automation_000`

Git root:

`[REDACTED_WORKSPACE_PATH]\HW4`

Branch: master.

Current HEAD:

`9ebb5d7953d3367cd8491ae4c400f9714a31f57a`

SUT runtime:

`[REDACTED_WORKSPACE_PATH]\HW4\hw04-local-runtime`

FR14 hiện có 7 automation test cases:

- C-TC-001
- C-TC-003
- C-TC-005
- C-TC-009
- C-TC-014
- C-TC-015
- C-TC-044

Kết quả trên mỗi browser: 5 PASS, 2 FAIL.

Các tài liệu review và hạn chế kỹ thuật đã được ghi nhận trong `supporting/FR14_pilot_review.md`.

Không thực hiện lại các giai đoạn đã hoàn thành.

## 2. Git Checkpoint 2

Sinh viên cho phép tạo local commit thứ hai sau khi kiểm tra phạm vi checkpoint.

- Kiểm tra Git status và HEAD.
- Sử dụng danh sách file checkpoint được chuẩn bị trong ART013.
- Kiểm tra staged diff trước khi commit.
- Chỉ stage những file thuộc checkpoint.
- Không sử dụng git add .
- Không đưa runtime, database, backup, SUT repository hoặc secrets vào Git.
- Kiểm tra AI logs và DOCX trước khi stage.

Commit message:

`test(fr14): add category listing and heading coverage`

Xác minh commit SHA và danh sách file thực tế sau commit.

Không push remote.

Việc cho phép commit không đồng nghĩa với việc sinh viên đã approve AI Audit artifacts.

## 3. Handle Remaining Review Findings

Không mở thêm một vòng review toàn bộ Batch 2.

Chỉ xử lý những vấn đề ảnh hưởng trực tiếp đến tính đúng đắn của test:

### C-TC-044

- Giữ nguyên yêu cầu kiểm tra h1 có căn cứ từ HW02.
- Ghi rõ sự chưa chắc chắn về việc category tab trong SPA có được coi là một trang riêng hay không.
- Không xác nhận đây là SUT defect khi oracle còn tranh luận.
- Không thay đổi assertion thành kiểm tra h2 chỉ để test PASS.
- Giữ bug report ở trạng thái potential discrepancy.

Nếu case không đủ cơ sở để tính vào 12 automation cases chính thức, đề xuất thêm reserve case thay thế hoặc bổ sung một case thứ 13.

### C-TC-014

- Kiểm tra UUID adaptation có bảo toàn character partition, độ dài và mục tiêu test gốc hay không.
- Nếu cần sửa dữ liệu unique, phải bảo toàn test objective.
- Không sửa tùy tiện chỉ để loại bỏ collision.

### C-TC-003

- Giữ SQLite verification ở chế độ read-only.
- Xác minh database path thuộc runtime.
- Không sử dụng database gốc.
- Ghi nhận giới hạn snapshot không atomic và phụ thuộc vào trạng thái môi trường.

Các hạn chế nhỏ đã được ghi nhận không cần tiếp tục tối ưu nếu không ảnh hưởng trực tiếp đến suite.

## 4. FR14 Final Batch — Five Remaining Cases

Các ứng viên còn lại:

- C-TC-002
- C-TC-004
- C-TC-016
- C-TC-041
- C-TC-043

Đọc trực tiếp test case gốc và SRS trước khi triển khai.

Không suy đoán test objective dựa trên ID.

Đối với từng case:

1. Xác định requirement và oracle.
2. Xác định prerequisites.
3. Thiết kế test data.
4. Xác minh UI flow và locators.
5. Xác định assertions.
6. Thiết kế fixtures và cleanup.
7. Bổ sung dữ liệu vào JSON.
8. Triển khai script.
9. Chạy trên Chromium.
10. Phân tích kết quả và ghi nhận hạn chế.

## 5. Special Fixture Requirements

### C-TC-002 — Empty State

Kiểm tra yêu cầu về trạng thái danh mục hoặc sản phẩm rỗng theo test case gốc.

- Thiết kế fixture cô lập.
- Không xóa dữ liệu seed hoặc dữ liệu của người dùng trong runtime đang sử dụng nếu chưa có cơ chế phục hồi đáng tin cậy.
- Ưu tiên database/runtime kiểm thử riêng hoặc fixture có thể rollback an toàn nếu thực sự cần thiết.
- Xác minh dữ liệu trước và sau execution.
- Không sửa source code SUT.

Nếu không thể chuẩn bị empty-state fixture an toàn, chọn reserve case phù hợp và ghi rõ lý do không automate được case gốc.

### C-TC-004 và C-TC-016 — Markup Input

- Sử dụng payload kiểm thử có kiểm soát trong local SUT.
- Xác định expected behavior dựa trên SRS và HW02.
- Không đánh đồng việc chấp nhận markup input với security vulnerability nếu chưa có bằng chứng về hành vi render hoặc execution.
- Ưu tiên dữ liệu thử vô hại.
- Kiểm tra output rendering và persistence theo test objective.
- Cleanup theo ID thực tế.
- Không gửi dữ liệu ra dịch vụ bên ngoài.

### C-TC-041 — Authentication/Authorization

- Sử dụng browser context và session độc lập.
- Không tái sử dụng admin authentication state cho user thông thường.
- Kiểm tra đúng authorization requirement.
- Phân biệt UI access control và backend authorization.
- Không tính API-only tests thay cho UI automation.

### C-TC-043

- Xác minh oracle và sự khác biệt về mục tiêu so với C-TC-009.
- Không tạo hai test cases trùng hành vi chỉ để đủ số lượng.
- Kiểm tra locator và vùng hiển thị lỗi.
- Cleanup an toàn nếu SUT chấp nhận dữ liệu không hợp lệ.
- Ghi rõ những điều kiện chưa thể xác minh.

Nếu một trong năm cases không đủ khả thi hoặc không có oracle rõ ràng, lựa chọn reserve case khác từ 48 test cases FR14 đã kế thừa.

Không ép đủ đúng năm ID ban đầu bằng cách làm sai test objective.

## 6. Complete Data-Driven FR14 Suite

Hoàn thành ít nhất 12 test cases FR14 có căn cứ kỹ thuật.

Yêu cầu:

- Playwright Test với TypeScript.
- External JSON test data.
- Original Test Case ID trong test title.
- Traceability với HW02 và SRS.
- Stable locators.
- Ít nhất ba distinct assertion patterns trong bộ kiểm thử.
- Test isolation.
- Safe cleanup.
- Không phụ thuộc vào thứ tự chạy.
- Không hardcode các bộ test data trong script.
- Không fixed sleep tùy tiện.
- Không overengineering.

Nếu phù hợp, đổi tên dataset từ pilot thành tên FR14 chính thức và cập nhật references tương ứng.

Không tạo thêm dataset trùng lặp.

Chỉ refactor các thành phần dùng chung khi thực sự cần thiết.

## 7. Full FR14 Regression

Sau khi hoàn thành các cases mới:

- Kiểm tra TypeScript.
- Kiểm tra số lượng test cases được Playwright nhận diện.
- Kiểm tra không có ID trùng.
- Kiểm tra không có test.only hoặc test.skip ngoài những trường hợp được giải thích rõ.
- Chạy toàn bộ FR14 suite trên Chromium.
- Xử lý automation defects nếu phát hiện.
- Tiếp tục chạy Firefox và WebKit tuần tự.
- Kiểm tra database state và cleanup sau mỗi browser.

Phân biệt rõ:

- SUT defect.
- Automation defect.
- Environment issue.
- Test data issue.
- Unresolved oracle.

Không thay đổi expected results hoặc sửa SUT để tăng tỷ lệ PASS.

## 8. Official FR14 HTML Reports

Tạo ba HTML reports đầy đủ cho FR14:

- FR14 / Chromium.
- FR14 / Firefox.
- FR14 / WebKit.

Mỗi report phải được tạo từ execution thực tế của toàn bộ FR14 suite và hiển thị:

- Run by: 23120252.
- ISO timestamp thực tế.
- Feature ID.
- Browser.
- Test results.

Không tính pilot hoặc probe reports là final reports.

Không ghi đè execution evidence cũ.

Kiểm tra report khi mở thực tế.

Nếu suite chưa đạt ít nhất 12 cases phù hợp hoặc còn automation blocker nghiêm trọng, đánh dấu reports là intermediate thay vì final.

## 9. Evidence Privacy & Submission Readiness

Các trace trước đó được phát hiện chứa dữ liệu liên quan authentication.

Trước khi chuẩn bị tài liệu công khai:

- Kiểm tra screenshots, videos, traces, HTML reports và report attachments.
- Kiểm tra access tokens, cookies, passwords, authorization headers và database paths nhạy cảm.
- Không công khai evidence chứa credentials hoặc secrets.
- Bảo toàn evidence gốc trong môi trường local.
- Chuẩn bị evidence phù hợp để nộp và công khai mà không làm sai lệch kết quả kiểm thử.
- Ghi rõ mọi redaction hoặc exclusion.
- Không chỉnh sửa kết quả PASS/FAIL hoặc timestamp thực tế.

Nếu không thể công khai report an toàn, ghi rõ blocker và đề xuất phương án xử lý.

Không tự ý push GitHub trong phiên này.

## 10. Bug Reports

Cập nhật defect evidence hiện có.

- Empty-category defect.
- Heading potential discrepancy.
- Các defects mới được phát hiện trong Batch 3 nếu có.

Mỗi defect cần có:

- Requirement reference.
- Test Case ID.
- Reproduction steps.
- Expected result.
- Actual result.
- Environment.
- Browser.
- Screenshot hoặc evidence thực tế.
- Severity và priority đề xuất có giải thích.

Không tạo nhiều bug reports trùng nhau cho cùng một root cause trên ba browsers.

Không xác nhận potential discrepancy thành defect khi chưa đủ căn cứ.

Chưa tạo GitHub Issues.

## 11. Documentation & Human Review

Cập nhật các tài liệu FR14 hiện có.

Bao gồm:

- Danh sách test cases cuối cùng.
- Traceability.
- Test data mapping.
- Assertion mapping.
- Fixture strategy.
- Kết quả thực thi trên ba browsers.
- Các lỗi AI-generated code được phát hiện.
- Code refinements và rationale.
- Các case không automate được và lý do.
- Các hạn chế còn lại.
- Những nội dung sinh viên cần human review.

Không viết Human Review dưới danh nghĩa sinh viên.

Không tự đánh dấu ART012, ART013 hoặc các artifact mới là APPROVED.

## 12. Prepare Git Checkpoint 3

Sau khi FR14 suite hoàn thành:

- Kiểm tra Git diff.
- Xác định chính xác các file thay đổi.
- Chuẩn bị danh sách stage.
- Kiểm tra dữ liệu nhạy cảm.
- Đề xuất commit message:

`test(fr14): complete data-driven category automation suite`

Không tạo commit thứ ba trước khi sinh viên xác nhận.

## 13. AI Logging

Sử dụng AI logging skill hiện có.

- Ghi prompt và AI output nguyên văn.
- Đăng ký artifacts thực tế.
- Đồng bộ Markdown và DOCX Audit.
- Giữ các artifacts chưa review ở trạng thái PENDING HUMAN REVIEW.
- Không sửa template gốc của giảng viên.

## 14. Constraints

- Không thực hiện lại Phase 0–3.
- Không sửa source code SUT.
- Không thay đổi SUT commit.
- Không reset database gốc.
- Không triển khai FR09 hoặc FR03.
- Không tạo execution evidence giả.
- Không tạo GitHub Issues.
- Không push remote.
- Không tự chấm điểm.
- Không tự approve AI artifacts.
- Không tiếp tục tối ưu những hạn chế nhỏ ngoài phạm vi bài tập.

## 15. Final Report

Báo cáo:

1. GIT CHECKPOINT 2: STATUS và commit SHA.
2. FR14 IMPLEMENTATION STATUS.
3. Tổng số test cases đã triển khai và đủ điều kiện tính vào yêu cầu HW04.
4. Danh sách Test Case IDs.
5. Các reserve hoặc replacement cases nếu có.
6. Kết quả thực tế của từng case trên ba browsers.
7. Tổng số executed, passed, failed và skipped.
8. Ba HTML report paths và verification metadata.
9. Database cleanup results.
10. Confirmed defects và potential discrepancies.
11. Evidence privacy verification.
12. Files created or modified.
13. AI Audit artifact IDs.
14. Git Checkpoint 3 readiness.
15. Remaining limitations.
16. Readiness to start FR09.

Mục tiêu phiên này:

- Có Git commit hợp lệ thứ hai.
- Hoàn thành ít nhất 12 automation test cases FR14 có căn cứ.
- Có ba full feature-browser HTML reports thực tế nếu đủ điều kiện.
- Sẵn sàng chuyển sang FR09.

Không đánh giá implementation FAIL chỉ vì các test phát hiện SUT defects.

Thực hiện trực tiếp trên filesystem và runtime hiện có.

Dừng lại sau khi hoàn thành FR14 để sinh viên review.

- **AI output (verbatim final response):**

**Checkpoint 2: PASS** — local commit `6ae9db99fee5e2391acad99d2d848103672c8643` đã được tạo, không push. Việc commit không đồng nghĩa với phê duyệt AI artifacts.

**FR14 implementation: PARTIAL, chờ human review và xử lý privacy evidence.** Playwright nhận diện **13 case**, không có ID trùng hoặc test.only/test.skip:

C-TC-001, 003–005, 009, 014–016, 041, 043–044, 046–047.

C-TC-002 chưa được automate vì chưa có fixture rỗng có thể phục hồi an toàn mà không tác động seed runtime; C-TC-046 là replacement. C-TC-047 được thêm làm reserve vì oracle C-TC-044 còn tranh luận. Có 12 case ngoài C-TC-044, nhưng chưa tuyên bố cả 12 đủ điều kiện nộp: sinh viên cần review phạm vi tab order của 047, heuristic màu của 046, UUID adaptation và fixture.

Mỗi browser chạy đủ 13 case, **10 PASS / 3 FAIL / 0 skipped** — tổng **39 executions, 30 PASS, 9 FAIL**. Trên cả ba browser:

- **PASS:** C-TC-001, 003–005, 014–016, 041, 046, 047.
- **FAIL:** C-TC-009, 043 và 044.

C-TC-009 xác nhận SUT nhận tên rỗng và tạo category. C-TC-043 không tìm thấy required marker và vùng lỗi theo locator hiện tại; locator không bao quát mọi cách trình bày hợp lệ. C-TC-044 vẫn là **potential discrepancy**, chưa xác nhận defect vì cách hiểu “trang” trong SPA và assertion heuristic cần review. Hai draft đã được cập nhật trong thư mục [bugs]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/bugs/README.md).

Ba report full-suite thực tế đã được mở kiểm tra metadata: [Chromium]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/reports/html/full/C-FR14/chromium/2026-12-04T12-25-31-493Z-LgXK2E/index.html), [Firefox]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/reports/html/full/C-FR14/firefox/2026-12-04T12-26-02-458Z-cMjXyG/index.html), [WebKit]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/reports/html/full/C-FR14/webkit/2026-12-04T12-26-39-703Z-2T3QR2/index.html). Dù banner ghi FULL, hiện nên coi chúng là **local provisional/intermediate** cho đến khi eligibility và privacy được review.

**Privacy blocker:** cả chín failure traces có mẫu dữ liệu liên quan authentication/cookie; HTML và attachments có thể chứa cùng dữ liệu. Chưa có bản public-safe và chưa kiểm tra trực quan toàn bộ screenshot/video. Không công khai report thô; giữ bản gốc local và tạo bản đã rà soát/redact trước khi nộp hoặc publish, giữ nguyên kết quả và timestamp.

SQLite runtime trước và sau mỗi browser trở về ba category gốc; integrity check cuối đạt. TypeScript check đạt. Các thay đổi chính nằm trong [script]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/automation/tests/C-FR14.spec.ts), [dataset]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/test-data/C-FR14_pilot.json), reporting runner và [tài liệu review]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/FR14_pilot_review.md).

AI Audit đã đồng bộ **ART014 — PENDING HUMAN REVIEW**. Checkpoint 3 được đề xuất với message `test(fr14): complete data-driven category automation suite`; chưa stage, commit thứ ba hay push. **Chưa nên tuyên bố sẵn sàng FR09** cho đến khi sinh viên review eligibility và quyết định cách xử lý evidence an toàn.

- **Affected paths:** automation/tests/C-FR14.spec.ts, automation/run-report.cjs, test-data/C-FR14_pilot.json, supporting/FR14_pilot_review.md, bugs/FR14-empty-category-draft.md, bugs/FR14-heading-draft.md, reports/html/full/C-FR14/, ai/AI_Audit_Report.md, ai/AI-02_AI_Audit_Report_Working.docx, ai/prompt_log.md.
- **Human review:** PENDING HUMAN REVIEW.

## Interaction HW04-I017

- **Tool/model:** OpenAI Codex GPT-6
- **Date/time:** 2026-12-04 19:47:10 +07:00, Asia/Saigon
- **User prompt (verbatim):**

# TASK: Finalize FR14 & Public-Safe Reporting Infrastructure

## 1. Context

Tiếp tục HW04 từ ART014.

Git checkpoint gần nhất:

`6ae9db99fee5e2391acad99d2d848103672c8643`

FR14 đã triển khai 13 test cases:

C-TC-001, 003–005, 009, 014–016, 041, 043–044, 046–047.

Kết quả thực tế trên ba browsers:

- 39 executions.
- 30 PASS.
- 9 FAIL.
- 0 skipped.

Ba full-suite HTML reports đã được tạo và kiểm tra metadata nhưng chưa đủ điều kiện công khai.

Không thực hiện lại các giai đoạn chuẩn bị hoặc toàn bộ quá trình review trước đó.

## 2. Final FR14 Eligibility Review

Mục tiêu là xác định ít nhất 12 automation test cases thực sự đáp ứng yêu cầu HW04, không phải tối đa hóa PASS rate.

Đọc trực tiếp script, dataset, HW02 test basis, SRS và execution evidence.

Tập trung vào các vấn đề còn tồn đọng.

### C-TC-046 — Color Assertion

- Xác định yêu cầu màu sắc chính xác trong test case gốc và SRS.
- Kiểm tra computed style và UI state thực tế.
- Đánh giá heuristic hiện tại có thể gây false positive hoặc false negative không.
- Không áp đặt mã màu cụ thể nếu specification không yêu cầu.
- Không thay đổi oracle để test PASS.

### C-TC-047 — Tab Order

- Xác định phạm vi keyboard navigation theo test case gốc.
- Kiểm tra test có thực sự sử dụng thao tác Tab và xác minh focus order hay không.
- Xác định các interactive elements cần được kiểm tra.
- Không coi việc chỉ focus được một phần tử là bằng chứng đầy đủ cho toàn bộ tab order.

### C-TC-014 — UUID Adaptation

- Xác minh UUID adaptation bảo toàn test objective, character partition và length constraints.
- Nếu không bảo toàn, điều chỉnh test data theo đúng mục tiêu gốc.
- Giữ cơ chế cleanup an toàn.

### C-TC-003 — SQLite Verification

- Xác minh đường dẫn database runtime.
- Bảo toàn read-only verification.
- Ghi nhận giới hạn snapshot không atomic.
- Đảm bảo hành vi chính vẫn được kiểm thử qua UI.

### C-TC-043 — Required Field Validation

- Đối chiếu required marker và validation message với specification.
- Phân biệt defect thực tế với locator limitation.
- Không tuyên bố thiếu thông báo nếu locator hiện tại không đủ khả năng xác minh.

### C-TC-044 — Heading

- Giữ nguyên căn cứ kiểm tra h1 từ HW02.
- Ghi nhận sự chưa chắc chắn về cách hiểu page trong SPA.
- Giữ trạng thái potential discrepancy.
- Không mặc định tính case này vào 12 cases đủ điều kiện nếu oracle chưa được giải quyết.

## 3. Eligibility Matrix

Lập bảng đánh giá toàn bộ 13 cases, gồm:

- Test Case ID.
- Original test objective.
- Requirement reference.
- UI automation coverage.
- External JSON data coverage.
- Assertion completeness.
- Adaptation rationale.
- Fixture validity.
- Execution evidence.
- Remaining limitations.
- Eligibility: ELIGIBLE / CONDITIONAL / NOT ELIGIBLE.

Phân biệt rõ:

- Test execution PASS/FAIL.
- Automation implementation validity.
- Human review status.

Một test FAIL do SUT defect vẫn có thể ELIGIBLE.

Không đánh dấu human review đã hoàn thành thay cho sinh viên.

Nếu chưa đủ 12 ELIGIBLE cases, chỉ thực hiện các chỉnh sửa thực sự cần thiết hoặc bổ sung reserve case có căn cứ từ HW02.

Không tự động mở rộng thành một suite quá lớn.

## 4. Fix Reporting Privacy at Framework Level

Các failure traces hiện chứa dữ liệu liên quan authentication và cookies.

Hãy thiết kế giải pháp dùng chung cho cả FR14, FR09 và FR03.

Ưu tiên tách thành hai reporting profiles:

### LOCAL DEBUG Profile

- Giữ đầy đủ execution evidence cần thiết cho debugging.
- Có thể chứa trace, screenshot và video.
- Chỉ lưu local.
- Không được commit hoặc publish nếu chứa dữ liệu nhạy cảm.

### PUBLIC/SUBMISSION Profile

- Tạo HTML reports từ execution thực tế.
- Hiển thị Student ID, ISO timestamp, feature và browser.
- Giữ nguyên tính trung thực của PASS/FAIL results.
- Chỉ thu thập attachments có thể công khai an toàn.
- Có screenshot phù hợp cho các defect cần báo cáo.
- Không thu thập hoặc công khai authentication tokens, session cookies, passwords hoặc authorization headers.

Ưu tiên tạo report public-safe bằng lần chạy thực tế với cấu hình thu thập evidence phù hợp, thay vì chỉnh sửa thủ công HTML report hoặc trace archive sau khi chạy.

Có thể tắt trace hoặc video trong public profile nếu chúng không cần thiết và có nguy cơ làm lộ thông tin.

Không mặc định report an toàn chỉ vì đã tắt trace. Phải kiểm tra cả HTML report, errors, stdout, attachments và screenshots.

Không xóa các raw reports đã tạo trước đó.

Không giả lập kết quả hoặc chỉnh sửa timestamp.

## 5. Evidence Privacy Verification

Kiểm tra toàn bộ file dự kiến công khai:

- HTML reports.
- Report data files.
- Screenshots.
- Videos nếu có.
- Trace archives nếu có.
- JSON datasets.
- AI logs.
- DOCX và Markdown reports.
- Bug report attachments.

Tìm các dấu hiệu của:

- Access tokens.
- Session cookies.
- Authorization headers.
- Passwords.
- Credentials.
- API keys.
- Sensitive local paths.
- Database contents không cần công khai.

Kiểm tra trực quan screenshots được chọn làm bug evidence.

Không in giá trị secrets phát hiện được ra terminal output hoặc AI log.

Ghi nhận phương pháp verification và giới hạn của việc kiểm tra tự động.

Không tuyên bố public-safe tuyệt đối nếu chưa kiểm tra đầy đủ các thành phần dự kiến publish.

## 6. Final FR14 Execution

Sau khi hoàn thành các refinement cần thiết và public reporting profile:

- Kiểm tra TypeScript.
- Kiểm tra Playwright test discovery.
- Xác minh không trùng Test Case ID.
- Xác minh không có test.only.
- Chạy toàn bộ FR14 suite trên Chromium, Firefox và WebKit.
- Chạy tuần tự để tránh shared database conflicts.
- Kiểm tra database trước và sau mỗi browser.
- Xác minh cleanup.

Tạo ba HTML reports mới bằng public/submission profile.

Mỗi report phải hiển thị:

- Run by: 23120252.
- ISO timestamp thực tế.
- Feature ID.
- Browser.
- Test results.

Không ghi đè reports cũ.

Nếu kết quả khác lần chạy trước, phân tích nguyên nhân và sử dụng kết quả thực tế, không điều chỉnh để khớp số liệu cũ.

## 7. Final Defect Evidence

Cập nhật các bug report drafts dựa trên bằng chứng cuối cùng.

Phân biệt:

- Confirmed SUT defect.
- Potential discrepancy.
- Automation limitation.
- Unresolved oracle.

Không tạo nhiều bug reports cho cùng một root cause chỉ vì lỗi xuất hiện trên ba browsers.

Chuẩn bị screenshots an toàn để sử dụng khi tạo GitHub Issues sau này.

Chưa tạo GitHub Issues hoặc push remote.

## 8. Prepare Git Checkpoint 3

Kiểm tra Git status, HEAD, tracked/untracked files và root .gitignore.

Chuẩn bị danh sách stage chính xác cho:

- FR14 automation scripts.
- JSON datasets.
- Reporting infrastructure.
- Các helpers hoặc configuration cần thiết.
- Documentation.
- Bug evidence an toàn.
- AI audit artifacts phù hợp.

Chỉ đưa report artifacts vào danh sách nếu đã được kiểm tra và phù hợp với phương án công khai.

Không stage SUT, runtime, database, backup, node_modules, credentials hoặc raw authentication traces.

Proposed commit message:

`test(fr14): complete category suite and secure reporting profiles`

Không stage, commit hoặc push trong phiên này.

## 9. AI Logging

Sử dụng AI logging skill hiện có.

- Ghi đầy đủ prompt và output nguyên văn.
- Đăng ký artifacts thực tế.
- Đồng bộ Markdown và DOCX.
- Giữ trạng thái PENDING HUMAN REVIEW.
- Không tự gán human review verdict.
- Không sửa template gốc của giảng viên.

## 10. Completion Criteria

Đánh giá riêng:

- FR14 AUTOMATION ELIGIBILITY.
- FR14 EXECUTION.
- REPORTING INFRASTRUCTURE.
- EVIDENCE PRIVACY.
- GIT CHECKPOINT 3 READINESS.
- HUMAN REVIEW STATUS.

Không đánh giá toàn bộ FR14 chưa hoàn thành chỉ vì có test FAIL do SUT defect.

Nếu đã đủ ít nhất 12 cases có căn cứ và có ba reports thực tế, xác định FR14 đã hoàn thành về mặt triển khai kỹ thuật, nhưng vẫn ghi rõ các bước human review hoặc submission còn thiếu.

## 11. Final Report

Báo cáo:

1. Tổng số implemented và eligible cases.
2. Eligibility matrix của 13 cases.
3. Những refinement đã thực hiện và lý do.
4. Kết quả execution trên ba browsers.
5. Ba HTML report paths.
6. Reporting profiles và cách sử dụng.
7. Evidence privacy verification results.
8. Database cleanup results.
9. Confirmed defects và potential discrepancies.
10. Git Checkpoint 3 readiness.
11. Danh sách file thay đổi.
12. AI Audit artifact IDs.
13. Các quyết định còn cần sinh viên xác nhận.
14. Readiness to start FR09.

Không triển khai FR09 hoặc FR03 trong phiên này.

Không mở thêm vòng refinement cho các hạn chế nhỏ không ảnh hưởng đến eligibility, execution hoặc privacy.

Thực hiện trực tiếp trên filesystem và runtime hiện có.

Dừng lại sau khi hoàn thành để sinh viên review checkpoint.

- **AI output (verbatim final response):**

**FR14 automation eligibility: PARTIAL · Execution: PASS · Reporting: PARTIAL · Evidence privacy: PARTIAL.** Có **13 case đã triển khai**, nhưng đánh giá thận trọng hiện xác định **9 ELIGIBLE và 4 CONDITIONAL**; chưa đủ căn cứ khẳng định 12 case đủ điều kiện.

| Eligibility | Test Case IDs | Lý do chính |
|---|---|---|
| ELIGIBLE | 001, 003–005, 009, 014–016, 041 | Có luồng và assertions theo objective; vẫn cần human review |
| CONDITIONAL | 043, 044, 046, 047 | Lần lượt còn giới hạn locator lỗi, oracle heading, heuristic màu và phạm vi tab order |

Matrix đầy đủ theo requirement, data, fixture, assertion và evidence nằm trong [FR14_eligibility_privacy.md]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/FR14_eligibility_privacy.md). C-TC-014 đã được sửa để dùng **đúng chuỗi gốc**, cleanup theo ID. C-TC-044 vẫn là potential discrepancy; FAIL không tự động làm case không hợp lệ.

Ba lượt chạy thật, tuần tự, mỗi browser **10 PASS / 3 FAIL / 0 skipped** — tổng 39 executions. Các case fail là C-TC-009, 043 và 044. Empty category được tạo trái FR-14; hai kết luận về vùng lỗi và heading vẫn có giới hạn locator/oracle. SQLite sau mỗi browser trở về ba dòng gốc.

Các report ứng viên với Student ID, ISO timestamp, feature và browser đã hiển thị khi mở: [Chromium]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/reports/html/public/full/C-FR14/chromium/2026-12-04T12-43-22-448Z-nn0H6Z/index.html), [Firefox]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/reports/html/public/full/C-FR14/firefox/2026-12-04T12-43-51-724Z-W0BcKE/index.html), [WebKit]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/reports/html/public/full/C-FR14/webkit/2026-12-04T12-44-26-315Z-QAaylL/index.html). Đây là full-suite runs thực tế, nhưng **chưa chốt làm bộ nộp cuối** khi eligibility còn thiếu.

Đã tạo hai profile: `local` giữ trace/video khi lỗi; `public` tắt trace/video và giữ screenshot lỗi. Khi kiểm tra, report public đầu tiên vẫn lộ credential seed trong dữ liệu HTML nhúng qua bước nhập form. Mình đã sửa cách nhập và chạy lại; scan có giới hạn trên HTML/JSON nhúng và error context của ba report mới không tìm thấy các mẫu mật khẩu seed, JWT, API key hoặc đường dẫn máy đã kiểm tra. Chín screenshot mới đã được xem trực tiếp. Đây **không phải bảo đảm an toàn tuyệt đối**; AI prompt log còn đường dẫn máy cần review hoặc tạo bản public đã che. Report cũ được giữ local và không nên công khai.

Checkpoint 3 và danh sách file dự kiến được ghi trong tài liệu trên; chưa stage, commit hay push. AI Audit đã đồng bộ **ART015 — PENDING HUMAN REVIEW**. Cần sinh viên xác nhận bốn case conditional, rà soát evidence/log trước công khai và quyết định cách đạt đủ 12 ELIGIBLE; vì vậy FR14 chưa thể tuyên bố hoàn tất kỹ thuật hoặc sẵn sàng chuyển sang FR09.

- **Affected paths:** playwright.config.ts, automation/run-report.cjs, automation/tests/C-FR14.spec.ts, supporting/FR14_eligibility_privacy.md, bugs/FR14-empty-category-draft.md, bugs/FR14-heading-draft.md, reports/html/public/, ai/AI_Audit_Report.md, ai/AI-02_AI_Audit_Report_Working.docx, ai/prompt_log.md.
- **Human review:** PENDING HUMAN REVIEW.

## Interaction HW04-I018

- **Tool/model:** OpenAI Codex GPT-6
- **Date/time:** 2026-12-05 12:06:25 +07:00, Asia/Saigon
- **User prompt (verbatim):**

# TASK: Close FR14 – Resolve Eligibility & Prepare Final Checkpoint

## 1. Context

Tiếp tục HW04 – Automation Testing từ ART015.

Project:

`[REDACTED_WORKSPACE_PATH]\HW4\23120252_HW04_AI_Automation_000`

Git root:

`[REDACTED_WORKSPACE_PATH]\HW4`

Current HEAD:

`6ae9db99fee5e2391acad99d2d848103672c8643`

SUT và isolated runtime đã hoạt động ổn định.

Playwright, TypeScript, Chromium, Firefox, WebKit và hai reporting profiles local/public đã được thiết lập.

FR14 hiện có:

- 13 implemented test cases.
- 9 ELIGIBLE.
- 4 CONDITIONAL.
- 39 executions.
- 30 PASS.
- 9 FAIL.
- 0 skipped.

Bốn cases CONDITIONAL:

- C-TC-043: Validation message locator.
- C-TC-044: Heading oracle.
- C-TC-046: Color heuristic.
- C-TC-047: Tab order coverage.

Mục tiêu của phiên này là giải quyết các vấn đề còn lại và kết thúc FR14 về mặt triển khai kỹ thuật.

Không tiếp tục các vòng review chung chung mà không đưa ra phương án xử lý cụ thể.

## 2. Review Existing Evidence

Đọc trực tiếp:

- `supporting/HW02_C_test_basis.md`
- `supporting/automation_feasibility.csv`
- `supporting/FR14_eligibility_privacy.md`
- `supporting/FR14_pilot_review.md`
- `automation/tests/C-FR14.spec.ts`
- JSON dataset FR14.
- SRS liên quan.
- Các reports và defect evidence hiện có.

Không thực hiện lại toàn bộ Phase 1, Phase 2 hoặc Phase 3.

Không review lại chín ELIGIBLE cases nếu không có phát hiện mới ảnh hưởng đến tính đúng đắn của chúng.

## 3. Resolve the Four Conditional Cases

Đối với từng case CONDITIONAL, phải đưa ra một trong ba quyết định:

- RESOLVE: Hoàn thiện script để đủ điều kiện.
- REPLACE: Thay bằng một test case khác có oracle rõ ràng hơn.
- EXCLUDE FROM REQUIRED COUNT: Giữ lại dưới dạng supplementary test nhưng không tính vào 12 cases bắt buộc.

Không duy trì trạng thái CONDITIONAL vô thời hạn nếu có phương án kỹ thuật phù hợp.

### 3.1. C-TC-043 — Validation

Đọc chính xác test objective và expected results.

Kiểm tra khả năng xác minh:

- Required field indication.
- Empty-input validation.
- Error message location.
- UI state.
- Persistent data state.

Nếu không có locator đáng tin cậy cho một expected result, xác định liệu có phương án kiểm tra khác vẫn bảo toàn test objective hay không.

Nếu không thể xác minh đầy đủ, giữ case dưới dạng supplementary hoặc thay bằng reserve case.

Không xóa assertion hợp lệ chỉ để chuyển case sang ELIGIBLE.

### 3.2. C-TC-044 — Heading

Oracle hiện còn tranh luận về page semantics trong SPA.

Không tiếp tục dành nhiều thời gian để giải quyết sự mơ hồ này.

Giữ case và evidence hiện có dưới dạng supplementary test hoặc potential discrepancy nếu chưa có đủ căn cứ.

Không tính case này vào 12 ELIGIBLE cases nếu chưa giải quyết được oracle.

Ưu tiên chọn reserve case rõ ràng hơn.

### 3.3. C-TC-046 — Color

Đối chiếu yêu cầu màu sắc chính xác với SRS và HW02.

Nếu specification chỉ yêu cầu sự phân biệt trực quan, thiết kế assertion phù hợp với yêu cầu đó.

Nếu specification yêu cầu một đặc điểm màu sắc cụ thể, kiểm tra đúng đặc điểm đó.

Không sử dụng heuristic tùy ý mà không có căn cứ.

Nếu không thể xây dựng oracle đáng tin cậy, thay bằng reserve case.

### 3.4. C-TC-047 — Keyboard Tab Order

Đọc test case gốc và xác định chính xác phạm vi tab order.

Nếu khả thi:

- Sử dụng thao tác keyboard thực tế.
- Xác minh focus order bằng assertions phù hợp.
- Kiểm tra đầy đủ các interactive elements thuộc phạm vi yêu cầu.
- Không chỉ kiểm tra một phần tử được focus.

Nếu hoàn thiện được objective, chuyển sang ELIGIBLE về mặt kỹ thuật.

Nếu không, lựa chọn reserve case.

## 4. Select Replacement Cases if Necessary

Mục tiêu bắt buộc: ít nhất 12 test cases FR14 có căn cứ kỹ thuật đầy đủ.

Hiện có chín ELIGIBLE cases. Cần bổ sung ít nhất ba cases đủ điều kiện bằng cách:

- Hoàn thiện các CONDITIONAL cases hiện có.
- Hoặc triển khai replacement cases phù hợp.

Khảo sát các test cases FR14 còn lại trong 48 test cases kế thừa từ HW02.

Ưu tiên:

- Functional requirements rõ ràng.
- Positive, negative và boundary cases.
- Expected results khách quan.
- UI flows có thể thực thi.
- Test data có thể kiểm soát.
- Fixtures đơn giản.
- Cleanup an toàn.
- Assertions có thể xác minh đáng tin cậy.

Không ưu tiên các cases chỉ vì chúng dễ PASS.

Không lựa chọn API-only tests để thay thế yêu cầu web frontend automation.

Không ép triển khai C-TC-002 nếu fixture empty-state vẫn có nguy cơ ảnh hưởng dữ liệu.

Nếu thực sự không đủ test cases phù hợp từ HW02, đề xuất và triển khai test cases bổ sung dựa trên SRS của FR14.

Các cases bổ sung phải:

- Có ID riêng.
- Có requirement reference.
- Có objective khác biệt.
- Có expected results rõ ràng.
- Được đánh dấu là NEW HW04 TEST CASE, không giả mạo nguồn gốc HW02.
- Chờ sinh viên review trước khi chốt eligibility cuối cùng.

Không tạo test cases trùng lặp hoặc chia một test thành nhiều test giả tạo để đủ số lượng.

## 5. Implementation

Thực hiện các chỉnh sửa hoặc bổ sung scripts thực sự cần thiết.

Kế thừa kiến trúc hiện có:

- Playwright Test.
- TypeScript.
- External JSON test data.
- Runtime-verified locators.
- Test isolation.
- Safe cleanup.
- Independent assertions.
- Reporting profiles.

Giữ nguyên chín ELIGIBLE cases, trừ khi phát hiện regression thực tế.

Không sửa source code hoặc business logic của SUT.

Không thay đổi expected results để phù hợp với implementation lỗi.

Không overengineering.

## 6. Final Eligibility Matrix

Cập nhật:

`supporting/FR14_eligibility_privacy.md`

Đối với mỗi case, xác định:

- Test Case ID.
- Source: HW02 hoặc NEW HW04.
- Requirement reference.
- Test objective.
- External data coverage.
- UI execution coverage.
- Assertion completeness.
- Fixture validity.
- Execution evidence.
- Eligibility.
- Human review status.

Tách rõ:

1. Technical eligibility.
2. Execution PASS/FAIL.
3. Human approval.

Không đánh đồng test FAIL với automation không hợp lệ.

Không tự đánh dấu sinh viên đã approve.

Nếu một case không đủ điều kiện, ghi rõ lý do và không tính vào 12 cases bắt buộc.

## 7. Final FR14 Execution

Sau khi có ít nhất 12 technically eligible cases hoặc đã triển khai tất cả phương án khả thi có căn cứ:

- Chạy TypeScript check.
- Kiểm tra test discovery.
- Kiểm tra Test Case IDs.
- Kiểm tra test.only và test.skip.
- Chạy toàn bộ FR14 suite bằng public reporting profile.

Thực thi tuần tự:

1. Chromium.
2. Firefox.
3. WebKit.

Kiểm tra database state trước và sau mỗi run.

Xác minh cleanup.

Giữ lại các supplementary tests nếu chúng có giá trị, nhưng báo cáo riêng số lượng eligible và supplementary.

Không yêu cầu tất cả test phải PASS.

Tạo ba HTML reports thực tế, hiển thị:

- Run by: 23120252.
- ISO timestamp.
- Feature ID.
- Browser.
- Test results.

Không ghi đè reports cũ.

Nếu không đạt đủ 12 technically eligible cases, không tuyên bố các reports là bộ nộp cuối.

## 8. Privacy Verification

Sử dụng public reporting profile đã được triển khai trong ART015.

Không thiết kế lại reporting infrastructure nếu không phát hiện lỗi mới.

Kiểm tra:

- HTML report.
- Embedded report data.
- Error context.
- Screenshots.
- Attachments.
- Credential patterns.
- Authentication tokens.
- Cookies.
- API keys.
- Sensitive local paths.

Giữ trace và video nhạy cảm trong local debug profile.

Không đưa credentials vào terminal output hoặc AI log.

Kiểm tra trực quan các screenshot được lựa chọn làm bug evidence.

Đối với AI Audit và prompt logs:

- Bảo toàn bản gốc đầy đủ trong môi trường local.
- Xác định những nội dung cần che trước khi công khai.
- Không ghi đè lịch sử prompt nguyên văn.
- Nếu cần, chuẩn bị bản public đã redact và ghi rõ phạm vi chỉnh sửa.

Không thay đổi execution results, timestamp hoặc nội dung chuyên môn để làm đẹp báo cáo.

Không tuyên bố an toàn tuyệt đối chỉ dựa trên automated scan.

## 9. Close FR14 Documentation

Hoàn thiện các tài liệu FR14 hiện có.

Ghi rõ:

- Final eligible cases.
- Supplementary cases.
- Replacement cases.
- Cases không automate được và lý do.
- Requirement traceability.
- Assertion patterns.
- Test data strategy.
- Fixtures và cleanup.
- Kết quả cross-browser.
- SUT defects.
- Potential discrepancies.
- AI-generated code limitations.
- Những refinements đã thực hiện.
- Những nội dung cần sinh viên human review.

Cập nhật bug report drafts dựa trên evidence thực tế.

Không xác nhận C-TC-044 thành defect khi oracle vẫn chưa rõ.

Không tạo GitHub Issues trong phiên này.

## 10. Prepare Git Checkpoint 3

Kiểm tra HEAD, working tree, staged và untracked files.

Chuẩn bị danh sách file chính xác thuộc checkpoint hoàn thành FR14.

Bao gồm các thay đổi phù hợp trong:

- Automation test scripts.
- External JSON datasets.
- Reporting configuration.
- Reporting runner.
- Supporting documentation.
- Bug report drafts.
- AI Audit files đã được kiểm tra.

Không đưa vào checkpoint:

- Raw authentication traces.
- SUT source repository.
- Runtime.
- Database backups.
- Credentials.
- node_modules.
- Temporary files.
- Reports chưa được kiểm tra privacy.

Không sử dụng git add .

Proposed commit message:

`test(fr14): finalize category automation coverage and submission reports`

Không stage, commit hoặc push khi chưa được sinh viên xác nhận.

## 11. AI Logging

Sử dụng bộ AI logging skill hiện có.

- Ghi prompt nguyên văn.
- Ghi output thực tế.
- Đăng ký artifacts.
- Đồng bộ Markdown và DOCX Audit.
- Giữ PENDING HUMAN REVIEW.
- Không tự gán verdict.
- Không sửa template gốc của giảng viên.

## 12. Completion Criteria

Mục tiêu cuối phiên:

- Ít nhất 12 technically eligible FR14 test cases.
- Mỗi eligible case có external JSON data và assertions phù hợp.
- Ba full-suite HTML reports thực tế.
- Metadata đúng yêu cầu HW04.
- Database cleanup đã kiểm chứng.
- Evidence công khai được rà soát.
- Git Checkpoint 3 sẵn sàng.
- Human review package đầy đủ.

Không yêu cầu 100% test PASS.

Không yêu cầu giải quyết mọi limitation nhỏ ngoài phạm vi bài tập.

Nếu một conditional case không thể hoàn thiện, ưu tiên phương án replacement thay vì tiếp tục phân tích case đó qua nhiều phiên.

## 13. Final Report

Báo cáo:

1. FR14 TECHNICAL STATUS: PASS / PARTIAL / FAIL.
2. Tổng số implemented cases.
3. Tổng số technically eligible cases.
4. Eligible Test Case IDs.
5. Supplementary và excluded cases.
6. Quyết định đối với bốn CONDITIONAL cases ban đầu.
7. Replacement cases và rationale.
8. Kết quả execution theo từng browser.
9. Ba HTML report paths.
10. Privacy verification results và limitations.
11. Database cleanup.
12. Confirmed defects và potential discrepancies.
13. Files created or modified.
14. AI Audit artifact IDs.
15. Git Checkpoint 3 readiness.
16. Những nội dung còn cần sinh viên review.
17. Readiness to start FR09.

Không triển khai FR09 hoặc FR03 trong phiên này.

Ưu tiên hoàn thành các công việc kỹ thuật cụ thể, không chỉ lập thêm kế hoạch.

Dừng lại sau khi hoàn thành FR14 và chuẩn bị Git Checkpoint 3.

- **AI output (verbatim final response):**

**FR14 TECHNICAL STATUS: PASS với 12 case đủ điều kiện kỹ thuật theo đánh giá AI; tất cả vẫn chờ sinh viên review.** Có 16 case đã triển khai; ba case mới có ID riêng và chưa được sinh viên chốt.

12 case được đề xuất tính: **C-TC-001, 003–005, 009, 014–016, 041, 047 và C-HW04-001–002**. Hai ID mới lần lượt kiểm tra tạo tên một ký tự và xóa một category không tham chiếu qua UI; chúng là **NEW HW04**, không giả làm case HW02. C-TC-047 đã được sửa để dùng Tab tới input, nút thêm và từng nút xóa.

Bốn case bổ sung không tính vào 12: **C-TC-043** còn giới hạn locator lỗi; **044** còn mơ hồ oracle heading; **046** có heuristic màu chưa đủ tin cậy; **C-HW04-003** là case mới kiểm tra session không hợp lệ, chờ review thêm. C-TC-002 chưa automate vì chưa có fixture rỗng an toàn. Chi tiết từng case và quyết định nằm trong [eligibility matrix]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/FR14_eligibility_privacy.md).

Ba browser chạy tuần tự, mỗi browser **12 PASS / 4 FAIL / 0 skipped** — tổng **48 executions, 36 PASS, 12 FAIL**. Các case fail là 009, 043, 044 và C-HW04-003. Case cuối ghi nhận menu admin hiển thị thoáng qua với session giả trước khi trở về login; đây là discrepancy UI cần review, **không chứng minh API bypass**. Empty category là sai lệch FR-14 đã quan sát; heading vẫn là potential discrepancy.

Report thực tế, đã kiểm tra metadata:

- [Chromium]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/reports/html/public/full/C-FR14/chromium/2026-12-05T05-02-33-968Z-LtPMBM/index.html)
- [Firefox]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/reports/html/public/full/C-FR14/firefox/2026-12-05T05-03-03-546Z-BaVxKO/index.html)
- [WebKit]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/reports/html/public/full/C-FR14/webkit/2026-12-05T05-03-39-371Z-8yXhja/index.html)

SQLite của runtime thử nghiệm mới có cùng ba category trước và sau từng lượt, integrity check đạt. Runtime trước đó và database gốc không bị reset. Do service cũ không chạy và backend tự reset database khi khởi động, mình đã dùng một bản runtime cô lập mới; các file source chính được đối chiếu hash với SUT.

Report profile public không thu trace/video. Scan giới hạn trên HTML, dữ liệu nhúng và error context không tìm thấy các mẫu credential đã kiểm tra; 12 screenshot lỗi đã được xem trực tiếp. Đây không bảo đảm an toàn tuyệt đối. Bản log gốc được giữ nguyên; có bản sao đã che đường dẫn cục bộ trong submission/public cần bạn kiểm tra trước khi công khai.

Đã cập nhật script, JSON, [matrix và tài liệu review]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/FR14_eligibility_privacy.md), các bug draft và AI Audit **ART016 — PENDING HUMAN REVIEW**. Checkpoint 3 đã có danh sách file và message đề xuất trong tài liệu, nhưng chưa stage, commit hay push.

FR14 đã đạt mục tiêu kỹ thuật theo đánh giá trên; trước khi chuyển FR09, bạn cần review hai case HW04 mới dùng trong 12, evidence privacy, C-TC-044 và discrepancy session. Không có human approval nào được tự gán.

- **Affected paths:** automation/tests/C-FR14.spec.ts, test-data/C-FR14_pilot.json, supporting/FR14_eligibility_privacy.md, bugs/FR14-empty-category-draft.md, bugs/FR14-heading-draft.md, bugs/FR14-invalid-session-draft.md, submission/public/prompt_log_redacted.md, reports/html/public/full/C-FR14/, ai/AI_Audit_Report.md, ai/AI-02_AI_Audit_Report_Working.docx, ai/prompt_log.md; separate isolated runtime.
- **Human review:** PENDING HUMAN REVIEW.




## HW04-I019

- **Tool/model:** OpenAI Codex GPT-6
- **Time:** 2026-12-05 12:21:27 +07:00
- **User prompt (verbatim):**

# TASK: Git Checkpoint 3 & FR09 Batch 1 – Coupon Automation

## 1. Context

Tiếp tục HW04 – Automation Testing từ ART016.

Project:

`[REDACTED_WORKSPACE_PATH]\HW4\23120252_HW04_AI_Automation_000`

Git root:

`[REDACTED_WORKSPACE_PATH]\HW4`

Current HEAD:

`6ae9db99fee5e2391acad99d2d848103672c8643`

SUT repository:

`[REDACTED_WORKSPACE_PATH]\HW4\eshop-sut`

SUT commit:

`85af3ba875c88283615e22cb108f13e2fccaf0e9`

FR14 đã đạt mục tiêu triển khai kỹ thuật:

- 16 implemented test cases.
- 12 technically eligible cases theo đánh giá AI.
- 48 executions.
- 36 PASS.
- 12 FAIL.
- 0 skipped.
- Ba full-suite HTML reports thực tế.
- Hai reporting profiles local/public.
- Database cleanup đã được xác minh.

Human review vẫn đang pending.

Không mở lại quá trình refinement FR14. Chỉ sửa FR14 nếu phát hiện regression nghiêm trọng do thay đổi shared infrastructure trong quá trình triển khai FR09.

## 2. Git Checkpoint 3

Kiểm tra HEAD, branch, working tree, staged files và danh sách checkpoint đã được chuẩn bị trong ART016.

Sau khi sinh viên xác nhận checkpoint, thực hiện local commit:

`test(fr14): finalize category automation coverage and submission reports`

Yêu cầu:

- Stage đúng các file thuộc checkpoint FR14.
- Kiểm tra staged diff trước khi commit.
- Không sử dụng git add .
- Không commit SUT repository, runtime, database backups, node_modules, credentials hoặc raw authentication traces.
- Không đưa AI logs hoặc evidence chưa được kiểm tra privacy vào Git.
- Kiểm tra cả runtime cô lập mới được tạo trong phiên ART016 đã được ignore đúng cách hay chưa.
- Bảo toàn bản gốc của AI logs và execution evidence trong môi trường local.
- Xác minh commit SHA và các test-script files thực sự được thay đổi.

Không push remote.

Nếu chưa có sự xác nhận commit hoặc phát hiện staged content không an toàn, giữ checkpoint ở trạng thái prepared và vẫn tiếp tục công việc FR09 độc lập nếu có thể.

Git commit không đồng nghĩa với human approval của AI artifacts.

## 3. AI Logging — Mandatory

Sử dụng bộ AI logging skill hiện có ngay từ đầu phiên.

- Ghi prompt nguyên văn.
- Ghi AI output thực tế.
- Ghi thời gian và artifact IDs.
- Đồng bộ Markdown và DOCX Audit.
- Giữ trạng thái PENDING HUMAN REVIEW.
- Không tự gán human review verdict.
- Không đưa credentials, tokens hoặc session data vào log.

## 4. Focus on FR09

Feature:

B-FR09 — Discount Coupons at Checkout.

HW02 có 41 test cases thuộc feature này, không tính chín kiểm tra tiền điều kiện.

Đọc trực tiếp:

- `supporting/HW02_B_test_basis.md`
- `supporting/automation_feasibility.csv`
- `supporting/automation_feasibility.md`
- `supporting/automation_design.md`
- `supporting/sut_exploration.md`
- FR09 JSON dataset hiện có.
- SRS liên quan đến coupon, cart và checkout.
- Source code SUT liên quan.
- Playwright configuration và reporting runner đã sử dụng cho FR14.

Không khảo sát lại toàn bộ 127 test cases.

Không triển khai FR03 trong phiên này.

## 5. Verify Existing Runtime

Xác định chính xác isolated runtime đã được sử dụng thành công trong ART016.

Không giả định runtime mới vẫn nằm tại đường dẫn cũ.

Kiểm tra:

- Backend.
- User frontend.
- Admin frontend.
- SQLite database.
- Seed users.
- Seed products.
- Seed coupons.
- Cart và checkout prerequisites.

Ưu tiên tái sử dụng runtime hiện có.

Không tạo thêm bản runtime nếu không cần thiết.

Do backend reset database khi khởi động, phải xác minh đúng môi trường cô lập trước khi restart.

Không reset database gốc hoặc sửa source code SUT.

## 6. Step 1 — Explore Actual FR09 UI Flow

Sử dụng Playwright để xác minh luồng checkout thực tế:

1. Đăng nhập tài khoản kiểm thử.
2. Chọn sản phẩm.
3. Thêm sản phẩm vào cart.
4. Điều chỉnh số lượng nếu cần.
5. Mở checkout.
6. Nhập coupon.
7. Áp dụng coupon.
8. Quan sát discount, subtotal và final total.
9. Kiểm tra success hoặc error messages.
10. Dọn dẹp dữ liệu thử.

Xác minh trực tiếp các locator cần thiết:

- Product elements.
- Add-to-cart buttons.
- Cart quantity controls.
- Checkout navigation.
- Coupon input.
- Apply coupon button.
- Remove coupon control nếu tồn tại.
- Discount amount.
- Order subtotal.
- Final total.
- Validation messages.

Không suy đoán locator từ tên component nếu có thể xác minh DOM runtime.

Chỉ khảo sát những luồng cần thiết cho sáu test cases đầu tiên.

## 7. Step 2 — Resolve FR09 Test Oracles

Các phát hiện trước đó:

- Coupon SAVE10 bị từ chối tại tổng 300.000 VND.
- Discount calculation tại tổng 300.001 VND có dấu hiệu không đúng SRS.
- Source code có điều kiện `>` thay vì `>=`.

Hãy đối chiếu trực tiếp với:

- SRS.
- Expected results trong HW02.
- Business rules.
- Coupon configuration.
- Runtime behavior.

Đặc biệt xem xét B-TC-014 và những case liên quan đến discount calculation.

Không mặc định mọi quan sát API trước đó là một confirmed UI defect.

Xác định:

- Điều kiện hợp lệ của coupon.
- Minimum order value.
- Discount type.
- Discount rate hoặc fixed amount.
- Maximum discount nếu được quy định.
- Rounding rule nếu được quy định.
- Expected final total.
- Hành vi khi coupon không hợp lệ.

Tính expected results độc lập từ specification.

Không sử dụng cùng công thức đang có trong SUT để tạo oracle.

Nếu SRS không quy định rounding hoặc một business rule cụ thể, ghi rõ uncertainty thay vì tự đặt expected result.

## 8. Step 3 — Select Six FR09 Cases

Lựa chọn sáu test cases đầu tiên từ 41 case HW02.

Ưu tiên các nhóm:

- Valid coupon.
- Invalid coupon.
- Minimum order boundary.
- Percentage discount calculation.
- Coupon validation hoặc eligibility.
- Một negative hoặc edge case có objective rõ ràng.

Đặc biệt ưu tiên các boundary cases quanh ngưỡng minimum order value nếu test data có thể chuẩn bị an toàn.

Không bắt buộc sử dụng đúng sáu nhóm trên nếu test basis cho thấy cách lựa chọn khác hợp lý hơn.

Không tự suy đoán Test Case ID.

Đối với mỗi selected case, xác định:

- Original Test Case ID.
- Requirement reference.
- Test objective.
- Preconditions.
- Concrete test data.
- Expected results.
- UI flow.
- Locator.
- Assertion mapping.
- Setup.
- Cleanup.
- Technical eligibility.

Không lựa chọn test cases chỉ vì chúng dễ PASS.

Không tính API-only tests vào yêu cầu web frontend automation.

## 9. Step 4 — Test Data & Fixtures

Hoàn thiện external JSON dataset FR09 hiện có.

Test data cần bao gồm những thông tin phù hợp với từng case:

- Test Case ID.
- Product.
- Quantity.
- Cart subtotal.
- Coupon code.
- Expected applicability.
- Expected discount.
- Expected total.
- Expected validation behavior.
- Setup requirements.

Không hardcode các bộ test data trong test scripts.

Thiết kế fixture có khả năng:

- Chuẩn bị tài khoản kiểm thử.
- Chuẩn bị cart theo trạng thái yêu cầu.
- Chuẩn bị coupon test data nếu cần.
- Tạo các boundary values chính xác.
- Dọn dẹp cart và coupon state.
- Khôi phục trạng thái sau test thất bại.

Nếu các sản phẩm seed không cho phép tạo chính xác giá trị boundary cần thiết, có thể sử dụng fixture riêng trong runtime cô lập thông qua API hoặc database với căn cứ kỹ thuật và cơ chế cleanup rõ ràng.

Không sửa dữ liệu seed một cách tùy tiện.

Không mock kết quả nghiệp vụ hoặc bypass coupon validation.

Hành vi chính được kiểm thử phải đi qua web frontend.

Chỉ sử dụng API/database cho setup, cleanup hoặc supplementary verification phù hợp.

## 10. Step 5 — Implement FR09 Automation

Tạo test script FR09 theo cấu trúc automation hiện có.

Ví dụ:

`automation/tests/B-FR09.spec.ts`

Kế thừa kiến trúc Playwright đã dùng cho FR14.

Yêu cầu:

- TypeScript.
- Data-driven testing bằng JSON riêng biệt.
- Original Test Case ID trong tên test.
- Runtime-verified locators.
- Auto-retrying assertions.
- Independent test cases.
- Safe setup và cleanup.
- Không phụ thuộc thứ tự thực thi.
- Không sử dụng fixed sleep tùy tiện.
- Không tạo framework hoặc reporting runner riêng trùng chức năng.

Sử dụng các assertion patterns phù hợp như:

- Visibility.
- Text.
- Value.
- Numeric comparison.
- State.
- Count.

Mỗi assertion phải liên kết với expected result cụ thể.

Đối với discount calculation, phải xác minh giá trị tiền thực tế thay vì chỉ kiểm tra có thông báo áp dụng coupon thành công.

Chỉ tạo thêm Page Objects, fixtures hoặc helpers khi thực sự cần thiết.

## 11. Step 6 — Execution and Debugging

Chạy sáu FR09 cases trên Chromium trước.

Kiểm tra:

- TypeScript compilation.
- Test discovery.
- Không có ID trùng.
- Không có test.only.
- Không có test.skip không được giải thích.
- Assertions thực sự được thực thi.
- Fixture và cleanup.
- Test isolation.

Nếu framework và fixture hoạt động, chạy tiếp Firefox và WebKit tuần tự.

Đối với mỗi FAIL, phân loại:

- SUT defect.
- Automation defect.
- Test data issue.
- Environment issue.
- Unresolved oracle.

Sửa automation defects có căn cứ trong cùng phiên nếu có thể.

Không sửa SUT, expected results hoặc nới lỏng assertions để đạt PASS.

Nếu một test case không khả thi, lựa chọn case thay thế có căn cứ thay vì dành nhiều vòng refinement cho một case duy nhất.

Mục tiêu là sáu cases triển khai có chất lượng, không phải sáu cases chỉ được Playwright nhận diện.

## 12. Step 7 — Extend Reporting Runner

Cập nhật reporting runner hiện có để hỗ trợ FR09.

Không tạo reporting infrastructure mới.

Giữ nguyên khả năng chạy FR14.

Hỗ trợ:

- Feature selection.
- Browser selection.
- Local debug profile.
- Public submission profile.
- Unique report directory.
- Student ID.
- ISO timestamp.
- Feature ID.
- Browser.

Tạo HTML reports thực tế cho FR09 Batch 1.

Sử dụng public profile để kiểm tra khả năng tạo report không chứa thông tin xác thực không cần thiết.

Kiểm tra:

- Embedded HTML data.
- Error context.
- Screenshots.
- Credentials.
- Authentication tokens.
- Cookies.
- Sensitive local paths.

Không công khai raw traces hoặc logs chứa dữ liệu nhạy cảm.

Các reports sáu cases này là intermediate reports, chưa tính vào chín final feature-browser reports bắt buộc.

## 13. Step 8 — Defect Evidence

Nếu phát hiện sai lệch thực tế, chuẩn bị bug report drafts.

Đặc biệt chú ý:

- Coupon bị từ chối tại đúng minimum order boundary.
- Discount amount không đúng.
- Final total không đúng.
- Invalid coupon được áp dụng.
- Coupon state không được xử lý đúng sau thay đổi cart.

Mỗi bug draft phải có:

- Requirement reference.
- Test Case ID.
- Reproduction steps.
- Test data.
- Expected result.
- Actual result.
- Browser và environment.
- Screenshot hoặc execution evidence thực tế.
- Severity và priority đề xuất.
- Remaining uncertainty nếu có.

Không tạo nhiều bug reports cho cùng một root cause chỉ vì lỗi xuất hiện trên nhiều browsers.

Không tạo GitHub Issues trong phiên này.

## 14. Step 9 — Documentation & Human Review

Tạo hoặc cập nhật tài liệu FR09 phù hợp, ví dụ:

`supporting/FR09_automation_review.md`

Ghi rõ:

- Sáu selected cases.
- Requirement traceability.
- Data-driven strategy.
- Concrete test data.
- Assertion mapping.
- Fixture và cleanup.
- Execution results.
- Technical eligibility.
- Các lỗi AI-generated code được phát hiện.
- Code trước và sau khi chỉnh sửa nếu có.
- Lý do AI mắc lỗi hoặc bỏ sót.
- Những nội dung cần sinh viên review.

Không tạo quá nhiều tài liệu phụ trùng lặp.

Phân biệt AI self-review với Human Review.

Không tự viết nhận xét dưới danh nghĩa sinh viên.

## 15. Prepare Git Checkpoint 4

Sau khi hoàn thành FR09 Batch 1:

- Kiểm tra Git diff.
- Liệt kê tracked và untracked files.
- Xác định chính xác các file thuộc batch.
- Kiểm tra dữ liệu nhạy cảm.
- Chuẩn bị danh sách stage.

Proposed commit message:

`test(fr09): add data-driven coupon validation and boundary tests`

Không tạo commit thứ tư trước khi sinh viên review và xác nhận.

Không push remote.

## 16. Scope

Không:

- Mở lại quá trình refinement FR14.
- Khảo sát lại toàn bộ HW02.
- Sửa source code SUT.
- Thay đổi SUT commit.
- Reset database gốc.
- Cài lại Playwright.
- Thiết kế lại reporting infrastructure.
- Triển khai FR03.
- Triển khai toàn bộ 41 FR09 cases.
- Tạo kết quả kiểm thử giả.
- Tự approve AI artifacts.
- Tự chấm điểm.

Nếu một công việc gặp blocker, tiếp tục những công việc độc lập còn lại.

## 17. Final Report

Báo cáo:

1. GIT CHECKPOINT 3: STATUS và commit SHA nếu đã được phép commit.
2. FR09 BATCH 1 STATUS: PASS / PARTIAL / FAIL.
3. Sáu implemented Test Case IDs.
4. Technical eligibility của từng case.
5. Test data và assertion mapping.
6. Execution results theo từng browser.
7. Số lượng passed, failed và skipped.
8. Confirmed defects và potential discrepancies.
9. Database/cart cleanup verification.
10. HTML report paths và metadata verification.
11. Evidence privacy status.
12. Files created or modified.
13. AI Audit artifact IDs.
14. Git Checkpoint 4 readiness.
15. Các nội dung thực sự cần sinh viên review.
16. Đề xuất sáu cases tiếp theo để hoàn thành FR09.

Mục tiêu phiên này:

- Hoàn tất Git Checkpoint 3 nếu được sinh viên xác nhận.
- Triển khai sáu FR09 automation cases có căn cứ kỹ thuật.
- Tái sử dụng framework và reporting đã hoàn thiện từ FR14.
- Có execution evidence thực tế.
- Sẵn sàng mở rộng FR09 lên ít nhất 12 cases.

Không yêu cầu tất cả test cases phải PASS nếu SUT có defect.

Thực hiện trực tiếp trên filesystem.

Dừng lại sau khi hoàn thành FR09 Batch 1.

- **AI final response (verbatim):**

**FR09 Batch 1: PARTIAL.** Đã triển khai sáu case UI theo dữ liệu HW02, chạy tuần tự trên Chromium, Firefox và WebKit. Mỗi browser có **4 PASS, 2 FAIL, 0 SKIP**; tổng cộng 12 PASS và 6 FAIL. `npx tsc --noEmit` đạt.

| Case | Dữ liệu và assertion chính | Chromium / Firefox / WebKit |
|---|---|---|
| B-TC-001 | SAVE10, 400.000 → giảm 40.000, còn 360.000 | FAIL / FAIL / FAIL |
| B-TC-002 | BIGBUY, 600.000 → giảm 50.000, còn 550.000 | PASS / PASS / PASS |
| B-TC-003 | NOTEXIST, 400.000 → từ chối, tổng không đổi | PASS / PASS / PASS |
| B-TC-009 | EXPIRED, 400.000 → từ chối, tổng không đổi | PASS / PASS / PASS |
| B-TC-013 | SAVE10, 299.999 → từ chối | PASS / PASS / PASS |
| B-TC-014 | SAVE10, 300.000 → giảm 30.000, còn 270.000 | FAIL / FAIL / FAIL |

Sáu case là **ứng viên technically eligible**, chờ sinh viên review; các case negative hiện chứng minh bị từ chối và tổng không đổi, chưa khẳng định thông báo nêu đúng nguyên nhân. Hai defect quan sát qua UI: B-TC-001 hiển thị giảm **−3.600.000** và thành tiền **4.000.000**; B-TC-014 từ chối tại đúng ngưỡng. Có hai bản draft [tính phần trăm]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/bugs/FR09-percentage-calculation-draft.md) và [ngưỡng tối thiểu]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/bugs/FR09-minimum-boundary-draft.md); chưa tạo GitHub Issue.

Fixture tạo sản phẩm riêng để đạt các giá trị biên, xóa theo ID và marker, so sánh danh sách sản phẩm trước/sau từng test. SQLite cô lập sau chạy có 5 sản phẩm seed, 0 fixture FR09, 0 coupon usage, 0 order và integrity `ok`. Không có snapshot đầy đủ mọi bảng trước/sau, nên đây không phải xác minh toàn bộ database. Giỏ hàng ở bộ nhớ browser; test không đặt hàng. Hai lần click thêm hàng là workaround cho hành vi hiện tại của SUT.

Report thực tế, có Student ID và ISO timestamp: [Chromium]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/reports/html/public/pilot/B-FR09/chromium/2026-12-05T05-18-22-676Z-nK1fj8/index.html), [Firefox]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/reports/html/public/pilot/B-FR09/firefox/2026-12-05T05-18-46-982Z-gWeaXP/index.html), [WebKit]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/reports/html/public/pilot/B-FR09/webkit/2026-12-05T05-19-16-629Z-WxpKVP/index.html). **Chưa an toàn để công khai:** scan không thấy credential seed hoặc JWT theo mẫu đã kiểm tra, nhưng dữ liệu nhúng mỗi report còn đường dẫn máy; mới xem trực tiếp hai screenshot Chromium. Đây là report trung gian, chưa tính vào chín report cuối.

Các thay đổi chính: [test script]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/automation/tests/B-FR09.spec.ts), [dataset]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/test-data/B-FR09_batch1.json), [runner]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/automation/run-report.cjs), [review và traceability]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/FR09_automation_review.md), hai bug draft và các tài liệu AI audit/log. AI Audit **ART017 / HW04-I019 — PENDING HUMAN REVIEW**; Markdown và DOCX đã đồng bộ.

**Git checkpoint 3:** HEAD vẫn là `6ae9db99fee5e2391acad99d2d848103672c8643`, branch `master`, index trống. Chưa có xác nhận commit nên chưa stage, commit hoặc push; runtime cô lập được ignore. **Checkpoint 4 chưa sẵn sàng commit:** runner chứa cả thay đổi FR14 chưa commit, còn report và AI logs cần review privacy. Sau khi xử lý các phần phụ thuộc và review, các file FR09 riêng có thể được stage từ Git root bằng:

```powershell
git add -- 23120252_HW04_AI_Automation_000/automation/tests/B-FR09.spec.ts 23120252_HW04_AI_Automation_000/test-data/B-FR09_batch1.json 23120252_HW04_AI_Automation_000/supporting/FR09_automation_review.md 23120252_HW04_AI_Automation_000/bugs/FR09-minimum-boundary-draft.md 23120252_HW04_AI_Automation_000/bugs/FR09-percentage-calculation-draft.md
```

Runner, audit và evidence phải được xem xét riêng trước khi bổ sung. Commit dự kiến: `test(fr09): add data-driven coupon validation and boundary tests`. Các case tiếp theo đề xuất: B-TC-004, 015, 022, 023, 024 và 030; cần xác minh fixture usage và không tự đặt quy tắc làm tròn. Bạn cần review eligibility, hai defect, privacy và checkpoint trước khi xác nhận commit.

- **Affected paths:** automation/tests/B-FR09.spec.ts, automation/run-report.cjs, test-data/B-FR09_batch1.json, supporting/FR09_automation_review.md, bugs/FR09-percentage-calculation-draft.md, bugs/FR09-minimum-boundary-draft.md, reports/html/public/pilot/B-FR09/, ai/AI_Audit_Report.md, ai/AI-02_AI_Audit_Report_Working.docx, ai/prompt_log.md.
- **Human review:** PENDING HUMAN REVIEW.


## HW04-I020

- **Tool/model:** OpenAI Codex GPT-6
- **Time:** 2026-12-05 12:32:39 +07:00
- **User prompt (verbatim):**

# TASK: Resolve Git Checkpoints 3–4 & Complete FR09 Automation Suite

## 1. Context

Tiếp tục HW04 – Automation Testing từ ART017 / HW04-I019.

Project:

`[REDACTED_WORKSPACE_PATH]\HW4\23120252_HW04_AI_Automation_000`

Git root:

`[REDACTED_WORKSPACE_PATH]\HW4`

Branch: master.

Current HEAD:

`6ae9db99fee5e2391acad99d2d848103672c8643`

SUT commit:

`85af3ba875c88283615e22cb108f13e2fccaf0e9`

### FR14 status

- 16 implemented cases.
- 12 technically eligible cases theo đánh giá AI.
- Ba full-suite HTML reports.
- Git Checkpoint 3 chưa commit.
- Human review pending.

### FR09 Batch 1 status

Đã triển khai:

- B-TC-001.
- B-TC-002.
- B-TC-003.
- B-TC-009.
- B-TC-013.
- B-TC-014.

Mỗi browser có 4 PASS, 2 FAIL, 0 SKIP.

Hai SUT defects được quan sát:

- Percentage discount calculation.
- Minimum order boundary.

Framework, runtime, reporting profiles và logging infrastructure đã được thiết lập.

Không thực hiện lại các giai đoạn trước.

Mục tiêu phiên này:

- Xử lý các Git checkpoints đang tồn đọng.
- Hoàn thành ít nhất 12 technically eligible FR09 cases.
- Tạo ba full-suite HTML reports FR09.
- Chuẩn bị chuyển sang FR03.

## 2. Git Checkpoint 3 and 4 Resolution

Sinh viên cho phép thực hiện tối đa hai local commits cho các checkpoint FR14 và FR09 Batch 1, với điều kiện staged content được kiểm tra và không chứa thông tin nhạy cảm.

Không push remote.

### 2.1. Inspect repository

Kiểm tra:

- Git root.
- Current branch và HEAD.
- Existing commits.
- Staged/unstaged changes.
- Untracked files.
- Root .gitignore.
- Các thay đổi tích lũy từ ART014 đến ART017.
- Các runtime cô lập và temporary directories.

Đặc biệt kiểm tra các file chứa thay đổi của cả hai features:

- Reporting runner.
- Playwright configuration.
- AI Audit Markdown.
- AI Audit DOCX.
- Prompt logs.
- Shared helpers.

### 2.2. Separate checkpoint scopes

Ưu tiên phân chia thành hai commits có ý nghĩa thực tế:

Checkpoint 3:

`test(fr14): finalize category automation coverage and submission reports`

Checkpoint 4:

`test(fr09): add data-driven coupon validation and boundary tests`

Checkpoint 3 phải có thay đổi test scripts FR14 thực tế.

Checkpoint 4 phải có thay đổi test scripts FR09 thực tế.

Đối với shared files chứa thay đổi của cả hai features:

- Kiểm tra diff theo từng hunk.
- Sử dụng selective staging khi có thể thực hiện an toàn.
- Hoặc đưa shared infrastructure vào commit phù hợp và giải thích phạm vi.
- Không xóa hoặc làm mất thay đổi hiện có.
- Không chỉnh sửa lịch sử Git để tạo timeline giả.
- Không tạo empty commit hoặc commit hình thức chỉ để tăng số lượng.

Nếu không thể tách một shared file hợp lý, giữ file đó cho checkpoint phù hợp sau này. Không để một shared file ngăn cản toàn bộ các thay đổi độc lập có thể commit an toàn.

### 2.3. Privacy before staging

Không commit:

- Raw authentication traces.
- Raw logs chứa secrets.
- Database backups.
- Runtime directories.
- SUT repository.
- Credentials.
- node_modules.
- Browser binaries.
- Reports chưa được kiểm tra.

AI audit/log bản gốc phải được bảo toàn local. Chỉ commit những bản phù hợp với repository công khai sau khi kiểm tra.

Không sử dụng git add .

Kiểm tra staged diff và staged file list trước từng commit.

Xác minh commit SHA, commit message và danh sách test-script files sau mỗi commit.

Nếu checkpoint không thể thực hiện an toàn, báo cáo blocker cụ thể và tiếp tục các công việc FR09 không phụ thuộc vào checkpoint.

Việc tạo Git commit không đồng nghĩa với human approval của AI artifacts.

## 3. Review Existing Six FR09 Cases

Đọc trực tiếp:

- `automation/tests/B-FR09.spec.ts`
- `test-data/B-FR09_batch1.json`
- `supporting/HW02_B_test_basis.md`
- `supporting/FR09_automation_review.md`
- `supporting/automation_feasibility.csv`
- SRS liên quan đến FR09.
- Coupon, cart và checkout source code.
- Execution evidence hiện có.

Chỉ review các vấn đề ảnh hưởng trực tiếp đến technical eligibility.

### 3.1. Negative cases

Đối với B-TC-003, B-TC-009 và B-TC-013:

- Xác định test objective gốc có yêu cầu thông báo nêu đúng nguyên nhân từ chối không.
- Nếu có, bổ sung assertion phù hợp với requirement.
- Nếu không, giữ assertion từ chối coupon và tổng tiền không thay đổi.
- Kiểm tra coupon state sau khi bị từ chối.
- Không áp đặt exact error message nếu specification không yêu cầu.
- Không sử dụng một thông báo lỗi chung để khẳng định mọi nguyên nhân validation đều đúng.

### 3.2. Add-to-cart workaround

Hiện tại test cần click thêm hàng hai lần do hành vi SUT.

Kiểm tra:

- Nguyên nhân click đầu tiên không tạo trạng thái mong muốn.
- Actual cart quantity.
- Product ID trong cart.
- Actual subtotal trước khi áp dụng coupon.
- Nguy cơ click hai lần làm tăng sai quantity.

Ưu tiên đồng bộ dựa trên actual UI state và xác minh cart preconditions thay vì click hai lần vô điều kiện.

Không sửa source SUT.

Không bypass hành vi cart thông qua API nếu điều đó làm mất test objective.

Nếu workaround vẫn cần thiết, ghi rõ rationale và giới hạn.

### 3.3. Fixture integrity

Kiểm tra:

- Product fixtures được tạo trong isolated runtime.
- Marker hoặc unique identifiers.
- Actual subtotal chính xác.
- Cleanup theo ID.
- Không xóa seed products.
- Không có coupon usage hoặc order ngoài dự kiến.

Không yêu cầu snapshot toàn bộ database nếu test objective không cần.

Chỉ xác minh các bảng và trạng thái thực sự bị tác động bởi test.

## 4. Select Six Additional FR09 Cases

Các ứng viên đã đề xuất:

- B-TC-004.
- B-TC-015.
- B-TC-022.
- B-TC-023.
- B-TC-024.
- B-TC-030.

Đọc test case gốc trước khi lựa chọn.

Không suy đoán objective dựa trên ID.

Ưu tiên triển khai các ứng viên trên nếu:

- Requirement rõ ràng.
- Có fixture khả thi.
- Có thể thực hiện qua UI.
- Có expected results khách quan.
- Không trùng objective với sáu cases đã có.

Nếu một case không khả thi, lựa chọn reserve case khác từ 41 cases FR09.

Không cố giữ đúng danh sách ứng viên bằng cách thay đổi test objective.

Ưu tiên độ bao phủ:

- Minimum order boundary.
- Percentage discount.
- Fixed discount.
- Invalid hoặc expired coupon.
- Coupon usage restrictions.
- Coupon state khi cart thay đổi.
- Remove hoặc reapply coupon nếu có requirement tương ứng.

Các nhóm trên chỉ là định hướng. Phải dựa vào SRS và HW02 thực tế.

Nếu không đủ test cases phù hợp từ HW02, có thể bổ sung case mới dựa trên SRS, sử dụng ID riêng và ghi rõ NEW HW04 TEST CASE.

Không tính case mới là case HW02.

Không chia nhỏ một test case thành nhiều case hình thức để đủ số lượng.

## 5. Boundary Value and Calculation Oracle

Đặc biệt kiểm tra boundary phía trên minimum order value.

Các giá trị đã có hoặc cần xem xét:

- 299.999 VND.
- 300.000 VND.
- 300.001 VND.

B-TC-015 chỉ được sử dụng cho boundary phía trên nếu test case gốc thực sự có objective tương ứng.

Xác định expected behavior dựa trên:

- Minimum order requirement.
- Coupon type.
- Discount rate.
- Fixed discount amount.
- Maximum discount nếu được quy định.
- Coupon eligibility conditions.
- Rounding rule nếu được quy định.

Không sao chép công thức tính discount từ implementation SUT để làm oracle.

Ví dụ, nếu specification yêu cầu giảm 10% trên subtotal 400.000 VND và không có điều kiện khác:

- Expected discount: 40.000 VND.
- Expected final total: 360.000 VND.

Nếu SRS không quy định rounding với subtotal lẻ, xác định assertion có căn cứ hoặc ghi rõ unresolved oracle.

Không tự đặt rounding policy để test PASS hoặc FAIL.

## 6. Coupon Usage Fixtures

Đối với các cases liên quan coupon usage, usage limit hoặc customer eligibility:

- Đọc data model và requirement gốc.
- Xác định chính xác usage được ghi nhận ở bước apply coupon, checkout hay order completion.
- Không giả định apply coupon đồng nghĩa với sử dụng coupon thành công.
- Sử dụng tài khoản kiểm thử cô lập nếu cần.
- Thiết kế fixture cho coupon usage history.
- Không tạo order thật ngoài môi trường kiểm thử.
- Không gửi request đến payment service bên ngoài.
- Không thay đổi coupon usage của seed user một cách không thể phục hồi.

Có thể sử dụng API hoặc database fixture cho setup và cleanup trong isolated runtime nếu có căn cứ.

Hành vi chính được kiểm thử vẫn phải thực hiện qua UI.

Nếu fixture quá phức tạp hoặc không thể phục hồi an toàn, chọn reserve case có oracle rõ ràng hơn.

## 7. Implement FR09 Final Batch

Mở rộng test script hiện có:

`automation/tests/B-FR09.spec.ts`

Hoàn thiện external JSON dataset.

Có thể đổi tên dataset từ batch1 sang tên chính thức nếu cần và cập nhật toàn bộ references tương ứng.

Không giữ nhiều bản dataset trùng nội dung.

Yêu cầu:

- Playwright Test.
- TypeScript.
- External JSON data.
- Test Case ID trong test title.
- Requirement traceability.
- Verified locators.
- Independent test execution.
- Safe fixtures.
- Auto-retrying assertions.
- Không fixed sleep tùy tiện.
- Không test.only.
- Không unexplained test.skip.
- Không phụ thuộc thứ tự chạy.

Có ít nhất ba distinct assertion patterns trong FR09 suite.

Ví dụ:

- Numeric comparison.
- Text assertion.
- Visibility assertion.
- Input value assertion.
- State assertion.

Đối với discount calculation:

- Xác minh actual subtotal.
- Xác minh coupon applicability.
- Xác minh actual discount.
- Xác minh final total.

Không chỉ assert thông báo thành công.

Đối với invalid coupon:

- Kiểm tra điều kiện từ chối.
- Kiểm tra total và discount không bị áp dụng sai.
- Kiểm tra trạng thái liên quan theo expected results gốc.

Mục tiêu là ít nhất 12 technically eligible FR09 cases, không phải chỉ có 12 tests được Playwright nhận diện.

## 8. Execute and Debug in the Same Session

Kiểm tra TypeScript và Playwright discovery.

Chạy các cases mới trên Chromium trước.

Phân loại mọi lỗi:

- SUT defect.
- Automation defect.
- Fixture issue.
- Environment issue.
- Unresolved oracle.

Sửa automation defects ngay trong phiên nếu có căn cứ.

Nếu một test case không khả thi, triển khai replacement case phù hợp thay vì dành nhiều vòng refinement.

Giữ nguyên expected results khi SUT có lỗi.

Không sửa source code hoặc business logic của SUT.

Không đánh dấu expected failure chỉ để tăng tỷ lệ PASS.

Sau khi hoàn thiện, chạy toàn bộ FR09 suite trên:

1. Chromium.
2. Firefox.
3. WebKit.

Chạy tuần tự để tránh shared database conflicts.

Kiểm tra trạng thái trước và sau mỗi browser:

- Products.
- Product fixtures.
- Coupons.
- Coupon usage.
- Orders nếu có.
- Cart state.
- SQLite integrity.

Chỉ yêu cầu kiểm tra những dữ liệu liên quan trực tiếp đến suite.

Không reset database gốc.

## 9. Resolve Public Reporting Path Leakage

Public reporting profile hiện không thu trace/video nhưng embedded HTML data vẫn chứa local machine paths.

Xác định chính xác những trường chứa absolute paths:

- Stack traces.
- Source locations.
- Error context.
- Attachments.
- Embedded metadata.
- Test annotations.

Phân biệt path có thể tiết lộ thông tin cá nhân với path kỹ thuật thông thường.

Ưu tiên cấu hình hoặc cơ chế tạo report sử dụng đường dẫn tương đối.

Nếu cần tạo public derivative:

- Giữ nguyên raw report.
- Chỉ redact các thông tin nhạy cảm đã xác định.
- Ghi rõ phương pháp và phạm vi redaction.
- Không chỉnh sửa test results, timestamps, test IDs hoặc assertion evidence.
- Xác minh report vẫn mở và hiển thị chính xác sau khi xử lý.

Không tạo reporting framework mới.

Giải pháp phải có khả năng tái sử dụng cho FR14 và FR03.

Không tuyên bố an toàn tuyệt đối chỉ dựa trên regex scan.

## 10. Generate Three FR09 Full-Suite Reports

Sử dụng public submission profile hiện có.

Tạo ba HTML reports:

- B-FR09 / Chromium.
- B-FR09 / Firefox.
- B-FR09 / WebKit.

Mỗi report phải được tạo từ execution thực tế và hiển thị:

- Run by: 23120252.
- ISO timestamp.
- Feature ID.
- Browser.
- Test results.

Không ghi đè Batch 1 reports.

Kiểm tra khi mở report thực tế.

Xác minh:

- Embedded report data.
- Error context.
- Screenshots.
- Attachments.
- Credentials.
- Authentication tokens.
- Cookies.
- Sensitive local paths.

Kiểm tra trực quan tất cả screenshots dự kiến công khai.

Nếu privacy chưa hoàn tất, đánh dấu submission candidates, không tuyên bố public-safe.

Nếu chưa đủ 12 technically eligible cases, không chốt reports là final submission set.

Không tính Batch 1 pilot reports vào chín report cuối.

## 11. Defect Reports

Cập nhật hai bug drafts hiện có:

- `bugs/FR09-percentage-calculation-draft.md`
- `bugs/FR09-minimum-boundary-draft.md`

Xác minh expected và actual values dựa trên các UI executions mới nhất.

Đối với minimum boundary, phân biệt kết quả:

- Ngay dưới ngưỡng.
- Đúng ngưỡng.
- Ngay trên ngưỡng.

Đối với percentage calculation, kiểm tra liệu các input khác có phát hiện cùng một root cause hay không.

Không tạo bug report trùng lặp cho từng browser.

Nếu phát hiện defect mới, tạo draft với:

- Requirement reference.
- Test Case ID.
- Preconditions.
- Reproduction steps.
- Test data.
- Expected result.
- Actual result.
- Environment.
- Screenshot.
- Severity.
- Priority.
- Remaining uncertainty.

Không suy diễn nguyên nhân nếu chưa có bằng chứng source code hoặc runtime.

Không tạo GitHub Issues trong phiên này.

## 12. Final FR09 Eligibility Matrix

Cập nhật tài liệu:

`supporting/FR09_automation_review.md`

Bao gồm:

- Test Case ID.
- Source.
- Requirement reference.
- Objective.
- External data.
- UI coverage.
- Assertion mapping.
- Fixture validity.
- Execution evidence.
- Technical eligibility.
- Human review status.

Phân biệt:

1. ELIGIBLE về mặt kỹ thuật.
2. PASS/FAIL khi thực thi.
3. Human approval.

Một test FAIL do SUT defect vẫn có thể ELIGIBLE.

Nếu chưa đủ 12 technically eligible cases, ưu tiên giải quyết hoặc thay thế các cases chưa đạt trong cùng phiên.

Không kết thúc chỉ với danh sách các case CONDITIONAL nếu vẫn có phương án triển khai phù hợp.

Không tự approve AI artifacts.

## 13. Prepare Git Checkpoint 5

Sau khi hoàn thành FR09 suite:

- Kiểm tra Git status và diff.
- Liệt kê tracked/untracked files.
- Xác định chính xác phạm vi Final Batch.
- Kiểm tra privacy.
- Chuẩn bị danh sách stage.

Commit message đề xuất:

`test(fr09): complete coupon automation and cross-browser coverage`

Checkpoint 5 phải chứa thay đổi test scripts thực tế.

Không tạo commit thứ năm trong phiên này.

Không push remote.

Không trộn thêm FR03 implementation vào checkpoint.

## 14. AI Logging

Sử dụng bộ AI logging skill hiện có.

- Ghi prompt nguyên văn.
- Ghi AI output thực tế.
- Đăng ký artifacts.
- Đồng bộ Markdown và DOCX Audit.
- Giữ PENDING HUMAN REVIEW.
- Bảo toàn bản gốc local.
- Chuẩn bị bản public đã redact nếu cần.
- Không sửa template gốc của giảng viên.
- Không viết human review thay sinh viên.

Ghi nhận những lỗi AI-generated code được phát hiện, lý do và cách khắc phục để phục vụ AI Critique cuối bài.

## 15. Scope

Không:

- Mở lại FR14 refinement nếu không có regression nghiêm trọng.
- Thực hiện lại toàn bộ HW02 analysis.
- Sửa source SUT.
- Thay đổi SUT commit.
- Reset database gốc.
- Cài lại framework không cần thiết.
- Triển khai FR03.
- Tạo evidence giả.
- Tạo commit hình thức.
- Tự chấm điểm.
- Tự approve AI artifacts.
- Tạo GitHub Issues.
- Push remote.

Ưu tiên thực hiện các công việc kỹ thuật cụ thể.

Không dành thêm nhiều phiên chỉ để xử lý những hạn chế nhỏ.

## 16. Final Report

Báo cáo:

1. Git Checkpoint 3 status và commit SHA.
2. Git Checkpoint 4 status và commit SHA.
3. FR09 TECHNICAL STATUS: PASS / PARTIAL / FAIL.
4. Tổng implemented và technically eligible cases.
5. Sáu cases mới hoặc replacement cases.
6. Eligibility matrix toàn bộ FR09.
7. Kết quả thực thi từng browser.
8. Tổng executed, passed, failed, skipped.
9. Ba full-suite HTML report paths.
10. Metadata verification.
11. Privacy verification và remaining limitations.
12. Database, cart và fixture cleanup.
13. Confirmed defects và potential discrepancies.
14. Files created or modified.
15. AI Audit artifact IDs.
16. Git Checkpoint 5 readiness.
17. Các vấn đề cần sinh viên review.
18. Readiness to start FR03.

## 17. Completion Criteria

Mục tiêu cuối phiên:

- Git Checkpoint 3 và 4 được thực hiện nếu có thể phân tách an toàn.
- Ít nhất 12 technically eligible FR09 automation cases.
- Ba full-suite cross-browser HTML reports.
- External JSON test data.
- Ít nhất ba distinct assertion patterns.
- Cleanup đã xác minh.
- Evidence privacy được kiểm tra.
- Defect drafts đầy đủ.
- Git Checkpoint 5 được chuẩn bị.
- Sẵn sàng chuyển sang FR03 về mặt kỹ thuật.

Không yêu cầu tất cả test cases phải PASS.

Không tự xác nhận human review.

Thực hiện trực tiếp trên filesystem và runtime hiện có.

Dừng lại sau khi hoàn thành FR09.

- **AI final response (verbatim):**

**FR09 hoàn tất về mặt kỹ thuật: 12 case được triển khai và được AI đánh giá eligible**, trong đó B-TC-015 có oracle một phần vì quy tắc làm tròn chưa được quy định. Human review vẫn đang chờ. Mỗi browser chạy 12 case: **9 PASS, 3 FAIL, 0 SKIP**; tổng cộng **36 lượt, 27 PASS, 9 FAIL, 0 SKIP**.

| Case HW02 | Objective | Kết quả trên cả ba browser | Eligibility |
|---|---|---|---|
| B-TC-001 | Giảm phần trăm thông thường | FAIL | Eligible |
| B-TC-002 | Giảm số tiền cố định | PASS | Eligible |
| B-TC-003 | Coupon không tồn tại | PASS | Eligible |
| B-TC-004 | Coupon inactive | PASS | Eligible |
| B-TC-009 | Coupon hết hạn | PASS | Eligible |
| B-TC-013 | Dưới ngưỡng tối thiểu | PASS | Eligible |
| B-TC-014 | Đúng ngưỡng tối thiểu | FAIL | Eligible |
| B-TC-015 | Trên ngưỡng tối thiểu | PASS | Eligible với oracle một phần |
| B-TC-023 | Usage 0/1 | PASS | Eligible |
| B-TC-024 | Usage 1/1 | PASS | Eligible |
| B-TC-030 | Giảm 1% | FAIL | Eligible |
| B-TC-031 | Giảm cố định 1 đồng | PASS | Eligible |

Sáu case mới là **004, 015, 023, 024, 030 và 031**. Dataset JSON chứa giá, coupon và expected result; fixture coupon và usage được tạo riêng trong SQLite cô lập và xóa theo ID. Suite kiểm tra UI, subtotal, trạng thái coupon và số tiền; TypeScript và discovery đạt, không có `test.only` hoặc `test.skip`.

Hai defect đã quan sát qua UI được cập nhật trong [draft tính phần trăm]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/bugs/FR09-percentage-calculation-draft.md) và [draft ngưỡng tối thiểu]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/bugs/FR09-minimum-boundary-draft.md). B-TC-001 thực tế hiển thị giảm −3.600.000 và tổng 4.000.000 thay vì 40.000 và 360.000; B-TC-030 cho 0 và 400.000 thay vì 4.000 và 396.000. Coupon bị từ chối ở 300.000, được chấp nhận ở 300.001; trường hợp 299.999 bị từ chối như yêu cầu. Không tạo GitHub Issue.

Ba report full-suite đã được tạo từ các lượt chạy thực tế: [Chromium]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/reports/html/public/full/B-FR09/chromium/2026-12-05T05-28-22-875Z-LOYUZz-redacted/index.html), [Firefox]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/reports/html/public/full/B-FR09/firefox/2026-12-05T05-29-05-246Z-TG6m0a-redacted/index.html), [WebKit]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/reports/html/public/full/B-FR09/webkit/2026-12-05T05-29-53-007Z-tJ4KED-redacted/index.html). Đã mở lại cả ba, kiểm tra 12 case, Student ID, timestamp ISO và browser; chín screenshot đã được xem. Bản sao chỉ che tiền tố đường dẫn dự án trong JSON nhúng, còn attachment không đổi; bản gốc được giữ local. Scan giới hạn không thấy credential seed, JWT hoặc đường dẫn máy theo mẫu đã kiểm tra. **Report vẫn cần sinh viên review trước khi công khai**, vì scan không bảo đảm phát hiện mọi dữ liệu nhạy cảm.

Cleanup: snapshot các bảng product, coupon, usage và order được kiểm tra quanh các lượt chạy; sau cùng còn 5 sản phẩm seed, 4 coupon seed, không có usage, order hay fixture FR09, và SQLite integrity `ok`. Cart là state trong browser context, không đặt hàng. Test xác minh product ID qua trang chi tiết và marker duy nhất; cart DOM không trực tiếp hiển thị ID. Xác nhận runtime cô lập trước mỗi lần chạy lại; Node SQLite hiện là tính năng experimental.

**Git:** checkpoint 3 đã commit `59951c73a80f38e4fd3622835153c7b60a88c9f0`; checkpoint 4 đã commit `4d4f3ea7f440b13cfd9f62984f65dc8e806e27ad`. Commit 3 có script FR14; commit 4 có script FR09 và runner dùng chung, gồm cả hạ tầng báo cáo FR14. Không push. Checkpoint 5 đã chuẩn bị, chưa stage hoặc commit; message dự kiến `test(fr09): complete coupon automation and cross-browser coverage`.

Các file chính thay đổi sau checkpoint 4 là [test script]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/automation/tests/B-FR09.spec.ts), [dataset]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/test-data/B-FR09_batch1.json), [review và ma trận eligibility]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/FR09_automation_review.md), [công cụ che đường dẫn report]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/automation/redact-report.py), hai bug draft và AI audit/log. **ART018 / HW04-I020 — PENDING HUMAN REVIEW**; Markdown và DOCX đã đồng bộ. Checkpoint 5 cần review các file này và privacy của evidence/audit trước khi stage.

Có thể chuẩn bị chuyển sang FR03 về mặt kỹ thuật sau khi sinh viên review ma trận, fixture và report; phiên này chưa triển khai FR03 và không tự duyệt artifact.

- **Affected paths:** automation/tests/B-FR09.spec.ts, test-data/B-FR09_batch1.json, automation/redact-report.py, supporting/FR09_automation_review.md, bugs/FR09-minimum-boundary-draft.md, bugs/FR09-percentage-calculation-draft.md, reports/html/public/full/B-FR09/, ai/AI_Audit_Report.md, ai/AI-02_AI_Audit_Report_Working.docx, ai/prompt_log.md; local Git checkpoints 3 and 4.
- **Human review:** PENDING HUMAN REVIEW.


## HW04-I021

- **Tool/model:** OpenAI Codex GPT-6
- **Time:** 2026-12-05 12:59:21 +07:00
- **User prompt (verbatim):**

# TASK: Git Checkpoint 5 & FR03 Batch 1 – Forgot Password and Password Reset Automation

## 1. Context

Tiếp tục HW04 – Automation Testing từ ART018 / HW04-I020.

Project:

`[REDACTED_WORKSPACE_PATH]\HW4\23120252_HW04_AI_Automation_000`

Git root:

`[REDACTED_WORKSPACE_PATH]\HW4`

Branch: master.

Current HEAD:

`4d4f3ea7f440b13cfd9f62984f65dc8e806e27ad`

SUT commit:

`85af3ba875c88283615e22cb108f13e2fccaf0e9`

### Completed features

FR14:

- 16 implemented test cases.
- 12 technically eligible theo đánh giá AI.
- 48 executions: 36 PASS, 12 FAIL.
- Ba full-suite reports.

FR09:

- 12 implemented test cases.
- 12 được đề xuất eligible, trong đó B-TC-015 có oracle một phần.
- 36 executions: 27 PASS, 9 FAIL.
- Ba full-suite reports.
- Public report redaction utility đã được triển khai.

Git:

- Checkpoint 1–4 đã commit.
- Checkpoint 5 đã chuẩn bị.
- Chưa push remote.

AI Audit:

- ART001–ART018 đang chờ Human Review.
- Không có human approval nào được tự gán.

Không mở lại FR14 hoặc FR09 refinement nếu không phát hiện regression nghiêm trọng.

Mục tiêu phiên này:

1. Hoàn tất Git Checkpoint 5.
2. Triển khai ít nhất sáu FR03 automation test cases có căn cứ kỹ thuật.
3. Tái sử dụng framework, reporting profiles và logging infrastructure.
4. Thực thi trên ba browsers.
5. Chuẩn bị hoàn thành FR03 trong batch tiếp theo.

## 2. Git Checkpoint 5

Sinh viên cho phép tạo local commit thứ năm sau khi kiểm tra staged content và privacy.

Kiểm tra:

- Git root.
- Branch.
- Current HEAD.
- Working tree.
- Staged/unstaged changes.
- Untracked files.
- Root .gitignore.
- Checkpoint 5 file list đã chuẩn bị trong ART018.

Các file chính có thể thuộc checkpoint:

- `automation/tests/B-FR09.spec.ts`
- `test-data/B-FR09_batch1.json`
- `supporting/FR09_automation_review.md`
- `automation/redact-report.py`
- Hai FR09 defect drafts.
- Các documentation và audit files phù hợp.

Chỉ stage các file đã xác minh thực sự thuộc checkpoint.

Không sử dụng git add .

Không commit:

- Credentials.
- Authentication tokens.
- Raw traces.
- Raw logs chứa secrets.
- Runtime directories.
- SQLite databases.
- Database backups.
- SUT repository.
- node_modules.
- Reports chưa kiểm tra privacy.

Kiểm tra staged diff trước khi commit.

Commit message:

`test(fr09): complete coupon automation and cross-browser coverage`

Xác minh commit SHA và danh sách test-script files trong commit.

Không push remote.

Việc tạo commit không đồng nghĩa với sinh viên đã approve các AI artifacts.

Nếu có blocker về privacy ở một số documentation files, giữ chúng local và commit những thay đổi test scripts độc lập có thể stage an toàn.

## 3. AI Logging — Mandatory

Sử dụng bộ AI logging skill hiện có ngay từ đầu phiên.

- Ghi prompt nguyên văn.
- Ghi AI output thực tế.
- Ghi timestamps và artifact IDs.
- Đồng bộ Markdown và DOCX Audit.
- Giữ trạng thái PENDING HUMAN REVIEW.
- Không tự gán human verdict.
- Không ghi mật khẩu, OTP thực tế, session cookies hoặc tokens vào AI log.

Bảo toàn bản audit gốc local.

## 4. Read FR03 Source Materials

Feature:

A-FR03 — Forgot Password / Reset Password.

HW02 có 38 test cases thuộc feature này.

Đọc trực tiếp:

- `supporting/HW02_A_test_basis.md`
- `supporting/automation_feasibility.csv`
- `supporting/automation_feasibility.md`
- `supporting/automation_design.md`
- `supporting/sut_exploration.md`
- JSON dataset FR03 hiện có.
- SRS liên quan đến authentication, OTP và password reset.
- Source code SUT liên quan.
- Playwright configuration.
- Reporting runner.
- Report redaction utility.

Không suy đoán test case objective dựa trên ID.

Không thực hiện lại toàn bộ context recovery hoặc khảo sát 127 test cases.

## 5. Verify Isolated Runtime

Xác định runtime hiện được sử dụng cho FR09.

Kiểm tra:

- Backend.
- User frontend.
- SQLite database path.
- Authentication routes.
- Forgot password routes.
- Reset password routes.
- OTP storage hoặc OTP delivery mechanism.
- Seed users và test account strategy.

Ưu tiên tái sử dụng runtime cô lập hiện có.

Backend có hành vi reset database khi khởi động, vì vậy phải xác minh runtime trước khi restart.

Không reset database gốc.

Không sửa source code SUT.

Không tạo thêm runtime nếu không thực sự cần thiết.

## 6. Explore FR03 UI Flow

Xác minh trực tiếp luồng thực tế:

1. Mở trang login.
2. Chọn Forgot Password.
3. Nhập thông tin tài khoản.
4. Submit yêu cầu OTP hoặc reset.
5. Quan sát OTP delivery hoặc OTP display.
6. Nhập OTP.
7. Nhập mật khẩu mới.
8. Submit reset password.
9. Quan sát success/error messages.
10. Kiểm tra khả năng đăng nhập bằng mật khẩu mới nếu test objective yêu cầu.
11. Cleanup hoặc khôi phục tài khoản kiểm thử.

Chỉ khảo sát những flow cần thiết cho Batch 1.

Xác minh locators thực tế cho:

- Forgot password link.
- Email hoặc account input.
- Request OTP button.
- OTP input.
- New password input.
- Confirm password input nếu tồn tại.
- Reset password button.
- Error messages.
- Success messages.
- Login navigation.

Không giả định mọi thành phần được mô tả trong SRS đều tồn tại trong SUT.

Ghi nhận discrepancy bằng DOM/runtime evidence nếu thiếu thành phần.

## 7. Investigate Previously Observed Discrepancies

Các quan sát từ những phase trước:

- SRS yêu cầu OTP sáu chữ số.
- SUT từng hiển thị OTP bốn chữ số.
- Reset password form từng được quan sát không có confirm password input.

Đọc nguyên văn SRS và test cases tương ứng trước khi xác định oracle.

### 7.1. OTP length

Xác minh:

- OTP length theo SRS.
- OTP length theo HW02.
- OTP do SUT thực tế sinh ra.
- OTP input constraints.
- Validation behavior.

A-TC-001 chỉ được lựa chọn nếu objective gốc thực sự phù hợp.

Không mặc định quan sát trước đó là confirmed UI defect cho đến khi có execution evidence.

Nếu SRS yêu cầu sáu chữ số nhưng SUT tạo OTP bốn chữ số, giữ expected result theo SRS.

Không thay đổi assertion thành bốn chữ số chỉ để test PASS.

### 7.2. Confirm password

Xác định:

- Confirm password có phải requirement bắt buộc không.
- Requirement reference.
- Các test cases phụ thuộc vào confirm password.
- DOM thực tế có hay không có input tương ứng.

Nếu SUT thiếu required input, ghi nhận discrepancy.

Không tạo locator giả hoặc thao tác vào input không tồn tại.

Không sửa source SUT.

Nếu một test case phụ thuộc hoàn toàn vào chức năng không tồn tại, đánh giá khả năng kiểm tra sự thiếu hụt đó theo test objective hoặc lựa chọn reserve case phù hợp.

## 8. Select Six FR03 Test Cases

Lựa chọn ít nhất sáu cases từ 38 HW02 test cases.

Ưu tiên các nhóm có oracle rõ ràng:

- Forgot password với tài khoản hợp lệ.
- Forgot password với dữ liệu không hợp lệ.
- Required field validation.
- OTP generation hoặc OTP format.
- Incorrect OTP.
- Password reset validation.
- Password policy.
- Successful reset nếu có fixture an toàn.

Các nhóm trên chỉ là định hướng, không phải danh sách bắt buộc.

Ưu tiên đa dạng positive, negative và edge cases.

Đối với mỗi selected case, xác định:

- Original Test Case ID.
- Requirement reference.
- Test objective.
- Preconditions.
- Concrete test data.
- Expected result.
- UI steps.
- Verified locators.
- Assertion mapping.
- Fixture.
- Cleanup.
- Technical eligibility.

Không lựa chọn cases chỉ vì chúng dễ PASS.

Không ép đủ số lượng bằng test cases trùng objective.

Nếu một case yêu cầu chức năng chưa tồn tại hoặc fixture chưa khả thi, chọn reserve case từ HW02.

## 9. Authentication and Account Fixture Strategy

Đây là phần cần ưu tiên trong FR03.

Thiết kế test account fixture có khả năng thực thi độc lập và lặp lại.

Ưu tiên:

- Tài khoản kiểm thử được tạo riêng.
- Unique identifier hoặc email marker.
- Dữ liệu chỉ tồn tại trong isolated runtime.
- Cleanup theo ID an toàn.
- Không phụ thuộc vào tài khoản seed bị thay đổi mật khẩu.

Đối với password reset success cases:

- Xác minh password state trước test.
- Thực hiện reset qua UI.
- Kiểm tra mật khẩu mới theo requirement.
- Kiểm tra mật khẩu cũ nếu test objective yêu cầu.
- Dọn dẹp tài khoản hoặc khôi phục trạng thái an toàn.

Không reset password của seed user rồi để lại thay đổi ảnh hưởng các test khác.

Nếu phải sử dụng seed account, cần có rationale và cơ chế restore đã kiểm chứng.

Không gửi OTP hoặc email thật ra ngoài môi trường kiểm thử nếu không cần thiết.

Không sử dụng tài khoản cá nhân hoặc tài khoản production.

## 10. OTP Fixture and Oracle Strategy

Xác định chính xác SUT cung cấp OTP như thế nào.

Có thể là:

- UI hiển thị trực tiếp.
- Backend response.
- Local database.
- Local test-only delivery mechanism.

Ưu tiên lấy OTP qua cơ chế mà SUT thực tế cung cấp.

Nếu sử dụng API hoặc database để đọc OTP phục vụ setup:

- Chỉ thực hiện trong isolated runtime.
- Ghi rõ vai trò supplementary fixture.
- Không bypass hành vi validation cần kiểm thử.
- Không sử dụng cơ chế đọc OTP để biến test thành API-only test.
- Không ghi OTP thực tế vào dataset, report hoặc log.

Đối với incorrect OTP:

- Đảm bảo giá trị thử khác OTP hợp lệ.
- Bảo toàn format cần kiểm thử.
- Không vô tình trùng OTP thực tế.

Đối với expired OTP:

- Đọc requirement expiry thực tế.
- Không tự đặt thời gian hết hạn.
- Có thể chuẩn bị expired fixture nếu phù hợp.
- Không sử dụng fixed sleep dài chỉ để đợi OTP hết hạn.

Nếu expiry fixture không khả thi hoặc thời gian chưa được quy định, ghi rõ limitation và ưu tiên case khác trong Batch 1.

## 11. External JSON Test Data

Hoàn thiện external JSON dataset FR03.

Chỉ lưu các test inputs và expected results phù hợp, ví dụ:

- Test Case ID.
- Account fixture type.
- Email input category.
- OTP input category.
- Expected OTP length.
- Password input policy.
- Expected validation behavior.
- Expected authentication result.
- Expected UI state.

Sử dụng references, placeholders hoặc environment variables cho thông tin xác thực cần bảo mật.

Không hardcode credentials hoặc OTP thực tế trong public dataset.

Không hardcode toàn bộ test case data trong script.

Giữ traceability giữa JSON dataset và HW02.

## 12. Implement FR03 Batch 1

Tạo test script:

`automation/tests/A-FR03.spec.ts`

Kế thừa kiến trúc Playwright hiện có.

Yêu cầu:

- TypeScript.
- External JSON data.
- Test Case ID trong test title.
- Runtime-verified locators.
- Auto-retrying assertions.
- Independent test cases.
- Safe account fixtures.
- OTP handling có căn cứ.
- Password state cleanup.
- Không phụ thuộc thứ tự chạy.
- Không fixed sleep tùy tiện.
- Không test.only.
- Không unexplained test.skip.

Sử dụng các assertion patterns phù hợp:

- Visibility.
- Text.
- Value.
- Format hoặc length.
- Authentication state.
- Navigation.
- Persistent state nếu cần.

Mỗi assertion phải liên kết với expected result cụ thể.

Không chỉ assert HTTP status nếu objective yêu cầu UI behavior.

API và database chỉ được sử dụng cho setup, cleanup hoặc supplementary verification phù hợp.

Không tạo thêm framework, reporting runner hoặc helper trùng chức năng.

## 13. Execution and Debugging

Sau khi triển khai:

- Chạy `npx tsc --noEmit`.
- Kiểm tra Playwright discovery.
- Kiểm tra Test Case IDs.
- Kiểm tra test.only/test.skip.
- Chạy Batch 1 trên Chromium.

Đối với mỗi FAIL, phân loại:

- SUT defect.
- Automation defect.
- Fixture issue.
- Environment issue.
- Unresolved oracle.

Sửa automation defects trong cùng phiên nếu có căn cứ.

Không sửa expected results để phù hợp actual behavior.

Không sửa source SUT.

Không đánh dấu expected failure chỉ để tăng PASS rate.

Sau khi Chromium execution ổn định, chạy Firefox và WebKit tuần tự.

Kiểm tra:

- Account fixture cleanup.
- OTP/reset state.
- Authentication state.
- Seed user password state nếu có liên quan.
- SQLite integrity.
- Không còn test account hoặc reset records ngoài dự kiến.

Chỉ kiểm tra các bảng và trạng thái thực sự bị tác động.

Không tuyên bố toàn bộ database unchanged nếu chưa kiểm chứng đầy đủ.

## 14. Extend Existing Reporting Runner

Cập nhật reporting runner hiện có để hỗ trợ A-FR03.

Bảo toàn khả năng chạy FR14 và FR09.

Hỗ trợ:

- Feature selection.
- Browser selection.
- Local debug profile.
- Public submission profile.
- Unique report directory.
- Student ID.
- ISO timestamp.
- Feature ID.
- Browser.

Tạo ba HTML reports thực tế cho Batch 1.

Đây là intermediate reports, chưa tính vào chín final feature-browser reports bắt buộc.

Không ghi đè các reports trước đó.

## 15. Privacy Requirements Specific to FR03

FR03 có nguy cơ lộ dữ liệu nhạy cảm cao hơn hai features trước.

Kiểm tra đặc biệt:

- Password input values.
- OTP values.
- Reset tokens.
- Authentication cookies.
- Session tokens.
- Authorization headers.
- Test account credentials.
- Error context.
- Test step titles.
- Embedded report data.
- Screenshots.
- Local machine paths.

Public profile không thu trace/video như cấu hình hiện có.

Tuy nhiên, phải kiểm tra HTML và screenshots vì chúng vẫn có thể chứa password hoặc OTP.

Không truyền trực tiếp secrets vào các test step titles hoặc error messages.

Ưu tiên thu screenshot bằng cơ chế che các vùng nhạy cảm ngay khi tạo evidence, nếu khả thi.

Nếu cần redact ảnh, bảo toàn ảnh gốc local và ghi rõ vùng đã che.

Không che hoặc thay đổi vùng chứa actual defect evidence cần chứng minh.

Tái sử dụng `automation/redact-report.py` khi phù hợp.

Không thay đổi PASS/FAIL results, timestamps hoặc test IDs.

Không công khai raw authentication artifacts.

Không tuyên bố public-safe tuyệt đối chỉ dựa trên automated scan.

## 16. Defect Evidence

Nếu xác minh được SUT defects, tạo bug report drafts.

Ưu tiên những sai lệch liên quan:

- OTP format hoặc length.
- Required field validation.
- Incorrect OTP acceptance.
- Missing confirm password.
- Password policy.
- Password reset behavior.
- Authentication sau reset.

Mỗi draft phải có:

- Requirement reference.
- Test Case ID.
- Preconditions.
- Reproduction steps.
- Test data đã loại thông tin nhạy cảm.
- Expected result.
- Actual result.
- Environment.
- Browser.
- Screenshot hoặc execution evidence.
- Severity và priority đề xuất.
- Remaining uncertainty.

Không gộp các lỗi có root cause khác nhau.

Không tạo bug report riêng cho từng browser nếu cùng một defect.

Không khẳng định security vulnerability nghiêm trọng nếu bằng chứng chỉ thể hiện UI discrepancy.

Chưa tạo GitHub Issues.

## 17. Documentation and Human Review

Tạo hoặc cập nhật:

`supporting/FR03_automation_review.md`

Ghi rõ:

- Selected Test Case IDs.
- Requirement traceability.
- JSON test data mapping.
- Assertion mapping.
- Account fixture strategy.
- OTP fixture strategy.
- Password cleanup.
- Execution results.
- Technical eligibility.
- AI-generated code limitations.
- Code refinements.
- Các vấn đề cần sinh viên review.

Phân biệt:

1. Technical eligibility.
2. Execution result.
3. Human approval.

Không viết nhận xét dưới danh nghĩa sinh viên.

Không tự approve AI artifacts.

Không tạo nhiều tài liệu phụ trùng lặp.

## 18. Prepare Git Checkpoint 6

Sau khi hoàn thành Batch 1:

- Kiểm tra Git status.
- Kiểm tra tracked/untracked files.
- Kiểm tra diff.
- Xác định chính xác các file thuộc FR03 Batch 1.
- Kiểm tra privacy.
- Chuẩn bị danh sách stage.

Proposed commit message:

`test(fr03): add forgot password and OTP automation tests`

Checkpoint 6 phải chứa test-script changes thực tế.

Không tạo commit thứ sáu trong phiên này.

Không push remote.

## 19. Scope

Không:

- Mở lại FR14/FR09 refinement.
- Thực hiện lại toàn bộ HW02 analysis.
- Cài lại framework không cần thiết.
- Sửa source SUT.
- Thay đổi SUT commit.
- Reset database gốc.
- Thay đổi tài khoản cá nhân hoặc production.
- Triển khai toàn bộ 38 FR03 cases.
- Tạo execution evidence giả.
- Tự chấm điểm.
- Tự approve AI artifacts.
- Tạo GitHub Issues.
- Push remote.

Ưu tiên thực hiện công việc kỹ thuật cụ thể thay vì mở thêm nhiều vòng planning.

Nếu một test case không khả thi, lựa chọn reserve case rõ ràng hơn.

## 20. Final Report

Báo cáo:

1. GIT CHECKPOINT 5 STATUS và commit SHA.
2. FR03 BATCH 1 STATUS: PASS / PARTIAL / FAIL.
3. Selected Test Case IDs.
4. Technical eligibility của từng case.
5. Test data và assertion mapping.
6. Account/OTP/password fixture strategy.
7. Kết quả execution trên từng browser.
8. Tổng executed, passed, failed và skipped.
9. Confirmed defects và potential discrepancies.
10. Cleanup verification.
11. HTML report paths và metadata verification.
12. Privacy verification.
13. Files created or modified.
14. AI Audit artifact IDs.
15. Git Checkpoint 6 readiness.
16. Các vấn đề cần sinh viên review.
17. Sáu cases tiếp theo đề xuất để hoàn thành FR03.

## 21. Completion Criteria

Mục tiêu cuối phiên:

- Git Checkpoint 5 đã commit nếu staged content an toàn.
- Ít nhất sáu technically eligible FR03 cases hoặc báo rõ blocker thực tế.
- External JSON dataset.
- Execution trên ba browsers.
- HTML reports thực tế.
- Account và OTP fixtures an toàn.
- Cleanup đã kiểm chứng.
- Privacy verification.
- Defect evidence có căn cứ.
- Git Checkpoint 6 đã chuẩn bị.

Không yêu cầu mọi test cases phải PASS.

Không tự xác nhận Human Review.

Thực hiện trực tiếp trên filesystem và isolated runtime hiện có.

Dừng lại sau khi hoàn thành FR03 Batch 1.

- **AI final response (verbatim):**

**Checkpoint 5 đã commit:** `a19ff95a3b9cae06a9f1826e6cc17a198a4c725e`. Commit chứa script FR09 và các file liên quan đã kiểm tra; chưa push và việc commit không đồng nghĩa human approval.

**FR03 Batch 1: PARTIAL.** Đã triển khai bảy case gốc HW02: sáu case được AI đề xuất technically eligible và A-TC-001 có oracle một phần vì một lần sinh OTP không chứng minh được tính ngẫu nhiên. Cả ba browser đều chạy **0 PASS, 7 FAIL, 0 SKIP**: tổng cộng **21 lượt, 21 FAIL**. Các assertion và expected result được giữ theo SRS/HW02; không dùng expected failure.

| Case | Dữ liệu và assertion chính | Eligibility đề xuất |
|---|---|---|
| A-TC-001 | Tài khoản đăng ký; OTP hiển thị gồm sáu chữ số | Một phần: chưa xác minh tính ngẫu nhiên |
| A-TC-002 | Email rỗng; từ chối và báo lỗi trong trang | Eligible |
| A-TC-003 | Email sai định dạng; HTML email validation | Eligible |
| A-TC-004 | Email chưa đăng ký; từ chối và báo lỗi trong trang | Eligible |
| A-TC-034 | Chỉ báo bước và điều hướng về đăng nhập | Eligible, cần review locator chỉ báo |
| A-TC-035 | Kiểu input, required marker và trường xác nhận | Eligible |
| A-TC-036 | Vị trí lỗi ở cả hai bước | Eligible, cần review phạm vi locator lỗi |

Các sai lệch UI chính: OTP thực tế có bốn chữ số thay vì sáu; email input dùng kiểu text; không tìm thấy trường xác nhận mật khẩu hoặc chỉ báo bước theo locator đã kiểm tra; các lỗi được khảo sát không xuất hiện trong trang phía trên nút submit. Liên kết đăng nhập trên header có tồn tại và đã được kiểm tra điều hướng. Các bug draft cùng traceability nằm trong [tài liệu review FR03]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/FR03_automation_review.md).

Một khảo sát Chromium riêng trên tài khoản tạm cho thấy UI từ chối mật khẩu thỏa policy, nhưng chấp nhận một giá trị theo điều kiện khác của SUT; sau đó đăng nhập bằng giá trị mới thành công. Quan sát này được ghi trong [draft password policy]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/bugs/FR03-password-policy-draft.md), chưa được tính là case HW02 hoàn chỉnh vì thiếu trường xác nhận và chưa có report hoặc screenshot riêng cho lượt khảo sát.

Report trung gian thực tế: [Chromium]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/reports/html/public/pilot/A-FR03/chromium/2026-12-05T05-54-45-375Z-1tEB09-redacted/index.html), [Firefox]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/reports/html/public/pilot/A-FR03/firefox/2026-12-05T05-55-46-480Z-p5lR5y-redacted/index.html), [WebKit]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/reports/html/public/pilot/A-FR03/webkit/2026-12-05T05-56-53-831Z-odqSc6-redacted/index.html). Đã mở lại và kiểm tra bảy case, Student ID, timestamp ISO và browser. Bản sao che đường dẫn giữ nguyên kết quả và attachment; bản gốc được giữ local. Screenshot, trace và video FR03 được tắt; evidence là assertion và error context đã che OTP. Scan giới hạn không thấy credential seed, OTP hiển thị, JWT, cookie/header hoặc đường dẫn máy theo mẫu đã kiểm tra. **Cần review privacy trước khi công khai**; scan không chứng minh tuyệt đối an toàn.

Mỗi test tạo tài khoản riêng trong runtime cô lập và xóa theo ID cùng marker. Snapshot toàn bảng users khớp trước/sau mỗi browser; còn hai user ban đầu, không còn fixture FR03 và SQLite integrity `ok`. Khảo sát reset riêng cũng xóa tài khoản và khôi phục snapshot users. Không khẳng định các bảng khác không đổi; không reset database gốc.

Các file chính: [test script]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/automation/tests/A-FR03.spec.ts), [dataset]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/test-data/A-FR03_batch1.json), [runner]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/automation/run-report.cjs), review FR03 và sáu bug draft. TypeScript, discovery và kiểm tra ID duy nhất đạt; không có `test.only` hoặc `test.skip`. AI Audit **ART019 / HW04-I021 — PENDING HUMAN REVIEW**, Markdown và DOCX đã đồng bộ.

**Checkpoint 6 đã chuẩn bị, chưa stage, commit hoặc push.** Danh sách file cụ thể có trong tài liệu review; commit dự kiến `test(fr03): add forgot password and OTP automation tests`. Các case tiếp theo đề xuất là A-TC-005–010, nhưng quy trình gốc phụ thuộc trường xác nhận đang thiếu nên cần giải quyết hoặc chọn case thay thế có căn cứ. Bạn cần review eligibility, phạm vi locator, các defect và privacy của report trước khi xác nhận checkpoint.

- **Affected paths:** automation/tests/A-FR03.spec.ts, test-data/A-FR03_batch1.json, automation/run-report.cjs, supporting/FR03_automation_review.md, bugs/FR03-*-draft.md, reports/html/public/pilot/A-FR03/, ai/AI_Audit_Report.md, ai/AI-02_AI_Audit_Report_Working.docx, ai/prompt_log.md; local Git checkpoint 5.
- **Human review:** PENDING HUMAN REVIEW.


## HW04-I022

- **Tool/model:** OpenAI Codex GPT-6
- **Time:** 2026-12-05 13:15:14 +07:00
- **User prompt (verbatim):**

# TASK: Git Checkpoint 6 & Complete FR03 Automation Suite

## 1. Context

Tiếp tục HW04 – Automation Testing từ ART019 / HW04-I021.

Project:

`[REDACTED_WORKSPACE_PATH]\HW4\23120252_HW04_AI_Automation_000`

Git root:

`[REDACTED_WORKSPACE_PATH]\HW4`

Branch: master.

Current HEAD:

`a19ff95a3b9cae06a9f1826e6cc17a198a4c725e`

SUT commit:

`85af3ba875c88283615e22cb108f13e2fccaf0e9`

### Current status

FR14:

- 16 implemented cases.
- 12 technically eligible theo đánh giá AI.
- Ba full-suite reports.

FR09:

- 12 implemented cases.
- 12 được đề xuất eligible, một case có oracle một phần.
- Ba full-suite reports.

FR03 Batch 1:

- 7 implemented cases.
- 6 được đề xuất technically eligible.
- A-TC-001 có oracle một phần.
- 21 executions, 0 PASS, 21 FAIL, 0 SKIP.
- Ba intermediate HTML reports.

Git:

- Checkpoint 1–5 đã commit.
- Checkpoint 6 đã chuẩn bị.
- Chưa push remote.

AI Audit:

- ART019 đã được đăng ký.
- Human Review vẫn đang pending.

Mục tiêu phiên này:

1. Hoàn thành Git Checkpoint 6.
2. Xác minh tính đúng đắn của các FR03 failure hiện tại.
3. Hoàn thành ít nhất 12 technically eligible FR03 cases.
4. Tạo ba full-suite HTML reports thực tế.
5. Tạo screenshot evidence an toàn cho các SUT defects.
6. Chuẩn bị Git Checkpoint 7.
7. Sẵn sàng chuyển sang cross-feature verification và hoàn thiện hồ sơ nộp bài.

Không thực hiện lại các giai đoạn đã hoàn thành.

## 2. Git Checkpoint 6

Sinh viên cho phép tạo local commit thứ sáu sau khi kiểm tra staged content và privacy.

Kiểm tra:

- Git root.
- Branch và HEAD.
- Working tree.
- Staged và unstaged changes.
- Untracked files.
- Root .gitignore.
- Checkpoint 6 file list trong tài liệu review FR03.

Chỉ stage những file thực sự thuộc FR03 Batch 1.

Kiểm tra đặc biệt các nội dung có thể chứa:

- Passwords.
- OTP values.
- Reset tokens.
- Authentication cookies.
- Credentials.
- Sensitive local paths.

Không commit raw reports, traces, runtime, database backups hoặc AI logs chứa secrets.

Không sử dụng git add .

Commit message:

`test(fr03): add forgot password and OTP automation tests`

Xác minh commit SHA, message và test-script files thực tế trong commit.

Không push remote.

Nếu một số documentation hoặc evidence files chưa an toàn, giữ chúng local và commit các test-script changes độc lập đã được kiểm tra.

Git commit không đồng nghĩa với Human Review approval.

## 3. AI Logging — Mandatory

Sử dụng AI logging skill hiện có ngay từ đầu phiên.

- Ghi prompt nguyên văn.
- Ghi AI output thực tế.
- Ghi timestamp và artifact IDs.
- Đồng bộ Markdown và DOCX Audit.
- Bảo toàn bản gốc local.
- Giữ PENDING HUMAN REVIEW.
- Không tự gán verdict.
- Không ghi giá trị OTP, password hoặc authentication token thực tế vào log.

## 4. Verify Existing FR03 Failure Validity

Đọc trực tiếp:

- `automation/tests/A-FR03.spec.ts`
- `test-data/A-FR03_batch1.json`
- `supporting/HW02_A_test_basis.md`
- `supporting/FR03_automation_review.md`
- `supporting/automation_feasibility.csv`
- `supporting/automation_design.md`
- SRS liên quan đến FR03.
- Source code SUT.
- HTML reports và error context hiện có.
- Các FR03 bug report drafts.

Bảy cases đã triển khai:

- A-TC-001.
- A-TC-002.
- A-TC-003.
- A-TC-004.
- A-TC-034.
- A-TC-035.
- A-TC-036.

Do cả 21 executions đều FAIL, cần phân tích failure stage của từng case.

Đối với mỗi failure, xác định:

1. Preconditions có được thỏa mãn không.
2. Fixture có hoạt động đúng không.
3. UI action có thực sự được thực thi không.
4. Assertion thất bại tại điều kiện nào.
5. Expected result có căn cứ từ SRS/HW02 không.
6. Actual behavior đã được xác minh đầy đủ chưa.
7. Failure thuộc SUT defect, automation defect, fixture issue hay unresolved oracle.

Không mặc định mọi failure là SUT defect.

Nếu phát hiện automation defect, sửa trong cùng phiên.

Không thay đổi expected result chỉ để tăng PASS rate.

Không sử dụng expected failure.

Không mở thêm vòng review riêng nếu vấn đề có thể giải quyết ngay.

## 5. Resolve A-TC-001 — OTP Format and Randomness

Hiện tại SUT hiển thị OTP bốn chữ số, trong khi requirement được ghi nhận là sáu chữ số.

Đọc nguyên văn test case và SRS để xác định:

- OTP format.
- OTP length.
- Randomness requirement.
- OTP generation behavior.

Phân biệt các assertions độc lập:

- OTP được tạo.
- OTP có định dạng số.
- OTP có đúng sáu chữ số.
- OTP có đáp ứng yêu cầu liên quan đến việc sinh ngẫu nhiên.

Nếu cần khảo sát nhiều lần sinh OTP, chỉ thực hiện trong isolated runtime bằng test accounts.

Không tuyên bố đã chứng minh tính ngẫu nhiên hoặc cryptographic randomness chỉ vì quan sát được một số OTP khác nhau.

Không ghi giá trị OTP thực tế vào public report.

Nếu randomness objective không thể xác minh đầy đủ bằng UI automation, giữ A-TC-001 dưới dạng partial-oracle hoặc supplementary case.

Không tính case này vào 12 eligible cases nếu phạm vi còn thiếu ảnh hưởng đáng kể đến test objective gốc.

Có thể bổ sung test case mới tập trung vào OTP format nếu có requirement độc lập rõ ràng, nhưng không tính trùng cùng objective để tăng số lượng hình thức.

## 6. Resolve Missing Confirm Password Dependency

Các cases A-TC-005–010 được đề xuất cho batch tiếp theo nhưng có thể phụ thuộc vào confirm password input đang thiếu.

Đọc từng test case gốc.

Phân loại:

- Có thể thực hiện đầy đủ qua UI hiện tại.
- Có thể kiểm tra một requirement độc lập mà không cần confirm password.
- Bị chặn do chức năng bắt buộc không tồn tại.
- Có oracle không rõ ràng.

Không tạo locator giả.

Không giả lập confirm password input bằng cách sửa DOM.

Không sửa source SUT.

Không đánh dấu test đã kiểm tra password mismatch nếu không có trường confirm password.

Không coi nhiều cases bị chặn bởi cùng một missing input là nhiều test cases độc lập đã được tự động hóa đầy đủ.

Đối với cases bị chặn, ghi rõ:

- Original Test Case ID.
- Missing functionality.
- Requirement reference.
- Reason not fully automatable.
- Replacement case nếu có.

Ưu tiên sử dụng reserve cases có oracle rõ ràng.

## 7. Select Additional FR03 Cases

Mục tiêu là ít nhất 12 technically eligible FR03 cases.

Hiện tại có sáu cases được đề xuất eligible và một case partial-oracle.

Cần triển khai thêm ít nhất sáu cases đủ điều kiện, hoặc nhiều hơn nếu review làm giảm số lượng eligible hiện tại.

Đọc 38 HW02 test cases và chọn các objective còn khả thi.

Ưu tiên:

- Incorrect OTP.
- Empty OTP.
- Invalid OTP format.
- OTP expiration nếu fixture khả thi.
- Password policy boundaries.
- Empty new password.
- Password reset success.
- Authentication với mật khẩu mới.
- Authentication với mật khẩu cũ sau reset.
- OTP reuse nếu requirement quy định.
- Reset state hoặc navigation behavior nếu có objective độc lập.

Đây chỉ là các nhóm định hướng.

Không tự đặt requirement hoặc suy đoán nội dung Test Case ID.

Không ép sử dụng A-TC-005–010 nếu chúng phụ thuộc vào chức năng không tồn tại.

Nếu không đủ cases phù hợp từ HW02, có thể bổ sung NEW HW04 TEST CASES dựa trên requirement FR03 rõ ràng.

Các case mới phải:

- Có ID riêng, ví dụ A-HW04-001.
- Có requirement reference.
- Có objective độc lập.
- Có concrete test data.
- Có expected result rõ ràng.
- Có rationale giải thích vì sao cần bổ sung.
- Được đánh dấu NEW HW04.
- Chờ sinh viên review.

Không giả mạo nguồn gốc HW02.

Không tạo nhiều tests trùng objective chỉ để đạt số lượng.

## 8. Convert Password Policy Observation into Formal Tests

Khảo sát Chromium trước đó cho thấy SUT từ chối một mật khẩu thỏa policy và chấp nhận một giá trị theo điều kiện khác.

Đọc:

`bugs/FR03-password-policy-draft.md`

Đối chiếu trực tiếp với:

- Password policy trong SRS.
- HW02 test cases.
- Frontend validation.
- Backend validation.
- Actual reset behavior.

Không khẳng định password policy defect chỉ dựa trên một khảo sát chưa có đầy đủ evidence.

Nếu có requirement rõ ràng, triển khai các test cases kiểm tra:

- Valid password theo specification.
- Invalid password theo specification.
- Boundary values phù hợp.
- Reset result.
- Authentication behavior nếu objective yêu cầu.

Sử dụng test account riêng.

Phân biệt lỗi do password policy với lỗi do OTP, missing confirm password hoặc setup.

Nếu một positive reset case thất bại vì SUT từ chối mật khẩu hợp lệ, giữ FAIL.

Không sử dụng password không thỏa SRS để tạo một positive case PASS giả tạo.

Nếu cần khảo sát successful reset theo actual SUT behavior nhằm hiểu implementation, ghi rõ đây là diagnostic experiment, không tính là conformance test theo SRS.

## 9. Account and OTP Fixture Safety

Kế thừa fixture strategy hiện có:

- Mỗi test tạo account riêng.
- Unique marker.
- Cleanup theo ID.
- Isolated runtime.
- Không thay đổi password của seed accounts.

Kiểm tra các bảng liên quan:

- Users.
- OTP/reset records nếu có.
- Session hoặc token state nếu được lưu trong database.

Nếu OTP state chỉ tồn tại trong memory, ghi rõ cơ chế xác minh và giới hạn cleanup.

Không tuyên bố toàn bộ database unchanged nếu chỉ kiểm tra users.

Đảm bảo test cases độc lập và có thể chạy lại.

Đối với expired OTP:

- Chỉ kiểm tra expiry theo requirement thực tế.
- Ưu tiên fixture hoặc cơ chế kiểm soát thời gian phù hợp với SUT.
- Không sửa source SUT.
- Không sử dụng fixed sleep dài nếu có phương án an toàn hơn.

Nếu expiry fixture không khả thi, chọn reserve case.

Không gửi OTP, password hoặc dữ liệu tài khoản tới dịch vụ ngoài môi trường kiểm thử.

## 10. Implement FR03 Final Batch

Mở rộng:

`automation/tests/A-FR03.spec.ts`

Hoàn thiện external JSON dataset.

Có thể đổi tên dataset từ batch1 thành tên chính thức nếu cần, đồng thời cập nhật references.

Yêu cầu:

- Playwright Test.
- TypeScript.
- External JSON data.
- Test Case ID trong test title.
- Requirement traceability.
- Runtime-verified locators.
- Independent test cases.
- Safe account fixtures.
- Safe OTP handling.
- Auto-retrying assertions.
- Không fixed sleep tùy tiện.
- Không test.only.
- Không unexplained test.skip.
- Không phụ thuộc thứ tự chạy.

FR03 suite phải có ít nhất ba distinct assertion patterns.

Ví dụ:

- Visibility.
- Text.
- Input attribute.
- Format hoặc length.
- Navigation.
- Authentication state.
- Persistent state.

Không tính nhiều assertions trùng một objective thành nhiều test cases độc lập.

Các test inputs liên quan credentials phải sử dụng fixture values hoặc references thích hợp.

Không hardcode secrets vào public dataset.

## 11. Improve Assertion Completeness

Đối với các cases có nhiều expected results độc lập, sử dụng soft assertions khi phù hợp để thu thập đầy đủ evidence.

Giữ hard assertions cho các preconditions bắt buộc.

Không tiếp tục thực hiện các bước không còn hợp lệ sau khi precondition thất bại.

Phân biệt:

- Feature không tồn tại.
- Feature tồn tại nhưng behavior sai.
- Locator không tìm thấy.
- Locator không đủ khả năng xác minh expected result.
- Automation timeout.

Không kết luận một UI element không tồn tại chỉ vì locator tùy ý không tìm được phần tử.

Kiểm tra DOM và locator coverage khi cần.

## 12. Restore Safe Screenshot Evidence for FR03

FR03 public profile hiện tắt screenshot, trace và video để tránh lộ OTP/password.

Tuy nhiên, HW04 yêu cầu screenshot minh chứng cho bugs.

Cần chuẩn bị screenshot evidence an toàn cho các confirmed defects.

Ưu tiên:

- Chụp đúng UI state tại thời điểm defect xuất hiện.
- Mask password fields.
- Mask OTP values.
- Mask email hoặc account identifiers nếu cần.
- Mask session/reset tokens hoặc thông tin xác thực hiển thị.
- Không thu trace hoặc video trong public profile.

Đối với defect OTP length, cần bảo toàn bằng chứng về số chữ số mà không công khai OTP thực tế.

Có thể sử dụng:

- Assertion evidence chỉ hiển thị actual length.
- Screenshot với vùng OTP được che.
- Chú thích rõ ràng về dữ liệu đã được che và actual length đã đo.

Không chỉnh sửa screenshot để giả lập hành vi của SUT.

Nếu sử dụng redaction sau khi chụp:

- Giữ ảnh gốc local.
- Ghi rõ vùng bị che.
- Không làm mất bằng chứng chính.
- Kiểm tra trực quan ảnh cuối cùng.

Không cần bật lại screenshot tự động cho toàn bộ suite nếu screenshot có kiểm soát theo từng defect an toàn hơn.

Không sử dụng screenshot minh họa giả thay cho execution evidence.

## 13. Full FR03 Regression

Sau khi đạt ít nhất 12 technically eligible cases hoặc đã thực hiện các phương án khả thi có căn cứ:

- Chạy `npx tsc --noEmit`.
- Kiểm tra Playwright discovery.
- Kiểm tra unique Test Case IDs.
- Kiểm tra test.only/test.skip.
- Chạy Chromium trước.
- Sửa automation defects nếu có.
- Chạy Firefox và WebKit tuần tự.

Kiểm tra fixture và runtime trước mỗi browser.

Phân loại mọi failure:

- SUT defect.
- Automation defect.
- Fixture issue.
- Environment issue.
- Unresolved oracle.

Không yêu cầu phải có test PASS chỉ để làm đẹp báo cáo.

Nếu toàn bộ suite tiếp tục FAIL nhưng tất cả failures có căn cứ từ SRS và assertions đáng tin cậy, báo cáo đúng kết quả thực tế.

Không sửa source SUT.

Không giảm assertion coverage để đạt PASS.

Xác minh account cleanup và SQLite integrity sau mỗi browser.

## 14. Generate Three Official FR03 Reports

Sử dụng public reporting profile hiện có.

Tạo ba full-suite HTML reports:

- A-FR03 / Chromium.
- A-FR03 / Firefox.
- A-FR03 / WebKit.

Mỗi report phải được tạo từ execution thực tế và hiển thị:

- Run by: 23120252.
- ISO timestamp.
- Feature ID.
- Browser.
- Test results.

Không ghi đè intermediate reports.

Nếu có supplementary tests, báo cáo riêng số lượng technically eligible và supplementary.

Sử dụng report redaction utility hiện có khi phù hợp.

Bảo toàn:

- Test IDs.
- PASS/FAIL results.
- Execution timestamps.
- Actual assertion evidence.
- Attachment integrity, ngoại trừ redaction được ghi nhận rõ ràng.

Mở lại cả ba reports và kiểm tra hoạt động thực tế.

Nếu chưa đạt 12 eligible cases hoặc còn privacy blocker nghiêm trọng, đánh dấu report candidates thay vì final submission set.

## 15. Privacy Verification

Kiểm tra tất cả nội dung dự kiến công khai:

- HTML.
- Embedded report data.
- Error context.
- Assertion messages.
- Test step titles.
- Screenshots.
- JSON datasets.
- Bug report drafts.
- AI logs.
- Markdown và DOCX audit.

Kiểm tra:

- Passwords.
- OTP values.
- Reset tokens.
- Session tokens.
- Cookies.
- Authorization headers.
- Credentials.
- Sensitive local paths.

Không in secrets phát hiện được vào terminal hoặc AI output.

Kiểm tra trực quan mọi screenshot dự kiến công khai.

Bảo toàn bản gốc local.

Không tuyên bố an toàn tuyệt đối dựa trên automated scan.

## 16. Final FR03 Eligibility Matrix

Cập nhật:

`supporting/FR03_automation_review.md`

Đối với mỗi case, ghi:

- Test Case ID.
- Source: HW02 hoặc NEW HW04.
- Requirement reference.
- Original objective.
- External JSON data.
- UI execution coverage.
- Assertion mapping.
- Fixture validity.
- Execution result.
- Failure classification.
- Technical eligibility.
- Remaining limitations.
- Human review status.

Phân biệt:

1. Technical eligibility.
2. Execution result.
3. Human approval.

Nếu chưa đủ 12 eligible cases, ưu tiên giải quyết hoặc bổ sung replacement cases trong cùng phiên.

Không dừng lại chỉ với danh sách CONDITIONAL nếu vẫn còn phương án phù hợp.

Không tự approve AI artifacts.

## 17. Finalize FR03 Defect Drafts

Review sáu bug drafts hiện có.

Đối với từng draft, phân loại:

- Confirmed SUT defect.
- Potential discrepancy.
- Automation limitation.
- Unresolved oracle.
- Duplicate root cause.

Chỉ giữ confirmed defect nếu có requirement reference và execution evidence đáng tin cậy.

Mỗi confirmed defect cần:

- Defect title.
- Requirement reference.
- Test Case ID.
- Preconditions.
- Reproduction steps.
- Expected result.
- Actual result.
- Environment.
- Browser.
- Screenshot evidence đã kiểm tra privacy.
- Severity và priority đề xuất.
- Remaining uncertainty.

Không tuyên bố security vulnerability nghiêm trọng nếu evidence chỉ chứng minh UI discrepancy.

Không tạo nhiều bug reports cho cùng một root cause.

Không tạo GitHub Issues trong phiên này.

## 18. Prepare Git Checkpoint 7

Sau khi hoàn thành FR03:

- Kiểm tra Git status.
- Kiểm tra tracked/untracked files.
- Kiểm tra diff.
- Xác định chính xác phạm vi Final Batch.
- Kiểm tra privacy.
- Chuẩn bị danh sách stage.

Commit message đề xuất:

`test(fr03): complete password reset automation and cross-browser coverage`

Checkpoint 7 phải chứa thay đổi test scripts thực tế.

Không tạo commit thứ bảy trong phiên này.

Không push remote.

## 19. Cross-Feature Readiness Summary

Chỉ tổng hợp các kết quả hiện có, chưa thực hiện full regression cả ba features trong phiên này.

Lập bảng:

| Feature | Implemented | Eligible | Supplementary | Browsers | Full reports | Remaining blockers |

Đối chiếu tổng số:

- Ít nhất 12 cases mỗi feature.
- Ít nhất 36 technically eligible cases toàn bài.
- External data cho cả ba features.
- Ít nhất ba assertion patterns mỗi feature.
- Chín feature-browser HTML reports.
- Git commits hiện có.
- Confirmed defects.
- AI artifacts.
- Human Review pending.

Ghi riêng các vấn đề còn tồn đọng từ FR14 và FR09, đặc biệt:

- Hai NEW HW04 cases của FR14.
- B-TC-015 có oracle một phần.
- Public report privacy.
- AI audit review.

Không tự tuyên bố đủ 36 fully eligible cases nếu vẫn còn thiếu căn cứ.

Không quay lại sửa FR14/FR09 trong phiên này.

## 20. AI Logging and Documentation

Sử dụng logging skill hiện có.

Ghi lại:

- Prompt nguyên văn.
- AI output thực tế.
- Artifact IDs.
- Các lỗi AI-generated code.
- Các code refinements.
- Lý do chỉnh sửa.
- Các limitations còn tồn tại.

Đồng bộ AI Audit Markdown và DOCX.

Không sửa template gốc của giảng viên.

Không viết nhận xét Human Review dưới danh nghĩa sinh viên.

Các thông tin này sẽ được sử dụng cho AI Critique và phần Human Review cuối bài.

## 21. Scope

Không:

- Thực hiện lại Phase 0–3.
- Mở lại FR14 hoặc FR09 refinement.
- Sửa source SUT.
- Thay đổi SUT commit.
- Reset database gốc.
- Thay đổi tài khoản production hoặc tài khoản cá nhân.
- Tạo evidence giả.
- Nới lỏng oracle để tăng PASS rate.
- Tự approve AI artifacts.
- Tự chấm điểm.
- Tạo GitHub Issues.
- Push remote.
- Tạo commit hình thức.

Ưu tiên hoàn thành các công việc kỹ thuật trong cùng phiên.

Không dành thêm nhiều vòng review cho một case không khả thi nếu có reserve case phù hợp.

## 22. Final Report

Báo cáo:

1. Git Checkpoint 6 status và commit SHA.
2. FR03 TECHNICAL STATUS: PASS / PARTIAL / FAIL.
3. Tổng implemented cases.
4. Tổng technically eligible cases.
5. Eligible Test Case IDs.
6. Supplementary và excluded cases.
7. Các cases mới hoặc replacements.
8. Kết luận về 21 failures của Batch 1.
9. Kết quả execution của full FR03 suite trên từng browser.
10. Tổng executed, passed, failed và skipped.
11. Ba full-suite HTML report paths.
12. Metadata verification.
13. Account, OTP và password fixture cleanup.
14. Confirmed defects và potential discrepancies.
15. Screenshot evidence đã kiểm tra privacy.
16. Các limitations còn tồn tại.
17. Files created or modified.
18. AI Audit artifact IDs.
19. Git Checkpoint 7 readiness.
20. Cross-feature readiness summary.
21. Những nội dung thực sự cần sinh viên review.

## 23. Completion Criteria

Mục tiêu cuối phiên:

- Git Checkpoint 6 đã commit nếu có thể thực hiện an toàn.
- FR03 có ít nhất 12 technically eligible cases.
- Ba full-suite FR03 HTML reports thực tế.
- External JSON dataset.
- Ít nhất ba distinct assertion patterns.
- Account fixture và cleanup đã kiểm chứng.
- Bug screenshot evidence phù hợp.
- Privacy verification.
- Git Checkpoint 7 được chuẩn bị.
- Cả ba features sẵn sàng bước sang final verification về mặt kỹ thuật, hoặc các blocker còn lại được xác định chính xác.

Không yêu cầu mọi test cases phải PASS.

Không tự xác nhận Human Review.

Thực hiện trực tiếp trên filesystem và isolated runtime hiện có.

Dừng lại sau khi hoàn thành FR03 và chuẩn bị Git Checkpoint 7.

- **AI final response (verbatim):**

**Checkpoint 6 đã commit:** `47070b03525493d09bf608194f0da067af81bf21`. Commit chứa script FR03 Batch 1 và các file liên quan đã kiểm tra; chưa push và không đồng nghĩa human approval.

**FR03 TECHNICAL STATUS: PARTIAL.** Suite hiện có **13 case**, trong đó AI đề xuất **9 technically eligible** và giữ **4 case supplementary/conditional**. Chưa đạt mục tiêu 12 eligible: trường xác nhận mật khẩu bị thiếu làm các quy trình reset HW02 gốc không thực hiện đầy đủ; các oracle về tính ngẫu nhiên, màu sắc và Tab WebKit còn giới hạn. Không tính các phần kiểm tra trùng hoặc thiếu precondition để đủ số lượng.

- Eligible đề xuất: `A-TC-002`, `003`, `004`, `034`, `035`, `036` và `A-HW04-001`, `002`, `003`.
- Supplementary/conditional: `A-TC-001` — chưa chứng minh tính ngẫu nhiên; `A-TC-037` — chưa kiểm tra toàn bộ ngôn ngữ và màu dùng heuristic; `A-TC-038` — kết quả WebKit cần xác minh cấu hình keyboard; `A-HW04-004` — kết quả PASS có thể bị ảnh hưởng bởi thiếu confirmation.
- Case mới: `A-TC-037`, `A-TC-038` và bốn case `A-HW04-001`–`004`; các ID HW04 được ghi rõ là case mới, không giả nhận nguồn HW02.

| Browser | Executed | PASS | FAIL | SKIP |
|---|---:|---:|---:|---:|
| Chromium | 13 | 3 | 10 | 0 |
| Firefox | 13 | 3 | 10 | 0 |
| WebKit | 13 | 2 | 11 | 0 |
| **Tổng** | **39** | **8** | **31** | **0** |

`A-HW04-002` và `003` PASS trên cả ba browser; `A-TC-038` PASS trên Chromium/Firefox và FAIL trên WebKit do Tab bỏ qua các link. Đây có thể là hành vi cấu hình keyboard của WebKit, **chưa xác nhận là lỗi SUT**. Các case còn lại FAIL trên cả ba browser. Một false failure Tab trong lượt thử ban đầu đã được sửa bằng cách đặt lại điểm bắt đầu focus; không sửa expected result.

Review 21 failure Batch 1 cho thấy UI thực sự đã được thao tác và các failure có căn cứ ở những điều kiện được kiểm tra: OTP hiển thị bốn chữ số thay vì sáu, input email có kiểu text, thiếu trường xác nhận và các sai lệch UI khác. Tuy nhiên, locator thông báo lỗi và chỉ báo bước chưa bao phủ mọi cách triển khai có thể có; hai kết luận này vẫn cần sinh viên review. Case policy hợp lệ phát hiện SUT gắn nhãn yếu cho giá trị thỏa policy; case policy âm ghi nhận password của tài khoản thử đã thay đổi, nhưng vẫn được phân loại conditional do thiếu confirmation.

Ba full-suite **report candidates**: [Chromium]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/reports/html/public/full/A-FR03/chromium/2026-12-05T06-07-35-844Z-zkijnV-redacted/index.html), [Firefox]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/reports/html/public/full/A-FR03/firefox/2026-12-05T06-08-54-786Z-TojoCY-redacted/index.html), [WebKit]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/reports/html/public/full/A-FR03/webkit/2026-12-05T06-10-26-259Z-BVuQB2-redacted/index.html). Đã mở lại cả ba và kiểm tra 13 ID, Student ID, timestamp ISO, feature và browser. Bản che đường dẫn giữ nguyên kết quả và attachment; bản gốc vẫn ở local.

Đã xem trực quan **20 ảnh screenshot phân biệt** trên ba browser. Ảnh được chụp từ UI thực tế, che ô nhập và vùng OTP; [ví dụ ảnh form reset đã che]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/reports/html/public/full/A-FR03/chromium/2026-12-05T06-07-35-844Z-zkijnV-redacted/data/3dbfd803fc8d3299e3b05e866ef9cd88d9918d1b.png). Độ dài OTP nằm trong assertion; ảnh không hiển thị nội dung alert đã đóng. Scan giới hạn không thấy credential seed, mẫu password sinh thử, OTP hiển thị, JWT, cookie/header hoặc đường dẫn máy theo các mẫu đã kiểm tra. **Evidence vẫn cần review privacy trước khi công khai.**

Mỗi browser dùng tài khoản tạm riêng; sau chạy snapshot toàn bảng users khớp trước chạy, còn hai user ban đầu, không còn fixture và SQLite integrity `ok`. Reset token nằm trong row của tài khoản tạm và được xóa cùng row; không khẳng định toàn bộ database không đổi. TypeScript, discovery và 13 ID duy nhất đạt; không có `test.only` hoặc `test.skip`.

| Feature | Implemented | Eligible đề xuất | Full reports | Vướng mắc chính |
|---|---:|---:|---:|---|
| FR14 | 16 | 12 | 3 | Hai case HW04 mới và evidence chờ review |
| FR09 | 12 | 12 | 3 | B-TC-015 có oracle một phần |
| FR03 | 13 | 9 | 3 candidates | Confirmation, oracle một phần, Tab WebKit và privacy |

Tổng **33 candidate** gồm cả oracle một phần của FR09, chưa đủ căn cứ tuyên bố 36 fully eligible. Không chạy lại regression toàn bộ ba feature trong phiên này.

Các thay đổi và phân loại chi tiết nằm trong [test script]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/automation/tests/A-FR03.spec.ts), [dataset]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/test-data/A-FR03_batch1.json) và [review FR03]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/FR03_automation_review.md), cùng tám bug draft. AI Audit **ART020 / HW04-I022 — PENDING HUMAN REVIEW**, Markdown và DOCX đã đồng bộ. Log gốc còn các đường dẫn local nên chưa được công khai.

**Checkpoint 7 đã chuẩn bị, chưa stage, commit hoặc push.** Danh sách file có trong review; message đề xuất `test(fr03): complete password reset automation and cross-browser coverage` cần được cân nhắc vì suite vẫn PARTIAL. Cần sinh viên review eligibility, missing confirmation, Tab WebKit, các defect và privacy trước khi quyết định checkpoint và bước final verification.

- **Affected paths:** automation/tests/A-FR03.spec.ts, test-data/A-FR03_batch1.json, supporting/FR03_automation_review.md, bugs/FR03-*-draft.md, reports/html/public/full/A-FR03/, ai/AI_Audit_Report.md, ai/AI-02_AI_Audit_Report_Working.docx, ai/prompt_log.md; local Git checkpoint 6.
- **Human review:** PENDING HUMAN REVIEW.


## HW04-I023

- **Tool/model:** OpenAI Codex GPT-6
- **Date/time:** 2026-12-05 13:40, Asia/Saigon (UTC+07:00)
- **User prompt (verbatim from attached pasted text):**

~~~text
# TASK: Git Checkpoint 7 & Close Remaining Automation Coverage Gaps

## 1. Context

Tiếp tục HW04 – Automation Testing từ ART020 / HW04-I022.

Project:

`[REDACTED_WORKSPACE_PATH]\HW4\23120252_HW04_AI_Automation_000`

Git root:

`[REDACTED_WORKSPACE_PATH]\HW4`

Current HEAD:

`47070b03525493d09bf608194f0da067af81bf21`

Branch: master.

SUT commit:

`85af3ba875c88283615e22cb108f13e2fccaf0e9`

### Current technical status

FR14:

- 16 implemented cases.
- 12 technically eligible theo đánh giá AI.
- 48 executions: 36 PASS, 12 FAIL.

FR09:

- 12 implemented cases.
- 11 cases có oracle đầy đủ theo đánh giá hiện tại.
- B-TC-015 có oracle một phần.
- 36 executions: 27 PASS, 9 FAIL.

FR03:

- 13 implemented cases.
- 9 technically eligible theo đánh giá AI.
- 4 supplementary/conditional cases.
- 39 executions: 8 PASS, 31 FAIL.

Overall:

- 41 implemented scripts.
- 32 cases có oracle đầy đủ theo cách đánh giá thận trọng.
- 33 candidates nếu tính B-TC-015.
- 9 full-suite HTML report candidates.
- 6 local Git commits.
- ART001–ART020 đang chờ Human Review.

Không thực hiện lại các giai đoạn đã hoàn thành.

Mục tiêu phiên này là đóng các khoảng trống automation coverage và chuẩn bị bước Final Technical Verification.

## 2. Mandatory AI Logging

Sử dụng AI logging skill hiện có ngay từ đầu phiên.

- Ghi prompt nguyên văn.
- Ghi output thực tế.
- Đăng ký artifact IDs và timestamps.
- Đồng bộ Markdown và DOCX Audit.
- Giữ PENDING HUMAN REVIEW.
- Bảo toàn bản gốc local.
- Không ghi credentials, OTP, reset token hoặc session token vào log.
- Không tự approve artifacts.

## 3. Git Checkpoint 7

Sinh viên cho phép tạo local commit thứ bảy cho phần FR03 đã triển khai, với điều kiện staged content được kiểm tra an toàn.

Kiểm tra:

- Git root.
- Current HEAD.
- Branch.
- Working tree.
- Existing staged files.
- Tracked và untracked files.
- Checkpoint 7 file list trong FR03 review.
- Root .gitignore.
- Evidence và audit privacy.

Do FR03 vẫn PARTIAL, không sử dụng commit message khẳng định đã hoàn thành toàn bộ password reset suite.

Commit message:

`test(fr03): expand reset coverage and add masked defect evidence`

Chỉ stage những file thuộc phạm vi checkpoint.

Checkpoint phải chứa thay đổi test-script thực tế.

Không sử dụng git add .

Không commit:

- SUT repository.
- Runtime.
- SQLite databases.
- Database backups.
- Credentials.
- Raw authentication traces.
- Logs chứa secrets.
- Reports chưa được kiểm tra.
- node_modules.

Kiểm tra staged diff trước khi commit.

Xác minh commit SHA, message và danh sách file thực tế.

Không push remote.

Không đánh đồng Git commit với Human Review approval.

Nếu tài liệu hoặc evidence chưa an toàn, giữ chúng local và tiếp tục commit những test-script changes độc lập đã kiểm tra.

## 4. Read FR03 Requirements and Current Coverage

Đọc trực tiếp:

- `supporting/HW02_A_test_basis.md`
- `supporting/automation_feasibility.csv`
- `supporting/automation_design.md`
- `supporting/FR03_automation_review.md`
- `automation/tests/A-FR03.spec.ts`
- FR03 JSON dataset.
- SRS liên quan.
- Source code và runtime behavior của FR03.

Chín cases được đề xuất eligible hiện tại:

- A-TC-002.
- A-TC-003.
- A-TC-004.
- A-TC-034.
- A-TC-035.
- A-TC-036.
- A-HW04-001.
- A-HW04-002.
- A-HW04-003.

Đọc objective thực tế của từng case trước khi thiết kế thêm tests, đặc biệt ba NEW HW04 cases.

Không tạo case mới trùng với objective đã được kiểm thử.

Không review lại toàn bộ chín eligible cases trừ khi phát hiện vấn đề ảnh hưởng trực tiếp đến tính đúng đắn.

## 5. Resolve Remaining FR03 Coverage

Mục tiêu: ít nhất 12 technically eligible FR03 cases.

Cần bổ sung ít nhất ba cases đủ điều kiện.

Ưu tiên hai hướng:

1. Hoàn thiện conditional cases có thể giải quyết khách quan.
2. Bổ sung reserve hoặc NEW HW04 cases có objective độc lập.

Không tiếp tục phân tích một conditional case qua nhiều vòng nếu có phương án thay thế phù hợp.

### 5.1. A-TC-001 — OTP Randomness

Giữ assertion OTP length theo specification.

Phân biệt:

- OTP tồn tại.
- OTP gồm ký tự số.
- OTP có đúng số chữ số.
- OTP randomness.

Không tuyên bố chứng minh randomness chỉ bằng một hoặc vài lần sinh OTP.

Nếu không thể xác minh đầy đủ original objective, giữ supplementary.

Không dành phần lớn phiên làm việc để giải quyết randomness.

### 5.2. A-TC-037 — Language and Color

Chỉ hoàn thiện nếu requirement có oracle khách quan.

Không tự đặt exact color codes.

Không dùng heuristic thiếu căn cứ để chuyển case thành ELIGIBLE.

Nếu cần kiểm tra ngôn ngữ trên nhiều thành phần nhưng không thể xác minh đầy đủ, giữ supplementary.

### 5.3. A-TC-038 — Keyboard Navigation

Xác minh WebKit keyboard navigation behavior.

Kiểm tra:

- Browser configuration.
- Điểm bắt đầu focus.
- DOM focus order.
- tabindex.
- Actual interactive elements.
- Phạm vi yêu cầu của test case gốc.

Không thay đổi DOM hoặc tabindex của SUT.

Không bỏ qua các elements thuộc original objective để test PASS.

Nếu hành vi WebKit xuất phát từ browser configuration, ghi rõ bằng chứng và giới hạn.

Không coi lỗi môi trường browser là SUT defect.

Nếu không thể giải quyết khách quan, giữ supplementary.

### 5.4. A-HW04-004 — Password Confirmation Dependency

Đối chiếu requirement và objective.

Nếu missing confirmation làm cho original objective không thể được kiểm tra đầy đủ, giữ supplementary.

Không coi việc password không đổi hoặc thay đổi là đủ bằng chứng nếu preconditions không được thỏa mãn.

Không tạo locator hoặc DOM element giả.

## 6. Design at Least Three Additional Eligible FR03 Cases

Đọc 38 HW02 cases và SRS để tìm các requirements chưa được kiểm thử đầy đủ.

Ưu tiên objective không phụ thuộc trực tiếp vào Confirm Password.

Các hướng có thể xem xét, chỉ khi có requirement tương ứng:

- OTP input validation.
- Incorrect OTP rejection.
- Empty OTP rejection.
- Invalid OTP format.
- OTP expiration.
- Reset request state.
- Password policy boundaries.
- Account state sau reset request bị từ chối.
- Authentication state sau thao tác không hợp lệ.
- Navigation hoặc cancellation behavior.
- Các accessibility requirements có oracle khách quan.

Đây là các hướng lựa chọn, không phải requirements được mặc định là tồn tại.

Không suy đoán objective từ Test Case ID.

Kiểm tra xem objective đã được bao phủ bởi A-HW04-001–004 hay chưa.

Nếu có HW02 case phù hợp, ưu tiên sử dụng case gốc.

Nếu không đủ, tạo NEW HW04 cases với ID riêng, tiếp nối các ID hiện có.

Mỗi case mới phải có:

- Requirement reference.
- Original requirement text hoặc trích dẫn phù hợp.
- Objective độc lập.
- Preconditions.
- External JSON test data.
- Expected results.
- UI flow.
- Assertion mapping.
- Setup và cleanup.
- Rationale.

Không thiết kế expected result dựa trên actual SUT implementation.

Không tạo ba cases trùng hành vi chỉ để đủ số lượng.

Không tính API-only tests vào yêu cầu web frontend automation.

Không dùng password hoặc OTP không hợp lệ theo SRS để giả tạo successful conformance test.

Nếu case bắt buộc đi qua chức năng đang thiếu, ghi rõ không thể automate đầy đủ và chọn phương án khác.

## 7. Fixture Safety and Implementation

Mở rộng:

`automation/tests/A-FR03.spec.ts`

Hoàn thiện external JSON dataset.

Kế thừa framework hiện có.

Yêu cầu:

- Playwright TypeScript.
- Runtime-verified locators.
- Test Case ID trong test title.
- External JSON test data.
- Independent test accounts.
- OTP handling an toàn.
- Safe cleanup theo ID.
- Auto-retrying assertions.
- Không fixed sleep tùy tiện.
- Không test.only.
- Không unexplained test.skip.
- Không phụ thuộc thứ tự chạy.
- Ít nhất ba distinct assertion patterns.

Mỗi test phải kiểm tra đúng hành vi chính qua UI.

API/database chỉ sử dụng cho setup, cleanup hoặc supplementary verification phù hợp.

Không sửa source code SUT.

Không reset database gốc.

Không thay đổi seed user passwords.

Không gửi thông tin tài khoản tới dịch vụ bên ngoài.

Nếu một test FAIL, phân biệt rõ:

- SUT defect.
- Automation defect.
- Fixture issue.
- Environment issue.
- Unresolved oracle.

Sửa automation defects có căn cứ ngay trong phiên.

Không nới lỏng expected results để tăng PASS rate.

## 8. Close FR09 Oracle Gap

Review riêng B-TC-015.

Đọc nguyên văn expected results của HW02 và SRS.

Xác định liệu việc kiểm tra coupon được chấp nhận tại subtotal 300.001 VND đã đáp ứng đầy đủ objective boundary hay chưa.

Nếu test objective còn yêu cầu kiểm tra discount amount và final total chính xác:

- Xác định những điều kiện có thể kiểm tra mà không tự đặt rounding rule.
- Giữ các assertions có căn cứ.
- Ghi rõ những điều kiện không thể xác minh vì specification chưa quy định.

Không tự tạo rounding policy.

Nếu B-TC-015 vẫn chỉ có partial oracle, giữ case dưới dạng supplementary hoặc partial-coverage case.

Bổ sung ít nhất một FR09 reserve case có objective rõ ràng từ 41 HW02 cases.

Ưu tiên case:

- Chưa được kiểm thử.
- Có expected result khách quan.
- Có fixture đơn giản.
- Có thể thực hiện đầy đủ qua UI.
- Không trùng objective hiện có.
- Không phụ thuộc vào rounding rule chưa được quy định.

Nếu cần, tạo NEW HW04 case có requirement reference và ID riêng.

Mục tiêu là có ít nhất 12 FR09 cases với oracle đầy đủ, ngoài các partial-oracle cases nếu cần.

Không mở lại toàn bộ FR09 refinement.

## 9. Preserve FR14

FR14 hiện có 12 technically eligible cases theo đánh giá AI.

Không thay đổi test scripts FR14 nếu không phát hiện regression hoặc blocker nghiêm trọng.

Giữ hai NEW HW04 cases ở trạng thái chờ sinh viên review.

Không tự xác nhận Human Review.

## 10. Execute Updated Suites

Sau khi hoàn thiện FR03 và FR09 coverage:

- Chạy `npx tsc --noEmit`.
- Kiểm tra Playwright discovery.
- Kiểm tra unique Test Case IDs.
- Kiểm tra test.only và test.skip.
- Chạy các cases mới trên Chromium.
- Sửa automation defects có căn cứ.

Sau đó chạy full suite của từng feature đã thay đổi trên cả ba browsers:

1. Chromium.
2. Firefox.
3. WebKit.

Thực thi tuần tự.

Kiểm tra runtime trước khi chạy.

Xác minh các fixture liên quan trước và sau execution.

Kiểm tra SQLite integrity.

Không khẳng định toàn bộ database unchanged nếu chỉ kiểm tra một số bảng.

Không cần chạy lại FR14 nếu script và shared infrastructure không thay đổi và reports hiện có vẫn đại diện đúng phiên bản suite.

Nếu thay đổi shared infrastructure ảnh hưởng FR14, phải kiểm tra regression tương ứng.

## 11. Generate Updated Full-Suite Reports

Sử dụng public reporting profile hiện có.

Tạo reports mới cho các features có thay đổi test scripts.

Mỗi feature có ba reports thực tế, tương ứng ba browsers.

Metadata bắt buộc:

- Run by: 23120252.
- ISO timestamp.
- Feature ID.
- Browser.
- Test results.

Không ghi đè reports cũ.

Sử dụng report redaction utility hiện có khi phù hợp.

Không tạo lại reporting infrastructure.

Mở và kiểm tra từng report.

Đối chiếu:

- Test Case IDs.
- Executed count.
- Passed count.
- Failed count.
- Skipped count.
- Timestamp.
- Browser.
- Feature.
- Attachment availability.

Không chỉnh sửa kết quả execution.

Không tuyên bố report chính thức nếu chưa đủ coverage hoặc còn privacy blocker nghiêm trọng.

## 12. Evidence Privacy and Bug Screenshots

Kế thừa cách chụp screenshot có kiểm soát của ART020.

Kiểm tra:

- Passwords.
- OTP values.
- Reset tokens.
- Session cookies.
- Authentication headers.
- Credentials.
- Sensitive local paths.

Public profile không thu raw traces/video nhạy cảm.

Giữ ảnh chụp thực tế cho các confirmed defects.

Mask vùng chứa thông tin xác thực nhưng không che mất evidence cần chứng minh.

Kiểm tra trực quan screenshots mới dự kiến công khai.

Bảo toàn raw evidence local.

Kiểm tra HTML reports và embedded data.

Không tuyên bố an toàn tuyệt đối chỉ dựa trên automated scan.

Không công khai AI logs gốc nếu chưa review privacy.

## 13. Update Defect Classification

Cập nhật bug report drafts liên quan đến các test cases mới.

Phân biệt:

- Confirmed SUT defect có requirement và execution evidence.
- Potential discrepancy.
- Automation limitation.
- Environment issue.
- Unresolved oracle.

Không tự xác nhận WebKit keyboard behavior là SUT defect.

Không tạo thêm bug reports trùng root cause.

Không chuyển conditional tests thành confirmed defects khi evidence chưa đủ.

Không tạo GitHub Issues trong phiên này.

## 14. Create Final Coverage Matrix

Tạo hoặc cập nhật một tài liệu tổng hợp duy nhất, ví dụ:

`supporting/final_automation_coverage.md`

Lập bảng cho từng feature:

- Test Case ID.
- Source: HW02 / NEW HW04.
- Requirement reference.
- Test objective.
- JSON data coverage.
- UI execution coverage.
- Assertion patterns.
- Fixture validity.
- Latest execution result.
- Technical eligibility.
- Supplementary status.
- Human review status.

Thống kê riêng:

1. Implemented scripts.
2. Technically eligible cases.
3. Partial-oracle cases.
4. Supplementary cases.
5. Executed cases.
6. Passed.
7. Failed.
8. Skipped.

Không tính một case hai lần.

Không đồng nhất execution PASS với technical eligibility.

Không đồng nhất technical eligibility với Human Review.

Mục tiêu tối thiểu:

- FR14: 12 eligible cases.
- FR09: 12 eligible cases.
- FR03: 12 eligible cases.
- Tổng cộng ít nhất 36 technically eligible cases.

Nếu chưa đủ, ưu tiên triển khai phương án khả thi trong cùng phiên.

Nếu thật sự không thể đạt đủ mà không làm sai test objective, báo cáo số lượng thực tế và blocker cụ thể. Không nâng eligibility giả tạo.

## 15. Prepare Git Checkpoint 8

Sau khi hoàn thành coverage gaps:

- Kiểm tra Git status.
- Kiểm tra diff.
- Liệt kê tracked/untracked files.
- Xác định chính xác các file test scripts đã thay đổi.
- Kiểm tra privacy.
- Chuẩn bị danh sách stage.

Proposed commit message:

`test: close password reset and coupon coverage gaps`

Checkpoint 8 phải chứa thay đổi test scripts thực tế.

Không tạo empty commit.

Không tạo commit hình thức để đủ số lượng.

Không tạo commit thứ tám trong phiên này khi sinh viên chưa review và xác nhận checkpoint.

Không push remote.

Các thay đổi phát sinh từ Human Review sau này có thể được ghi nhận bằng commit thứ chín hoặc các commits tiếp theo.

Không bắt buộc dừng ở đúng tám commits.

## 16. Prepare Final Technical Verification

Sau khi hoàn thành coverage:

Kiểm tra sơ bộ toàn bộ deliverables kỹ thuật:

- Ba feature test suites.
- External JSON datasets.
- Ít nhất ba assertion patterns mỗi feature.
- Nine feature-browser report candidates.
- Latest report-to-script consistency.
- Git commit history.
- Defect drafts.
- Screenshot evidence.
- Fixture cleanup.
- Reporting profiles.
- AI logging skill.
- AI audit documents.

Lập danh sách những việc còn thiếu trước khi nộp bài.

Không thực hiện toàn bộ submission packaging trong phiên này.

Không tự viết Human Review hoặc self-assessment dưới danh nghĩa sinh viên.

Không quay video hoặc tạo video link giả.

## 17. Scope

Không:

- Thực hiện lại Phase 0–3.
- Mở lại toàn bộ FR14/FR09 review.
- Sửa source code SUT.
- Thay đổi SUT commit.
- Reset database gốc.
- Tạo evidence giả.
- Tạo test cases trùng lặp.
- Tạo commits hình thức.
- Tự approve AI artifacts.
- Tự chấm điểm.
- Tạo GitHub Issues.
- Push remote.

Ưu tiên hoàn thành coverage bằng test objectives rõ ràng, không tiếp tục kéo dài vì các conditional cases không cần thiết.

## 18. Final Report

Báo cáo:

1. Git Checkpoint 7 status và commit SHA.
2. FR03 TECHNICAL STATUS.
3. FR03 implemented và eligible cases.
4. Các case FR03 mới.
5. Quyết định đối với bốn conditional cases.
6. FR09 TECHNICAL STATUS.
7. Kết luận B-TC-015.
8. FR09 reserve case nếu có.
9. Tổng eligible cases của cả ba features.
10. Latest cross-browser execution results.
11. Full-suite HTML report paths.
12. Metadata verification.
13. Privacy verification.
14. Fixture cleanup results.
15. Confirmed defects và potential discrepancies.
16. Final coverage matrix.
17. Files created or modified.
18. AI Audit artifact IDs.
19. Git Checkpoint 8 readiness.
20. Remaining submission blockers.
21. Readiness for Final Technical Verification.

## 19. Completion Criteria

Mục tiêu cuối phiên:

- Git Checkpoint 7 được commit an toàn.
- Ít nhất 12 technically eligible cases mỗi feature.
- Ít nhất 36 technically eligible cases toàn bài.
- Các supplementary cases được phân loại riêng.
- Chín HTML reports đại diện cho phiên bản test suites hiện tại.
- Evidence privacy được kiểm tra.
- Final coverage matrix đầy đủ.
- Git Checkpoint 8 được chuẩn bị.
- Sẵn sàng chuyển sang Final Technical Verification và Human Review.

Không yêu cầu tất cả test cases phải PASS.

Không giả tạo eligibility hoặc execution evidence.

Thực hiện trực tiếp trên filesystem và isolated runtime hiện có.

Dừng lại sau khi hoàn thành các coverage gaps và chuẩn bị Git Checkpoint 8.
~~~

- **AI final response (verbatim):**

**Git Checkpoint 7:** Đã commit local `282b43b0184be01d5952d2bcef0547231e1b13f7` (`test(fr03): expand reset coverage and add masked defect evidence`), gồm 11 file FR03 đã rà soát. Không push; commit không phải Human Review approval.

**Coverage hiện tại chưa đạt mục tiêu 36 eligible.** [Coverage matrix]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/final_automation_coverage.md) ghi 45 case đã triển khai, **33 technically eligible candidates**, 1 partial oracle và 11 supplementary; tất cả chờ sinh viên review.

| Feature | Implemented | Eligible | Chromium | Firefox | WebKit |
|---|---:|---:|---|---|---|
| FR03 | 16 | 9 | 6 PASS / 10 FAIL | 6 / 10 | 5 / 11 |
| FR09 | 13 | 12 | 9 PASS / 4 FAIL | 9 / 4 | 9 / 4 |
| FR14 | 16 | 12 | 12 PASS / 4 FAIL | 12 / 4 | 12 / 4 |

Tổng **135 executions: 80 PASS, 55 FAIL, 0 SKIP**. FR14 không chạy lại vì script và hạ tầng dùng chung không đổi. `npx tsc --noEmit` đạt; Playwright discovery có 45 ID duy nhất mỗi browser, không có `test.only`/`test.skip`.

**FR03:** Thêm `A-HW04-005/006/007` cho ba lớp mật khẩu thiếu chữ hoa/chữ thường/chữ số; cả ba PASS trên ba browser. `A-HW04-004` thiếu ký tự đặc biệt FAIL trên cả ba. Bốn case này vẫn **supplementary**: SRS không quy định nội dung alert và SUT thiếu trường xác nhận, nên chưa có oracle đủ chắc cho toàn bộ thao tác reset. `A-TC-001` chưa chứng minh randomness; `037` còn giới hạn ngôn ngữ/màu; `038` gặp khác biệt Tab trên WebKit chưa quy thành lỗi SUT. FR03 vẫn thiếu **3 eligible cases**.

**FR09:** `B-TC-015` chỉ kiểm tra coupon được chấp nhận ở 300.001 VND; không đặt quy tắc rounding chưa có trong SRS, nên giữ **partial oracle**. Thêm reserve HW02 `B-TC-036` kiểm tra `<h1>` và breadcrumb ở checkout; FAIL trên cả ba browser. [Bug draft]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/bugs/FR09-checkout-structure-draft.md) ghi evidence và giới hạn locator. Không tạo GitHub Issue.

**Chín report candidates mới nhất:**

- FR03 Chromium: `reports/html/public/full/A-FR03/chromium/2026-12-05T06-27-56-381Z-CiayeD-redacted/index.html`
- FR03 Firefox: `reports/html/public/full/A-FR03/firefox/2026-12-05T06-29-17-941Z-oPaGB1-redacted/index.html`
- FR03 WebKit: `reports/html/public/full/A-FR03/webkit/2026-12-05T06-30-53-432Z-MkpE52-redacted/index.html`
- FR09 Chromium: `reports/html/public/full/B-FR09/chromium/2026-12-05T06-32-09-690Z-tMbow5-redacted/index.html`
- FR09 Firefox: `reports/html/public/full/B-FR09/firefox/2026-12-05T06-33-03-034Z-JMWO3Z-redacted/index.html`
- FR09 WebKit: `reports/html/public/full/B-FR09/webkit/2026-12-05T06-34-01-763Z-EB9m1l-redacted/index.html`
- FR14 Chromium: `reports/html/public/full/C-FR14/chromium/2026-12-05T05-02-33-968Z-LtPMBM-redacted/index.html`
- FR14 Firefox: `reports/html/public/full/C-FR14/firefox/2026-12-05T05-03-03-546Z-BaVxKO-redacted/index.html`
- FR14 WebKit: `reports/html/public/full/C-FR14/webkit/2026-12-05T05-03-39-371Z-8yXhja-redacted/index.html`

Đã mở cả chín report, kiểm tra Student ID `23120252`, ISO timestamp, feature/browser, ID và kết quả. Bản redacted giữ nguyên attachments; đã xem 19 ảnh FR03, 12 ảnh FR09 mới và đối chiếu 12 ảnh FR14 từ review trước. Scan giới hạn không thấy credential seed, JWT thực, đường dẫn máy hoặc mẫu password sinh thử; chuỗi `Authorization` trong FR14 là đoạn source template, không phải bearer value. **Chưa coi privacy đã được phê duyệt.** Snapshot `users`, `products`, `coupons`, `coupon_usage`, `orders` khớp trước/sau từng run mới; SQLite integrity `ok`. Không khẳng định mọi bảng DB không đổi.

**File của phiên này:** hai test scripts và hai JSON datasets FR03/FR09; [review FR03]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/FR03_automation_review.md), [review FR09]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/FR09_automation_review.md), coverage matrix, hai bug drafts, AI Audit Markdown/DOCX và prompt log. Các thay đổi cũ ngoài phạm vi vẫn ở working tree. Audit **ART021 / HW04-I023 — PENDING HUMAN REVIEW**; tổng 23 interactions, 21 artifacts đều pending.

**Checkpoint 8 đã chuẩn bị, chưa stage/commit/push.** Từ thư mục project, danh sách stage dự kiến:

```powershell
git add -- automation/tests/A-FR03.spec.ts automation/tests/B-FR09.spec.ts test-data/A-FR03_batch1.json test-data/B-FR09_batch1.json supporting/FR03_automation_review.md supporting/FR09_automation_review.md supporting/final_automation_coverage.md bugs/FR03-password-policy-draft.md bugs/FR09-checkout-structure-draft.md
```

Message người dùng đề xuất: `test: close password reset and coupon coverage gaps`; vì FR03 còn partial, cần chọn message hẹp hơn khi review commit. **Chưa sẵn sàng Final Technical Verification/nộp bài:** thiếu 3 FR03 eligible cases có oracle đầy đủ, Human Review, kiểm tra privacy cuối, đối chiếu LaTeX/PDF và gói nộp/video thật. Không tự tạo các phần này hoặc tự approve artifact.

- **Affected paths:** automation/tests/A-FR03.spec.ts, automation/tests/B-FR09.spec.ts, test-data/A-FR03_batch1.json, test-data/B-FR09_batch1.json, supporting/FR03_automation_review.md, supporting/FR09_automation_review.md, supporting/final_automation_coverage.md, bugs/FR03-password-policy-draft.md, bugs/FR09-checkout-structure-draft.md, reports/html/public/full/{A-FR03,B-FR09,C-FR14}/, ai/AI_Audit_Report.md, ai/AI-02_AI_Audit_Report_Working.docx, ai/prompt_log.md; local Git checkpoint 7.
- **Human review:** PENDING HUMAN REVIEW.

## HW04-I024

- **Tool/model:** OpenAI Codex GPT-6.1
- **Time:** 2026-12-05 Asia/Saigon; exact time not recorded
- **User prompt (verbatim):**

~~~text
# TASK: Git Checkpoint 8 & Final FR03 Eligibility Resolution

## 1. Context

Tiếp tục HW04 – Automation Testing từ ART021 / HW04-I023.

Project:

`[REDACTED_WORKSPACE_PATH]\HW4\23120252_HW04_AI_Automation_000`

Git root:

`[REDACTED_WORKSPACE_PATH]\HW4`

Current HEAD:

`282b43b0184be01d5952d2bcef0547231e1b13f7`

Branch: master.

SUT commit:

`85af3ba875c88283615e22cb108f13e2fccaf0e9`

Current status:

- FR14: 16 implemented, 12 eligible candidates.
- FR09: 13 implemented, 12 eligible candidates, một partial-oracle case.
- FR03: 16 implemented, 9 eligible candidates.
- Overall: 45 scripts, 33 eligible candidates.
- Latest executions: 135, gồm 80 PASS, 55 FAIL, 0 SKIP.
- 9 full-suite HTML report candidates.
- 7 local Git commits.
- Checkpoint 8 prepared.
- 21 AI artifacts đang PENDING HUMAN REVIEW.

Không thực hiện lại các giai đoạn đã hoàn thành.

Mục tiêu chính là giải quyết ba FR03 eligibility gaps còn lại, sau đó kết thúc implementation phase.

## 2. Re-read Official HW04 Requirements

Trước khi tiếp tục, đọc trực tiếp đề HW04 gốc của giảng viên.

Xác định chính xác:

- Yêu cầu tối thiểu về số lượng test cases mỗi feature.
- Yêu cầu về AI-generated test scripts.
- Yêu cầu kế thừa HW02.
- Yêu cầu về positive, negative và edge cases.
- Yêu cầu về assertions.
- Yêu cầu đối với những cases không thể automate đầy đủ.
- Yêu cầu về Human Review.
- Tiêu chí chấm điểm thực tế.

Trích dẫn nguyên văn các yêu cầu quan trọng, kèm số trang hoặc section.

Phân biệt:

1. Yêu cầu bắt buộc của giảng viên.
2. Tiêu chí chất lượng automation thông thường.
3. Hệ thống ELIGIBLE/CONDITIONAL nội bộ do AI xây dựng.

Không tự đặt thêm acceptance criteria nghiêm ngặt hơn đề bài mà không giải thích.

Không hạ tiêu chuẩn kỹ thuật hoặc tính sai test cases chỉ để đủ số lượng.

Nếu đề không truy cập được, báo rõ blocker và không tự suy đoán yêu cầu.

## 3. Git Checkpoint 8

Sinh viên cho phép thực hiện local commit thứ tám sau khi kiểm tra staged content và privacy.

Sử dụng danh sách file đã chuẩn bị trong ART021.

Kiểm tra:

- Current HEAD.
- Git status.
- Tracked/untracked files.
- Existing staged files.
- Actual test-script changes.
- Sensitive data.
- Root .gitignore.

Commit message phải phản ánh đúng phạm vi thực tế:

`test: expand password policy and checkout structure coverage`

Không sử dụng message khẳng định đã đóng toàn bộ coverage gaps khi FR03 vẫn PARTIAL.

Không sử dụng git add .

Không commit runtime, SUT repository, databases, backups, credentials, raw traces hoặc logs chứa secrets.

Kiểm tra staged diff trước commit.

Xác minh commit SHA và file list.

Không push remote.

Không coi Git commit là Human Review approval.

## 4. Review FR03 Eligibility Based on Actual Objectives

Đọc trực tiếp:

- `supporting/HW02_A_test_basis.md`
- `supporting/FR03_automation_review.md`
- `supporting/final_automation_coverage.md`
- `automation/tests/A-FR03.spec.ts`
- FR03 JSON dataset.
- SRS.
- Relevant SUT source code.
- Execution evidence.

Không review lại toàn bộ project.

Tập trung vào bảy supplementary/conditional FR03 cases:

- A-TC-001.
- A-TC-037.
- A-TC-038.
- A-HW04-004.
- A-HW04-005.
- A-HW04-006.
- A-HW04-007.

Đối với từng case, xác định:

- Requirement đang kiểm thử.
- Test objective thực tế.
- Necessary preconditions.
- Expected results.
- Actual execution.
- Assertion coverage.
- Confounding factors.
- Những phần không thể xác minh.

Không đánh đồng một missing functionality với toàn bộ feature không thể được kiểm thử.

## 5. Investigate Password Policy Cases

Ưu tiên A-HW04-004–007.

Các cases hiện kiểm tra những lớp mật khẩu không thỏa password policy.

Hãy đọc chính xác password policy từ SRS và objective của từng NEW HW04 case.

Phân biệt:

### Full password reset workflow

Yêu cầu hoàn thành toàn bộ quy trình reset, bao gồm Confirm Password nếu specification quy định.

### Independent password policy validation

Chỉ kiểm tra việc hệ thống đánh giá hoặc từ chối mật khẩu theo một quy tắc độc lập, với điều kiện các preconditions liên quan đã được kiểm soát.

Xác định trường Confirm Password có phải necessary precondition đối với từng objective độc lập hay không.

Không tự động loại một password policy case chỉ vì toàn bộ password reset workflow thiếu Confirm Password.

Ngược lại, cũng không tự động coi case hợp lệ nếu nó PASS vì hệ thống từ chối mật khẩu bởi nguyên nhân không liên quan.

## 6. Establish Reliable Password Policy Evidence

Nếu cần, thực hiện controlled experiments trong isolated runtime.

Đối với mỗi password policy case:

- Sử dụng tài khoản thử riêng.
- Có valid OTP theo cơ chế SUT.
- Xác minh các preconditions có thể kiểm soát.
- Chỉ thay đổi password characteristic đang được kiểm thử.
- Giữ các đặc điểm khác phù hợp với specification nếu khả thi.
- Thực hiện thao tác qua UI.
- Xác minh UI validation behavior.
- Xác minh password state trước và sau nếu liên quan.

Sử dụng control input hoặc differential comparison nếu phù hợp để xác định SUT thực sự phân biệt password characteristics.

Không sử dụng một input không thỏa SRS làm expected successful conformance test.

Diagnostic experiments dựa trên actual SUT behavior phải được ghi rõ là diagnostic, không được giả thành SRS conformance tests.

Nếu SRS không quy định exact error message, không yêu cầu exact message một cách tùy tiện.

Tuy nhiên, cần đủ bằng chứng để xác định failure hoặc rejection thực sự liên quan đến objective.

Source code inspection có thể hỗ trợ giải thích nguyên nhân, nhưng không thay thế UI execution evidence.

## 7. Resolve or Retain Existing Cases

Đối với A-HW04-004–007, đưa ra quyết định:

- ELIGIBLE: Objective độc lập, preconditions phù hợp và assertions đáng tin cậy.
- REFINE: Có thể bổ sung assertions hoặc điều chỉnh fixture để hoàn thiện.
- SUPPLEMENTARY: Evidence chưa đủ để xác minh objective.
- BLOCKED: Không thể thực hiện đầy đủ vì thiếu chức năng bắt buộc.

Không chuyển eligibility chỉ để đủ số lượng.

Nếu cần thiết kế lại một NEW HW04 case thành objective độc lập khác:

- Giữ lịch sử case cũ.
- Tạo ID mới nếu objective thay đổi đáng kể.
- Trích dẫn requirement.
- Ghi rõ rationale.
- Không ghi đè mục tiêu cũ rồi coi đó là cùng một test case.

Ưu tiên giải quyết ba cases cần thiết bằng evidence thực tế thay vì bổ sung hàng loạt scripts mới.

## 8. Review Remaining Conditional Cases

### A-TC-001

Xác định exact objective từ HW02.

Phân biệt OTP format, length và randomness.

Không tuyên bố chứng minh randomness bằng một số mẫu nhỏ.

Nếu requirement chỉ có thể xác minh một phần, giữ supplementary hoặc ghi rõ partial coverage theo yêu cầu đề bài.

### A-TC-037

Xác định liệu language và color requirements có oracle khách quan hay không.

Không tự đặt mã màu hoặc sử dụng heuristic tùy ý.

Không tiếp tục dành thời gian nếu không có phương án đáng tin cậy.

### A-TC-038

Kiểm tra WebKit keyboard behavior bằng bằng chứng runtime phù hợp.

Phân biệt browser configuration, platform behavior và SUT defect.

Không sửa DOM hoặc tabindex của SUT.

Không kết luận browser-specific failure là SUT defect nếu chưa có căn cứ.

## 9. Fill Remaining Coverage Only If Necessary

Sau khi review các scripts hiện tại, tính lại eligible count.

Nếu vẫn thiếu cases, ưu tiên:

1. HW02 cases có objective độc lập, thực hiện được qua UI.
2. NEW HW04 cases có requirement rõ ràng, nếu đề HW04 cho phép.
3. Những requirements chưa được bao phủ.

Đọc toàn bộ objective hiện có trước khi bổ sung.

Không tạo test cases trùng lặp.

Không chia một expected result thành nhiều cases giả tạo.

Không sử dụng API-only tests thay cho web frontend automation.

Không tạo thêm hàng loạt supplementary scripts nếu không giải quyết được coverage gap.

Chỉ bổ sung số lượng thực sự cần thiết.

Nếu không thể đạt 12 eligible cases một cách trung thực, ghi rõ giới hạn SUT, các cases không thể automate và số lượng thực tế.

Không tiếp tục mở thêm vòng refinement vô hạn.

## 10. Implement Necessary Changes

Chỉ thay đổi code khi có căn cứ rõ ràng.

Kế thừa:

- Playwright TypeScript.
- External JSON dataset.
- Test Case IDs.
- Verified locators.
- Independent account fixtures.
- OTP handling.
- Safe cleanup.
- Reporting profiles.
- Masked screenshot strategy.

Không sửa source code SUT.

Không reset database gốc.

Không thay đổi seed passwords.

Không nới lỏng expected results để test PASS.

Không thay đổi FR09 hoặc FR14 nếu không có regression thực tế.

## 11. Execution

Nếu có thay đổi FR03 test behavior:

- Chạy `npx tsc --noEmit`.
- Kiểm tra Playwright discovery.
- Kiểm tra unique Test Case IDs.
- Kiểm tra test.only/test.skip.
- Chạy Chromium trước.
- Sửa automation defects nếu phát hiện.
- Chạy Firefox và WebKit tuần tự.

Xác minh account fixtures và cleanup trước/sau mỗi browser.

Kiểm tra SQLite integrity.

Phân loại từng failure:

- SUT defect.
- Automation defect.
- Fixture issue.
- Environment issue.
- Unresolved oracle.

Không yêu cầu tất cả cases phải PASS.

Nếu chỉ cập nhật eligibility documentation và không thay đổi test behavior, có thể sử dụng execution evidence hiện có, kèm rationale.

Không chạy lại FR09/FR14 nếu không cần thiết.

## 12. Final Reports and Privacy

Nếu FR03 script thay đổi, tạo ba full-suite HTML reports mới.

Sử dụng public profile và redaction utility hiện có.

Kiểm tra:

- Run by: 23120252.
- ISO timestamp.
- Feature ID.
- Browser.
- Test Case IDs.
- Actual execution results.
- Screenshot evidence.
- Embedded report data.
- Error contexts.

Bảo toàn raw reports local.

Không ghi đè reports cũ.

Kiểm tra password, OTP, reset tokens, cookies, credentials và sensitive paths.

Không chỉnh sửa PASS/FAIL hoặc timestamps.

Không tuyên bố public-safe tuyệt đối chỉ dựa trên automated scan.

## 13. Final Technical Coverage Audit

Cập nhật:

`supporting/final_automation_coverage.md`

Tách riêng:

- Implemented scripts.
- Cases đáp ứng yêu cầu HW04.
- Cases có đầy đủ oracle theo đánh giá kỹ thuật.
- Partial-oracle cases.
- Supplementary cases.
- Blocked cases.
- Executed/PASS/FAIL/SKIP.
- Human Review status.

Đối chiếu trực tiếp yêu cầu của giảng viên với evidence.

Không đánh đồng hệ thống phân loại nội bộ với rubric chính thức.

Kiểm tra cả ba features có:

- External JSON test data.
- Các assertion patterns theo yêu cầu.
- Positive, negative và edge coverage.
- Execution trên ba browsers.
- Chín HTML reports tương ứng.
- Requirement traceability.
- Documentation cho các cases không thể automate đầy đủ.

Xác minh ít nhất tám commits thực sự chứa thay đổi test-script files.

Không tính commit chỉ thay đổi tài liệu nếu đề không cho phép.

## 14. Git Checkpoint 9 if Necessary

Nếu phiên này tạo thêm test-script refinements thực tế sau Checkpoint 8, chuẩn bị Checkpoint 9.

Commit message tùy phạm vi thay đổi thực tế.

Ví dụ:

`test(fr03): isolate password policy validation assertions`

Không tạo commit hình thức.

Không bắt buộc dừng ở tám commits.

Chưa commit Checkpoint 9 khi sinh viên chưa review.

Không push remote.

## 15. AI Logging

Sử dụng logging skill hiện có.

- Ghi prompt nguyên văn.
- Ghi output thực tế.
- Đăng ký artifact.
- Đồng bộ Markdown và DOCX Audit.
- Bảo toàn bản gốc local.
- Giữ PENDING HUMAN REVIEW.
- Không tự approve artifacts.
- Không sửa template gốc của giảng viên.
- Không ghi secrets vào log.

## 16. Prepare Submission Readiness Checklist

Sau khi hoàn tất technical audit, lập danh sách deliverables còn thiếu dựa trên đề HW04 thực tế.

Đối chiếu:

- Automation scripts.
- External datasets.
- HTML reports.
- Git history.
- Defect Markdown reports.
- Bug screenshots.
- Public GitHub Issues.
- AI Audit.
- AI Critique.
- Human Review evidence.
- Agent Skill evidence.
- README.
- Self-assessment.
- Main report Markdown/PDF.
- LaTeX report nếu project yêu cầu.
- Demo video.
- Public repository.
- Submission ZIP.

Không tạo video hoặc link giả.

Không tự viết Human Review hay tự approve artifact dưới danh nghĩa sinh viên.

Chưa tạo ZIP cuối cùng.

## 17. Scope

Đây là phiên cuối dành riêng cho việc xử lý automation coverage gaps.

Không tiếp tục mở nhiều vòng eligibility refinement nếu không có blocker nghiêm trọng.

Không sửa source SUT.

Không reset database gốc.

Không tạo evidence giả.

Không nâng eligibility giả tạo.

Không tự chấm điểm.

Không tạo GitHub Issues.

Không push remote.

Sau phiên này, chuyển sang Human Review, final technical verification và submission documentation với số liệu thực tế, kể cả khi còn limitation cần trình bày.

## 18. Final Report

Báo cáo:

1. Yêu cầu automation chính xác từ đề HW04.
2. Sự khác biệt giữa rubric chính thức và eligibility nội bộ.
3. Git Checkpoint 8 status và commit SHA.
4. Kết luận từng password policy case A-HW04-004–007.
5. Controlled experiment evidence nếu có.
6. Kết luận các conditional cases còn lại.
7. Những code changes thực tế.
8. FR03 final implemented và eligible count.
9. Tổng coverage của ba features.
10. Execution results mới nếu có.
11. Report paths và metadata verification.
12. Fixture cleanup.
13. Privacy verification.
14. Số meaningful Git commits.
15. AI Audit artifact IDs.
16. Checkpoint 9 readiness nếu có.
17. Những limitations không thể giải quyết.
18. Submission readiness checklist.
19. Những việc sinh viên phải trực tiếp thực hiện.
20. FINAL AUTOMATION STATUS: PASS / PARTIAL / FAIL.

Mục tiêu là kết thúc implementation phase một cách trung thực, với bằng chứng đầy đủ nhất có thể.

Không đánh đồng việc không thể đạt toàn bộ requirement do giới hạn SUT với việc chưa thực hiện bất kỳ công việc kỹ thuật nào.

Thực hiện trực tiếp trên filesystem.

Dừng lại sau final automation audit.
~~~

- **AI final response (verbatim):**

Checkpoint 8 đã commit local: `668ead5fe9fee865aa8a2e843fc72b3a72b886d5`. Commit chứa hai test script và bảy file dữ liệu, review, bug draft; chưa push. Có tám commit thực sự thay đổi file `.spec.ts`.

Đề HW04 trang 3–4 yêu cầu dùng ba web feature của HW02, chuyển tối thiểu 12 test case mỗi feature thành automation script, dùng dữ liệu ngoài, ít nhất ba kiểu assertion và chạy ba browser. Đề cũng yêu cầu sinh viên review và giải thích các case không automate được. Các nhãn eligible và supplementary là đánh giá kỹ thuật nội bộ; đề không định nghĩa các nhãn này.

Mình đã bắt đầu review FR03: thiếu Confirm Password không tự động làm vô hiệu một objective kiểm tra password policy độc lập. Tuy nhiên, A-HW04-004–007 hiện phụ thuộc alert cụ thể không được SRS quy định; OTP sáu chữ số được tạo trong fixture database thay vì sinh bởi SUT. Chưa có controlled experiment mới để kết luận ba case PASS đã cô lập đúng từng quy tắc. Vì vậy mình chưa nâng eligibility. Nhận định và nguồn đề đã được bổ sung vào [coverage matrix]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/final_automation_coverage.md).

Công việc **chưa hoàn tất**: controlled experiments hoặc refinement FR03, xác minh WebKit, final technical audit và submission checklist. Chưa có test run mới; kết quả cũ 135 executions, 80 PASS, 55 FAIL, 0 SKIP vẫn là bằng chứng gần nhất. AI Audit `ART022 / HW04-I024` đã ghi PENDING HUMAN REVIEW. Không có checkpoint 9 hoặc push.

- **Human review:** PENDING HUMAN REVIEW.

## HW04-I025

- **Tool/model:** OpenAI Codex GPT-6.1
- **Date/time:** 2026-12-05 14:02 Asia/Saigon (UTC+07:00)
- **User prompt (verbatim):**

~~~text
# TASK: Resume Unfinished FR03 Resolution & Final Technical Audit

## 1. Context

Tiếp tục trực tiếp công việc chưa hoàn thành của ART022 / HW04-I024.

Checkpoint 8 đã commit:

`668ead5fe9fee865aa8a2e843fc72b3a72b886d5`

Đã có tám commits thực sự thay đổi file `.spec.ts`.

Không thực hiện lại Git Checkpoint 8.

Không thực hiện lại context recovery, framework setup hoặc các phần review đã hoàn thành.

Current status:

- FR14: 16 implemented, 12 eligible.
- FR09: 13 implemented, 12 eligible.
- FR03: 16 implemented, 9 eligible.
- Tổng: 45 scripts, 33 technically eligible candidates.
- 135 executions: 80 PASS, 55 FAIL, 0 SKIP.
- 9 full-suite report candidates.
- Human Review pending.

Phiên trước mới hoàn thành Git commit và một phần review tài liệu. Chưa thực hiện controlled experiments, FR03 refinement, WebKit verification và final technical audit.

Hãy tiếp tục thực hiện trực tiếp các công việc đó, không chỉ lập thêm kế hoạch.

## 2. Execute Controlled Password Policy Experiments

Tập trung A-HW04-004–007.

Đọc SRS, test objectives, script, dataset và source code liên quan.

Giải quyết hai confounding factors đã phát hiện:

1. Assertions đang phụ thuộc nội dung alert cụ thể không được SRS quy định.
2. OTP sáu chữ số được chuẩn bị trực tiếp trong database fixture thay vì được sinh bởi SUT.

Thực hiện controlled experiments qua UI trong isolated runtime.

### Experiment requirements

- Sử dụng test account riêng biệt.
- Ưu tiên OTP được sinh qua forgot-password flow thực tế.
- Xác minh OTP và reset state hợp lệ theo cơ chế SUT.
- Chỉ thay đổi password characteristic đang kiểm thử.
- Kiểm soát các đặc điểm password còn lại.
- Quan sát validation behavior.
- Xác minh password state trước và sau.
- Thực hiện cleanup an toàn.

Nếu OTP do SUT sinh ra có bốn chữ số trái SRS, phân biệt rõ:

- OTP generation conformance test.
- OTP fixture phục vụ kiểm tra password policy độc lập.

Không sử dụng fixture để che giấu OTP generation defect.

Nếu sử dụng OTP fixture trực tiếp, phải chứng minh fixture thiết lập đúng precondition và không bypass validation đang được kiểm thử.

Không phụ thuộc exact alert message nếu specification không quy định nội dung chính xác.

Ưu tiên assertions khách quan về rejection, password state và authentication behavior nếu phù hợp với objective.

Phải phân biệt việc password bị từ chối do policy đang kiểm thử với việc bị từ chối bởi OTP, confirmation hoặc điều kiện khác.

## 3. Resolve FR03 Coverage

Mục tiêu bổ sung ít nhất ba technically eligible cases.

Đối với A-HW04-004–007:

- Thực hiện controlled experiments thật.
- Sửa automation assertions nếu có căn cứ.
- Xác định objective có thể kiểm thử độc lập hay không.
- Không mặc định thiếu Confirm Password làm vô hiệu tất cả password policy tests.
- Không nâng eligibility nếu evidence vẫn còn confounding factors.

Nếu các case này không thể hoàn thiện, tìm những objective độc lập khác từ HW02 hoặc SRS chưa được bao phủ.

Chỉ bổ sung số lượng cần thiết.

Không tiếp tục tạo nhiều supplementary tests không giúp giải quyết coverage gap.

Không tạo test trùng objective.

Không sửa source SUT.

Không làm sai expected results.

Không tạo evidence giả.

## 4. Verify WebKit Keyboard Behavior

Thực hiện kiểm tra tập trung cho A-TC-038.

Xác minh:

- Browser configuration.
- Actual focus sequence.
- DOM interactive elements.
- Tabindex.
- Platform-specific keyboard behavior.
- Original test objective.

Không sửa DOM hoặc tabindex của SUT.

Nếu chưa thể phân biệt browser behavior với SUT defect, giữ supplementary và ghi rõ limitation.

Không dành quá nhiều thời gian cho case này nếu đã có phương án khác đạt coverage.

## 5. Make Final Eligibility Decisions

Cập nhật eligibility matrix dựa trên execution evidence thực tế.

Phân loại:

- ELIGIBLE.
- PARTIAL ORACLE.
- SUPPLEMENTARY.
- BLOCKED.

Phân biệt:

- Technical eligibility.
- Execution PASS/FAIL.
- Human approval.

Không nâng eligibility chỉ để đạt đủ 36 cases.

Nếu đã đủ 12 FR03 cases có căn cứ, kết thúc coverage implementation.

Nếu thật sự không thể đạt, ghi rõ số lượng thực tế, nguyên nhân và các test cases không thể automate đầy đủ theo yêu cầu đề HW04.

Không mở thêm vòng refinement vô hạn.

## 6. Execute Necessary Regression

Nếu thay đổi test behavior:

- Chạy `npx tsc --noEmit`.
- Kiểm tra Playwright discovery.
- Kiểm tra unique Test Case IDs.
- Kiểm tra test.only/test.skip.
- Chạy FR03 trên Chromium, Firefox, WebKit tuần tự.
- Sửa automation defects có căn cứ.
- Xác minh account cleanup và SQLite integrity.

Không chạy lại FR09 hoặc FR14 nếu scripts và shared infrastructure không thay đổi.

Tạo ba FR03 full-suite reports mới nếu script thay đổi.

Giữ nguyên Student ID, timestamp ISO, feature, browser và execution results thực tế.

Sử dụng public reporting profile, masked screenshots và report redaction utility hiện có.

Kiểm tra privacy trước khi đề xuất công khai.

## 7. Final Technical Audit — Mandatory

Không bỏ qua bước này như phiên trước.

Đọc trực tiếp đề HW04 và kiểm tra toàn bộ deliverables kỹ thuật hiện có.

Đối chiếu từng yêu cầu với evidence thực tế:

- Ba features kế thừa HW02.
- Số lượng automation test cases mỗi feature.
- Positive, negative và edge cases.
- External CSV/JSON test data.
- Ít nhất ba assertion patterns mỗi feature.
- Ba browsers.
- Chín feature-browser HTML reports.
- Student ID và ISO timestamps.
- Defect Markdown reports.
- Screenshot evidence.
- Các cases không thể automate và lý do.
- Tám meaningful Git commits thay đổi test-script files.
- AI logging.
- AI Audit.
- Agent Skill.
- Human Review requirements.

Kiểm tra reports tương ứng đúng phiên bản scripts hiện tại.

Cập nhật:

`supporting/final_automation_coverage.md`

Tạo tài liệu final technical audit nếu chưa có:

`supporting/final_technical_audit.md`

Mỗi requirement phải có:

- Requirement reference.
- Evidence path.
- Actual status: PASS / PARTIAL / FAIL / PENDING HUMAN ACTION.
- Remaining limitation.
- Required next action.

Không tuyên bố toàn bộ bài đạt nếu còn thiếu deliverables.

## 8. Prepare Human Review Package

Tổng hợp các AI artifacts đang pending.

Tạo một review guide để sinh viên có thể thực hiện Human Review hiệu quả, gồm:

- Artifact ID.
- Nội dung AI tạo ra.
- Files liên quan.
- Vấn đề AI mắc phải.
- Code changes đã thực hiện.
- Evidence cần kiểm tra.
- Những câu hỏi sinh viên cần hiểu.
- Các quyết định sinh viên cần xác nhận.

Ưu tiên những artifacts ảnh hưởng trực tiếp đến test correctness, fixtures, assertions, privacy và defect classification.

Không viết human verdict thay sinh viên.

Không tự chuyển trạng thái PENDING thành APPROVED.

Không tạo nhật ký human review giả.

## 9. Submission Readiness Checklist

Đọc đề HW04 và kiểm tra các deliverables còn thiếu:

- Main report Markdown/PDF.
- LaTeX report hiện có hoặc cấu trúc kế thừa HW5.
- AI Audit Markdown/PDF.
- AI Critique 200–300 từ.
- Các AI templates giảng viên cung cấp.
- README.
- Self-assessment.
- Git commit log.
- Bug reports.
- Public GitHub Issues.
- Public repository.
- HTML reports.
- Agent Skill evidence.
- Demo video.
- Submission ZIP.

Phân biệt:

1. Có sẵn và đã kiểm tra.
2. Có sẵn nhưng cần chỉnh sửa.
3. Chưa có.
4. Cần sinh viên trực tiếp thực hiện.

Chưa tạo ZIP cuối cùng.

Không tự chấm điểm.

Không tạo video link hoặc GitHub Issue giả.

## 10. Git and AI Logging

Checkpoint 8 đã hoàn thành, không tạo lại.

Nếu phiên này có thay đổi test scripts thực sự, chuẩn bị Checkpoint 9 với message phản ánh đúng nội dung.

Không tạo commit hình thức.

Không commit hoặc push trong phiên này.

Sử dụng AI logging skill hiện có.

Đăng ký artifact mới, ghi prompt/output thực tế và đồng bộ Markdown/DOCX.

Giữ PENDING HUMAN REVIEW.

Bảo toàn bản gốc local và không ghi secrets vào log.

## 11. Final Report

Chỉ báo cáo sau khi đã thực hiện các bước có thể thực hiện.

Báo cáo:

1. Controlled experiments đã thực hiện.
2. Kết luận A-HW04-004–007.
3. WebKit verification.
4. Code changes và rationale.
5. FR03 final eligibility count.
6. Tổng coverage của cả ba features.
7. Execution results mới nếu có.
8. Latest report paths.
9. Fixture cleanup và privacy verification.
10. Final technical audit path.
11. Human Review guide path.
12. Submission readiness checklist.
13. AI Audit artifact IDs.
14. Checkpoint 9 readiness nếu có.
15. Những limitation không thể giải quyết.
16. FINAL AUTOMATION STATUS.
17. Những công việc tiếp theo để hoàn thiện bài nộp.

Không dừng lại chỉ sau khi đọc file, cập nhật matrix hoặc lập kế hoạch.

Thực hiện controlled experiments, necessary refinements và final technical audit trong phiên này.

Đây là phiên cuối tập trung vào automation coverage.

Sau phiên này, chuyển sang Human Review và submission documentation với kết quả thực tế, kể cả khi vẫn còn limitation cần giải thích.

Không sửa source SUT, reset database gốc, tạo evidence giả, tự approve artifacts hoặc push remote.
~~~

- **AI final response (verbatim):**

**FINAL AUTOMATION STATUS: PARTIAL.** Đã hoàn tất controlled diagnostics và technical audit. FR03 có 16 case triển khai, trong đó **9 technically eligible candidates** theo đánh giá AI; tổng ba feature là **33 candidates**, cộng một FR09 partial oracle. Phân loại này là tiêu chí kỹ thuật nội bộ, không phải nhãn trong rubric. Đề yêu cầu tối thiểu 12 test case được chuyển thành script mỗi feature; việc từng case có đáp ứng đầy đủ vẫn cần sinh viên review.

Trên Chromium, mình dùng năm tài khoản tạm riêng và OTP được cấp qua UI: OTP đều có **4 chữ số**. Mẫu thiếu ký tự đặc biệt đã gửi reset và làm đổi mật khẩu tài khoản tạm; các mẫu thiếu chữ hoa, chữ thường hoặc chữ số bị chặn và mật khẩu giữ nguyên. Control thiếu ký tự đặc biệt được dùng để chẩn đoán, không được tính là successful conformance test. Regex SUT còn yêu cầu khoảng trắng và loại ký tự đặc biệt, nên ba mẫu bị chặn có thể cùng do điều kiện khác: `A-HW04-004–007` vẫn supplementary. Thiếu Confirm Password không tự động làm vô hiệu objective kiểm tra policy độc lập. Test script chính không thay đổi.

Trên WebKit 27.2/Windows, Tab đi qua input và button nhưng bỏ qua navigation links; các control quan sát được không có `tabindex` tường minh. Chưa kiểm tra thay đổi cấu hình keyboard của browser, nên `A-TC-038` vẫn supplementary và chưa kết luận lỗi SUT. `A-TC-001` chưa chứng minh randomness; `A-TC-037` còn oracle màu và ngôn ngữ chưa đầy đủ. Hai probe đã cleanup theo ID và marker; snapshot toàn bảng users khớp trước/sau, SQLite integrity `ok`. Không so sánh toàn bộ database.

Chín report candidates trước vẫn tương ứng script hiện tại; kết quả gần nhất là **135 executions: 80 PASS, 55 FAIL, 0 SKIP**. Đường dẫn từng report và phân loại từng case có trong [coverage matrix]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/final_automation_coverage.md). Không có regression run mới vì suite chính không đổi. Report copies và ảnh đã được kiểm tra privacy giới hạn ở phiên trước; vẫn cần sinh viên review trước khi công khai.

Đã tạo [final technical audit và checklist]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/final_technical_audit.md) cùng [human review guide]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/human_review_guide.md). Checkpoint 8 vẫn là `668ead5fe9fee865aa8a2e843fc72b3a72b886d5`; có tám commit thay đổi test scripts. Hai file probe chỉ phục vụ diagnostic; không cần checkpoint 9 cho thay đổi suite và chưa có commit/push mới.

AI Audit **ART023 / HW04-I025 — PENDING HUMAN REVIEW**; 23 artifact đang chờ review. Việc còn lại gồm sinh viên review assertions, fixtures và defects; cập nhật README và báo cáo Markdown/PDF, AI Audit/Critique, Git log; kiểm tra privacy; tự đánh giá; tạo video thật, public repository và GitHub Issues khi sẵn sàng; sau đó đóng gói bài nộp. Chưa tạo video, issue hoặc ZIP.

- **Affected paths:** automation/probes/fr03-policy-diagnostic.cjs, automation/probes/fr03-webkit-focus.cjs, supporting/final_automation_coverage.md, supporting/final_technical_audit.md, supporting/human_review_guide.md, ai/AI_Audit_Report.md, ai/AI-02_AI_Audit_Report_Working.docx, ai/prompt_log.md.
- **Human review:** PENDING HUMAN REVIEW.

## HW04-I026

- **Tool/model:** OpenAI Codex GPT-6.1
- **Date/time:** 2026-12-05 14:14 Asia/Saigon (UTC+07:00)
- **User prompt (verbatim):**

~~~text
# TASK: Interactive Human Review & Final Quality Gate

## 1. Context

Tiếp tục HW04 – Automation Testing từ ART023 / HW04-I025.

Project:

`[REDACTED_WORKSPACE_PATH]\HW4\23120252_HW04_AI_Automation_000`

Git root:

`[REDACTED_WORKSPACE_PATH]\HW4`

Current HEAD:

`668ead5fe9fee865aa8a2e843fc72b3a72b886d5`

Student ID: 23120252.

Current automation status:

- FR03: 16 implemented, 9 technically eligible candidates.
- FR09: 13 implemented, 12 technically eligible candidates, 1 partial oracle.
- FR14: 16 implemented, 12 technically eligible candidates.
- Total: 45 scripts.
- 135 executions.
- 80 PASS.
- 55 FAIL.
- 0 SKIP.
- 9 full-suite HTML report candidates.
- 8 meaningful local Git commits changing test-script files.
- 25 AI interactions.
- 23 AI artifacts đang PENDING HUMAN REVIEW.

Automation implementation phase đã kết thúc với trạng thái PARTIAL và các limitations được ghi nhận.

Không tiếp tục mở rộng automation coverage hoặc thực hiện thêm controlled experiments nếu không có yêu cầu cụ thể từ sinh viên.

Chuyển sang Interactive Human Review.

## 2. Read Official Requirements and Existing Review Materials

Đọc trực tiếp:

- Đề HW04 gốc của giảng viên.
- `supporting/final_technical_audit.md`
- `supporting/final_automation_coverage.md`
- `supporting/human_review_guide.md`
- `supporting/FR03_automation_review.md`
- `supporting/FR09_automation_review.md`
- `supporting/FR14_pilot_review.md`
- `supporting/FR14_eligibility_privacy.md`
- `ai/AI_Audit_Report.md`
- `ai/AI-02_AI_Audit_Report_Working.docx`
- `ai/prompt_log.md`
- Các AI templates gốc.
- AI logging skill hiện có.

Đọc các trường thực tế trong audit form để xác định cách ghi nhận Human Review.

Không tự thiết kế verdict mới nếu template giảng viên đã quy định.

Không suy đoán nội dung artifacts chỉ dựa trên ID.

## 3. Organize All 23 AI Artifacts into Review Groups

Lập bảng toàn bộ ART001–ART023.

Với mỗi artifact, xác định:

- Artifact ID.
- Interaction ID.
- AI-generated content.
- Files created or modified.
- Evidence cần kiểm tra.
- Current human review status.
- Risk level.
- Những quyết định sinh viên phải trực tiếp đưa ra.

Nhóm các artifacts liên quan để tránh yêu cầu sinh viên review cùng một nội dung nhiều lần.

Có thể tổ chức thành các nhóm sau nếu phù hợp với artifact thực tế:

### Group A — Context Recovery and Requirements

- HW02 test case recovery.
- SRS traceability.
- Feature selection.
- Automation feasibility.

### Group B — Playwright Framework and Infrastructure

- Playwright configuration.
- Browser setup.
- Reporting runner.
- Local/public profiles.
- Report metadata.
- Redaction utility.
- AI logging infrastructure.

### Group C — FR14 Automation

- Test cases.
- CRUD fixtures.
- Assertions.
- Cleanup.
- Defect classification.
- Eligibility.

### Group D — FR09 Automation

- Coupon fixtures.
- Boundary values.
- Discount calculation.
- Expected results.
- Usage limits.
- Cleanup.
- Defect evidence.

### Group E — FR03 Automation

- Account fixtures.
- OTP generation.
- Password policy.
- Missing confirmation.
- Assertions.
- Supplementary cases.
- WebKit keyboard behavior.
- Cleanup.

### Group F — Final Technical Audit and Privacy

- Final coverage matrix.
- Nine HTML reports.
- Git history.
- Screenshot masking.
- AI Audit.
- Submission readiness.

Đây chỉ là cấu trúc đề xuất.

Phải phân nhóm theo nội dung artifact thực tế.

Không thay đổi trạng thái Human Review khi mới phân nhóm.

## 4. Interactive Review Mode

Đây là yêu cầu bắt buộc.

Không thực hiện toàn bộ Human Review thay sinh viên trong một lần chạy.

Mỗi lượt chỉ hướng dẫn một artifact hoặc một nhóm nhỏ artifacts có nội dung liên quan trực tiếp.

Đối với mỗi lượt:

1. Giải thích artifact đã tạo ra những gì.
2. Mở và kiểm tra code hoặc tài liệu thực tế.
3. Trích dẫn các đoạn code quan trọng kèm đường dẫn và số dòng.
4. Giải thích cơ chế hoạt động.
5. Chỉ ra điểm AI làm đúng.
6. Chỉ ra lỗi hoặc limitations AI đã tạo ra.
7. Giải thích code refinements đã thực hiện.
8. Cung cấp evidence để sinh viên trực tiếp kiểm tra.
9. Đặt câu hỏi ngắn nhằm xác minh sinh viên hiểu nội dung.
10. Yêu cầu sinh viên đưa ra quyết định review.

Sau đó DỪNG LẠI và chờ phản hồi.

Không tự chuyển sang artifact tiếp theo khi sinh viên chưa phản hồi.

Không tự trả lời câu hỏi kiểm tra thay sinh viên.

Không tự approve artifact.

## 5. Review Decision Format

Sử dụng đúng verdict hoặc review fields được định nghĩa trong AI Audit template gốc.

Nếu template không quy định rõ, giải thích các lựa chọn phù hợp với updater và logging infrastructure hiện có.

Ví dụ về ý nghĩa các quyết định:

- Chấp nhận artifact sau khi đã kiểm tra.
- Chấp nhận với limitations được ghi nhận.
- Yêu cầu chỉnh sửa.
- Từ chối artifact vì không đáp ứng yêu cầu.
- Tiếp tục pending nếu chưa đủ evidence.

Không tự áp dụng các nhãn ví dụ nếu hệ thống hiện tại không hỗ trợ.

Nếu sinh viên chỉ trả lời đã hiểu code, không mặc định đó là approval.

Cần xác nhận rõ quyết định review trước khi cập nhật verdict.

## 6. Teach the Student the Actual Code

Sinh viên cần có khả năng giải thích automation code trong demo và vấn đáp.

Trong quá trình review, giải thích bằng tiếng Việt, giữ nguyên thuật ngữ chuyên ngành tiếng Anh.

Tập trung vào:

- Playwright Test.
- Test fixtures.
- Browser context.
- Data-driven testing.
- Locators.
- Hard assertions.
- Soft assertions.
- Auto-retrying assertions.
- Test oracle.
- Requirement traceability.
- Equivalence Partitioning.
- Boundary Value Analysis.
- Test isolation.
- Setup và teardown.
- SQLite verification.
- Cross-browser testing.
- HTML reporting.
- Screenshot masking.
- Evidence privacy.

Không giảng lý thuyết chung chung mà không liên kết với code hiện có.

Mỗi khái niệm phải được giải thích bằng ví dụ thực tế từ HW04 khi có thể.

## 7. Review Actual AI Mistakes and Refinements

Tổng hợp các lỗi hoặc limitations AI-generated code đã thực sự gặp trong quá trình làm bài.

Kiểm tra code và lịch sử thực tế trước khi trình bày.

Các vấn đề đã được ghi nhận gồm:

- Hard assertion làm dừng C-TC-009 quá sớm.
- UI synchronization trên Firefox.
- Cleanup bằng dữ liệu không đủ unique.
- UUID adaptation làm thay đổi test input gốc.
- Heading assertion có heuristic chưa đủ tin cậy.
- Color assertion thiếu oracle khách quan.
- Add-to-cart workaround.
- Rounding rule chưa được quy định.
- Password policy có confounding factors.
- OTP fixture và OTP generation là hai objectives khác nhau.
- WebKit keyboard navigation khác biệt.
- HTML reports từng chứa authentication information.
- Embedded reports từng chứa local machine paths.

Chỉ giữ các vấn đề có bằng chứng thực tế.

Đối với từng vấn đề:

- Original AI-generated implementation.
- Problem.
- Evidence.
- Refinement.
- Result.
- Remaining limitation.
- Student feedback.

Không khẳng định sinh viên đã tự phát hiện hoặc tự sửa vấn đề nếu thực tế do AI phát hiện và chỉnh sửa.

Phân biệt rõ AI self-review với Human Review.

## 8. Human Review of Technical Eligibility

Giải thích cho sinh viên:

- Đề HW04 yêu cầu ít nhất 12 test case được chuyển thành automation scripts mỗi feature.
- ELIGIBLE, CONDITIONAL và SUPPLEMENTARY là hệ thống đánh giá nội bộ.
- Execution PASS/FAIL không đồng nghĩa với technical eligibility.
- Test FAIL do SUT defect vẫn có thể là automation script hợp lệ.

Hướng dẫn sinh viên review các trường hợp chưa rõ:

### FR14

- C-HW04-001.
- C-HW04-002.
- C-TC-043.
- C-TC-044.
- C-TC-046.
- C-HW04-003.

### FR09

- B-TC-015 partial oracle.
- B-TC-036 checkout structure.
- Percentage discount defects.
- Minimum order boundary defect.

### FR03

- A-TC-001 randomness.
- A-TC-037 language/color.
- A-TC-038 WebKit.
- A-HW04-004–007 password policy.
- Missing Confirm Password.
- OTP generation và OTP fixture distinction.

Không bắt buộc review tất cả các vấn đề trên trong một lượt.

Trình bày từng nhóm dựa trên artifact đang được review.

Không nâng eligibility nếu sinh viên chỉ muốn đạt đủ số lượng mà không có căn cứ kỹ thuật.

## 9. Review Bug Evidence

Hướng dẫn sinh viên kiểm tra các bug drafts hiện có.

Đối với mỗi defect:

- Requirement reference.
- Reproduction steps.
- Expected result.
- Actual result.
- Browser/environment.
- Screenshot.
- Related test case.
- Severity và priority.
- Remaining uncertainty.

Phân biệt:

- Confirmed SUT defect.
- Potential discrepancy.
- Automation limitation.
- Browser/environment issue.
- Unresolved oracle.

Không tự chuyển draft thành confirmed defect dưới danh nghĩa sinh viên.

Không tạo GitHub Issues trong giai đoạn này.

## 10. Privacy Review

Hướng dẫn sinh viên kiểm tra những artifacts dự kiến công khai.

Bao gồm:

- Test scripts.
- JSON datasets.
- Nine HTML reports.
- Screenshots.
- Bug drafts.
- AI logs.
- Markdown và DOCX audit.
- Git history.

Kiểm tra đặc biệt:

- Passwords.
- OTP.
- Reset tokens.
- Authentication cookies.
- Authorization headers.
- Credentials.
- Sensitive local paths.

Không hiển thị giá trị secrets trong câu trả lời.

Nếu phát hiện vấn đề privacy, giải thích file và loại thông tin cần xử lý mà không lộ giá trị thực tế.

Giữ raw evidence local.

Không tự xác nhận privacy approval thay sinh viên.

## 11. Update Audit Only After Explicit Student Review

Khi sinh viên đưa ra review decision rõ ràng:

- Sử dụng updater và AI logging skill hiện có.
- Cập nhật đúng artifact ID.
- Ghi nhận verdict thực tế.
- Ghi feedback thực tế của sinh viên.
- Ghi thời gian review thực tế.
- Đồng bộ Markdown và DOCX.
- Xác minh thay đổi sau khi update.

Không tự tạo thêm feedback rồi gán cho sinh viên.

Không backdate Human Review.

Không tự approve các artifacts khác trong cùng nhóm nếu sinh viên chưa xác nhận phạm vi đó.

Có thể cập nhật nhiều artifact cùng lúc nếu sinh viên đã trực tiếp kiểm tra và xác nhận rõ các artifact IDs tương ứng.

Bảo toàn template gốc của giảng viên.

## 12. Human-Requested Code Refinements

Nếu sinh viên phát hiện vấn đề hoặc yêu cầu chỉnh sửa:

- Ghi nhận feedback thực tế.
- Xác định files liên quan.
- Đề xuất phương án sửa.
- Thực hiện sửa khi được sinh viên yêu cầu.
- Chạy regression phù hợp.
- Cập nhật evidence nếu test behavior thay đổi.

Không sửa source SUT.

Không thay đổi expected results chỉ để test PASS.

Không tạo test-script changes hình thức.

Nếu có meaningful code changes, chuẩn bị Git checkpoint mới với message phù hợp.

Không commit hoặc push nếu chưa được sinh viên cho phép.

## 13. Prepare AI Critique Evidence

Trong quá trình Human Review, thu thập những thông tin có thể sử dụng cho AI Critique 200–300 từ sau này.

Bao gồm:

- AI đã hỗ trợ công việc gì.
- AI-generated code có điểm mạnh gì.
- AI mắc lỗi ở đâu.
- AI bỏ sót điều kiện nào.
- Sinh viên đã kiểm tra gì.
- Sinh viên đã yêu cầu chỉnh sửa gì.
- Kết quả trước và sau khi sửa.
- Limitations còn tồn tại.

Chưa viết AI Critique cuối cùng thay sinh viên.

Chỉ tổng hợp bằng chứng và các ý kiến thực tế sinh viên đã đưa ra.

## 14. AI Logging

Tiếp tục sử dụng AI logging skill.

Ghi prompt và output thực tế.

Đăng ký artifact mới nếu phiên review tạo ra artifact cần quản lý.

Không tạo artifact trùng lặp chỉ để tăng số lượng.

Không để quá trình cập nhật review tạo ra vòng lặp vô hạn các artifact mới cần review.

Đối chiếu phạm vi artifact registration với quy định thực tế của giảng viên và logging skill.

Không xóa lịch sử AI interactions.

## 15. Scope

Không:

- Mở lại toàn bộ automation implementation.
- Cố nâng eligible count bằng cách thay đổi tiêu chuẩn không có căn cứ.
- Review thay sinh viên.
- Tự approve 23 artifacts.
- Tạo human feedback giả.
- Tự chấm điểm.
- Viết báo cáo tự nhận xét dưới danh nghĩa sinh viên.
- Sửa source SUT.
- Tạo GitHub Issues.
- Push remote.
- Tạo video link giả.
- Tạo final submission ZIP.

Mục tiêu hiện tại là Human Review thực tế và giúp sinh viên hiểu bài làm.

## 16. Start the Interactive Review

Trong phản hồi đầu tiên:

1. Báo cáo tổng số artifacts và trạng thái thực tế.
2. Trình bày các review groups.
3. Đề xuất thứ tự review.
4. Bắt đầu Group A hoặc artifact có mức độ ưu tiên phù hợp.
5. Mở code/tài liệu thực tế liên quan.
6. Giải thích artifact.
7. Chỉ ra evidence cần kiểm tra.
8. Đặt câu hỏi kiểm tra kiến thức.
9. Yêu cầu sinh viên đưa ra review decision khi đã hiểu.

Không thực hiện tất cả 23 reviews trong cùng một phản hồi.

Dừng lại sau lượt review đầu tiên để sinh viên tương tác.

Từ thời điểm này, hoạt động Human Review phải dựa trên các quyết định thực tế của sinh viên, không phải AI tự review rồi tuyên bố sinh viên đã kiểm tra.
~~~

- **AI final response (verbatim):**

Hiện có **23 AI artifacts, ART001–ART023, đều đang PENDING HUMAN REVIEW**. Mình đã lập [bảng 23 artifact]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/interactive_review_index.md), gồm interaction ID, nội dung, file liên quan, evidence, mức rủi ro gợi ý và quyết định bạn cần đưa ra. Đây là bảng hỗ trợ review; chưa có verdict nào được thay đổi.

| Nhóm | Nội dung | Artifact |
|---|---|---|
| A | Context, yêu cầu, feasibility | ART001–003, ART006–007 |
| B | Framework và AI logging | ART005, ART008 |
| C | FR14 | ART009–016 |
| D | FR09 | ART017–018 |
| E | FR03 | ART019–020 |
| F | Disclosure, coverage, privacy và audit tổng hợp | ART004, ART021–023 |

Mình đề xuất review theo thứ tự **A → B → C → D → E → F**: xác nhận nguồn trước, sau đó kiểm tra hạ tầng, từng feature và evidence tổng hợp. Hôm nay bắt đầu riêng **ART002**; chưa review toàn bộ nhóm A.

**ART002 — Khôi phục test basis từ HW02**

ART002 ghi nhận AI tổng hợp nội dung test basis của ba feature vào các file `HW02_A_test_basis.md`, `HW02_B_test_basis.md`, `HW02_C_test_basis.md` và [context_recovery.md]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/context_recovery.md:3). Đây là review tài liệu, chưa có code cần chạy trong artifact này.

- Đề HW04, mục 5 trang 3, yêu cầu dùng ba **web feature** đã chọn trong HW02, mỗi pool A/B/C một feature. [Scope HW02]([REDACTED_WORKSPACE_PATH]/HW2/23120252_HW02_AI_DomainTesting_084/supporting/scope.md:23) ghi FR03, FR09 và FR14; [feature selection HW04]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/feature_selection.md:5) ghi cùng ba feature.
- [Context recovery]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/context_recovery.md:3) nêu IDs và expected results được giữ từ HW02, đồng thời nói rõ đó là **test design**, chưa phải kết quả chạy HW04. Đây là điểm đúng về nguyên tắc traceability: expected result phải có nguồn để đối chiếu với actual behavior.
- Điểm cần kiểm tra: [dòng 16]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/context_recovery.md:16) ghi lần kiểm tra sau đó đã so sánh 15 phần nguồn và đếm 38/41/48 test IDs. Kết quả này hỗ trợ tính đầy đủ của bản sao, nhưng chưa chứng minh mọi oracle đúng hoặc mọi case đã chạy. Phần `0 confirmed` ở [dòng 7]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/context_recovery.md:7) là trạng thái lịch sử lúc recovery, không phải số lượng hiện tại. AI đã bổ sung phân biệt này trong tài liệu; đó là AI self-review, chưa phải Human Review của bạn.

Bạn có thể mở [basis FR03]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/HW02_A_test_basis.md:1), [basis FR09]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/HW02_B_test_basis.md:1), [basis FR14]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/HW02_C_test_basis.md:1) và đối chiếu một vài ID/expected result với file HW02 gốc. Không cần sửa verdict ngay nếu bạn muốn kiểm tra thêm.

Mẫu AI-02 gốc dùng các verdict **VALID** (đúng, chấp nhận nguyên trạng), **INVALID** (sai, từ chối), **INCOMPLETE** (chấp nhận được sau chỉnh sửa). Bạn cũng có thể giữ **PENDING HUMAN REVIEW** khi chưa đủ evidence. Mẫu có các trường Prompt + Tool, AI Output, Verdict, Reasoning và Student Fix. Hiện phần summary đầu [AI Audit Markdown]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/ai/AI_Audit_Report.md:29) còn số cũ 5; bảng artifact thực tế và DOCX hiện ghi 23 pending, nên cần đồng bộ ở bước audit sau.

**Câu hỏi kiểm tra:** Vì sao sao chép đúng expected result từ HW02 chưa đủ để kết luận một test HW04 PASS?

Sau khi xem evidence, bạn muốn quyết định riêng cho **ART002** là `VALID`, `INVALID`, `INCOMPLETE`, hay tiếp tục `PENDING`? Bạn có thể kèm lý do hoặc yêu cầu kiểm tra/chỉnh sửa thêm; mình sẽ chờ quyết định rõ ràng trước khi cập nhật audit.

- **Affected paths:** supporting/interactive_review_index.md (working review organization); ai/prompt_log.md. No artifact verdict changed.
- **Human review:** PENDING HUMAN REVIEW.

## HW04-I027

- **Tool/model:** OpenAI Codex GPT-6.1
- **Date/time:** 2026-12-05 14:23 Asia/Saigon (UTC+07:00)
- **User prompt (verbatim):**

~~~text
Tôi muốn điều chỉnh Interactive Human Review để review hiệu quả hơn.



Thay vì mỗi lượt chỉ review một artifact, hãy review theo nhóm A–F đã phân loại.



Đối với mỗi nhóm:

1. Liệt kê các Artifact IDs.
2. Giải thích nội dung AI đã tạo.
3. Chỉ ra các file và đoạn code/tài liệu quan trọng tôi cần kiểm tra.
4. Trình bày những điểm AI làm đúng.
5. Trình bày những lỗi, limitations và refinements có evidence.
6. Đề xuất verdict cho từng artifact, kèm reasoning.
7. Giải thích những kiến thức kỹ thuật tôi cần hiểu.
8. Cung cấp checklist ngắn để tôi trực tiếp kiểm tra.
9. Yêu cầu tôi xác nhận verdict theo từng Artifact ID.

Tôi sẽ tự quyết định verdict sau khi kiểm tra.



Không tự ghi đề xuất của AI thành Human Review verdict.



Nếu tôi yêu cầu chỉnh sửa, hãy thực hiện, kiểm chứng và trình bày diff trước khi yêu cầu xác nhận lại.



Sử dụng đúng verdict trong AI-02:

- VALID.
- INVALID.
- INCOMPLETE.
- PENDING HUMAN REVIEW khi chưa có quyết định.

Ngoài ra, sửa lỗi summary AI Audit Markdown đang ghi số lượng artifact cũ là 5 trong khi thực tế có 23 artifact. Tính lại summary từ dữ liệu thực tế và đồng bộ Markdown/DOCX, không thay đổi bất kỳ human verdict nào khi chưa được xác nhận.



Bắt đầu với toàn bộ Group A, bao gồm ART001, ART002, ART003, ART006 và ART007.



Không cần thực hiện lại automation implementation.



Không tự approve artifacts, commit hoặc push.



Dừng lại sau khi trình bày Group A để tôi kiểm tra và quyết định.
~~~

- **AI final response (verbatim):**

Đã sửa [summary AI Audit Markdown]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/ai/AI_Audit_Report.md:29) từ **5 → 23 artifacts**, tất cả `PENDING HUMAN REVIEW`; `VALID`, `INVALID`, `INCOMPLETE` đều bằng 0. Mình đối chiếu từng ID và verdict với DOCX: DOCX đã ghi đúng 23 pending nên được giữ nguyên. Không verdict nào bị thay đổi.

**Group A gồm ART001, ART002, ART003, ART006 và ART007.** Đây là các tài liệu chuẩn bị phạm vi, nguồn test và khảo sát SUT; chúng cần được đọc theo thời điểm tạo. Những câu như “chưa chạy automation” có thể đúng cho giai đoạn đó nhưng đã cũ nếu đặt trong báo cáo cuối.

| Artifact | AI đã tạo và evidence cần xem | Đề xuất của AI — chưa phải quyết định của bạn |
|---|---|---|
| **ART001** | Khung project, README, LaTeX và AI log. Xem [README]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/README.md:13) và [hướng dẫn LaTeX]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/report/latex/README.md:1). | **INCOMPLETE** nếu đánh giá khả năng dùng cho bài nộp hiện tại: cấu trúc và LaTeX có sẵn, nhưng README vẫn ghi mới initialization và các chỉ số TODO. Nếu bạn chỉ đánh giá thời điểm khởi tạo, có thể chọn khác. |
| **ART002** | Khôi phục basis HW02 vào ba file A/B/C và [context recovery]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/context_recovery.md:3). | **VALID, có điều kiện bạn đối chiếu nguồn**: ba feature khớp scope HW02 và tài liệu phân biệt test design với kết quả chạy. Mình vừa đếm được 38/41/48 ID trong ba basis; việc đếm không chứng minh toàn bộ expected results đã sao chép chính xác. |
| **ART003** | Kiểm tra lại yêu cầu và nguồn ở [Phase 1 verification]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/context_recovery.md:14). | **INCOMPLETE**: tài liệu ghi đã so sánh 15 phần nguồn và nêu đúng các rủi ro; một số thông tin là trạng thái lịch sử, còn cách xử lý template AI-03 đã được làm rõ sau đó. Cần phân biệt refinement sau với nội dung ban đầu trước khi bạn quyết định. |
| **ART006** | Khảo sát source và isolated runtime trong [SUT exploration]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/sut_exploration.md:5). | **INCOMPLETE**: có phân biệt quan sát API, source và UI; báo cáo tự ghi khảo sát ban đầu còn thiếu browser/DOM. Phần “remaining work” là mốc lịch sử, không phải kết luận hiện tại. |
| **ART007** | Lập [feasibility]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/automation_feasibility.md:5) và CSV cho 127 case HW02. | **INCOMPLETE**: phân biệt UI case với API-only và chỉ ra oracle gaps, nhưng phân loại khi đó còn sơ bộ; cần đối chiếu kết quả mới nhất trong [coverage matrix]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/final_automation_coverage.md:1). |

Các đề xuất trên dựa trên tài liệu và giới hạn hiện thấy; **bạn quyết định verdict**, kể cả khi không đồng ý. `VALID` nghĩa là chấp nhận nguyên trạng; `INCOMPLETE` nghĩa là chấp nhận sau chỉnh sửa; `INVALID` là từ chối; `PENDING HUMAN REVIEW` dùng khi chưa đủ căn cứ.

Những điểm đáng chú ý khi đọc Group A:

- **Traceability:** [feature selection]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/feature_selection.md:5) nối FR03/FR09/FR14 với HW02. Một test chỉ PASS sau khi actual behavior được so sánh với expected result có căn cứ; sao chép expected result không phải execution evidence.
- **Test oracle:** feasibility giữ nguyên expected result và ghi các rule chưa được quy định, ví dụ rounding của FR09. Tự chọn rounding theo kết quả SUT sẽ làm test mất tính độc lập.
- **Fixture và isolation:** [SUT exploration]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/sut_exploration.md:8) ghi backend khởi động có thể xóa và tạo lại dữ liệu; đây là lý do phải dùng isolated runtime và kiểm tra cleanup. HTTP 200 hoặc API observation chưa chứng minh UI hoạt động đúng.
- **AI self-review và refinement:** [context recovery]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/context_recovery.md:34) ghi một requirements matrix trước đó bỏ sót các yêu cầu như thời lượng và ngôn ngữ video; phần Phase 1 đã bổ sung. Việc AI phát hiện và bổ sung không phải bằng chứng rằng sinh viên đã tự review.

**Checklist để bạn kiểm tra trực tiếp:**

1. Đối chiếu [scope HW02]([REDACTED_WORKSPACE_PATH]/HW2/23120252_HW02_AI_DomainTesting_084/supporting/scope.md:23) với ba feature của HW04; mở một case gốc và so ID/expected result với basis tương ứng.
2. Đọc các đoạn [requirements và giới hạn Phase 1]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/context_recovery.md:30), đặc biệt phần lịch sử và AI-03.
3. Kiểm tra một quan sát [FR03/FR09/FR14]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/sut_exploration.md:16): evidence là source, API hay UI? Có kết luận nào vượt quá evidence không?
4. Chọn một dòng [CSV feasibility]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/automation_feasibility.csv) và đối chiếu objective, oracle, fixture, classification với HW02; xem [coverage hiện tại]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/final_automation_coverage.md:10) để tránh dùng nhầm trạng thái cũ.

**Bạn hãy cho verdict riêng cho từng ID** sau khi kiểm tra, ví dụ `ART001: INCOMPLETE — ...`; có thể để bất kỳ ID nào `PENDING HUMAN REVIEW` hoặc yêu cầu mình kiểm tra/chỉnh sửa thêm:

`ART001: …`  
`ART002: …`  
`ART003: …`  
`ART006: …`  
`ART007: …`

Mình sẽ chỉ ghi verdict và feedback đúng theo quyết định bạn xác nhận; hiện cả năm vẫn pending.

- **Affected paths:** ai/AI_Audit_Report.md (summary correction), ai/prompt_log.md; checked ai/AI-02_AI_Audit_Report_Working.docx without modifying it. No artifact verdict changed.
- **Human review:** PENDING HUMAN REVIEW.

## HW04-I028

- **Tool/model:** OpenAI Codex GPT-6.1
- **Date/time:** 2026-12-05 14:41 Asia/Saigon (UTC+07:00)
- **User prompt (verbatim):**

~~~text
Trước khi tôi xác nhận verdict Group A, hãy điều chỉnh nguyên tắc đánh giá như sau:



Đánh giá mỗi artifact dựa trên original prompt, phạm vi nhiệm vụ và expected deliverables tại thời điểm artifact được tạo, không đánh giá dựa trên mức độ hoàn thiện của bài nộp cuối cùng.



Ví dụ, ART001 là artifact khởi tạo project. README còn TODO tại thời điểm initialization không nhất thiết là lỗi nếu nhiệm vụ ban đầu chỉ yêu cầu thiết lập cấu trúc project.



Hãy kiểm tra lại Group A theo nguyên tắc này.



Đối với ART001, ART002, ART003, ART006 và ART007:

- Original task.
- Expected deliverables.
- Actual AI output.
- Những yêu cầu đã đáp ứng.
- Những yêu cầu bị bỏ sót hoặc thực hiện sai.
- Những refinement được thực hiện sau đó.
- Phân biệt refinement do AI tự thực hiện với chỉnh sửa do sinh viên yêu cầu.
- Proposed verdict và reasoning ngắn gọn.

Không đánh giá INCOMPLETE chỉ vì artifact thuộc một giai đoạn trung gian và chưa chứa kết quả của các giai đoạn sau.



Đối với ART002, kiểm tra trực tiếp một số ID và expected results đại diện của cả ba feature so với HW02 gốc, thay vì chỉ đếm số lượng test cases.



Đối với ART003, ART006 và ART007, xác định thiếu sót nào thực sự nằm trong phạm vi nhiệm vụ ban đầu.



Trình bày kết quả trong một bảng ngắn gọn.



Chưa cập nhật verdict. Tôi sẽ xác nhận sau khi kiểm tra evidence.
~~~

- **AI final response (verbatim):**

Mình đã đánh giá lại theo **phạm vi tại thời điểm tạo**, thay thế các đề xuất trước. Đặc biệt, README còn TODO khi khởi tạo là phù hợp với yêu cầu lúc đó. **Chưa cập nhật verdict nào.**

| Artifact | Original task → expected deliverables → actual output | Đáp ứng, thiếu sót trong phạm vi và refinement | Verdict AI đề xuất |
|---|---|---|---|
| **ART001** | Khởi tạo project, kế thừa hệ LaTeX và logging skill, đối chiếu templates; chỉ tạo scaffolding. Đã tạo project, tài liệu scope, LaTeX và log; báo cáo ghi đã build template. | TODO của README là đúng giai đoạn. Tuy nhiên [Phase 1 review sau đó]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/context_recovery.md:38) phát hiện skill vẫn còn nội dung performance testing và AI-03 có yêu cầu template cần làm rõ: hai việc này nằm trong phạm vi khởi tạo. AI phát hiện khi review sau; sinh viên sau đó yêu cầu dùng AI-03 và sửa logging, được thực hiện ở I005–I006. | **INCOMPLETE**: có cơ sở về phần kế thừa skill chưa hoàn chỉnh; không dựa vào TODO hay thiếu kết quả giai đoạn sau. |
| **ART002** | Recovery từ HW02: lấy ba feature, test IDs, data và expected results; đánh giá automation sơ bộ; đọc đề HW04. Output là ba basis và [context recovery]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/context_recovery.md:3). | Đã khôi phục scope và tài liệu; chín dòng đại diện mình vừa so đều khớp. Output gốc tự ghi **chưa đọc toàn bộ đề trong phiên**, trong khi prompt yêu cầu đọc đề; chưa thể khẳng định mức độ đọc từng phần đủ cho toàn bộ yêu cầu. Sinh viên yêu cầu đọc đầy đủ và xác minh tiếp ở I004; AI thực hiện và ghi kết quả ở [Phase 1]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/context_recovery.md:14). | **INCOMPLETE**: thiếu xác minh đọc đầy đủ đề trong chính lượt recovery; chín mẫu khớp không chứng minh mọi dòng đúng. |
| **ART003** | Finalize Phase 1: đọc toàn bộ đề/templates, kiểm tra basis, phân loại sơ bộ 127 case và xác định blocker. Output báo đã đọc đề, so 15 tài liệu, phân nhóm và nêu blocker. | Các deliverable phân tích nằm trong [context recovery]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/context_recovery.md:16); không cần triển khai script ở Phase 1. Skill và audit còn lỗi, nhưng prompt yêu cầu **kiểm tra và xác định**, không yêu cầu sửa ngay: AI đã nêu rõ. I006 là yêu cầu riêng của sinh viên để sửa chúng. Việc AI-03 chưa rõ cũng đã được báo, sau đó sinh viên đưa chỉ dẫn ở I005. | **VALID đề xuất có điều kiện**: các deliverable Phase 1 được ghi nhận, blocker được báo thay vì che giấu. Cần bạn kiểm tra chất lượng các phân loại và căn cứ template trước khi chấp nhận. |
| **ART006** | Setup SUT cô lập **và** hoàn tất khảo sát UI/DOM, đối chiếu 127 case và feasibility. Output gồm [SUT exploration]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/sut_exploration.md:5), runtime, backup và kiểm tra API. | Đã ghi nguy cơ reset DB, setup và tách API với UI. Ngay trong phạm vi prompt vẫn thiếu DOM/UI, bảng 127 case và đánh giá 12 case/feature; output gốc báo PARTIAL. Sinh viên yêu cầu tiếp tục ở I009; AI bổ sung feasibility và quan sát Chrome, còn hạn chế UI được ghi rõ. | **INCOMPLETE**: các deliverable Phase 2 được yêu cầu lúc đó chưa hoàn tất, không phải vì thiếu implementation của phase sau. |
| **ART007** | Finalize feasibility: 127 dòng có đủ trường/classification, candidate lists, phân biệt UI runtime và phân tích. Output là [CSV]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/automation_feasibility.csv) và [báo cáo]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/automation_feasibility.md:5). | Mình vừa kiểm tra: **127 dòng duy nhất**, chia 38/41/48; các cột yêu cầu không trống. Output gốc tự báo rationale/fixture còn chung theo nhóm, chưa đủ chi tiết từng case; UI runtime vẫn một phần. Prompt cho phép phân tích tiếp khi browser thiếu, nhưng vẫn yêu cầu đánh giá từng case và rationale, nên chất lượng theo từng case còn cần bổ sung. Các script/report sau do sinh viên yêu cầu ở các phase tiếp theo; không gán chúng là sinh viên tự sửa. | **INCOMPLETE**: đủ số dòng không chứng minh đã phân tích sâu từng case; giới hạn rationale nằm trong scope gốc. |

**Kiểm tra trực tiếp ART002:** Mình so dòng gốc trong `features/<pool>/04_test_cases.md` với dòng tương ứng trong basis HW04, gồm cả ID và expected result:

| Feature | Các mẫu khớp nguyên văn | Ví dụ expected result |
|---|---|---|
| FR03 | `A-TC-001`, `006`, `035` | [A-TC-006 gốc]([REDACTED_WORKSPACE_PATH]/HW2/23120252_HW02_AI_DomainTesting_084/features/A/04_test_cases.md:110) và [basis]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/HW02_A_test_basis.md:762): OTP 5 chữ số bị từ chối, mật khẩu cũ không đổi. |
| FR09 | `B-TC-001`, `014`, `015` | [B-TC-015 gốc]([REDACTED_WORKSPACE_PATH]/HW2/23120252_HW02_AI_DomainTesting_084/features/B/04_test_cases.md:136) và [basis]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/HW02_B_test_basis.md:1028): chấp nhận tại 300.001 ₫; không assert rounding. |
| FR14 | `C-TC-005`, `009`, `014` | [C-TC-009 gốc]([REDACTED_WORKSPACE_PATH]/HW2/23120252_HW02_AI_DomainTesting_084/features/C/04_test_cases.md:50) và [basis]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/HW02_C_test_basis.md:927): không gửi request, lỗi trên submit, DB không đổi. |

Đây là **9 mẫu**, không phải kiểm tra lại toàn bộ 127 case. Các refinement được nêu là việc AI thực hiện sau chỉ dẫn của sinh viên khi có prompt tương ứng; không có căn cứ gán cho sinh viên là người trực tiếp sửa file.

Bạn hãy xem evidence và quyết định riêng cho `ART001`, `ART002`, `ART003`, `ART006`, `ART007`; có thể giữ `PENDING HUMAN REVIEW` hoặc yêu cầu kiểm tra thêm. Mình sẽ chờ xác nhận của bạn trước khi ghi verdict.

- **Affected paths:** ai/prompt_log.md; read-only evidence checks.
- **Human review:** PENDING HUMAN REVIEW; no verdict changed.

## HW04-I029

- **Tool/model:** OpenAI Codex GPT-6.1
- **Date/time:** 2026-12-05 14:50 Asia/Saigon (UTC+07:00)
- **User prompt (verbatim):**

~~~text
# TASK: Record Group A Human Review & Start Group B

Sau khi tôi kiểm tra các evidence liên quan, tôi xác nhận các Human Review decisions sau:

## ART001 — INCOMPLETE

Reasoning:\
AI đã tạo được project scaffolding, LaTeX structure và logging infrastructure. Tuy nhiên, logging skill kế thừa vẫn chứa nội dung không phù hợp từ bài performance testing và cần làm rõ cách sử dụng AI-03 template.



Student-requested refinement:\
Tôi đã yêu cầu điều chỉnh logging skill cho đúng phạm vi HW04 và sao chép trực tiếp AI-03 template gốc của giảng viên thay vì tự tái tạo cấu trúc.



Ghi rõ việc chỉnh sửa file được thực hiện bởi AI theo yêu cầu của sinh viên.

## ART002 — INCOMPLETE

Reasoning:\
AI đã khôi phục ba features và 127 test cases từ HW02. Các mẫu Test Case ID và expected result được đối chiếu có kết quả phù hợp. Tuy nhiên, AI chưa hoàn thành việc đọc toàn bộ đề HW04 trong lượt thực hiện ban đầu.



Student-requested refinement:\
Tôi đã yêu cầu AI đọc đầy đủ đề HW04, xác minh lại các nguồn HW02 và hoàn thiện requirement analysis trước khi tiếp tục.



Không tuyên bố sinh viên đã đối chiếu toàn bộ 127 cases nếu chỉ kiểm tra một số mẫu đại diện.

## ART003 — VALID

Reasoning:\
AI đã thực hiện các deliverables thuộc Phase 1, bao gồm kiểm tra nguồn, phân loại sơ bộ test cases và xác định blockers. Các vấn đề về logging skill và template đã được báo cáo đúng phạm vi nhiệm vụ thay vì che giấu.



Student Fix:\
Không yêu cầu chỉnh sửa trực tiếp artifact này. Các công việc xử lý blocker được thực hiện ở những interactions sau.

## ART006 — INCOMPLETE

Reasoning:\
AI đã thiết lập isolated SUT runtime, xác định nguy cơ reset database và phân biệt source/API observations với UI execution evidence. Tuy nhiên, khảo sát UI/DOM và đánh giá feasibility theo phạm vi nhiệm vụ ban đầu chưa hoàn tất.



Student-requested refinement:\
Tôi đã yêu cầu tiếp tục khảo sát UI và hoàn thiện feasibility analysis trước khi triển khai automation.

## ART007 — INCOMPLETE

Reasoning:\
AI đã lập feasibility matrix cho đủ 127 test cases và giữ được traceability. Tuy nhiên, rationale, fixture requirements và khả năng thực thi của từng case vẫn còn chung chung, chưa được kiểm chứng đầy đủ qua UI runtime.



Student-requested refinement:\
Tôi đã yêu cầu tiếp tục xác minh locators, fixtures, test oracles và khả năng thực thi trong các phase thiết kế và triển khai automation sau đó.

## Update AI Audit

Sử dụng logging skill và audit updater hiện có để:

- Cập nhật đúng năm Artifact IDs theo verdict đã xác nhận.
- Ghi nhận reasoning và student-requested refinements.
- Ghi thời gian review thực tế.
- Đồng bộ AI Audit Markdown và DOCX.
- Tính lại summary từ dữ liệu thực tế.
- Kiểm tra sự nhất quán giữa hai định dạng.

Expected summary nếu không phát sinh artifact mới:

- Total: 23.
- VALID: 1.
- INCOMPLETE: 4.
- INVALID: 0.
- PENDING HUMAN REVIEW: 18.

Không tạo Human Review feedback ngoài nội dung tôi xác nhận.



Không tự gán cho sinh viên những chỉnh sửa code do AI trực tiếp thực hiện.



Không đăng ký việc cập nhật verdict thành artifact mới một cách không cần thiết.

## Start Group B

Sau khi đồng bộ Group A, bắt đầu review:

- ART005.
- ART008.

Áp dụng cùng nguyên tắc: đánh giá dựa trên original prompt, phạm vi và deliverables tại thời điểm artifact được tạo.



Đọc source code, configuration, logging skill và execution evidence thực tế.



Đối với từng artifact, trình bày:

1. Original task.
2. Expected deliverables.
3. Actual AI output.
4. Các điểm thực hiện đúng.
5. Những lỗi hoặc thiếu sót trong phạm vi ban đầu.
6. Refinements đã thực hiện.
7. Student-requested changes nếu có bằng chứng.
8. Những đoạn code hoặc file quan trọng tôi cần kiểm tra.
9. Proposed verdict và reasoning.
10. Checklist ngắn để tôi trực tiếp review.

Ưu tiên giải thích cơ chế Playwright configuration, browser projects, reporting và AI logging dựa trên code thực tế nếu chúng thuộc phạm vi hai artifacts.



Không tự cập nhật verdict ART005 hoặc ART008.



Dừng lại sau khi trình bày Group B để tôi kiểm tra và quyết định.



Không commit, push hoặc mở lại automation implementation.
~~~

- **AI final response (verbatim):**

Đã ghi nhận năm quyết định Group A vào [AI Audit Markdown]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/ai/AI_Audit_Report.md:23) và DOCX lúc **2026-12-05 14:49:17 +07:00**. Reasoning và yêu cầu chỉnh sửa được ghi theo nội dung bạn xác nhận; với ART001 ghi rõ AI là người sửa file theo yêu cầu của bạn.

| Tổng | VALID | INCOMPLETE | INVALID | PENDING HUMAN REVIEW |
|---:|---:|---:|---:|---:|
| 23 | 1 | 4 | 0 | 18 |

Đã đối chiếu toàn bộ ID/verdict giữa Markdown và DOCX, cùng reasoning và student fix của năm artifact: khớp. Không tạo artifact audit mới cho thao tác cập nhật này. ART005 và ART008 vẫn pending.

**Group B — ART005: AI logging infrastructure**

- **Nhiệm vụ gốc:** bạn yêu cầu khôi phục ART001 trong DOCX, đồng bộ audit/log, tính cả pending, bỏ nội dung performance testing khỏi skill, kiểm tra AI-02 và giữ nguyên lịch sử/verdict. Output I006 báo đã thực hiện các sửa này và đối chiếu năm artifact; xem [prompt và output]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/ai/prompt_log.md:283).
- **Điểm đúng:** [updater]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/skills/hw04-ai-session-log/scripts/update_ai02.ps1:120) tìm chính xác Artifact ID; [dòng 165]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/skills/hw04-ai-session-log/scripts/update_ai02.ps1:165) đếm cả `PENDING HUMAN REVIEW`. Hôm nay cơ chế đó được dùng cho năm quyết định của bạn và đối chiếu thành công. [Skill]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/skills/hw04-ai-session-log/SKILL.md:24) yêu cầu ghi prompt/output và chỉ sinh viên được quyết định verdict.
- **Giới hạn trong lượt gốc:** output I006 báo `PARTIAL` vì prompt I001 trong log chỉ là bản tóm tắt, chưa nguyên văn. Các yêu cầu sửa infrastructure là do bạn đưa ra; AI thực hiện sửa. Tại lượt review trước, summary Markdown lại bị cũ và AI đã sửa theo yêu cầu của bạn; đây là refinement về sau, không xóa hạn chế lịch sử của I006.
- **Đề xuất:** **INCOMPLETE** vì hồ sơ prompt gốc chưa được khôi phục nguyên văn tại thời điểm I006, dù updater và skill đã được sửa. Bạn có thể đánh giá khác nếu xem giới hạn đó là ngoài khả năng khôi phục của lượt gốc.

**Group B — ART008: Playwright setup và automation design**

- **Nhiệm vụ gốc:** cài Playwright/ba browser, kiểm tra runtime và locators, chọn case, thiết kế data/assertions/fixtures, và cấu hình hoặc xác minh phương án reporting. Chưa yêu cầu hoàn thành 36 script. [Output I010]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/ai/prompt_log.md:1796) báo `PARTIAL`.
- **Output và điểm đúng:** [design]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/automation_design.md:5) ghi ba browser đã mở bằng probe, TypeScript đạt và 12 ID mỗi feature mới là đề xuất. `getByLabel` cho email không tìm thấy control, nên không được coi locator đó đã xác minh. Các probe là khảo sát, không tính thành suite chính thức.
- **Thiếu sót trong scope gốc:** output I010 ghi chưa kiểm tra đầy đủ các luồng reset/cart/category, chưa đủ căn cứ chốt 36 case, JSON/fixture/assertion theo từng case còn thiếu và reporting chín HTML chưa được cấu hình hoặc kiểm chứng. Do đó **INCOMPLETE** là đề xuất có căn cứ ngay trong phạm vi Phase 3, không phải vì chưa viết toàn bộ suite.
- **Refinement về sau:** theo các yêu cầu tiếp theo của bạn, AI xây runner và public profile. [Cấu hình hiện tại]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/playwright.config.ts:4) dùng `workers: 1` và ba `projects` Chromium/Firefox/WebKit. Một project xác định browser settings để chạy test; một worker giúp giảm xung đột trên SQLite dùng chung. Nó không ngăn tiến trình bên ngoài cùng ghi database.
- **Reporting hiện tại:** [runner]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/automation/run-report.cjs:10) lấy timestamp thực, tạo thư mục mới và chạy đúng feature/browser; [dòng 22]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/automation/run-report.cjs:22) thêm Student ID, timestamp, feature và browser vào HTML. Public profile tắt trace/video nhưng vẫn cần privacy review. Đây là **code về sau**, không coi là ART008 đã hoàn thành reporting ngay từ đầu.

**Checklist Group B:**

1. Với ART005, đối chiếu I006 với skill, updater và AI-02 working DOCX; kiểm tra vì sao artifact count khác interaction count và vì sao pending vẫn được tính.
2. Với ART008, đọc probe [browser-check.cjs]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/automation/probes/browser-check.cjs:1) và design: probe đã kiểm tra điều gì, còn luồng nào chưa được kiểm tra ở thời điểm đó?
3. Xem `workers`, ba projects và runner ở các link trên; phân biệt configuration ban đầu với reporting được bổ sung sau.
4. Đối chiếu [chín report candidates]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/final_automation_coverage.md:20) và privacy limitations trước khi quyết định về infrastructure.

Sau khi kiểm tra, bạn hãy cho quyết định riêng: **`ART005: …` và `ART008: …`**, kèm reasoning/student-requested fix nếu có; bạn cũng có thể giữ `PENDING HUMAN REVIEW`. Mình sẽ chờ xác nhận và không tự cập nhật Group B.

- **Affected paths:** ai/AI_Audit_Report.md, ai/AI-02_AI_Audit_Report_Working.docx, ai/prompt_log.md, supporting/interactive_review_index.md, supporting/human_review_guide.md. Group A verdicts updated per student; Group B pending.

## HW04-I030

- **Tool/model:** OpenAI Codex GPT-6.1
- **Date/time:** 2026-12-05 14:58 Asia/Saigon (UTC+07:00)
- **User prompt (verbatim):**

~~~text
# TASK: Record Group B Human Review & Start Group C

Sau khi kiểm tra evidence liên quan, tôi xác nhận các Human Review decisions sau:

## ART005 — INCOMPLETE

Reasoning:



AI đã khôi phục ART001 trong audit, cải thiện AI logging skill, cập nhật updater để tìm đúng Artifact ID, tính cả PENDING HUMAN REVIEW và đồng bộ Markdown/DOCX.



Tuy nhiên, tại thời điểm I006, prompt I001 chưa được khôi phục nguyên văn và vẫn chỉ có bản tóm tắt. Vì vậy, hồ sơ tương tác chưa hoàn chỉnh.



Student-requested refinement:



Tôi đã yêu cầu AI điều chỉnh logging skill theo đúng phạm vi HW04, khôi phục artifact bị thiếu, đồng bộ audit và bảo toàn lịch sử tương tác.



Các chỉnh sửa file được thực hiện bởi AI theo yêu cầu của sinh viên.



Nếu không còn nguồn nguyên văn của I001, giữ bản tóm tắt và ghi rõ limitation. Không tái tạo prompt rồi tuyên bố đó là prompt nguyên văn.

## ART008 — INCOMPLETE

Reasoning:



AI đã thiết lập Playwright, kiểm tra ba browser, thực hiện runtime probes, kiểm tra TypeScript và xây dựng automation design ban đầu.



Tuy nhiên, tại thời điểm thực hiện Phase 3, UI flows và locators chưa được xác minh đầy đủ; thiết kế test data, fixtures, assertions theo từng case và reporting infrastructure vẫn chưa hoàn chỉnh theo phạm vi nhiệm vụ.



Student-requested refinement:



Tôi đã yêu cầu tiếp tục xác minh UI behavior, hoàn thiện fixtures, external JSON datasets, assertions và cross-browser reporting trong các implementation phases tiếp theo.



Các refinement thực tế được thực hiện bởi AI theo các yêu cầu của sinh viên. Không tuyên bố sinh viên trực tiếp sửa code nếu không có bằng chứng.

## Update AI Audit

Cập nhật đúng ART005 và ART008 bằng audit updater và logging skill hiện có.

- Ghi verdict đã xác nhận.
- Ghi reasoning và student-requested refinements.
- Ghi thời gian review thực tế.
- Đồng bộ Markdown và DOCX.
- Tính lại summary từ dữ liệu thực tế.
- Đối chiếu toàn bộ Artifact IDs và verdicts.
- Bảo toàn các quyết định Group A.

Expected summary nếu không có artifact mới:

- Total: 23.
- VALID: 1.
- INCOMPLETE: 6.
- INVALID: 0.
- PENDING HUMAN REVIEW: 16.

Không tạo artifact mới chỉ vì cập nhật verdict.

## Start Group C — FR14 Category Management

Review tám artifacts:

- ART009.
- ART010.
- ART011.
- ART012.
- ART013.
- ART014.
- ART015.
- ART016.

Đọc trực tiếp original prompts, AI outputs, Git history, test scripts, datasets, review documents và execution evidence.



Áp dụng nguyên tắc đánh giá dựa trên nhiệm vụ tại thời điểm tạo artifact.



Đối với mỗi artifact, trình bày trong một bảng:

1. Original task.
2. Expected deliverables.
3. Actual AI output.
4. Những yêu cầu đã đáp ứng.
5. Những lỗi hoặc thiếu sót thuộc phạm vi gốc.
6. Refinements được thực hiện sau đó.
7. Student-requested changes có evidence.
8. Proposed verdict và reasoning.
9. File paths và line numbers cần kiểm tra.

Không đánh giá INCOMPLETE chỉ vì artifact chưa chứa các deliverables của giai đoạn sau.

## Technical Review Focus

Giải thích dựa trên code và evidence thực tế:

- Data-driven testing.
- Category CRUD test fixtures.
- Test isolation.
- Hard assertions và soft assertions.
- Locator strategy.
- API/database setup và cleanup.
- UI execution evidence.
- SQLite integrity verification.
- Cross-browser execution.
- Report privacy.

Tập trung vào những vấn đề đã phát sinh trong FR14:

- C-TC-009: hard assertions làm dừng test trước khi thu đủ evidence.
- Cleanup theo category ID thay vì tên hoặc dữ liệu thiếu unique.
- C-TC-014: thay đổi UUID input so với HW02.
- C-TC-043: required marker và validation locator.
- C-TC-044: heading semantics.
- C-TC-046: color heuristic.
- C-TC-047: keyboard focus order.
- C-HW04-001 và C-HW04-002: nguồn requirement và objective độc lập.
- C-HW04-003: session/UI discrepancy.
- Authentication information từng xuất hiện trong HTML reports.

Xác minh các vấn đề trên từ lịch sử và source thực tế trước khi kết luận.



Không coi tất cả observations là confirmed defects.



Không tự nâng eligibility.



Đặc biệt, chọn ít nhất một ví dụ AI-generated code trước và sau refinement để tôi hiểu và có thể giải thích trong demo video.



Cung cấp:

- Đoạn code trước khi sửa.
- Vấn đề của code cũ.
- Đoạn code sau khi sửa.
- Lý do refinement.
- Execution evidence.
- Vai trò thực tế của sinh viên và AI.

Không tạo lại đoạn code lịch sử nếu không tìm thấy nguồn.

## Final Output

Trình bày:

- Kết quả đồng bộ Group B.
- Bảng review tám artifacts Group C.
- Các đoạn code quan trọng.
- Các lỗi AI có evidence.
- Proposed verdict cho từng artifact.
- Checklist ngắn để tôi trực tiếp kiểm tra.
- Những kiến thức cần hiểu khi demo hoặc vấn đáp.

Không tự ghi verdict cho Group C.



Dừng lại sau khi trình bày Group C để tôi kiểm tra và xác nhận.



Không mở lại automation implementation, không sửa SUT, không commit hoặc push.
~~~

- **AI final response (verbatim):**

Đã ghi **ART005 = INCOMPLETE** và **ART008 = INCOMPLETE** theo reasoning và yêu cầu của bạn, với thời gian review **2026-12-05 14:57:12 +07:00**. Đã đối chiếu toàn bộ 23 ID/verdict giữa [Markdown audit]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/ai/AI_Audit_Report.md:23) và DOCX; reasoning/student fix của hai artifact khớp, Group A được bảo toàn.

| Total | VALID | INCOMPLETE | INVALID | PENDING HUMAN REVIEW |
|---:|---:|---:|---:|---:|
| 23 | 1 | 6 | 0 | 16 |

**Review Group C:** các verdict dưới đây chỉ là **đề xuất của AI**, đánh giá theo prompt và evidence tại thời điểm tạo. Chưa ghi verdict cho ART009–ART016.

| Artifact | Nhiệm vụ gốc → output và điều đã đạt | Thiếu sót, refinement và verdict đề xuất |
|---|---|---|
| **ART009** | Hoàn thiện reporting, thiết kế FR14 và pilot ba case. AI tạo script/dataset, runner, ba browser probe report và Chromium pilot: 005/015 PASS, 009 FAIL. [Review pilot]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/FR14_pilot_review.md:30). | Hard assertion dừng 009 trước các kiểm tra khác; cleanup theo tên rỗng có nguy cơ nhầm dữ liệu; reporting và thiết kế còn PARTIAL theo output I011. Bạn yêu cầu review/refine ở I012; AI sửa sau đó. **INCOMPLETE** vì chính các deliverable được yêu cầu còn giới hạn. |
| **ART010** | Review ba pilot, tách SRS/HW02, dùng soft assertions và cleanup theo ID; chạy ba browser. Mỗi browser 005/015 PASS, 009 FAIL. [Trước/sau và kết quả]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/FR14_pilot_review.md:44). | Đã thu thêm state evidence, nhưng locator lỗi đoán từ khóa và Firefox có thể đọc UI trước refresh; mất response chưa cleanup an toàn. Bạn yêu cầu xử lý rủi ro ở I013; AI chỉnh ở lượt đó. **INCOMPLETE**: đây là rủi ro còn lại trong chính review/refinement. |
| **ART011** | Xử lý locator, đồng bộ UI, cleanup khi response mất; regression tuần tự ba browser và chuẩn bị checkpoint. [Review]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/FR14_pilot_review.md:75). | AI chuyển sang vùng lỗi ngữ nghĩa và đợi UI render IDs sau reload; cảnh báo cleanup khi ID không đáng tin. Regression 005/015 PASS, 009 FAIL mỗi browser. Locator vẫn không bao quát mọi cấu trúc; nhánh mất response chưa được fault injection. **INCOMPLETE**: hai giới hạn này được output gốc báo rõ, dù regression đã chạy. |
| **ART012** | Checkpoint 1 và batch 2: thêm 001, 003, 014, 044; mỗi browser 5 PASS/2 FAIL. [Batch 2]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/FR14_pilot_review.md:105). | 003 đọc SQLite read-only; 014 thêm UUID làm đổi input gốc; 044 dùng heuristic từ khóa sau AI tự sửa exact-heading assertion. Bạn yêu cầu review các điểm này ở I015; AI đánh giá lại, 014 được sửa đúng input ở I017. **INCOMPLETE** vì adaptation và heading oracle còn cần làm rõ trong batch được giao. |
| **ART013** | Review batch 2, điều tra heading, SQLite, UUID và chuẩn bị checkpoint. AI phân biệt h1/h2, snapshot không atomic, input 014 bị thay đổi và trace chứa thông tin xác thực. [Review]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/FR14_pilot_review.md:119). | Không đổi test behavior nên giữ regression trước. AI báo heading là potential discrepancy và privacy cần xử lý; các sửa tiếp theo được bạn yêu cầu ở I016–I017. **VALID đề xuất có điều kiện**: nhiệm vụ là phân tích và báo giới hạn, không bắt buộc giả quyết mọi oracle chưa xác định. Bạn cần kiểm tra kết luận này. |
| **ART014** | Checkpoint 2 và hoàn thiện batch FR14; có 13 case, ba browser mỗi browser 10 PASS/3 FAIL. [Final batch]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/FR14_pilot_review.md:156). | C-TC-002 chưa có fixture rỗng an toàn; 043/044 có giới hạn oracle, 046/047 cần review; traces chứa dữ liệu xác thực, report chưa public-safe. Bạn yêu cầu xử lý eligibility và privacy ở I017; AI thực hiện sau. **INCOMPLETE** theo chính output và mục tiêu suite/evidence ban đầu. |
| **ART015** | Review eligibility, tạo profile local/public, rerun và kiểm tra privacy. AI xác định 9 eligible/4 conditional; ba browser 10 PASS/3 FAIL; sửa C-TC-014 đúng input. [Eligibility/privacy]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/FR14_eligibility_privacy.md:5). | Public report đầu vẫn lộ credential qua bước nhập; AI sửa input và chạy lại, scan hạn chế không thấy mẫu đã kiểm tra. Tại thời điểm đó chưa đạt 12 candidate và log còn cần privacy review. Bạn yêu cầu tiếp tục I018; AI bổ sung sau. **INCOMPLETE** vì completion criteria về eligibility và evidence chưa đạt; scan không bảo đảm an toàn tuyệt đối. |
| **ART016** | Resolve conditional cases, bổ sung case phù hợp, chạy lại và chuẩn bị checkpoint. Output: 16 scripts, 12 eligible candidates theo AI; mỗi browser 12 PASS/4 FAIL. [Closure matrix]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/FR14_eligibility_privacy.md:42). | 043/044/046 và HW04-003 giữ ngoài 12; hai NEW HW04 cases cần bạn review; 002 chưa automate. Evidence/report privacy còn cần bạn kiểm tra. **VALID đề xuất có điều kiện**: AI ghi rõ các giới hạn, tạo cases/runs trong phạm vi yêu cầu; verdict này không xác nhận eligibility hay chấp nhận privacy thay bạn. |

**Ví dụ code trước và sau — C-TC-009.** Nguồn lịch sử là [review trước/sau]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/FR14_pilot_review.md:46), không phải đoạn được dựng lại:

```ts
// Trước: hard assertion được tài liệu lịch sử ghi lại
expect(postSent).toBe(false);
```

Khi SUT gửi POST, hard assertion FAIL ngay nên test chưa thu được các kiểm tra state và UI tiếp theo. Theo yêu cầu review của bạn ở I012, AI sửa thành [soft assertions hiện tại]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/automation/tests/C-FR14.spec.ts:111):

```ts
expect.soft(postSent, 'HW02 C-TC-009: empty name must not be submitted').toBe(false);
expect.soft(after, 'FR-14: persisted category list must remain unchanged').toEqual(before);
```

Soft assertion vẫn làm test FAIL, nhưng cho các kiểm tra độc lập tiếp tục. Evidence ba browser ghi POST 200 và API 3→4; sau refinement tiếp theo UI được reload và chờ ID render. **SRS FR-14 yêu cầu tên không rỗng; no-POST là expected result bổ sung của HW02.** Không suy từ locator lỗi không tìm thấy rằng mọi kiểu thông báo đều vắng mặt.

**Những cơ chế bạn nên hiểu khi demo:**

- **Data-driven và fixture:** [JSON]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/test-data/C-FR14_pilot.json:1) cung cấp ID/input; script tạo state thử, thao tác UI và kiểm tra state. API/SQLite hỗ trợ setup, snapshot hoặc cleanup; hành vi chính của case được kiểm tra qua UI.
- **Isolation/cleanup:** [cleanup]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/automation/tests/C-FR14.spec.ts:30) dùng ID mới từ response và snapshot; mất response thì báo cần kiểm tra thủ công, không đoán xóa theo tên. Một worker không ngăn writer ngoài. SQLite integrity `ok` và ba category ban đầu sau run là bằng chứng cho các run đó, không chứng minh mọi trường hợp lỗi.
- **Input và locator:** [C-TC-014 hiện tại]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/automation/tests/C-FR14.spec.ts:62) giữ đúng input gốc; trước đó commit `6ae9db9` nối UUID. 043 có locator lỗi không bao quát; 044 phụ thuộc ý nghĩa “trang” trong SPA; 046 so RGB là heuristic; 047 kiểm tra chuỗi focus category controls, không phải toàn site.
- **NEW HW04:** `C-HW04-001` là tên một ký tự và `002` là xóa category không tham chiếu theo FR-14; cần bạn xác nhận tính độc lập và nguồn. `003` quan sát menu thoáng xuất hiện với session giả, **không chứng minh API authorization bypass**.
- **Cross-browser và privacy:** full run gần nhất mỗi browser 12 PASS/4 FAIL; [report candidates]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/final_automation_coverage.md:20) và screenshot cần bạn xem. Raw trace/report cũ từng chứa dữ liệu xác thực; public profile và scan giới hạn không thay thế privacy review.

**Checklist:** (1) so prompt I011–I018 với output trong prompt log; (2) xem code 009 và cleanup, đối chiếu HW02/SRS; (3) review 014/043/044/046/047 và NEW HW04 trong matrix; (4) mở ba report, kiểm tra ảnh và privacy; (5) quyết định từng artifact theo phạm vi lúc tạo.

Bạn hãy xác nhận riêng **ART009, ART010, ART011, ART012, ART013, ART014, ART015, ART016** là `VALID`, `INCOMPLETE`, `INVALID` hoặc giữ `PENDING HUMAN REVIEW`, kèm reasoning/refinement bạn muốn ghi. Mình sẽ chờ quyết định của bạn; chưa cập nhật verdict Group C.

- **Affected paths:** ai/AI_Audit_Report.md; ai/AI-02_AI_Audit_Report_Working.docx; ai/prompt_log.md; supporting/interactive_review_index.md; supporting/human_review_guide.md. Group B decisions recorded; Group C pending.

## HW04-I031

- **Tool/model:** OpenAI Codex GPT-6.1
- **Date/time:** 2026-12-05 15:02 Asia/Saigon (UTC+07:00)
- **User prompt (verbatim attachment):**

~~~text
# TASK: Record Group C Human Review & Start Group D

Sau khi kiểm tra evidence liên quan, tôi xác nhận các Human Review decisions sau:

## ART009 — INCOMPLETE

Reasoning:
AI đã triển khai ba FR14 pilot cases, external dataset và reporting runner. Tuy nhiên, hard assertion trong C-TC-009 làm test dừng trước khi thu thập đầy đủ evidence; cleanup theo tên rỗng có nguy cơ tác động nhầm dữ liệu. Reporting và automation design vẫn còn limitations trong phạm vi nhiệm vụ ban đầu.

Student-requested refinement:
Tôi đã yêu cầu review pilot, cải thiện assertions, xác minh expected results và thiết kế cleanup an toàn hơn trong I012.

## ART010 — INCOMPLETE

Reasoning:
AI đã sử dụng soft assertions, phân biệt requirement SRS với expected results HW02 và cải thiện cleanup theo ID. Tuy nhiên, error locator vẫn dựa trên từ khóa chưa đủ tin cậy, UI synchronization trên Firefox còn vấn đề và chưa xử lý đầy đủ tình huống mất response.

Student-requested refinement:
Tôi đã yêu cầu tiếp tục kiểm tra locator, đồng bộ UI và cleanup safety trong I013.

## ART011 — INCOMPLETE

Reasoning:
AI đã cải thiện semantic error locator, chờ UI render sau reload, chạy regression trên ba browsers và tránh xóa dữ liệu khi không xác định được ID đáng tin cậy.

Tuy nhiên, phạm vi error locator chưa được kiểm chứng đầy đủ và tình huống mất response chưa được kiểm thử bằng fault injection.

Student-requested refinement:
Ghi nhận các limitations còn tồn tại. Giữ nguyên nguyên tắc không đoán ID hoặc xóa dữ liệu thiếu căn cứ. Không tuyên bố đã xác minh fault injection nếu chưa thực hiện.

## ART012 — INCOMPLETE

Reasoning:
AI đã thực hiện Git Checkpoint 1 và mở rộng FR14 automation coverage. Tuy nhiên, việc nối UUID vào input C-TC-014 làm thay đổi dữ liệu gốc của HW02; heading assertion của C-TC-044 sử dụng heuristic chưa đủ căn cứ.

Student-requested refinement:
Tôi đã yêu cầu kiểm tra lại test oracle, dữ liệu HW02 gốc và heading semantics. C-TC-014 được sửa để sử dụng đúng input gốc trong interaction sau.

## ART013 — VALID

Reasoning:
AI đã hoàn thành nhiệm vụ review Batch 2, xác định khác biệt giữa h1/h2, giới hạn SQLite snapshot, thay đổi input UUID và nguy cơ lộ thông tin xác thực trong reports.

Các limitations và potential discrepancies được báo cáo rõ, không bị che giấu hoặc chuyển thành confirmed defects thiếu căn cứ.

Student Fix:
Không yêu cầu sửa trực tiếp artifact phân tích này. Những vấn đề được phát hiện đã được xử lý trong các interactions tiếp theo.

## ART014 — INCOMPLETE

Reasoning:
AI đã mở rộng FR14 suite thành 13 scripts và thực thi trên ba browsers. Tuy nhiên, technical eligibility chưa đạt mục tiêu, một số assertions còn giới hạn và raw evidence vẫn có nguy cơ lộ thông tin xác thực.

Student-requested refinement:
Tôi đã yêu cầu phân loại eligibility, thiết lập public reporting profile, xử lý privacy và kiểm chứng lại execution evidence.

## ART015 — INCOMPLETE

Reasoning:
AI đã cải thiện FR14 eligibility assessment, thiết lập local/public reporting profiles và khôi phục input gốc của C-TC-014.

Tuy nhiên, public HTML report ban đầu vẫn chứa credential information. AI đã sửa cách nhập dữ liệu xác thực và chạy lại, nhưng privacy scan chỉ có phạm vi giới hạn. Tại thời điểm này suite cũng chưa đạt mục tiêu 12 eligible candidates.

Student-requested refinement:
Tôi đã yêu cầu tiếp tục giải quyết coverage gaps, kiểm tra screenshots, embedded report data và chuẩn bị evidence phù hợp để công khai.

Không tuyên bố privacy được bảo đảm tuyệt đối bằng automated scan.

## ART016 — VALID

Reasoning:
AI đã triển khai 16 FR14 scripts, xác định 12 technically eligible candidates theo tiêu chí nội bộ, chạy full suite trên Chromium, Firefox và WebKit, tạo ba HTML reports thực tế và ghi nhận các limitations.

Các supplementary cases, NEW HW04 cases và privacy limitations được phân biệt rõ. Output không tự gán Human Review approval.

Student Fix:
Không yêu cầu chỉnh sửa trực tiếp artifact này trong phạm vi nhiệm vụ ban đầu.

Verdict VALID không đồng nghĩa với việc tự động xác nhận mọi technical eligibility hoặc phê duyệt privacy của reports.

## Update AI Audit

Sử dụng audit updater và logging skill hiện có:

- Cập nhật đúng ART009–ART016.
- Ghi verdict và reasoning đã xác nhận.
- Ghi student-requested refinements có evidence.
- Ghi thời gian review thực tế.
- Đồng bộ Markdown và DOCX.
- Tính lại summary.
- Bảo toàn Group A và Group B.
- Kiểm tra toàn bộ Artifact IDs và verdicts giữa hai định dạng.

Expected summary nếu không có artifact mới:

- Total: 23.
- VALID: 3.
- INCOMPLETE: 12.
- INVALID: 0.
- PENDING HUMAN REVIEW: 8.

Không tuyên bố sinh viên trực tiếp sửa source code nếu việc chỉnh sửa được thực hiện bởi AI theo yêu cầu của sinh viên.

Không tạo Human Review feedback ngoài nội dung đã xác nhận.

Không đăng ký artifact mới chỉ vì cập nhật verdict.

## Start Group D — FR09 Discount Coupons

Review hai artifacts:

- ART017.
- ART018.

Áp dụng nguyên tắc đánh giá dựa trên original prompt, phạm vi nhiệm vụ và expected deliverables tại thời điểm tạo artifact.

Đọc trực tiếp:

- Original prompts và AI outputs.
- `automation/tests/B-FR09.spec.ts`
- FR09 JSON dataset.
- `supporting/HW02_B_test_basis.md`
- `supporting/FR09_automation_review.md`
- Relevant SRS requirements.
- Coupon/cart/checkout source code.
- Git history.
- Actual HTML reports.
- FR09 bug drafts.

Đối với từng artifact, trình bày:

1. Original task và expected deliverables.
2. Actual AI output.
3. Những yêu cầu đã đáp ứng.
4. Những thiếu sót trong phạm vi ban đầu.
5. AI-generated code limitations.
6. Refinements thực tế.
7. Student-requested changes có evidence.
8. Proposed verdict và reasoning.
9. File paths và line numbers cần kiểm tra.

Không đánh giá ART017 INCOMPLETE chỉ vì đây là Batch 1 chưa chứa deliverables của Final Batch. Chỉ đánh giá những thiếu sót thuộc nhiệm vụ được giao lúc đó.

## Technical Review Focus

Giải thích bằng code và execution evidence thực tế:

- Data-driven coupon testing.
- Equivalence Partitioning.
- Boundary Value Analysis.
- Percentage discount.
- Fixed discount.
- Coupon eligibility.
- Coupon usage fixtures.
- Actual subtotal verification.
- Independent test oracle.
- Numeric assertions.
- Product fixture creation và cleanup.
- SQLite state verification.
- Cross-browser execution.

Đặc biệt kiểm tra:

### B-TC-001 và B-TC-030

- Expected discount và final total.
- Actual discount và final total.
- Requirement reference.
- Numeric assertion implementation.
- Evidence về percentage calculation defect.
- Root cause nếu source code xác nhận.

Không sao chép công thức sai của SUT thành expected result.

### B-TC-013, B-TC-014 và B-TC-015

- Subtotal ngay dưới minimum threshold.
- Subtotal đúng minimum threshold.
- Subtotal ngay trên minimum threshold.
- Expected applicability.
- Actual applicability.
- Rounding limitation.

Phân biệt coupon eligibility oracle với exact monetary calculation oracle.

Không tự đặt rounding rule khi SRS không quy định.

### B-TC-023 và B-TC-024

- Coupon usage fixture.
- Usage state trước test.
- UI behavior được kiểm thử.
- Cleanup và persistent state verification.

Không đánh đồng apply coupon với order completion nếu SUT phân biệt hai thao tác này.

### Add-to-cart workaround

Kiểm tra:

- Hành vi click thêm hàng.
- Product identity.
- Actual quantity.
- Actual subtotal.
- UI synchronization.
- Refinement đã thực hiện.

Xác minh workaround không vô tình tạo sai cart precondition.

### Reporting and privacy

Review:

- Local machine paths trong embedded HTML report data.
- Report redaction utility.
- Raw report preservation.
- Metadata và execution result consistency.
- Remaining privacy limitations.

## Before/After Code Example

Chọn ít nhất một ví dụ refinement FR09 có evidence thực tế.

Cung cấp:

- Original implementation.
- Problem.
- Refined implementation.
- Reasoning.
- Execution evidence.
- Vai trò thực tế của sinh viên và AI.

Không dựng lại code lịch sử nếu không tìm được nguồn.

Nếu không có before/after code đầy đủ, ghi rõ limitation và sử dụng Git diff hoặc tài liệu lịch sử thực tế.

## Final Output

Trình bày:

- Kết quả đồng bộ Group C.
- Bảng review ART017 và ART018.
- Các đoạn code quan trọng.
- Những vấn đề AI đã mắc phải.
- Proposed verdict cho từng artifact.
- Checklist ngắn để tôi trực tiếp kiểm tra.
- Kiến thức cần hiểu cho demo và vấn đáp.

Không tự cập nhật verdict ART017 hoặc ART018.

Dừng lại sau Group D để tôi kiểm tra và xác nhận.

Không mở lại automation implementation, không sửa SUT, không commit hoặc push.
~~~

- **AI final response (verbatim after interruption):**

Mình đã dừng theo yêu cầu. Group C chưa được cập nhật trong lượt vừa bị ngắt.

- **Human review:** Group C decisions received; update deferred because turn interrupted.

## HW04-I032

- **Tool/model:** OpenAI Codex GPT-6.1
- **Date/time:** 2026-12-05 15:11 Asia/Saigon (UTC+07:00)
- **User prompt (verbatim):** tiếp tục đi tui bấm nhầm

- **AI final response (verbatim):**

Đã ghi tám quyết định Group C lúc **2026-12-05 15:09:55 +07:00** vào [AI Audit Markdown]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/ai/AI_Audit_Report.md:90) và DOCX. Toàn bộ 23 ID/verdict khớp giữa hai bản; reasoning và student fix của ART009–ART016 cũng khớp. Group A/B được giữ nguyên.

| Total | VALID | INCOMPLETE | INVALID | PENDING HUMAN REVIEW |
|---:|---:|---:|---:|---:|
| 23 | 3 | 12 | 0 | 8 |

Không tạo artifact audit mới cho việc ghi verdict. **ART017 và ART018 vẫn pending.**

**Group D — FR09 Discount Coupons**

| Artifact | Nhiệm vụ gốc, output và những phần đã đạt | Giới hạn trong phạm vi gốc; refinement và đề xuất |
|---|---|---|
| **ART017** | I019 yêu cầu khảo sát UI, chọn và triển khai **sáu** case, JSON/fixture an toàn, chạy ba browser và tạo report. AI thực hiện 001/002/003/009/013/014; mỗi browser **4 PASS, 2 FAIL**. [Review Batch 1]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/FR09_automation_review.md:45). | Report có đường dẫn máy trong dữ liệu nhúng; mới xem trực tiếp screenshot Chromium, nên output gốc báo privacy chưa đủ. Hai click thêm hàng vô điều kiện và một số negative assertions chưa phân biệt nguyên nhân. Bạn yêu cầu review các rủi ro ở I020; AI thực hiện refinement sau. **Đề xuất INCOMPLETE** vì privacy/evidence thuộc chính scope Batch 1 còn thiếu, không phải vì chưa làm Final Batch. |
| **ART018** | I020 yêu cầu review sáu case, thêm sáu case, fixture usage, che đường dẫn report và chạy full suite. AI bổ sung 004/015/023/024/030/031; mỗi browser **9 PASS, 3 FAIL**, có ba report bản che đường dẫn. [Final batch và evidence]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/FR09_automation_review.md:3). | B-TC-015 chỉ có oracle acceptance, chưa có monetary rounding oracle; output lúc đó đếm nó trong 12 candidate, nên chưa chứng minh 12 **full-oracle** case. Scan privacy có giới hạn và report vẫn chờ bạn review. Bạn yêu cầu review gap về sau; AI thêm reserve B-TC-036 ở lượt sau. **Đề xuất INCOMPLETE** theo mục tiêu 12 eligible đầy đủ và giới hạn evidence; verdict cuối do bạn quyết định. |

**Oracle và kết quả thực tế:** Dataset [B-FR09_batch1.json]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/test-data/B-FR09_batch1.json:1) lưu expected values theo HW02/SRS; test đọc JSON rồi so text tiền bằng [hai soft assertions]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/automation/tests/B-FR09.spec.ts:95). Cả hai amount vẫn được kiểm tra khi một assertion sai.

| Case | Expected | Actual trong ba browser | Ý nghĩa |
|---|---|---|---|
| B-TC-001 | 10% của 400.000: giảm **40.000**, còn **360.000 ₫** | Giảm **−3.600.000**, còn **4.000.000 ₫** — FAIL | Tính phần trăm sai. |
| B-TC-030 | 1% của 400.000: giảm **4.000**, còn **396.000 ₫** | Giảm **0**, còn **400.000 ₫** — FAIL | Cùng discrepancy tính phần trăm. |
| B-TC-013 / 014 / 015 | Lần lượt 299.999 reject, 300.000 accept, 300.001 accept | PASS / FAIL / PASS | Boundary `M−1 / M / M+1`; 015 chỉ assert được acceptance, không assert rounding. |
| B-TC-023 / 024 | Usage `0/1` accept; `1/1` reject | PASS / PASS | Kiểm tra eligibility qua UI, không đặt order. |

[SRS FR-09]([REDACTED_WORKSPACE_PATH]/HW4/eshop-sut/README.md:111) yêu cầu subtotal **≥ minimum**, percent = total × value / 100, fixed = value. [Backend]([REDACTED_WORKSPACE_PATH]/HW4/eshop-sut/backend/server.js:379) dùng `>` và [công thức percent khác]([REDACTED_WORKSPACE_PATH]/HW4/eshop-sut/backend/server.js:397); source hỗ trợ giải thích hai discrepancy đã quan sát. Fixed case 002 và 031 PASS. Test không tự đặt quy tắc làm tròn cho 015.

**Ví dụ trước/sau — add-to-cart.** Git commit `4d4f3ea` có đoạn ban đầu:

```ts
await page.getByRole('button', { name: 'Thêm vào giỏ hàng' }).click();
await page.getByRole('button', { name: 'Thêm vào giỏ hàng' }).click();
```

Sau yêu cầu của bạn ở I020 kiểm tra cart và tránh click hai lần vô điều kiện, AI sửa thành [đoạn hiện tại]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/automation/tests/B-FR09.spec.ts:72):

```ts
await page.getByRole('button', { name: 'Thêm vào giỏ hàng' }).click();
if (!await page.getByRole('button', { name: 'Đã thêm' }).isVisible())
  await page.getByRole('button', { name: 'Thêm vào giỏ hàng' }).click();
await expect(page.getByRole('button', { name: 'Đã thêm' })).toBeVisible();
```

[Source SUT]([REDACTED_WORKSPACE_PATH]/HW4/eshop-sut/frontend-web/src/pages/ProductDetail.jsx:21) cho thấy click đầu chỉ đổi `clickCount`. Sau workaround, test xác minh trang product theo ID và tên duy nhất, một cart row, quantity và subtotal checkout. Cart DOM không trực tiếp hiển thị product ID; `isVisible()` kiểm tra tức thời nên vẫn cần lưu ý race nếu UI phản hồi chậm. Ba full runs sau refinement mỗi browser **9 PASS/3 FAIL**; đó là bằng chứng cho phiên bản 12 case, không chứng minh workaround an toàn trong mọi timing.

**Fixture và privacy cần hiểu khi demo:**

- [Fixture code]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/automation/tests/B-FR09.spec.ts:24) tạo product riêng, kiểm tra ID/marker trong SQLite cô lập; 023 có coupon `0/1`, 024 thêm usage row `1/1`. Cleanup xóa đúng ID/marker và so snapshot coupon/usage/order cùng product list. SQLite integrity `ok` trong các run đã ghi; không khẳng định toàn bộ DB không đổi.
- [Checkout source]([REDACTED_WORKSPACE_PATH]/HW4/eshop-sut/frontend-web/src/pages/Checkout.jsx:23) tách apply coupon với checkout/ghi usage. Test 023/024 không chứng minh đã hoàn tất order.
- [Redaction utility]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/automation/redact-report.py:1) tạo bản sao và thay project-root trong JSON nhúng; raw report giữ local. Report mới nhất có Student ID, timestamp và kết quả thực; scan/ảnh vẫn cần bạn kiểm tra trước khi công khai.

**Checklist:** (1) đối chiếu [SRS]([REDACTED_WORKSPACE_PATH]/HW4/eshop-sut/README.md:111), [HW02 basis]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/HW02_B_test_basis.md:1022) và dataset; (2) kiểm tra fixture/cleanup và workaround; (3) mở [Chromium]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/reports/html/public/full/B-FR09/chromium/2026-12-05T06-32-09-690Z-tMbow5-redacted/index.html), [Firefox]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/reports/html/public/full/B-FR09/firefox/2026-12-05T06-33-03-034Z-JMWO3Z-redacted/index.html), [WebKit]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/reports/html/public/full/B-FR09/webkit/2026-12-05T06-34-01-763Z-EB9m1l-redacted/index.html); đây là suite **13 case** về sau, mỗi browser 9 PASS/4 FAIL, bao gồm B-TC-036; (4) xem hai [bug drafts]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/bugs/FR09-percentage-calculation-draft.md) và [boundary draft]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/bugs/FR09-minimum-boundary-draft.md).

Sau khi kiểm tra, bạn hãy quyết định riêng **ART017** và **ART018**: `VALID`, `INCOMPLETE`, `INVALID` hoặc giữ `PENDING HUMAN REVIEW`, kèm reasoning và refinement muốn ghi. Mình sẽ chờ xác nhận; chưa cập nhật Group D.

- **Affected paths:** ai/AI_Audit_Report.md; ai/AI-02_AI_Audit_Report_Working.docx; ai/prompt_log.md; supporting/interactive_review_index.md; supporting/human_review_guide.md. Group C decisions recorded; Group D pending.

## HW04-I033

- **Tool/model:** OpenAI Codex GPT-6.1
- **Date/time:** 2026-12-05 15:16 Asia/Saigon (UTC+07:00)
- **User prompt (verbatim attachment):**

~~~text
# TASK: Record Group D Human Review & Start Group E

Sau khi kiểm tra evidence liên quan, tôi xác nhận các Human Review decisions sau:

## ART017 — INCOMPLETE

Reasoning:

AI đã triển khai sáu FR09 Batch 1 automation cases, external JSON dataset, isolated product fixtures và thực thi trên Chromium, Firefox, WebKit. Các test phát hiện discrepancy trong percentage discount calculation và minimum order boundary.

Tuy nhiên, implementation ban đầu sử dụng hai lần click Add to Cart vô điều kiện, có nguy cơ ảnh hưởng cart quantity hoặc test preconditions. Một số negative assertions chưa phân biệt được nguyên nhân từ chối coupon.

Embedded HTML report data còn chứa local machine paths và screenshot privacy chưa được kiểm tra đầy đủ trên cả ba browsers.

Các thiếu sót này thuộc phạm vi Batch 1, không phải do artifact chưa triển khai Final Batch.

Student-requested refinement:

Tôi đã yêu cầu AI trong I020:

- Kiểm tra add-to-cart workaround.
- Xác minh product identity, cart quantity và actual subtotal.
- Tránh click hai lần vô điều kiện.
- Review negative assertions dựa trên original requirements.
- Kiểm tra fixture cleanup.
- Xử lý local path leakage trong HTML reports.
- Kiểm tra screenshot evidence trước khi công khai.

Các code refinements được thực hiện bởi AI theo yêu cầu của sinh viên.

Không tuyên bố workaround đã loại bỏ mọi timing risks.

## ART018 — INCOMPLETE

Reasoning:

AI đã hoàn thiện FR09 thành 12 automation scripts, bổ sung coupon usage fixtures, chạy full suite trên ba browsers và triển khai report redaction utility.

Test results và defect evidence được giữ theo SRS/HW02, không thay đổi expected results để tăng PASS rate.

Tuy nhiên, B-TC-015 chỉ có oracle đầy đủ đối với coupon acceptance tại subtotal 300.001 VND, chưa xác minh toàn bộ monetary expected result do rounding rule chưa được quy định.

Vì vậy, tại thời điểm tạo ART018, việc báo cáo 12 eligible candidates chưa chứng minh đủ 12 cases có full oracle.

Report privacy scan cũng chỉ có phạm vi giới hạn và không thể thay thế Human Review trước khi công khai.

Student-requested refinement:

Tôi đã yêu cầu AI:

- Đối chiếu lại objective của B-TC-015 với HW02 và SRS.
- Không tự đặt monetary rounding policy.
- Giữ B-TC-015 dưới dạng partial-oracle case nếu cần.
- Bổ sung một reserve case có requirement và objective độc lập.
- Kiểm tra lại cross-browser evidence.

Trong interaction sau, AI bổ sung B-TC-036 và chạy lại FR09 suite gồm 13 scripts.

Không coi execution FAIL của B-TC-036 là lý do tự động loại test case.

Không tuyên bố tất cả reports đã được privacy-approved.

## Update AI Audit

Sử dụng audit updater và AI logging skill hiện có:

- Cập nhật đúng ART017 và ART018.
- Ghi verdict, reasoning và student-requested refinements.
- Ghi thời gian review thực tế.
- Đồng bộ Markdown và DOCX.
- Tính lại summary.
- Bảo toàn các quyết định Group A, B và C.
- Kiểm tra toàn bộ 23 Artifact IDs và verdicts giữa hai định dạng.

Expected summary nếu không phát sinh artifact mới:

- Total: 23.
- VALID: 3.
- INCOMPLETE: 14.
- INVALID: 0.
- PENDING HUMAN REVIEW: 6.

Không tạo artifact mới chỉ vì cập nhật verdict.

Không tự tạo thêm Human Review feedback hoặc gán cho sinh viên những chỉnh sửa trực tiếp do AI thực hiện.

## Start Group E — FR03 Forgot Password & Password Reset

Review:

- ART019.
- ART020.

Áp dụng nguyên tắc đánh giá dựa trên original prompt, phạm vi nhiệm vụ và expected deliverables tại thời điểm tạo artifact.

Đọc trực tiếp:

- Original prompts và AI outputs.
- `automation/tests/A-FR03.spec.ts`
- FR03 external JSON dataset.
- `supporting/HW02_A_test_basis.md`
- `supporting/FR03_automation_review.md`
- Relevant SRS requirements.
- Authentication và password reset source code.
- Actual HTML reports.
- FR03 bug drafts.
- Git history.
- Controlled diagnostic evidence từ các interactions sau.

Phân biệt evidence tại thời điểm tạo ART019/ART020 với evidence được bổ sung sau đó.

Đối với mỗi artifact, trình bày:

1. Original task.
2. Expected deliverables.
3. Actual AI output.
4. Những yêu cầu đã đáp ứng.
5. Những thiếu sót thuộc phạm vi ban đầu.
6. AI-generated code limitations.
7. Refinements thực tế.
8. Student-requested changes có evidence.
9. Proposed verdict và reasoning.
10. File paths và line numbers cần kiểm tra.

## Technical Review Focus

### OTP generation

Đối chiếu:

- SRS yêu cầu OTP sáu chữ số.
- SUT thực tế sinh OTP bốn chữ số.
- OTP format và length assertions.
- Randomness requirement.
- OTP được cấp qua UI.
- OTP được thiết lập bằng database fixture.

Giải thích vì sao kiểm tra OTP length không chứng minh randomness.

Giải thích khi nào OTP fixture được sử dụng hợp lệ để kiểm tra một objective độc lập.

Không đánh đồng OTP generation conformance test với password policy fixture.

### Missing Confirm Password

Xác minh:

- Requirement tương ứng.
- Actual reset form.
- Các cases bị chặn bởi missing functionality.
- Các password policy objectives có thể độc lập với confirmation.

Không mặc định thiếu Confirm Password làm vô hiệu toàn bộ FR03 tests.

Không coi full reset workflow đã được kiểm thử đầy đủ khi thiếu preconditions.

### Password Policy

Đối chiếu SRS với source code SUT và controlled diagnostic evidence.

Giải thích:

- Missing uppercase.
- Missing lowercase.
- Missing digit.
- Missing special character.
- Các confounding factors trong SUT regex.
- Vì sao một rejection không đủ để chứng minh đúng password rule đang kiểm tra.
- Vì sao A-HW04-004–007 vẫn supplementary.

Phân biệt diagnostic control input với successful conformance test.

Không thay đổi eligibility chỉ để đạt đủ 12 cases.

### Test account fixtures

Giải thích bằng code thực tế:

- Temporary test accounts.
- Unique markers.
- OTP/reset state.
- Password state verification.
- Cleanup theo ID.
- SQLite integrity.
- Snapshot comparison.

Không khẳng định toàn bộ database unchanged nếu chỉ kiểm tra users.

### WebKit keyboard behavior

Giải thích:

- A-TC-038.
- Focus sequence.
- Tab navigation.
- Browser configuration limitations.
- Vì sao chưa đủ evidence kết luận SUT defect.

### Screenshot privacy

Review:

- FR03 Batch 1 tắt screenshot, trace và video.
- Masked screenshot evidence được bổ sung ở interaction sau.
- OTP/password masking.
- Assertion evidence.
- Public report redaction.
- Remaining privacy limitations.

Không công khai credentials, OTP values hoặc authentication tokens trong nội dung review.

## Before/After Code Example

Chọn ít nhất một FR03 refinement có evidence thực tế.

Cung cấp:

- Original code hoặc Git diff.
- Problem.
- Refined code.
- Reasoning.
- Execution evidence.
- Vai trò thực tế của sinh viên và AI.

Có thể chọn keyboard focus refinement hoặc screenshot masking nếu lịch sử code đầy đủ.

Không dựng lại code lịch sử khi không có nguồn.

## Eligibility Review

Giải thích rõ:

- FR03 hiện có 16 implemented scripts.
- 9 technically eligible candidates theo tiêu chí nội bộ.
- Các supplementary cases còn limitations.
- Sự khác nhau giữa số scripts, execution results, eligibility và Human Review verdict.

Không tuyên bố FR03 đã có 12 fully eligible cases.

Không mở lại automation implementation hoặc controlled experiments trong phiên review này.

## Final Output

Trình bày:

- Kết quả đồng bộ Group D.
- Bảng review ART019 và ART020.
- Code và evidence quan trọng.
- AI-generated code limitations.
- Proposed verdict cho từng artifact.
- Checklist ngắn để tôi trực tiếp kiểm tra.
- Kiến thức cần hiểu khi demo và vấn đáp.

Không tự ghi verdict ART019 hoặc ART020.

Dừng lại sau Group E để tôi kiểm tra và quyết định.

Không sửa SUT, commit, push hoặc tạo GitHub Issues.
~~~

- **AI final response (verbatim):**

Đã ghi **ART017 = INCOMPLETE** và **ART018 = INCOMPLETE** lúc **2026-12-05 15:14:56 +07:00** theo reasoning và refinement bạn cung cấp. Mình đối chiếu toàn bộ 23 ID/verdict giữa [Markdown audit]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/ai/AI_Audit_Report.md:23) và DOCX; nội dung reasoning/student fix của hai artifact khớp và Group A–C được giữ nguyên.

| Total | VALID | INCOMPLETE | INVALID | PENDING HUMAN REVIEW |
|---:|---:|---:|---:|---:|
| 23 | 3 | 14 | 0 | 6 |

Không tạo artifact audit mới cho thao tác này. **ART019 và ART020 vẫn pending.**

**Group E — FR03 Forgot Password & Password Reset**

| Artifact | Original task và output tại thời điểm tạo | Giới hạn trong scope, refinement và verdict AI đề xuất |
|---|---|---|
| **ART019** | I021 yêu cầu Batch 1 ít nhất sáu case có căn cứ, JSON, account/OTP fixture, ba browser, report và defect evidence. AI triển khai bảy case HW02; mỗi browser **0 PASS/7 FAIL**; sáu case được đề xuất eligible, A-TC-001 partial. [Batch 1 review]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/FR03_automation_review.md:85). | Đã kiểm tra user snapshot/cleanup và giữ expected results, nhưng screenshot/trace/video đều tắt nên thiếu screenshot evidence cho bug; error/step-indicator locators còn giới hạn. Bạn yêu cầu xác minh từng failure và khôi phục masked screenshots ở I022; AI thực hiện ở lượt sau. **Đề xuất INCOMPLETE** vì evidence và locator còn thiếu ngay trong scope Batch 1, không vì chưa làm Final Batch. |
| **ART020** | I022 yêu cầu review 21 failure, xử lý OTP/randomness và confirmation, mở rộng FR03, ảnh an toàn, ba report và hướng tới 12 eligible. AI tạo 13 scripts, đề xuất **9 eligible**, thêm masked screenshots; Chromium/Firefox **3 PASS/10 FAIL**, WebKit **2 PASS/11 FAIL**. [Kết quả và phân loại]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/FR03_automation_review.md:21). | Chưa đạt 12 eligible theo mục tiêu nội bộ của prompt; A-TC-001 randomness, A-TC-037 language/color, A-TC-038 WebKit và A-HW04-004 còn limitations. AI báo `PARTIAL`, không coi thiếu confirmation là một case mismatch đã chạy. Bạn yêu cầu tiếp tục eligibility resolution ở các lượt sau; AI thêm 005–007 và chạy diagnostic, nhưng chúng vẫn supplementary. **Đề xuất INCOMPLETE** theo mục tiêu và oracle chưa đủ tại thời điểm I022. |

**OTP và confirmation:** [SRS FR-03]([REDACTED_WORKSPACE_PATH]/HW4/eshop-sut/README.md:46) yêu cầu OTP ngẫu nhiên **sáu chữ số** và input xác nhận mật khẩu. [Backend]([REDACTED_WORKSPACE_PATH]/HW4/eshop-sut/backend/server.js:68) thực tế sinh bốn chữ số; A-TC-001 dùng UI và [assert numeric/length]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/automation/tests/A-FR03.spec.ts:60). Một hay vài OTP có độ dài đúng không chứng minh randomness; case này vẫn partial. Form hiện tại thiếu confirm input, nên không thể tuyên bố đã chạy đầy đủ original reset/mismatch workflow. Một objective **password policy độc lập** vẫn có thể được kiểm tra nếu preconditions và oracle đủ rõ.

[Fixture policy]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/automation/tests/A-FR03.spec.ts:144) đặt OTP sáu chữ số trong SQLite cô lập để thử policy qua UI. Fixture chỉ có thể hỗ trợ objective độc lập khi đã chứng minh state hợp lệ và không bypass validation cần kiểm tra; nó không chứng minh SUT sinh OTP đúng. Diagnostic sau ART020 dùng OTP do UI cấp và xác nhận bốn chữ số — hai loại evidence có mục đích khác nhau.

**Password policy và confounding:** FR-01 yêu cầu chữ hoa, chữ thường, chữ số và ký tự đặc biệt trong tập quy định. [Regex SUT]([REDACTED_WORKSPACE_PATH]/HW4/eshop-sut/frontend-web/src/pages/ForgotPassword.jsx:24) lại yêu cầu khoảng trắng và loại ký tự đặc biệt. Diagnostic về sau quan sát mẫu thiếu special được gửi reset và đổi mật khẩu tài khoản tạm; mẫu thiếu uppercase/lowercase/digit bị chặn. Nhưng ba mẫu bị chặn cũng không thỏa điều kiện khoảng trắng của regex SUT, nên rejection không chứng minh đúng từng rule. [A-HW04-004–007]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/automation/tests/A-FR03.spec.ts:191) còn phụ thuộc phân loại alert và no-request không được SRS quy định chính xác. Bốn case giữ supplementary. Control diagnostic không phải successful SRS conformance test.

**Ví dụ trước/sau có nguồn Git — screenshot privacy:** Ở checkpoint `47070b0` của ART019, code cấu hình:

```ts
test.use({ screenshot: 'off', trace: 'off', video: 'off' });
```

Cách này tránh tự động ghi authentication data nhưng không tạo screenshot cho defect. Theo yêu cầu I022 của bạn, AI bổ sung vào script ở checkpoint `282b43b`; [code hiện tại]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/automation/tests/A-FR03.spec.ts:56) là:

```ts
await testInfo.attach(label, {
  body: await page.screenshot({
    mask: [page.locator('input'), page.locator('form .bg-green-100')],
    animations: 'disabled'
  }),
  contentType: 'image/png'
});
```

Đây là **screenshot có kiểm soát**, còn automatic screenshot/trace/video vẫn tắt. `stepTwo` chỉ trả numeric/length và che OTP display trước assertion; ảnh che input và vùng OTP, còn length được chứng minh bằng assertion. Ba report ART020 có 20 ảnh phân biệt được xem trực quan; không coi ảnh sau khi alert đóng là ảnh chứng minh nội dung alert. Bạn đưa yêu cầu, AI sửa code và chạy test; không gán việc sửa trực tiếp cho bạn.

**Fixture, cleanup và WebKit:** [test]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/automation/tests/A-FR03.spec.ts:27) tạo account tạm có marker duy nhất, xác minh ID và state, rồi xóa theo ID/name/email; nếu identity không chắc, test báo lỗi. Các run ghi users snapshot trước/sau khớp và SQLite integrity `ok`, không chứng minh toàn bộ database unchanged. Với A-TC-038, Chromium/Firefox PASS còn WebKit FAIL vì Tab bỏ qua link. Diagnostic sau này trên WebKit 27.2/Windows ghi focus vào input/button, không thấy `tabindex` tường minh, nhưng chưa thử thay đổi browser/platform configuration; chưa đủ căn cứ kết luận SUT defect. Lưu ý script test hiện tại có đặt `document.body.tabIndex` để reset focus; diagnostic về sau không đổi DOM. Đây là điểm cần bạn xem khi đánh giá tính đại diện của test.

Hiện FR03 có **16 scripts, 9 technically eligible candidates và 7 supplementary** theo phân loại nội bộ; số script, PASS/FAIL, eligibility và Human Review là bốn thông tin khác nhau. Latest reports mỗi browser: Chromium **6/10**, Firefox **6/10**, WebKit **5/11** PASS/FAIL; các đường dẫn và privacy limits nằm trong [coverage matrix]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/final_automation_coverage.md:10). Scan là kiểm tra giới hạn, chưa phải privacy approval.

**Checklist:** (1) đối chiếu [HW02 A-TC-001/005/006]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/HW02_A_test_basis.md:746) với SRS và report; (2) xem fixture/cleanup, sự khác biệt OTP sinh bởi SUT và OTP fixture; (3) xem [diagnostic sau ART020]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/final_automation_coverage.md:120) cùng regex; (4) mở report/screenshot, kiểm tra masking và giới hạn WebKit; (5) quyết định riêng theo nhiệm vụ I021 và I022.

Sau khi kiểm tra, bạn hãy xác nhận **ART019** và **ART020** là `VALID`, `INCOMPLETE`, `INVALID` hoặc giữ `PENDING HUMAN REVIEW`, kèm reasoning/refinement muốn ghi. Mình sẽ chờ quyết định của bạn; Group E chưa được cập nhật.

- **Affected paths:** ai/AI_Audit_Report.md; ai/AI-02_AI_Audit_Report_Working.docx; ai/prompt_log.md; supporting/interactive_review_index.md; supporting/human_review_guide.md. Group D decisions recorded; Group E pending.

## HW04-I034

- **Tool/model:** OpenAI Codex GPT-6.1
- **Date/time:** 2026-12-05 15:21 Asia/Saigon (UTC+07:00)
- **User prompt (verbatim attachment):**

~~~text
# TASK: Record Group E Human Review & Start Final Group F

Sau khi kiểm tra evidence liên quan, tôi xác nhận các Human Review decisions sau:

## ART019 — INCOMPLETE

Reasoning:

AI đã triển khai bảy FR03 Batch 1 automation cases, external JSON dataset, isolated account fixtures và thực thi trên Chromium, Firefox, WebKit.

AI giữ nguyên expected results theo SRS/HW02, không sử dụng expected failure hoặc thay đổi assertions chỉ để tăng PASS rate.

Tuy nhiên, error locator và step-indicator locator còn giới hạn về phạm vi xác minh. Việc tắt toàn bộ screenshot, trace và video giúp giảm nguy cơ lộ authentication data nhưng chưa tạo được screenshot evidence cần thiết cho defect reports.

Các thiếu sót này thuộc phạm vi Batch 1, không phải vì artifact chưa triển khai Final Batch.

Student-requested refinement:

Tôi đã yêu cầu AI trong I022:

- Xác minh nguyên nhân của 21 failed executions.
- Phân biệt SUT defect, automation defect, fixture issue và unresolved oracle.
- Kiểm tra lại OTP generation requirement.
- Đánh giá ảnh hưởng của missing Confirm Password.
- Cải thiện assertions và locator coverage.
- Bổ sung controlled screenshots có masking cho password và OTP.
- Xác minh account fixture cleanup.

Các code refinements được thực hiện bởi AI theo yêu cầu của sinh viên.

Không tuyên bố cả 21 failures đều là confirmed SUT defects nếu evidence chưa đủ.

## ART020 — INCOMPLETE

Reasoning:

AI đã mở rộng FR03 suite thành 13 scripts tại thời điểm I022, cải thiện keyboard focus handling, bổ sung controlled screenshots và thực hiện full-suite execution trên ba browsers.

AI đã phân biệt OTP generation với OTP fixture, ghi nhận missing confirmation và các limitations liên quan đến password policy.

Tuy nhiên, tại thời điểm tạo ART020, chỉ có chín technically eligible candidates theo tiêu chí nội bộ, chưa đạt mục tiêu 12 cases của prompt.

Các trường hợp A-TC-001, A-TC-037, A-TC-038 và A-HW04-004 vẫn có oracle hoặc precondition limitations.

Password policy rejection chưa đủ căn cứ chứng minh đúng từng validation rule vì có confounding factors.

AI báo cáo trạng thái PARTIAL thay vì nâng eligibility thiếu căn cứ.

Student-requested refinement:

Tôi đã yêu cầu AI trong các interactions tiếp theo:

- Đối chiếu lại password policy với SRS.
- Phân biệt missing Confirm Password với independent password policy objectives.
- Thực hiện controlled diagnostics bằng test accounts riêng.
- So sánh OTP được cấp qua UI với OTP database fixture.
- Xác minh WebKit keyboard behavior.
- Giữ supplementary classification nếu evidence chưa đủ.
- Ghi nhận rõ các cases không thể automate đầy đủ.

AI đã bổ sung các password policy cases và diagnostic probes sau đó.

Các thử nghiệm về sau vẫn chưa chứng minh đủ căn cứ nâng FR03 lên 12 fully eligible cases.

Không tự tạo successful conformance evidence từ diagnostic control inputs.

Không coi WebKit keyboard discrepancy là confirmed SUT defect khi chưa đủ evidence.

Không tuyên bố masking bảo đảm tuyệt đối privacy.

## Update AI Audit

Sử dụng audit updater và AI logging skill hiện có:

- Cập nhật đúng ART019 và ART020.
- Ghi verdict và reasoning đã xác nhận.
- Ghi student-requested refinements có evidence.
- Ghi thời gian review thực tế.
- Đồng bộ Markdown và DOCX.
- Tính lại summary.
- Bảo toàn Group A–D.
- Kiểm tra toàn bộ Artifact IDs và verdicts giữa hai định dạng.

Expected summary nếu không phát sinh artifact mới:

- Total: 23.
- VALID: 3.
- INCOMPLETE: 16.
- INVALID: 0.
- PENDING HUMAN REVIEW: 4.

Không tự tạo Human Review feedback ngoài nội dung đã xác nhận.

Không gán cho sinh viên những chỉnh sửa code do AI trực tiếp thực hiện.

Không tạo artifact audit mới chỉ vì cập nhật verdict.

## Start Final Group F — Disclosure, Coverage, Privacy and Technical Audit

Review bốn artifacts cuối cùng:

- ART004.
- ART021.
- ART022.
- ART023.

Đọc trực tiếp original prompts, actual AI outputs, audit records, Git history và các evidence files liên quan.

Áp dụng nguyên tắc đánh giá dựa trên original task, phạm vi nhiệm vụ và expected deliverables tại thời điểm tạo artifact.

Đối với mỗi artifact, trình bày:

1. Original task.
2. Expected deliverables.
3. Actual AI output.
4. Những yêu cầu đã đáp ứng.
5. Những thiếu sót thuộc phạm vi ban đầu.
6. Refinements đã thực hiện.
7. Student-requested changes có evidence.
8. Proposed verdict và reasoning.
9. Files và line numbers cần kiểm tra.

Không đánh giá một artifact INCOMPLETE chỉ vì chưa chứa deliverables của giai đoạn sau.

## ART004 — AI Disclosure and Templates

Đọc:

- Original AI-03 template của giảng viên.
- Working copy.
- Các interactions liên quan.
- Actual AI output.
- Audit và disclosure instructions trong đề HW04.

Kiểm tra:

- Template gốc được bảo toàn.
- Working copy được sao chép trực tiếp từ file gốc.
- Không tự tái tạo template khi sinh viên yêu cầu giữ nguyên cấu trúc.
- Nội dung disclosure phản ánh việc sử dụng AI thực tế.
- Không tự khai báo hoặc ký xác nhận thay sinh viên.
- Phân biệt việc giữ working copy với yêu cầu submission chính thức.

Xác định chính xác ART004 đã hoàn thành những gì tại thời điểm tạo.

Không suy diễn yêu cầu nộp AI-03 nếu đề không quy định.

## ART021 — Remaining Coverage Gaps

Review:

- Original task I023.
- Checkpoint 7.
- FR03 password policy cases.
- FR09 reserve case B-TC-036.
- Final automation coverage matrix.
- Actual execution reports.
- Fixture cleanup.
- Privacy evidence.

Kiểm tra các số liệu:

- 45 implemented scripts.
- 33 technically eligible candidates.
- Một FR09 partial-oracle case.
- 135 executions.
- 80 PASS.
- 55 FAIL.
- 0 SKIP.

Phân biệt số liệu tại thời điểm tạo ART021 với các kết luận bổ sung sau đó.

Đánh giá việc FR03 vẫn thiếu ba eligible cases theo completion criteria gốc.

Không coi 45 implemented scripts đồng nghĩa với 45 fully verified test objectives.

## ART022 — Git Checkpoint 8 and Unfinished Resolution

Review original task I024 và actual AI output.

Kiểm tra:

- Checkpoint 8 commit SHA.
- Tám meaningful commits có thay đổi test-script files.
- Việc đọc lại yêu cầu HW04.
- Sự khác biệt giữa official rubric và internal eligibility criteria.
- Controlled experiments chưa được thực hiện ở lượt này.
- WebKit verification chưa hoàn thành.
- Final technical audit chưa hoàn thành.
- Submission checklist chưa hoàn thành.

Đánh giá đúng deliverables đã hoàn thành và chưa hoàn thành trong chính phạm vi I024.

Không tính các công việc thực hiện ở ART023 là ART022 đã hoàn thành ngay từ đầu.

## ART023 — Final Automation Diagnostics and Technical Audit

Review original task I025 và actual AI output.

Đọc:

- `automation/probes/fr03-policy-diagnostic.cjs`
- `automation/probes/fr03-webkit-focus.cjs`
- `supporting/final_automation_coverage.md`
- `supporting/final_technical_audit.md`
- `supporting/human_review_guide.md`
- Latest report candidates.
- Actual diagnostic evidence.

Kiểm tra:

- Controlled diagnostics đã thực hiện.
- Confounding factors được ghi nhận.
- WebKit limitations được ghi nhận.
- Không nâng eligibility thiếu căn cứ.
- Fixture cleanup đã xác minh.
- Final technical audit đã được tạo.
- Human Review guide đã được tạo.
- Submission readiness checklist phản ánh đúng thực trạng.

Đặc biệt phân biệt:

- FINAL AUTOMATION STATUS: PARTIAL.
- Chất lượng AI output của ART023.
- Việc hoàn thành nhiệm vụ diagnostic và audit.

Một artifact có thể được đánh giá VALID nếu nhiệm vụ là xác minh, phân tích và báo cáo trung thực các limitations, kể cả khi hệ thống automation tổng thể vẫn PARTIAL.

Không tự động đánh giá ART023 INCOMPLETE chỉ vì FR03 chưa đủ 12 fully eligible cases.

Phải đối chiếu original completion criteria trước khi đề xuất verdict.

## Final Cross-Artifact Consistency Review

Kiểm tra sự nhất quán giữa:

- AI Audit Markdown.
- AI-02 working DOCX.
- Prompt log.
- Interactive review index.
- Coverage matrix.
- Technical audit.
- Human Review guide.
- Actual Git history.

Kiểm tra số artifact, interaction, verdict và references.

Không tự động coi mọi student-requested refinement là sinh viên trực tiếp sửa code.

Không tạo lịch sử tương tác hoặc review giả.

## Prepare AI Critique Evidence

Tổng hợp một bảng ngắn các vấn đề AI thực tế đã gặp, gồm:

- Artifact/interaction ID.
- Original AI limitation.
- Student-requested refinement.
- Actual change thực hiện bởi AI.
- Verification evidence.
- Remaining limitation.

Ưu tiên các ví dụ có bằng chứng rõ:

- Kế thừa logging skill chưa đúng ngữ cảnh.
- Chưa đọc đầy đủ đề.
- Hard assertion và soft assertions.
- Cleanup theo ID.
- UUID input adaptation.
- Add-to-cart workaround.
- Independent monetary oracle.
- OTP fixture và OTP generation.
- Password policy confounding.
- Screenshot masking và report redaction.

Chưa viết AI Critique cuối cùng dưới danh nghĩa sinh viên.

Chỉ chuẩn bị factual evidence để tôi kiểm tra và sử dụng sau.

## Final Output

Trình bày:

- Kết quả đồng bộ Group E.
- Bảng review ART004, ART021, ART022 và ART023.
- Proposed verdict và reasoning cho từng artifact.
- Evidence cần tôi kiểm tra.
- AI Critique evidence summary.
- Những nội dung Human Review còn thiếu.
- Danh sách công việc chuyển tiếp sang Documentation Phase.

Không tự ghi verdict Group F.

Dừng lại sau khi trình bày Group F để tôi xác nhận bốn quyết định cuối cùng.

Không mở lại automation implementation, sửa SUT, commit, push, tạo GitHub Issues hoặc submission ZIP.
~~~

- **AI final response (verbatim):**

Đã ghi **ART019 = INCOMPLETE** và **ART020 = INCOMPLETE** lúc **2026-12-05 15:19:43 +07:00**, theo reasoning và refinement bạn xác nhận. Toàn bộ 23 ID/verdict khớp giữa [Markdown audit]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/ai/AI_Audit_Report.md:23) và DOCX; reasoning/student fix của Group E cũng khớp, Group A–D được giữ nguyên.

| Total | VALID | INCOMPLETE | INVALID | PENDING HUMAN REVIEW |
|---:|---:|---:|---:|---:|
| 23 | 3 | 16 | 0 | 4 |

Bốn artifact Group F dưới đây vẫn **PENDING HUMAN REVIEW**. Verdict là đề xuất của AI; bạn quyết định.

| Artifact | Nhiệm vụ gốc và output thực tế | Giới hạn/refinement theo đúng giai đoạn; verdict đề xuất |
|---|---|---|
| **ART004** | I005: sao chép trực tiếp AI-03 gốc, điền phần có căn cứ, giữ cấu trúc và kiểm tra. Output ghi đã copy trước khi sửa, điền một phần, để lại các trường cần sinh viên hoàn thành. [Prompt/output I005]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/ai/prompt_log.md:200). | Kiểm tra hiện tại: [gốc](<[REDACTED_WORKSPACE_PATH]/AI Templates/[AI-03] - FIT@HCMUS - AI Disclosure Form_En.docx>) và [working copy]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/ai/AI-03_AI_Disclosure_Form_Working.docx) cùng 53 đoạn, 2 bảng, 1 section; package chỉ khác `word/document.xml`. Hash gốc hiện khớp hash trước/sau đã ghi ở I005. Điều này hỗ trợ bảo toàn cấu trúc, chưa chứng minh toàn bộ layout hiển thị: lượt gốc chưa render. Bạn đã yêu cầu sao chép theo template; AI thực hiện. **Đề xuất INCOMPLETE** do verification trực quan chưa thực hiện; các trường dành cho sinh viên để trống là đúng yêu cầu, không tự tính là lỗi. Đề HW04 yêu cầu disclosure nhưng không liệt kê riêng AI-03; [mapping]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/ai/template_mapping.md:24) ghi chỉ dẫn giảng viên do bạn cung cấp. |
| **ART021** | I023: commit checkpoint 7, xử lý coverage gaps FR03/FR09, chạy suite thay đổi và tạo matrix/report candidates. AI thực hiện checkpoint `282b43b`, thêm FR03 policy cases và B-TC-036. [Coverage matrix]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/final_automation_coverage.md:10) ghi 45 scripts, 33 full-oracle candidates, một FR09 partial oracle và 135 executions: 80 PASS/55 FAIL/0 SKIP. | Chín reports là candidates, screenshot/scan có giới hạn; snapshot năm bảng liên quan khớp quanh sáu run mới, không chứng minh toàn bộ database. Mục tiêu gốc là 12 eligible mỗi feature, nhưng FR03 còn 9. I023 báo đúng thiếu sót; bạn yêu cầu đối chiếu tiếp ở I024–I025, AI thực hiện sau. **Đề xuất INCOMPLETE** vì completion criterion coverage chưa đạt, không phải vì test FAIL. |
| **ART022** | I024: checkpoint 8, đọc đề gốc, giải quyết eligibility FR03, controlled evidence, WebKit, final audit và checklist. AI đã commit `668ead5`, đọc yêu cầu và bắt đầu phân tích độc lập policy/confirmation. | Git history có **tám commit thay đổi `.spec.ts`**. Lượt I024 tự báo chưa thực hiện controlled experiments, WebKit verification, final technical audit và checklist — các mục đều nằm trong prompt gốc. Bạn yêu cầu tiếp tục ở I025; không tính output I025 là đã có ở I024. **Đề xuất INCOMPLETE**. |
| **ART023** | I025 yêu cầu diagnostic UI, kiểm tra WebKit, giữ eligibility trung thực, tạo technical audit, review guide và readiness checklist. AI chạy probe, ghi cleanup và limitations; tạo [technical audit]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/final_technical_audit.md:1) và [review guide]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/human_review_guide.md:1). | Output phân biệt automation tổng thể `PARTIAL` với kết quả phân tích; riêng điều đó **không** làm artifact INCOMPLETE. Tuy nhiên prompt yêu cầu chỉ thay đổi characteristic đang kiểm thử: kiểm tra [probe]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/automation/probes/fr03-policy-diagnostic.cjs:33) cho thấy control và mẫu missing-special giống nhau, còn các mẫu khác thay đổi thêm ký tự/điều kiện. Vì vậy experiment chưa cô lập từng rule; output đã báo confounding và không nâng eligibility. **Đề xuất INCOMPLETE** cho yêu cầu controlled comparison cụ thể này; nếu bạn coi báo cáo giới hạn trung thực đã đáp ứng nhiệm vụ trong điều kiện SUT, bạn có thể chọn khác. |

**Evidence ART023:** Probe Chromium dùng năm account tạm, OTP cấp qua UI có bốn chữ số; mẫu thiếu special làm đổi password của account thử, ba mẫu thiếu uppercase/lowercase/digit bị chặn nhưng có confounding với regex SUT. Users snapshot trước/sau khớp, integrity `ok`; không phải toàn database. WebKit 27.2/Windows bỏ qua links khi Tab trong probe, nhưng cấu hình keyboard chưa được kiểm tra độc lập; không kết luận lỗi SUT. Báo cáo và [diagnostic notes]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/final_automation_coverage.md:120) giữ riêng kết quả test, eligibility và Human Review.

**Kiểm tra nhất quán:** audit Markdown/DOCX hiện khớp 23 ID/verdict; [review index]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/interactive_review_index.md:3) và guide đã cập nhật 3 VALID, 16 INCOMPLETE, 4 pending. Prompt log có **33 interaction headers trước lượt này**; lượt hiện tại sẽ là I034. Coverage matrix và technical audit ghi 45 scripts/135 executions như trên; tám commit script đã được đối chiếu. Có đoạn lịch sử ở [coverage dòng 7]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/final_automation_coverage.md:7) nói audit/WebKit chưa xong, còn [phần sau]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/final_automation_coverage.md:120) đã ghi lượt tiếp tục. Khi làm documentation cần đánh dấu rõ mốc lịch sử để tránh hiểu nhầm là trạng thái hiện tại. Verdict artifact không tự động phê duyệt từng test case hay privacy report.

**Evidence để bạn dùng chuẩn bị AI Critique** — chưa phải bài critique hay feedback do bạn viết:

| Evidence | Hạn chế ban đầu → yêu cầu của bạn → AI thực hiện/kiểm chứng | Còn cần review |
|---|---|---|
| ART001/005 | Skill kế thừa sai ngữ cảnh → bạn yêu cầu retarget và đồng bộ audit → AI sửa skill/updater. | Prompt I001 trong log là bản tóm tắt; không tuyên bố nguyên văn. |
| ART009–011 | C-TC-009 hard assertion dừng sớm, cleanup theo tên không an toàn → bạn yêu cầu refinement → AI dùng soft assertions và ID; ba browser quan sát empty category. | Error locator có thể bỏ sót; mất response chưa fault injection. |
| ART012/015 | UUID đổi input C-TC-014 → bạn yêu cầu kiểm tra oracle/input → AI đưa về chuỗi HW02. | Student review heading/locator vẫn cần. |
| ART017/018 | Hai click cart vô điều kiện, oracle rounding/đường dẫn report → bạn yêu cầu kiểm tra → AI đổi retry theo UI, xác minh quantity/subtotal và tạo bản redacted. | `isVisible()` tức thời còn timing risk; rounding chưa quy định; scan không chứng minh privacy tuyệt đối. |
| ART019–023 | OTP fixture khác OTP generation, policy bị confounded, screenshots có dữ liệu nhạy cảm → bạn yêu cầu tách objective/diagnostic/masking → AI thêm masked evidence và probe. | OTP randomness và từng negative policy rule chưa được chứng minh đầy đủ; WebKit configuration còn chưa rõ. |

**Trước documentation/submission:** bạn cần quyết định bốn verdict còn lại, tiếp tục review technical eligibility và privacy; sau đó cập nhật README, main report Markdown/PDF, AI Audit và Critique Markdown/PDF, Git log và bằng chứng bug. Video có giọng nói/authorship, self-assessment, public repository/Issues và quyết định công khai cần hành động thực tế của bạn. Checklist chi tiết ở [final technical audit]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/final_technical_audit.md:20).

Sau khi xem evidence, bạn hãy xác nhận riêng **ART004, ART021, ART022, ART023** là `VALID`, `INCOMPLETE`, `INVALID` hoặc giữ `PENDING HUMAN REVIEW`, kèm reasoning/student fix nếu có. Mình sẽ chờ quyết định; Group F chưa được cập nhật.

- **Affected paths:** ai/AI_Audit_Report.md; ai/AI-02_AI_Audit_Report_Working.docx; ai/prompt_log.md; supporting/interactive_review_index.md; supporting/human_review_guide.md. Group E decisions recorded; Group F pending.

## HW04-I035

- **Tool/model:** OpenAI Codex GPT-6.1-terra
- **Date/time:** 2026-12-06 12:20 Asia/Saigon (UTC+07:00)
- **User prompt (verbatim attachment):**

~~~text
# TASK: Finalize Group F Human Review & Complete HW04 Documentation Phase

## 1. Project Context

Tiếp tục dự án HW04 Automation Testing tại:

`[REDACTED_WORKSPACE_PATH]\HW4\23120252_HW04_AI_Automation_000`

SUT:

`[REDACTED_WORKSPACE_PATH]\HW4\eshop-sut`

HW02 source:

`[REDACTED_WORKSPACE_PATH]\HW2\23120252_HW02_AI_DomainTesting_084`

Mục tiêu hiện tại: kết thúc Interactive Human Review, hoàn thiện documentation và chuẩn bị cho Publication/Demo/Submission Phase.

Không triển khai thêm automation hoặc thay đổi SUT.

### Current verified project status

| Feature | Implemented | Eligible candidates |
|---|---:|---:|
| FR03 | 16 | 9 |
| FR09 | 13 | 12 |
| FR14 | 16 | 12 |
| Total | 45 | 33 |

Ngoài ra:
- Một FR09 case có partial oracle.
- 11 supplementary cases.
- 135 executions: 80 PASS, 55 FAIL, 0 SKIP.
- Ba browser: Chromium, Firefox, WebKit.
- Tám commits có thay đổi `.spec.ts`.
- Git Checkpoint 8: `668ead5fe9fee865aa8a2e843fc72b3a72b886d5`.
- Chưa push.

Đây là số liệu lịch sử gần nhất, phải đối chiếu lại với repository và evidence trước khi sử dụng trong tài liệu chính thức.

## 2. Current Human Review Status

Group A–E đã được review.

Các verdict đã xác nhận:

- Group A: 1 VALID, 4 INCOMPLETE.
- Group B: 2 INCOMPLETE.
- Group C: 2 VALID, 6 INCOMPLETE.
- Group D: 2 INCOMPLETE.
- Group E: 2 INCOMPLETE.

Tổng hiện tại:

| Verdict | Count |
|---|---:|
| VALID | 3 |
| INCOMPLETE | 16 |
| INVALID | 0 |
| PENDING HUMAN REVIEW | 4 |

Group F còn bốn artifact:

| Artifact | AI đề xuất |
|---|---|
| ART004 | VALID |
| ART021 | INCOMPLETE |
| ART022 | INCOMPLETE |
| ART023 | INCOMPLETE |

**IMPORTANT:** Đây mới là đề xuất của AI, chưa phải Human Review decision.

## 3. Phase A — Final Group F Verification

Đọc lại original prompts, actual outputs và evidence của ART004, ART021, ART022, ART023.

Không chỉ dựa vào summary của conversation.

### ART004 — AI Disclosure

Kiểm tra:
- Original AI-03 template.
- Working DOCX.
- File structure và hash.
- 53 paragraphs, 2 tables, 1 section.
- Những phần AI đã điền.
- Những phần được để trống cho sinh viên.

Đánh giá theo scope I005.

Không coi các trường cần sinh viên ký hoặc xác nhận là thiếu sót của AI.

Không tự điền tên, chữ ký, xác nhận hoặc nội dung disclosure không có căn cứ.

### ART021 — Coverage Gap Resolution

Kiểm tra:
- Checkpoint 7.
- 45 scripts.
- 33 full-oracle eligible candidates.
- Một partial-oracle case.
- 135 executions.
- Coverage matrix.
- FR03 còn thiếu ba eligible cases so với mục tiêu nội bộ 12 cases/feature.

Phân biệt:
- Implemented test scripts.
- Technically eligible candidates.
- Executed tests.
- PASS/FAIL results.
- Human-approved cases.

Không dùng test failures làm căn cứ duy nhất để đánh giá chất lượng artifact.

### ART022 — Checkpoint 8 & Eligibility Resolution

Kiểm tra:
- Git commit `668ead5fe9fee865aa8a2e843fc72b3a72b886d5`.
- Tám meaningful commits thay đổi `.spec.ts`.
- Original I024 prompt.
- Actual output.
- Những deliverables chưa hoàn thành tại thời điểm I024.

Không tính công việc I025 vào thành tích I024.

### ART023 — Final Diagnostics

Kiểm tra:
- `automation/probes/fr03-policy-diagnostic.cjs`
- `automation/probes/fr03-webkit-focus.cjs`
- `supporting/final_automation_coverage.md`
- `supporting/final_technical_audit.md`
- `supporting/human_review_guide.md`

Đánh giá:
- Password policy confounding factors.
- OTP được cấp qua UI.
- OTP bốn chữ số.
- WebKit keyboard behavior.
- Fixture cleanup.
- Diagnostic evidence.
- Technical audit.
- Human Review guide.

Phân biệt việc hoàn thành nhiệm vụ phân tích với việc automation tổng thể còn PARTIAL.

### Human Review Gate

Trình bày lại bốn proposed verdicts, reasoning và evidence.

**DỪNG để tôi xác nhận.**

Không tự cập nhật verdict Group F.

Sau khi tôi xác nhận trong lượt tiếp theo:
1. Ghi đúng bốn verdict.
2. Đồng bộ AI Audit Markdown và DOCX.
3. Cập nhật Interactive Review Index.
4. Cập nhật Human Review Guide.
5. Kiểm tra summary 23 artifacts.
6. Kiểm tra reasoning và student-requested fixes.
7. Ghi thời gian thực tế.

Nếu cả bốn đề xuất được chấp nhận, summary dự kiến:

- VALID: 4
- INCOMPLETE: 19
- INVALID: 0
- PENDING: 0

Không tạo artifact audit mới chỉ vì cập nhật verdict.

## 4. Phase B — Documentation Preparation

Trong thời gian chờ Human Review, có thể kiểm tra nguồn và lập kế hoạch tài liệu. Chưa ghi nội dung nào thể hiện Group F đã được phê duyệt.

Sau khi Group F được xác nhận, tiến hành hoàn thiện các tài liệu sau.

### 4.1 README.md

Cập nhật README chính tại project root.

Nội dung cần có:

1. Project overview.
2. Assignment objectives.
3. Scope: FR03, FR09, FR14.
4. Technology stack.
5. Project structure.
6. Installation requirements.
7. Environment setup.
8. Playwright configuration.
9. Test execution commands.
10. Browser execution.
11. Report generation.
12. Test data and fixtures.
13. Evidence and privacy policy.
14. Current limitations.
15. Git checkpoint history.
16. Submission contents.

README phải phản ánh trạng thái thực tế, không giữ các thông tin initialization hoặc TODO đã lỗi thời.

### 4.2 Main HW04 Report

Đọc lại:
- Official HW04 assignment.
- Original report requirements.
- Existing Markdown report.
- LaTeX template.
- Current test scripts.
- Test datasets.
- Actual HTML reports.
- Coverage matrix.
- Bug drafts.

Hoàn thiện báo cáo với cấu trúc đề xuất:

**Chapter 1 — Introduction**
- Project background.
- Objectives.
- Scope.
- Selected features.

**Chapter 2 — Requirements and Test Basis**
- HW02 traceability.
- SRS requirements.
- Test case selection.
- Expected results and test oracles.

**Chapter 3 — Automation Architecture**
- Playwright.
- TypeScript.
- External JSON datasets.
- Fixtures.
- Browser configuration.
- Test isolation.
- Cleanup strategy.

**Chapter 4 — Automation Implementation**
- FR03.
- FR09.
- FR14.
- Assertions.
- Data-driven testing.
- Test execution workflow.

**Chapter 5 — Cross-browser Results**
- Chromium.
- Firefox.
- WebKit.
- PASS/FAIL statistics.
- HTML reports.
- Screenshots and evidence.

**Chapter 6 — Defect Analysis**
- Confirmed discrepancies.
- Potential discrepancies.
- Automation limitations.
- Oracle limitations.
- Defect drafts.

**Chapter 7 — Non-automatable Cases**
- API-only cases.
- Missing UI capabilities.
- Missing SRS oracle.
- Environmental limitations.
- Reasons for supplementary classification.

**Chapter 8 — AI Usage and Disclosure**
- AI-assisted activities.
- Human verification.
- AI limitations.
- AI Disclosure Form reference.

**Chapter 9 — Conclusion**
- Achievements.
- Limitations.
- Future improvements.

**Appendices**
- Test case traceability.
- Test data.
- Git history.
- Report references.
- AI Audit reference.

Điều chỉnh cấu trúc theo rubric chính thức, không tự thêm chương nếu template không hỗ trợ.

### 4.3 LaTeX and PDF

Sử dụng hệ thống LaTeX hiện có.

Yêu cầu:
- Giữ template và formatting gốc.
- Không tạo lại template từ đầu.
- Tạo nội dung có cấu trúc rõ ràng.
- Table of contents.
- List of figures.
- List of tables.
- Code snippets.
- Tables.
- Screenshots.
- References.
- Appendix.

Build PDF thực tế.

Kiểm tra:
- Compilation errors.
- Missing references.
- Broken images.
- Table overflow.
- Font issues.
- Page breaks.
- Header/footer.
- Table readability.

Nếu không build được do thiếu dependency, báo chính xác lỗi và không tạo PDF giả.

### 4.4 AI Audit Report

Đồng bộ:
- AI Audit Markdown.
- AI-02 working DOCX.
- Artifact IDs ART001–ART023.
- Interaction IDs.
- Verdicts.
- Reasoning.
- Student fixes.
- Summary statistics.

Kiểm tra tính nhất quán tuyệt đối giữa Markdown và DOCX.

Giữ nguyên lịch sử và không tự thay đổi Human Review decisions.

### 4.5 AI Critique Report

Tạo bản nháp AI Critique dựa trên evidence thực tế.

Phân tích tối thiểu:

1. Initial context recovery limitations.
2. Skill inheritance problems.
3. Incomplete requirements verification.
4. Test feasibility classification issues.
5. Assertion design.
6. Fixture and cleanup.
7. Data-driven testing.
8. Cross-browser differences.
9. Privacy and evidence handling.
10. Oracle and confounding factors.
11. Git checkpoint management.
12. Human-AI collaboration.

Mỗi critique phải có:

| Field | Description |
|---|---|
| Interaction ID | Interaction liên quan |
| Original limitation | Hạn chế ban đầu |
| Student instruction | Yêu cầu refinement của sinh viên |
| AI action | Thay đổi do AI thực hiện |
| Verification | Evidence kiểm chứng |
| Remaining limitation | Vấn đề còn lại |
| Lesson learned | Bài học rút ra |

Không tự viết những nhận xét cá nhân hoặc cảm nhận dưới danh nghĩa sinh viên.

Gắn nhãn `DRAFT — STUDENT REVIEW REQUIRED`.

### 4.6 Git History and Bug Documentation

Kiểm tra:
- Git log.
- Commit SHAs.
- Commit messages.
- Feature-specific checkpoints.
- Bug drafts.
- Test scripts.
- Datasets.

Tạo Git checkpoint summary chính xác.

Không tạo commit mới trong giai đoạn này.

Không tạo GitHub Issues thay sinh viên.

## 5. Phase C — Evidence and Privacy Review

Rà soát toàn bộ evidence được sử dụng trong báo cáo:

- HTML reports.
- Screenshot.
- Video nếu có.
- Trace nếu có.
- JSON datasets.
- Prompt logs.
- DOCX metadata.
- Local file paths.
- Authentication data.
- OTP.
- Passwords.
- JWT.
- Cookies.
- API keys.

Phân biệt raw local evidence và submission-safe copies.

Không xóa hoặc ghi đè raw evidence.

Không coi scan theo regex là bảo đảm privacy tuyệt đối.

Tạo bảng evidence manifest gồm:

| Feature | Browser | Report | Timestamp | Redaction | Review status |
|---|---|---|---|---|---|

Không tự công khai report.

## 6. Phase D — Final Documentation Quality Gate

Sau khi tạo các tài liệu, thực hiện cross-document consistency audit.

Đối chiếu:

- README.
- Main report Markdown.
- Main report LaTeX.
- Generated PDF.
- AI Audit Markdown.
- AI Audit DOCX.
- AI Critique draft.
- Coverage matrix.
- Human Review Guide.
- Git history.
- Evidence manifest.

Kiểm tra:
- Student ID chính xác: 23120252.
- Feature IDs chính xác.
- Test case IDs chính xác.
- Expected results có nguồn.
- Actual results có evidence.
- PASS/FAIL không bị thay đổi.
- Không đếm duplicate cases.
- Không nhầm supplementary với eligible.
- Không nhầm implemented với fully eligible.
- Không nhầm AI verdict với official rubric.
- Không nhầm AI-generated work với student-authored work.

Tạo `supporting/documentation_quality_audit.md` để ghi kết quả.

## 7. Constraints

Trong toàn bộ công việc:

- Không sửa source SUT.
- Không thay đổi expected results.
- Không viết thêm automation tests.
- Không chạy lại toàn bộ regression suite.
- Không reset database gốc.
- Không tự approve Human Review.
- Không tự ký AI Disclosure Form.
- Không tự viết student reflection như sự thật đã được xác nhận.
- Không xóa raw evidence.
- Không push Git.
- Không tạo GitHub Issues.
- Không publish repository.
- Không tạo demo video.
- Không tạo submission ZIP.
- Không commit các thay đổi documentation.

Giữ nguyên mọi thay đổi không thuộc scope.

Kiểm tra `git status` trước và sau mỗi nhóm thay đổi.

Không sử dụng `git add .`.

## 8. Final Deliverables

Khi hoàn thành Documentation Phase, cung cấp:

1. Updated README.md.
2. Main report Markdown.
3. Main report LaTeX source.
4. Compiled PDF.
5. Updated AI Audit Markdown.
6. Updated AI-02 DOCX.
7. AI Critique draft.
8. Updated coverage matrix.
9. Git checkpoint summary.
10. Evidence manifest.
11. Documentation quality audit.

Nếu chưa thể tạo một file nào, nêu rõ lý do và trạng thái.

## 9. Final Status Report

Báo cáo theo format:

| Workstream | Status | Evidence |
|---|---|---|
| Group F Human Review | | |
| README | | |
| Main Report | | |
| LaTeX/PDF | | |
| AI Audit | | |
| AI Critique | | |
| Git History | | |
| Privacy Review | | |
| Documentation QA | | |

Kết luận rõ:
- Completed.
- Partial.
- Blocked.
- Pending Student Review.

Không tuyên bố HW04 hoàn thành toàn bộ khi Publication, Demo và Submission chưa thực hiện.

**Bắt đầu bằng Phase A. Sau khi trình bày Group F và nhận quyết định của tôi, tiếp tục các phase còn lại.**
~~~

- **AI final response (verbatim):**

Đã kiểm tra lại Group F. **Chưa có quyết định Human Review mới:** cả bốn artifact vẫn `PENDING HUMAN REVIEW`. Mình sẽ dừng tại đây theo Human Review gate trong yêu cầu của bạn, trước khi viết hoặc chỉnh sửa các deliverable thuộc Documentation Phase.

| Artifact | Evidence tại thời điểm tạo và kiểm tra lại | Proposed verdict để bạn quyết định |
|---|---|---|
| **ART004** | I005 báo đã sao chép trực tiếp AI-03 gốc rồi điền phần có căn cứ. Kiểm tra hiện tại: [template gốc](<[REDACTED_WORKSPACE_PATH]/AI Templates/[AI-03] - FIT@HCMUS - AI Disclosure Form_En.docx>) và [working copy]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/ai/AI-03_AI_Disclosure_Form_Working.docx) cùng **53 paragraphs, 2 tables, 1 section**; package chỉ khác `word/document.xml`; hash template gốc khớp hash đã ghi ở I005. Các trường ngày, chữ ký và xác nhận cá nhân vẫn dành cho bạn. | **VALID, với giới hạn cần biết:** cấu trúc và nội dung có căn cứ đã được chuẩn bị; I005 chưa render để kiểm tra trực quan layout/font. Lượt trước mình đề xuất INCOMPLETE vì thiếu kiểm tra trực quan; sau khi đối chiếu lại phạm vi và bằng chứng package, đây là đề xuất VALID có giới hạn, không phải khẳng định đã kiểm tra mọi trang bằng mắt. Bạn có thể chọn khác nếu xem render là điều kiện bắt buộc. |
| **ART021** | I023 tạo checkpoint 7 `282b43b`, mở rộng FR03/FR09 và [coverage matrix]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/final_automation_coverage.md:10). Đối chiếu chín report hiện có xác nhận **45 scripts, 135 executions, 80 PASS, 55 FAIL, 0 SKIP**; 33 eligible candidates là đánh giá nội bộ, kèm một partial-oracle case. | **INCOMPLETE:** mục tiêu gốc là 12 eligible mỗi feature; FR03 có 9. Test FAIL tự nó không làm artifact kém chất lượng. Report/privacy vẫn cần student review; số scripts không đồng nghĩa số objective đã xác minh đầy đủ. |
| **ART022** | I024 đã commit checkpoint 8 `668ead5fe9fee865aa8a2e843fc72b3a72b886d5`, đọc lại yêu cầu và phân biệt rubric với eligibility nội bộ. Git history xác nhận **tám commit có thay đổi `.spec.ts`**. | **INCOMPLETE:** chính output I024 ghi controlled experiments, WebKit verification, final technical audit và submission checklist chưa hoàn tất. Các công việc I025 là lượt tiếp theo, không tính ngược vào I024. |
| **ART023** | I025 chạy [password-policy probe]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/automation/probes/fr03-policy-diagnostic.cjs:15), [WebKit focus probe]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/automation/probes/fr03-webkit-focus.cjs:9), tạo [technical audit]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/final_technical_audit.md:1) và review guide. OTP qua UI có bốn chữ số; users snapshot khớp và SQLite integrity `ok`. | **INCOMPLETE đề xuất:** không phải vì automation tổng thể còn PARTIAL, mà vì prompt yêu cầu cô lập từng password characteristic; control và mẫu missing-special trong probe giống nhau, các mẫu khác còn thay đổi nhiều điều kiện. AI đã báo confounding và không nâng eligibility. WebKit bỏ qua links khi Tab nhưng chưa kiểm tra riêng browser/platform configuration, nên không kết luận defect. Nếu bạn đánh giá việc phân tích trung thực giới hạn này đủ cho nhiệm vụ, bạn có thể chọn VALID. |

Markdown audit và AI-02 working DOCX hiện khớp **23 ID/verdict**: 3 VALID, 16 INCOMPLETE, 0 INVALID, 4 pending. [Coverage matrix]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/final_automation_coverage.md:7) có đoạn lịch sử nói audit/WebKit chưa xong; [phần diagnostic sau đó]([REDACTED_WORKSPACE_PATH]/HW4/23120252_HW04_AI_Automation_000/supporting/final_automation_coverage.md:120) ghi công việc tiếp nối. Mình sẽ làm rõ mốc thời gian khi vào Documentation Phase.

Những việc đã kiểm tra để chuẩn bị tài liệu: cấu trúc LaTeX hiện có, nine report candidates với metadata và kết quả tổng hợp, Git history và checklist submission. README, main report/PDF, AI Critique draft, evidence manifest và documentation quality audit **chưa được hoàn thiện trong lượt này** vì bạn yêu cầu chỉ bắt đầu sau khi Group F được xác nhận. Publication, video và submission cũng vẫn chưa thực hiện.

Bạn hãy xác nhận riêng bốn verdict, kèm reasoning hoặc student-requested fix nếu muốn ghi:

- `ART004: VALID / INCOMPLETE / INVALID / PENDING HUMAN REVIEW`
- `ART021: VALID / INCOMPLETE / INVALID / PENDING HUMAN REVIEW`
- `ART022: VALID / INCOMPLETE / INVALID / PENDING HUMAN REVIEW`
- `ART023: VALID / INCOMPLETE / INVALID / PENDING HUMAN REVIEW`

Sau khi nhận quyết định rõ ràng, mình sẽ đồng bộ audit và tiếp tục Documentation Phase như bạn đã yêu cầu.

- **Affected paths:** ai/prompt_log.md; read-only verification of audit, reports, Git history, template and documentation. No verdict changed.
- **Human review:** Group F PENDING HUMAN REVIEW.


## HW04-I036

- **Tool/model:** OpenAI Codex (model identifier not independently exposed)
- **Date/time:** 2026-12-06 12:30:42 +0700 Asia/Saigon
- **User prompt (verbatim):**

Tôi sẽ dùng Codex Cloud để tiếp tục làm bài HW04. Hiện Cloud đã đồng bộ với `master` trên GitHub, nhưng mới thấy commit khởi tạo `272ba9e`. Bản làm việc mới nhất có thể vẫn nằm trên máy local.

Hãy đồng bộ **toàn bộ nội dung HW04 cần mang sang Cloud** lên nhánh `master` của repo `phuchau26/hw4-kcpm`. Kiểm tra đúng thư mục dự án và đúng remote, rồi rà soát cả thay đổi chưa commit, tệp mới và các commit local chưa push. Đưa lên đầy đủ mã nguồn, test, dữ liệu kiểm thử, cấu hình, tài liệu và các báo cáo hoặc minh chứng thực tế thuộc bài. Giữ lại lịch sử commit hiện có.

Loại trừ `.env`, token, mật khẩu, dữ liệu cá nhân và thư mục phụ thuộc hoặc cache như `node_modules`. Nếu báo cáo HTML hoặc minh chứng cần nộp đang bị `.gitignore` bỏ qua, hãy kiểm tra nội dung trước khi thêm đúng các tệp cần thiết.

Sau khi commit các thay đổi còn thiếu, fetch `origin/master`, tích hợp mọi thay đổi mới từ remote và push lên `master`. Tuyệt đối tránh force-push. Nếu gặp xung đột chưa thể xử lý chắc chắn, hãy báo rõ các tệp vướng.

Cuối cùng, kiểm tra SHA trên `origin/master` sau khi push. Báo lại SHA, những phần đã đưa lên và những phần còn nằm ở local, nếu có, để tôi kéo đúng bản sang Cloud.

- **AI final response (verbatim):**

Đã đồng bộ HW04 lên `master` của `phuchau26/hw4-kcpm`. SHA kiểm tra trực tiếp trên remote là **`114741c9765f95369fe59ffcdf7b300c2c12e327`**, trùng với local HEAD. Push là fast-forward, không force; đã giữ tám commit local trước đó và thêm commit đồng bộ.

Đã đưa lên mã nguồn và test FR03/FR09/FR14, datasets, cấu hình, tài liệu và audit, cùng chín HTML report đã xử lý cho ba feature trên ba browser và các tệp minh chứng đi kèm. Các verdict Human Review không thay đổi. Không chạy lại automation.

Bản gốc chưa che của bảy tệp tài liệu vẫn ở local dưới dạng thay đổi chưa commit; bản trên GitHub đã che tên hoặc đường dẫn máy. Runtime SUT, database, dependencies, cache và report raw vẫn ở local. Nhật ký của chính lần đồng bộ này cũng nằm local vì được ghi sau khi push.

**Lưu ý quyền riêng tư:** commit khởi tạo vốn đã có tên và email sinh viên trong lịch sử GitHub; giữ lịch sử không xóa được chúng. Báo cáo đã đưa lên vẫn chứa mã số sinh viên theo yêu cầu evidence, và kiểm tra tự động không thể bảo đảm phát hiện mọi thông tin nhạy cảm trong hình ảnh. Các bản raw không được đưa lên.

Trong Codex Cloud, kéo nhánh `master` và kiểm tra `git rev-parse HEAD` khớp SHA trên.

- **Affected paths:** HW04 Git history; selected project files and redacted HTML reports; ai/prompt_log.md.
- **Human review:** Existing verdicts preserved; no new artifact registered for routine synchronization.


## HW04-I037

- **Tool/model:** OpenAI Codex (model identifier not independently exposed)
- **Date/time:** 2026-12-06 12:43:58 +0700 Asia/Saigon
- **User prompt (attachment; verbatim with marked personal/path redactions):**

~~~text
# TASK: Confirm Group F Verdicts & Complete HW04 Documentation Phase

## 1. Context

Continue the existing HW04 Automation Testing project.

**Project directory:**
`[REDACTED_WORKSPACE_PATH]\HW4\[REDACTED_STUDENT_ID]_HW04_AI_Automation_000`

**Git root:**
`[REDACTED_WORKSPACE_PATH]\HW4`

**Student ID:** `[REDACTED_STUDENT_ID]`

**Project:** HW04 – Automation Testing

**Features:**
- FR03 – Forgot Password / Password Reset
- FR09 – Discount Coupons
- FR14 – Category Management

Git HEAD was previously reported as Checkpoint 8:
`668ead5fe9fee865aa8a2e843fc72b3a72b886d5`

Verify the actual repository state before making changes.

---

## 2. Explicit Human Approval – Group F

The student has explicitly approved the following four verdicts. These are final human decisions, not AI recommendations.

| Artifact | Final verdict |
|---|---|
| ART004 | VALID |
| ART021 | INCOMPLETE |
| ART022 | INCOMPLETE |
| ART023 | INCOMPLETE |

Record the decisions in both:
- `ai/AI_Audit_Report.md`
- `ai/AI-02_AI_Audit_Report_Working.docx`

### Required reasoning

**ART004 – VALID**

The original AI-03 template was copied and populated with evidence-backed information. Its document structure was preserved:
- 53 paragraphs
- 2 tables
- 1 section

The package comparison showed that only `word/document.xml` changed.

The student is responsible for completing personal confirmation, date and signature fields.

The document was not visually rendered during the original task. Record this limitation transparently, but do not downgrade the approved verdict.

**ART021 – INCOMPLETE**

The coverage analysis contained:
- 45 implemented scripts.
- 33 technically eligible candidates according to internal AI assessment.
- One additional partial-oracle case.
- 11 supplementary cases.
- FR03 had only 9 eligible candidates.

The target of 12 eligible cases per feature was not established.

Do not equate the number of scripts with the number of fully eligible test cases.

**ART022 – INCOMPLETE**

At the time of I024, controlled experiments, WebKit verification, final technical audit and submission checklist were not complete.

Later work under I025 must be recorded as subsequent refinement, not retroactively attributed to I024.

**ART023 – INCOMPLETE**

Controlled diagnostics were performed, but password-policy experiments still contained confounding variables.

WebKit keyboard/focus behavior was investigated but not fully verified under alternative browser/platform configurations.

The AI correctly documented these limitations without claiming unsupported defect conclusions.

### Audit synchronization requirements

1. Preserve the original interaction history.
2. Preserve all previous verdicts from Group A–E.
3. Update only ART004 and ART021–ART023.
4. Include actual decision timestamps using the current system time and timezone.
5. Preserve the AI-02 template structure.
6. Use the existing updater script where appropriate.
7. Do not create duplicate artifact records.
8. Verify all 23 artifact IDs and verdicts across Markdown and DOCX.

Expected final audit totals:

| Verdict | Count |
|---|---:|
| VALID | 4 |
| INCOMPLETE | 19 |
| INVALID | 0 |
| PENDING HUMAN REVIEW | 0 |
| **Total** | **23** |

Do not mark any other artifact as approved.

---

## 3. Documentation Phase – Main Objective

After successfully synchronizing Group F, proceed with completing the HW04 documentation deliverables.

First inspect:
- Original HW04 assignment and rubric.
- Existing README.
- Existing LaTeX report template and source files.
- Current coverage matrix.
- Final technical audit.
- Human review guide.
- AI Audit Report and AI-03 disclosure.
- Existing test scripts and JSON datasets.
- Existing HTML reports and evidence.
- Git history and previous checkpoints.

Use the original assignment and supplied templates as the authoritative requirements.

Do not invent missing results or silently modify historical evidence.

### Phase A – README

Finalize `README.md` with:

1. Project overview.
2. Objectives and scope.
3. Selected features and their SRS references.
4. Technology stack.
5. Installation and setup instructions.
6. Browser configuration.
7. Test data and fixture strategy.
8. Commands to execute each feature.
9. Commands to generate HTML reports.
10. Report and evidence locations.
11. AI usage and disclosure.
12. Known limitations and outstanding issues.

Ensure every command is tested or explicitly marked unverified.

### Phase B – Main Technical Report

Use the existing LaTeX template. Do not recreate the report using an unrelated format.

Complete the report source and compile the final PDF.

Include:

1. Introduction and objectives.
2. SUT description and architecture.
3. Feature selection and requirements traceability.
4. Test design and automation feasibility.
5. Automation framework and implementation.
6. External test data and fixture management.
7. Assertions and validation strategy.
8. Cross-browser execution.
9. Results and defect analysis.
10. Cleanup and test isolation.
11. AI assistance and human review.
12. Limitations and lessons learned.
13. Conclusion.

Use actual project evidence.

### Latest known execution baseline

Use these figures as the starting point and verify them against the existing scripts and reports.

| Feature | Scripts | Chromium | Firefox | WebKit |
|---|---:|---:|---:|---:|
| FR03 | 16 | 6 PASS / 10 FAIL | 6 / 10 | 5 / 11 |
| FR09 | 13 | 9 PASS / 4 FAIL | 9 / 4 | 9 / 4 |
| FR14 | 16 | 12 PASS / 4 FAIL | 12 / 4 | 12 / 4 |
| **Total** | **45** | | | |

Overall baseline:
- 135 executions.
- 80 PASS.
- 55 FAIL.
- 0 SKIP.

Do not run a full regression merely to reproduce historical results unless necessary.

If new executions are performed, record them separately with actual timestamps and reports.

**Important coverage distinction:**

The current internal assessment is:
- FR03: 9 eligible candidates.
- FR09: 12 eligible candidates, including one partial-oracle case.
- FR14: 12 eligible candidates.

Therefore, do not claim that 36 fully eligible test cases have been conclusively established.

Clearly distinguish:
- Implemented scripts.
- Executed test cases.
- PASS/FAIL results.
- Technical eligibility.
- Human-approved results.

### Phase C – AI Critique

Create or complete the AI Critique document using the actual project history.

Evaluate:

1. Where AI assistance was effective.
2. Where AI made incorrect or incomplete assumptions.
3. Problems discovered through human review.
4. Test oracle and requirements interpretation risks.
5. Fixture and database isolation risks.
6. Locator and assertion weaknesses.
7. Privacy and evidence handling.
8. Human corrections and refinements.
9. Lessons learned about responsible AI-assisted software testing.

Use concrete examples from ART001–ART023.

Do not present AI-generated work as work independently performed by the student.

Clearly distinguish AI actions, student instructions, student decisions and human review.

### Phase D – Evidence Manifest

Create a structured evidence manifest mapping:

- Feature ID.
- Test Case ID.
- Browser.
- Execution timestamp.
- HTML report.
- Screenshot, where available.
- Trace/video, where available.
- Expected result.
- Actual result.
- Privacy review status.

Use relative paths where possible.

Do not invent missing screenshots or traces.

Preserve raw evidence locally.

Clearly identify which evidence has been inspected and which still requires human review.

### Phase E – Documentation Quality Audit

Create:

`supporting/documentation_quality_audit.md`

Review:

- Assignment compliance.
- Requirements traceability.
- Test case coverage.
- Accuracy of execution statistics.
- Consistency between README, Markdown, LaTeX and PDF.
- AI Audit consistency.
- AI-03 disclosure completeness.
- Evidence references.
- Privacy.
- Reproducibility.
- Git history and checkpoint references.

Classify each issue as:
- PASS
- PARTIAL
- FAIL
- NOT VERIFIED

Do not mark an item PASS without supporting evidence.

---

## 4. Privacy and Evidence Requirements

Privacy is a release gate.

Before using any report or attachment in the final documentation:

1. Inspect HTML and embedded JSON.
2. Inspect screenshots and attachments.
3. Check for passwords, OTP values, JWTs, cookies, authorization headers and local machine paths.
4. Check whether report redaction changed only metadata or also altered actual test evidence.
5. Preserve original reports.
6. Use copies for any necessary redaction.
7. Never publish raw authentication-related traces.

Existing scan results are preliminary, not absolute proof of privacy safety.

If an item cannot be verified, mark it PARTIAL or NOT VERIFIED.

---

## 5. Git and Change Management

Current project history contains eight commits that changed `.spec.ts` files.

Before modifying anything:

- Inspect `git status`.
- Inspect current HEAD and branch.
- Identify tracked and untracked files.
- Preserve unrelated working-tree changes.
- Do not use `git add .`.
- Do not overwrite historical reports.
- Do not modify the SUT source.
- Do not reset the original database.

For this task:

**Do not stage, commit or push.**

Prepare a proposed file list and checkpoint message for subsequent review.

---

## 6. Explicitly Out of Scope

Do not perform the following without a separate student instruction:

- Publish the repository publicly.
- Create GitHub Issues.
- Create the final submission ZIP.
- Record or fabricate a demonstration video.
- Sign or personally confirm AI-03 disclosure fields.
- Claim that all 36 required cases are fully eligible.
- Claim that all AI artifacts have been independently reviewed beyond the approved verdicts.
- Modify SUT source code to make tests pass.

Prepare the documentation and identify what remains for final submission.

---

## 7. Final Verification

After documentation work:

1. Verify the AI Audit Markdown and DOCX contain identical 23 artifact records.
2. Verify final verdict totals.
3. Compile LaTeX successfully.
4. Open and inspect the generated PDF.
5. Check internal links, references, tables and figures.
6. Compare all reported statistics with the actual evidence.
7. Verify README commands and paths.
8. Verify evidence manifest references.
9. Run TypeScript validation and Playwright discovery if documentation changes affect configuration or test references.
10. Review Git status and ensure no unintended files were modified.

Do not report successful verification unless it actually occurred.

---

## 8. Final Deliverable and Response

At completion, provide:

**A. Human Review**
- Group F verdicts recorded.
- Final AI Audit counts.
- Markdown/DOCX consistency.

**B. Documentation**
- README status.
- Main LaTeX report status.
- Compiled PDF status.
- AI Critique status.
- Evidence manifest status.
- Documentation quality audit status.

**C. Technical Verification**
- Commands actually executed.
- Results.
- Outstanding limitations.
- Privacy blockers.

**D. Git**
- Current branch.
- Current HEAD.
- Working-tree status.
- Proposed next checkpoint.
- Files proposed for staging.

**E. Remaining Submission Tasks**
Clearly separate completed documentation from tasks that still require student action.

### Execution principle

Work systematically and complete as much as can be verified.

Do not stop after updating the audit.

Do not silently skip incomplete deliverables.

Do not fabricate evidence, results, approvals or personal confirmations.

Preserve the distinction between AI-generated work and student-reviewed work.

The goal is to produce a technically accurate, reproducible and submission-ready documentation package, while honestly identifying any remaining blockers.
~~~

- **AI final response (verbatim with local paths redacted):**

Đã ghi nhận Group F và hoàn thiện **bản tài liệu làm việc để sinh viên review**. Chưa thể kết luận toàn bộ hồ sơ sẵn sàng nộp: còn chênh lệch giữa hai bản audit, kiểm tra privacy và các bước do sinh viên thực hiện.

- **Group F:** ART004 VALID; ART021, ART022 và ART023 INCOMPLETE. Hai định dạng có cùng 23 ID và verdict: **4 VALID, 19 INCOMPLETE, 0 INVALID, 0 PENDING**. So sánh từng ô cho thấy **16 artifact cũ khác nội dung ở cột prompt/tool hoặc AI output**; verdict, reasoning và student fix khớp. Mình giữ nguyên các hàng cũ theo phạm vi bạn yêu cầu, nên chưa thể nói hai bản hoàn toàn giống nhau.
- **Tài liệu:** [README]([REDACTED_WORKSPACE_PATH]/HW04/README.md), [báo cáo Markdown]([REDACTED_WORKSPACE_PATH]/HW04/report/main_report.md) và [báo cáo PDF]([REDACTED_WORKSPACE_PATH]/HW04/report/main_report.pdf) đã được cập nhật. PDF biên dịch từ LaTeX, gồm 28 trang và phụ lục AI-02 đầy đủ. [AI Critique]([REDACTED_WORKSPACE_PATH]/HW04/ai/AI_Critique.md) là bản nháp AI hỗ trợ, cần bạn review.
- **Evidence:** [manifest]([REDACTED_WORKSPACE_PATH]/HW04/supporting/evidence_manifest.csv) có 135 lượt và các đường dẫn đều tồn tại. Chín report xác nhận **80 PASS, 55 FAIL, 0 SKIP**; FAIL không tự động là defect. So với bản raw, JSON của chín bản copy chỉ thay chuỗi đường dẫn project và 98 attachment giữ nguyên byte. Đã xem contact sheet của 43 ảnh khác nhau; privacy vẫn cần bạn quyết định.
- **Kiểm chứng:** `npx tsc --noEmit` thành công; `npx playwright test --list` liệt kê 135 test entries. Đã biên dịch XeLaTeX và kiểm tra bản render PDF/DOCX; không chạy regression. Chi tiết và giới hạn nằm trong [documentation quality audit]([REDACTED_WORKSPACE_PATH]/HW04/supporting/documentation_quality_audit.md).

Git vẫn ở `master`, HEAD **`114741c9765f95369fe59ffcdf7b300c2c12e327`**, index trống; không stage, commit hay push. Checkpoint đề xuất: `docs: complete HW04 review and evidence documentation`. Các nhóm file đề xuất review để stage sau: `README.md`, `git_log.txt`, `ai/` audit/critique/log, `report/` Markdown/LaTeX/PDF, và `supporting/` coverage, manifest, quality audit. Các bản local chưa che từ phiên trước cần được rà soát riêng trước khi stage.

Việc còn lại: bạn kiểm tra chênh lệch 16 hàng audit; hoàn tất các trường thông tin, ví dụ mẫu và xác nhận/chữ ký cần thiết trong biểu mẫu; review AI Critique, eligibility và privacy; quyết định xử lý thông tin đã có trên GitHub; thực hiện demo, issues, tự đánh giá và đóng gói nộp khi phù hợp. PDF local chứa thông tin cá nhân; report đã đồng bộ trước đó chứa mã số sinh viên. Không có verdict mới cho tài liệu được tự phê duyệt.

- **Affected paths:** README.md, ai/ audit and critique, report/, supporting/ coverage/evidence/quality audit, git_log.txt.
- **Human review:** Group F verdicts student-confirmed; new documentation awaits student review. No duplicate audit artifact was registered under the explicit 23-record constraint.


## HW04-I038

- **Tool/model:** OpenAI Codex (model identifier not independently exposed)
- **Date/time:** 2026-12-07 21:38:02 +0700 Asia/Saigon
- **User prompts (verbatim):**

> push lên master hết

> kéo code mới nhất về

- **AI final response (verbatim):**

Đã fetch `origin/master`: trước khi push, remote không có commit mới hơn local nên không cần merge. Sau đó mình đã push các thay đổi HW04 lên `master` theo yêu cầu trước; không dùng force.

SHA kiểm tra trực tiếp trên GitHub và local HEAD: **`0afa18a2816d4275ffde067c784bc5f8ae552616`**.

Bản trên GitHub gồm tài liệu, audit, manifest và PDF đã cập nhật. Tên, email và đường dẫn máy trong các tệp mới đã được che; bản gốc và nhật ký của lần đồng bộ này vẫn nằm local dưới dạng thay đổi chưa commit. Mã số sinh viên vẫn có trong evidence theo yêu cầu bài. Lịch sử GitHub cũ vẫn chứa thông tin đã công khai trước đó.

- **Affected paths:** Git history, selected HW04 documentation and ai/prompt_log.md.
- **Human review:** Existing verdicts unchanged; routine synchronization creates no audit artifact.


## HW04-I039

- **Tool/model:** OpenAI Codex (model identifier not independently exposed)
- **Date/time:** 2026-12-07 21:47:55 +0700 Asia/Saigon
- **User prompt (privacy redactions marked):**

# HW04 — Chụp và kiểm kê minh chứng còn thiếu

Làm việc trong repo `phuchau26/hw4-kcpm`, thư mục `[REDACTED_STUDENT_ID]_HW04_AI_Automation_000`. Commit gần nhất đã xác minh trên `master` là `0afa18a2816d4275ffde067c784bc5f8ae552616`. Kiểm tra HEAD và `git status` trước khi làm. Giữ nguyên các chỉnh sửa local chưa commit, bản gốc chưa che và toàn bộ verdict Human Review.

## 1. Xác định đúng ảnh còn thiếu

Đọc đề trong `De/`, checklist nộp bài, evidence manifest, báo cáo chính và các nháp issue. Đối chiếu với ảnh hiện có trong `evidence/`, `bugs/` và tệp đính kèm trong HTML report. Dùng lại ảnh thật nếu đúng case, rõ nội dung và đã che thông tin cần thiết.

Ưu tiên minh chứng cho các sai lệch FR03 đã có căn cứ:
- `A-TC-001`: kết quả cho thấy độ dài OTP thực tế và kỳ vọng. Dùng assertion hoặc HTML report để thấy **số chữ số**, che toàn bộ giá trị OTP.
- `A-TC-037`: kết quả cho thấy thiếu `h1` ở hai bước. Ưu tiên assertion hoặc phần kiểm tra DOM giúp người chấm thấy số lượng thực tế.
- `A-TC-035`: bước 2 thiếu trường xác nhận mật khẩu.
- `A-TC-003`: kết quả kiểm tra thuộc tính `type` của trường email.

Chỉ bổ sung ảnh FR09/FR14 nếu checklist hoặc manifest chỉ ra một mục cụ thể còn thiếu. Một ca FAIL chưa đủ căn cứ thì ghi là cần rà soát thêm.

## 2. Chụp ảnh thật và bảo vệ thông tin

Dùng EShop local với dữ liệu thử cô lập. Chụp từ lần quan sát thực tế hoặc từ HTML report thật đã lưu, tùy loại minh chứng cần bổ sung. Mỗi ảnh phải thấy được hành vi hoặc kết quả đang chứng minh. Ghi rõ nguồn ảnh, browser, case ID và thời điểm. Nếu chụp lại từ báo cáo cũ, ghi riêng thời điểm chạy test và thời điểm chụp ảnh.

Che OTP, mật khẩu, token, cookie, email, tên và đường dẫn máy trước khi lưu bản dùng để nộp. Giữ mã số sinh viên ở nơi đề yêu cầu. Giữ ảnh gốc riêng ở local và đặt bản đã che vào thư mục minh chứng theo quy ước hiện có. Kiểm tra từng ảnh ở kích thước đầy đủ sau khi che.

Nếu GitHub Issue đã tồn tại, kiểm tra link và chụp trang issue có nội dung cùng ảnh đính kèm để làm minh chứng nộp. Nếu chưa có issue, chuẩn bị ảnh đã che và ghi trạng thái “chờ đăng issue”. Không mở issue mới trong lần này.

## 3. Cập nhật manifest và bàn giao

Thêm hoặc cập nhật các dòng ảnh trong manifest và liên kết tương ứng trong hồ sơ lỗi. Giữ nguyên số liệu chạy test cũ và verdict đã chốt. Xác minh mọi đường dẫn ảnh đều tồn tại và mở được.

Cuối cùng, trả về bảng gồm: case hoặc issue, ảnh dùng lại hay mới chụp, đường dẫn bản đã che, nguồn minh chứng và mục nào còn thiếu cùng lý do. Liệt kê các tệp đã sửa. Không stage, commit, push, đăng issue hoặc quay video trong lần này.

- **AI final response (verbatim; workspace paths redacted):**

Đã kiểm kê và bổ sung **5 ảnh assertion thật** cho 4 case FR03. Các ảnh được chụp từ HTML report Chromium đã lưu, không chạy lại test; report chạy ngày **05/12/2026**, còn ảnh được chụp ngày **07/12/2026**. Thời điểm UTC chính xác và đường dẫn nguồn được ghi trong [manifest]([REDACTED_WORKSPACE_PATH]/HW04/supporting/evidence_manifest.md).

| Case | Ảnh | Nội dung quan sát | Còn thiếu |
|---|---|---|---|
| A-TC-001 | [Mới chụp]([REDACTED_WORKSPACE_PATH]/HW04/evidence/screenshots/fr03/A-TC-001-chromium-assertion.png) | Độ dài OTP kỳ vọng 6, thực tế 4; không hiện giá trị OTP. | Chờ review và đăng issue. |
| A-TC-003 | [Mới chụp]([REDACTED_WORKSPACE_PATH]/HW04/evidence/screenshots/fr03/A-TC-003-chromium-assertion.png) | Type kỳ vọng `email`, thực tế `text`. | Chờ review và đăng issue. |
| A-TC-035 | [Mới chụp]([REDACTED_WORKSPACE_PATH]/HW04/evidence/screenshots/fr03/A-TC-035-chromium-assertion.png) | Bước 2 có 1 password input thay vì 2. | Chờ review và đăng issue. |
| A-TC-037 | [Bước 1]([REDACTED_WORKSPACE_PATH]/HW04/evidence/screenshots/fr03/A-TC-037-chromium-assertion-step1.png), [bước 2]([REDACTED_WORKSPACE_PATH]/HW04/evidence/screenshots/fr03/A-TC-037-chromium-assertion-step2.png) | Cả hai assertion nhận 0 `h1`, kỳ vọng 1. | Chờ review và đăng issue. |

Đã kiểm tra từng ảnh ở kích thước đầy đủ. Hai ảnh đầu được giới hạn khung chụp để loại email mẫu và mã không cần thiết; bản chụp đầy đủ được giữ riêng trong runtime local. Đây vẫn là kiểm tra privacy sơ bộ, cần bạn review trước khi đăng. GitHub hiện không có issue nào, nên chưa có ảnh trang issue; không bổ sung ảnh FR09/FR14 vì chưa xác định được mục thiếu cụ thể.

Các tệp đã cập nhật: `supporting/evidence_manifest.csv`, `supporting/evidence_manifest.md`, bốn draft lỗi FR03 tương ứng, `.gitignore`, thư mục `evidence/screenshots/fr03/`, và AI Audit/log. Đã xác minh 135 dòng manifest, mọi đường dẫn ảnh tồn tại và mở được. Kết quả test và 23 verdict cũ được giữ nguyên; **ART024 đang PENDING HUMAN REVIEW** cho bộ minh chứng mới. Markdown và DOCX audit khớp 24 ID/verdict; các PDF audit/báo cáo cũ vẫn ghi 23 artifact và cần đồng bộ sau review.

HEAD vẫn là `0afa18a2816d4275ffde067c784bc5f8ae552616`; index trống. Không stage, commit, push, tạo issue hay quay video.

- **Affected paths:** evidence/screenshots/fr03, supporting/evidence_manifest.*, bugs/FR03-*-draft.md, .gitignore, ai/AI_Audit_Report.md, ai/AI-02_AI_Audit_Report_Working.docx, ai/prompt_log.md.
- **Human review:** ART024 PENDING HUMAN REVIEW; previous 23 verdicts unchanged.
