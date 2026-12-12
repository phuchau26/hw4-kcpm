# AI Audit Report — HW04 Automation Testing

> Review copy: 25 existing artifact records; ART025 remains PENDING HUMAN REVIEW. Student declaration, reflection and signatures remain pending.

## 1. Student information

| Field | Value |
|---|---|
| Student | Nguyễn Phúc Hậu |
| Student ID | 23120252 |
| Class / Cohort | CQ2023/31 |
| Assignment ID | HW04-AI |
| Assignment date | Pending student confirmation |
| AI tools used | OpenAI Codex; student to confirm whether other tools were used |

## 2. Mandatory declaration

PENDING STUDENT CONFIRMATION: declare tools, AI-generated artifacts and personal contributions using the HW04 wording. Do not claim a review or artifact that has not happened.

## 3. Audit table

Add one row per AI-generated artifact. Keep the prompt and output verbatim or include a labelled evidence reference. Use `PENDING HUMAN REVIEW` until the student assigns a verdict.

| Artifact ID | Prompt + tool + time | AI output | Verdict | Evidence-based reasoning | Student fix |
|---|---|---|---|---|---|
| ART001 | Codex; 2026-12-03 Asia/Saigon; HW04-I001 | Created the HW04 project structure, reusable LaTeX/report templates, fresh AI log, and scoped skill locations under `HW4/23120252_HW04_AI_Automation_000/` | INCOMPLETE | Student review 2026-12-05 14:49:17 +07:00: AI đã tạo được project scaffolding, LaTeX structure và logging infrastructure. Tuy nhiên, logging skill kế thừa vẫn chứa nội dung không phù hợp từ bài performance testing và cần làm rõ cách sử dụng AI-03 template. | Tôi đã yêu cầu điều chỉnh logging skill cho đúng phạm vi HW04 và sao chép trực tiếp AI-03 template gốc của giảng viên thay vì tự tái tạo cấu trúc. Chỉnh sửa file do AI thực hiện theo yêu cầu của sinh viên. |

## 4. Summary of AI accuracy

| Metric | Count | Percentage |
|---|---:|---:|
| Total artifact records (including pending) | 25 | 100% |
| PENDING HUMAN REVIEW | 1 | 4% |
| VALID | 5 | 20% |
| INVALID | 0 | 0% |
| INCOMPLETE | 19 | 76% |

## 5. Conclusion

PENDING STUDENT REVIEW: the required 80–150-word conclusion has not been personally confirmed.

## Recovery artifact ART002

| Artifact ID | Prompt + tool + time | AI output | Verdict | Reasoning | Student fix |
|---|---|---|---|---|---|
| ART002 | Codex gpt-6.1-terra; HW04-I003; time not available | supporting/context_recovery.md and three source compilations | INCOMPLETE | Student review 2026-12-05 14:49:17 +07:00: AI đã khôi phục ba features và 127 test cases từ HW02. Các mẫu Test Case ID và expected result được đối chiếu có kết quả phù hợp. Tuy nhiên, AI chưa hoàn thành việc đọc toàn bộ đề HW04 trong lượt thực hiện ban đầu. | Tôi đã yêu cầu AI đọc đầy đủ đề HW04, xác minh lại các nguồn HW02 và hoàn thiện requirement analysis trước khi tiếp tục. Chỉ một số mẫu đại diện đã được đối chiếu. |

## Recovery verification ART003

| Artifact ID | Prompt + tool + time | AI output | Verdict | Evidence-based reasoning | Student fix |
|---|---|---|---|---|---|
| ART003 | Codex gpt-6.1-terra; HW04-I004; time not available | supporting/context_recovery.md Phase 1 verification | VALID | Student review 2026-12-05 14:49:17 +07:00: AI đã thực hiện các deliverables thuộc Phase 1, bao gồm kiểm tra nguồn, phân loại sơ bộ test cases và xác định blockers. Các vấn đề về logging skill và template đã được báo cáo đúng phạm vi nhiệm vụ thay vì che giấu. | Không yêu cầu chỉnh sửa trực tiếp artifact này. Các công việc xử lý blocker được thực hiện ở những interactions sau. |

## Disclosure artifact ART004

| Artifact ID | Prompt + tool + time | AI output | Verdict | Evidence-based reasoning | Student fix |
|---|---|---|---|---|---|
| ART004 | Codex gpt-6.1-terra; HW04-I005; time not available | AI-03_AI_Disclosure_Form_Working.docx and template_mapping.md | VALID | Student review 2026-12-06 12:32:29 +0700: The original AI-03 template was copied and populated with evidence-backed information; 53 paragraphs, 2 tables and 1 section were preserved, and only word/document.xml differed in the package comparison. Original task did not visually render the document. The student must complete personal confirmation, date and signature. | No direct student code change recorded; personal confirmation, date and signature remain the student responsibility. |

## Logging infrastructure artifact ART005

| Artifact ID | Prompt + tool + time | AI output | Verdict | Evidence-based reasoning | Student fix |
|---|---|---|---|---|---|
| ART005 | Codex; HW04-I006; time not available | Logging skill, audit reconciliation and updater | INCOMPLETE | Student review 2026-12-05 14:57:12 +07:00: AI đã khôi phục ART001 trong audit, cải thiện AI logging skill, cập nhật updater để tìm đúng Artifact ID, tính cả PENDING HUMAN REVIEW và đồng bộ Markdown/DOCX. Tuy nhiên, tại thời điểm I006, prompt I001 chưa được khôi phục nguyên văn và vẫn chỉ có bản tóm tắt. Vì vậy, hồ sơ tương tác chưa hoàn chỉnh. | Tôi đã yêu cầu AI điều chỉnh logging skill theo đúng phạm vi HW04, khôi phục artifact bị thiếu, đồng bộ audit và bảo toàn lịch sử tương tác. Các chỉnh sửa file được thực hiện bởi AI theo yêu cầu của sinh viên. Nếu không còn nguồn nguyên văn của I001, giữ bản tóm tắt và ghi rõ limitation. Không tái tạo prompt rồi tuyên bố đó là prompt nguyên văn. |

Interaction log: 6 entries (HW04-I001–I006), including pending review. I002 is advice-only and has no artifact audit row. Artifact records: ART001/I001, ART002/I003, ART003/I004, ART004/I005, ART005/I006. Interaction counts and artifact counts have different units.

## SUT exploration artifact ART006

| Artifact ID | Prompt + tool + time | AI output | Verdict | Evidence-based reasoning | Student fix |
|---|---|---|---|---|---|
| ART006 | OpenAI Codex; HW04-I008; 2026-12-04 | supporting/sut_exploration.md | INCOMPLETE | Student review 2026-12-05 14:49:17 +07:00: AI đã thiết lập isolated SUT runtime, xác định nguy cơ reset database và phân biệt source/API observations với UI execution evidence. Tuy nhiên, khảo sát UI/DOM và đánh giá feasibility theo phạm vi nhiệm vụ ban đầu chưa hoàn tất. | Tôi đã yêu cầu tiếp tục khảo sát UI và hoàn thiện feasibility analysis trước khi triển khai automation. |

Current totals: 8 interactions (I001–I008), 6 artifact records (ART001–ART006), all 6 pending human review. I002 and I007 do not have artifact rows.

## Feasibility analysis artifact ART007

| Artifact ID | Prompt + tool + time | AI output | Verdict | Evidence-based reasoning | Student fix |
|---|---|---|---|---|---|
| ART007 | OpenAI Codex GPT-6; HW04-I009; 2026-12-04 18:21 +07:00 | supporting/automation_feasibility.csv, supporting/automation_feasibility.md, supporting/sut_exploration.md | INCOMPLETE | Student review 2026-12-05 14:49:17 +07:00: AI đã lập feasibility matrix cho đủ 127 test cases và giữ được traceability. Tuy nhiên, rationale, fixture requirements và khả năng thực thi của từng case vẫn còn chung chung, chưa được kiểm chứng đầy đủ qua UI runtime. | Tôi đã yêu cầu tiếp tục xác minh locators, fixtures, test oracles và khả năng thực thi trong các phase thiết kế và triển khai automation sau đó. |

Current totals after I009: 9 interactions, 7 artifact records (ART001–ART007), 7 pending human review. I002 and I007 have no artifact row.

## Playwright setup and design artifact ART008

| Artifact ID | Prompt + tool + time | AI output | Verdict | Evidence-based reasoning | Student fix |
|---|---|---|---|---|---|
| ART008 | OpenAI Codex GPT-6; HW04-I010; 2026-12-04 18:28 +07:00 | Playwright config, probes, provisional JSON datasets and supporting/automation_design.md | INCOMPLETE | Student review 2026-12-05 14:57:12 +07:00: AI đã thiết lập Playwright, kiểm tra ba browser, thực hiện runtime probes, kiểm tra TypeScript và xây dựng automation design ban đầu. Tuy nhiên, tại thời điểm thực hiện Phase 3, UI flows và locators chưa được xác minh đầy đủ; thiết kế test data, fixtures, assertions theo từng case và reporting infrastructure vẫn chưa hoàn chỉnh theo phạm vi nhiệm vụ. | Tôi đã yêu cầu tiếp tục xác minh UI behavior, hoàn thiện fixtures, external JSON datasets, assertions và cross-browser reporting trong các implementation phases tiếp theo. Các refinement thực tế được thực hiện bởi AI theo các yêu cầu của sinh viên. Không tuyên bố sinh viên trực tiếp sửa code nếu không có bằng chứng. |

Current totals after I010: 10 interactions, 8 artifacts, all 8 pending human review; I002 and I007 have no artifact row.

## FR14 pilot and reporting artifact ART009

| Artifact ID | Prompt + tool + time | AI output | Verdict | Evidence-based reasoning | Student fix |
|---|---|---|---|---|---|
| ART009 | OpenAI Codex GPT-6; HW04-I011; 2026-12-04 18:36 +07:00 | FR14 pilot, JSON data, reporting runner, probes and FR14_pilot_review.md | INCOMPLETE | Student review 2026-12-05 15:09:55 +07:00: AI đã triển khai ba FR14 pilot cases, external dataset và reporting runner. Tuy nhiên, hard assertion trong C-TC-009 làm test dừng trước khi thu thập đầy đủ evidence; cleanup theo tên rỗng có nguy cơ tác động nhầm dữ liệu. Reporting và automation design vẫn còn limitations trong phạm vi nhiệm vụ ban đầu. | Tôi đã yêu cầu review pilot, cải thiện assertions, xác minh expected results và thiết kế cleanup an toàn hơn trong I012. |

Current totals after I011: 11 interactions, 9 artifacts, all 9 pending human review; I002 and I007 have no artifact row.

## FR14 pilot refinement artifact ART010

| Artifact ID | Prompt + tool + time | AI output | Verdict | Evidence-based reasoning | Student fix |
|---|---|---|---|---|---|
| ART010 | OpenAI Codex GPT-6; HW04-I012; 2026-12-04 18:41 +07:00 | Refined FR14 pilot and FR14_pilot_review.md | INCOMPLETE | Student review 2026-12-05 15:09:55 +07:00: AI đã sử dụng soft assertions, phân biệt requirement SRS với expected results HW02 và cải thiện cleanup theo ID. Tuy nhiên, error locator vẫn dựa trên từ khóa chưa đủ tin cậy, UI synchronization trên Firefox còn vấn đề và chưa xử lý đầy đủ tình huống mất response. | Tôi đã yêu cầu tiếp tục kiểm tra locator, đồng bộ UI và cleanup safety trong I013. |

Current totals after I012: 12 interactions, 10 artifacts, all 10 pending human review; I002 and I007 have no artifact row.

## FR14 checkpoint refinement artifact ART011

| Artifact ID | Prompt + tool + time | AI output | Verdict | Evidence-based reasoning | Student fix |
|---|---|---|---|---|---|
| ART011 | OpenAI Codex GPT-6; HW04-I013; 2026-12-04 18:49 +07:00 | Refined FR14 pilot, review and defect draft | INCOMPLETE | Student review 2026-12-05 15:09:55 +07:00: AI đã cải thiện semantic error locator, chờ UI render sau reload, chạy regression trên ba browsers và tránh xóa dữ liệu khi không xác định được ID đáng tin cậy. Tuy nhiên, phạm vi error locator chưa được kiểm chứng đầy đủ và tình huống mất response chưa được kiểm thử bằng fault injection. | Ghi nhận các limitations còn tồn tại. Giữ nguyên nguyên tắc không đoán ID hoặc xóa dữ liệu thiếu căn cứ. Không tuyên bố đã xác minh fault injection nếu chưa thực hiện. |

Current totals after I013: 13 interactions, 11 artifacts, all 11 pending human review; I002 and I007 have no artifact row.

## FR14 batch 2 artifact ART012

| Artifact ID | Prompt + tool + time | AI output | Verdict | Evidence-based reasoning | Student fix |
|---|---|---|---|---|---|
| ART012 | OpenAI Codex GPT-6; HW04-I014; 2026-12-04 19:02 +07:00 | FR14 four new tests, data, review and heading draft | INCOMPLETE | Student review 2026-12-05 15:09:55 +07:00: AI đã thực hiện Git Checkpoint 1 và mở rộng FR14 automation coverage. Tuy nhiên, việc nối UUID vào input C-TC-014 làm thay đổi dữ liệu gốc của HW02; heading assertion của C-TC-044 sử dụng heuristic chưa đủ căn cứ. | Tôi đã yêu cầu kiểm tra lại test oracle, dữ liệu HW02 gốc và heading semantics. C-TC-014 được sửa để sử dụng đúng input gốc trong interaction sau. |

Current totals after I014: 14 interactions, 12 artifacts, all 12 pending human review; I002 and I007 have no artifact row.

## FR14 batch 2 review artifact ART013

| Artifact ID | Prompt + tool + time | AI output | Verdict | Evidence-based reasoning | Student fix |
|---|---|---|---|---|---|
| ART013 | OpenAI Codex GPT-6; HW04-I015; 2026-12-04 19:11 +07:00 | FR14_pilot_review.md and FR14-heading-draft.md | VALID | Student review 2026-12-05 15:09:55 +07:00: AI đã hoàn thành nhiệm vụ review Batch 2, xác định khác biệt giữa h1/h2, giới hạn SQLite snapshot, thay đổi input UUID và nguy cơ lộ thông tin xác thực trong reports. Các limitations và potential discrepancies được báo cáo rõ, không bị che giấu hoặc chuyển thành confirmed defects thiếu căn cứ. | Không yêu cầu sửa trực tiếp artifact phân tích này. Những vấn đề được phát hiện đã được xử lý trong các interactions tiếp theo. |

Current totals after I015: 15 interactions, 13 artifacts, all 13 pending human review; I002 and I007 have no artifact row.

## FR14 complete-suite artifact ART014

| Artifact ID | Prompt + tool + time | AI output | Verdict | Evidence-based reasoning | Student fix |
|---|---|---|---|---|---|
| ART014 | OpenAI Codex GPT-6; HW04-I016; 2026-12-04 19:27 +07:00 | FR14 suite, data, runner, review and defect draft updates | INCOMPLETE | Student review 2026-12-05 15:09:55 +07:00: AI đã mở rộng FR14 suite thành 13 scripts và thực thi trên ba browsers. Tuy nhiên, technical eligibility chưa đạt mục tiêu, một số assertions còn giới hạn và raw evidence vẫn có nguy cơ lộ thông tin xác thực. | Tôi đã yêu cầu phân loại eligibility, thiết lập public reporting profile, xử lý privacy và kiểm chứng lại execution evidence. |

Current totals after I016: 16 interactions, 14 artifacts, all 14 pending human review; I002 and I007 have no artifact row.

## FR14 eligibility and reporting profiles artifact ART015

| Artifact ID | Prompt + tool + time | AI output | Verdict | Evidence-based reasoning | Student fix |
|---|---|---|---|---|---|
| ART015 | OpenAI Codex GPT-6; HW04-I017; 2026-12-04 19:47 +07:00 | FR14 eligibility matrix, reporting profiles, script refinement and privacy review | INCOMPLETE | Student review 2026-12-05 15:09:55 +07:00: AI đã cải thiện FR14 eligibility assessment, thiết lập local/public reporting profiles và khôi phục input gốc của C-TC-014. Tuy nhiên, public HTML report ban đầu vẫn chứa credential information. AI đã sửa cách nhập dữ liệu xác thực và chạy lại, nhưng privacy scan chỉ có phạm vi giới hạn. Tại thời điểm này suite cũng chưa đạt mục tiêu 12 eligible candidates. | Tôi đã yêu cầu tiếp tục giải quyết coverage gaps, kiểm tra screenshots, embedded report data và chuẩn bị evidence phù hợp để công khai. Không tuyên bố privacy được bảo đảm tuyệt đối bằng automated scan. |

Current totals after I017: 17 interactions, 15 artifacts, all 15 pending human review; I002 and I007 have no artifact row.

## FR14 closure artifact ART016

| Artifact ID | Prompt + tool + time | AI output | Verdict | Evidence-based reasoning | Student fix |
|---|---|---|---|---|---|
| ART016 | OpenAI Codex GPT-6; HW04-I018; 2026-12-05 | Three new HW04 cases, tab refinement, FR14 closure matrix and defect draft | VALID | Student review 2026-12-05 15:09:55 +07:00: AI đã triển khai 16 FR14 scripts, xác định 12 technically eligible candidates theo tiêu chí nội bộ, chạy full suite trên Chromium, Firefox và WebKit, tạo ba HTML reports thực tế và ghi nhận các limitations. Các supplementary cases, NEW HW04 cases và privacy limitations được phân biệt rõ. Output không tự gán Human Review approval. | Không yêu cầu chỉnh sửa trực tiếp artifact này trong phạm vi nhiệm vụ ban đầu. Verdict VALID không đồng nghĩa với việc tự động xác nhận mọi technical eligibility hoặc phê duyệt privacy của reports. |

Current totals after I018: 18 interactions, 16 artifacts, all 16 pending human review; I002 and I007 have no artifact row.

## FR09 Batch 1 artifact ART017

| Artifact ID | Prompt + tool + time | AI output | Verdict | Evidence-based reasoning | Student fix |
|---|---|---|---|---|---|
| ART017 | OpenAI Codex GPT-6; HW04-I019; 2026-12-05 +07:00 | FR09 six-case data-driven UI tests, reporting extension, review and two defect drafts | INCOMPLETE | Student review 2026-12-05 15:14:56 +07:00: AI đã triển khai sáu FR09 Batch 1 automation cases, external JSON dataset, isolated product fixtures và thực thi trên Chromium, Firefox, WebKit. Các test phát hiện discrepancy trong percentage discount calculation và minimum order boundary. Tuy nhiên, implementation ban đầu sử dụng hai lần click Add to Cart vô điều kiện, có nguy cơ ảnh hưởng cart quantity hoặc test preconditions. Một số negative assertions chưa phân biệt được nguyên nhân từ chối coupon. Embedded HTML report data còn chứa local machine paths và screenshot privacy chưa được kiểm tra đầy đủ trên cả ba browsers. Các thiếu sót này thuộc phạm vi Batch 1, không phải do artifact chưa triển khai Final Batch. | Tôi đã yêu cầu AI trong I020: - Kiểm tra add-to-cart workaround. - Xác minh product identity, cart quantity và actual subtotal. - Tránh click hai lần vô điều kiện. - Review negative assertions dựa trên original requirements. - Kiểm tra fixture cleanup. - Xử lý local path leakage trong HTML reports. - Kiểm tra screenshot evidence trước khi công khai. Các code refinements được thực hiện bởi AI theo yêu cầu của sinh viên. Không tuyên bố workaround đã loại bỏ mọi timing risks. |

Current totals after I019: 19 interactions, 17 artifacts, all 17 pending human review; I002 and I007 have no artifact row.

## FR09 complete-suite artifact ART018

| Artifact ID | Prompt + tool + time | AI output | Verdict | Evidence-based reasoning | Student fix |
|---|---|---|---|---|---|
| ART018 | OpenAI Codex GPT-6; HW04-I020; 2026-12-05 +07:00 | Twelve-case FR09 suite, fixture cleanup, report redaction, eligibility review and updated defect drafts | INCOMPLETE | Student review 2026-12-05 15:14:56 +07:00: AI đã hoàn thiện FR09 thành 12 automation scripts, bổ sung coupon usage fixtures, chạy full suite trên ba browsers và triển khai report redaction utility. Test results và defect evidence được giữ theo SRS/HW02, không thay đổi expected results để tăng PASS rate. Tuy nhiên, B-TC-015 chỉ có oracle đầy đủ đối với coupon acceptance tại subtotal 300.001 VND, chưa xác minh toàn bộ monetary expected result do rounding rule chưa được quy định. Vì vậy, tại thời điểm tạo ART018, việc báo cáo 12 eligible candidates chưa chứng minh đủ 12 cases có full oracle. Report privacy scan cũng chỉ có phạm vi giới hạn và không thể thay thế Human Review trước khi công khai. | Tôi đã yêu cầu AI: - Đối chiếu lại objective của B-TC-015 với HW02 và SRS. - Không tự đặt monetary rounding policy. - Giữ B-TC-015 dưới dạng partial-oracle case nếu cần. - Bổ sung một reserve case có requirement và objective độc lập. - Kiểm tra lại cross-browser evidence. Trong interaction sau, AI bổ sung B-TC-036 và chạy lại FR09 suite gồm 13 scripts. Không coi execution FAIL của B-TC-036 là lý do tự động loại test case. Không tuyên bố tất cả reports đã được privacy-approved. |

Current totals after I020: 20 interactions, 18 artifacts, all 18 pending human review; I002 and I007 have no artifact row.

## FR03 Batch 1 artifact ART019

| Artifact ID | Prompt + tool + time | AI output | Verdict | Evidence-based reasoning | Student fix |
|---|---|---|---|---|---|
| ART019 | OpenAI Codex GPT-6; HW04-I021; 2026-12-05 +07:00 | FR03 data-driven UI tests, isolated account fixtures, browser reports, review and defect drafts | INCOMPLETE | Student review 2026-12-05 15:19:43 +07:00: AI đã triển khai bảy FR03 Batch 1 automation cases, external JSON dataset, isolated account fixtures và thực thi trên Chromium, Firefox, WebKit. AI giữ nguyên expected results theo SRS/HW02, không sử dụng expected failure hoặc thay đổi assertions chỉ để tăng PASS rate. Tuy nhiên, error locator và step-indicator locator còn giới hạn về phạm vi xác minh. Việc tắt toàn bộ screenshot, trace và video giúp giảm nguy cơ lộ authentication data nhưng chưa tạo được screenshot evidence cần thiết cho defect reports. Các thiếu sót này thuộc phạm vi Batch 1, không phải vì artifact chưa triển khai Final Batch. | Tôi đã yêu cầu AI trong I022: - Xác minh nguyên nhân của 21 failed executions. - Phân biệt SUT defect, automation defect, fixture issue và unresolved oracle. - Kiểm tra lại OTP generation requirement. - Đánh giá ảnh hưởng của missing Confirm Password. - Cải thiện assertions và locator coverage. - Bổ sung controlled screenshots có masking cho password và OTP. - Xác minh account fixture cleanup. Các code refinements được thực hiện bởi AI theo yêu cầu của sinh viên. Không tuyên bố cả 21 failures đều là confirmed SUT defects nếu evidence chưa đủ. |

Current totals after I021: 21 interactions, 19 artifacts, all 19 pending human review; I002 and I007 have no artifact row.

## FR03 extension artifact ART020

| Artifact ID | Prompt + tool + time | AI output | Verdict | Evidence-based reasoning | Student fix |
|---|---|---|---|---|---|
| ART020 | OpenAI Codex GPT-6; HW04-I022; 2026-12-05 +07:00 | FR03 failure reassessment, extra UI tests, masked screenshot evidence and cross-feature readiness | INCOMPLETE | Student review 2026-12-05 15:19:43 +07:00: AI đã mở rộng FR03 suite thành 13 scripts tại thời điểm I022, cải thiện keyboard focus handling, bổ sung controlled screenshots và thực hiện full-suite execution trên ba browsers. AI đã phân biệt OTP generation với OTP fixture, ghi nhận missing confirmation và các limitations liên quan đến password policy. Tuy nhiên, tại thời điểm tạo ART020, chỉ có chín technically eligible candidates theo tiêu chí nội bộ, chưa đạt mục tiêu 12 cases của prompt. Các trường hợp A-TC-001, A-TC-037, A-TC-038 và A-HW04-004 vẫn có oracle hoặc precondition limitations. Password policy rejection chưa đủ căn cứ chứng minh đúng từng validation rule vì có confounding factors. AI báo cáo trạng thái PARTIAL thay vì nâng eligibility thiếu căn cứ. | Tôi đã yêu cầu AI trong các interactions tiếp theo: - Đối chiếu lại password policy với SRS. - Phân biệt missing Confirm Password với independent password policy objectives. - Thực hiện controlled diagnostics bằng test accounts riêng. - So sánh OTP được cấp qua UI với OTP database fixture. - Xác minh WebKit keyboard behavior. - Giữ supplementary classification nếu evidence chưa đủ. - Ghi nhận rõ các cases không thể automate đầy đủ. AI đã bổ sung các password policy cases và diagnostic probes sau đó. Các thử nghiệm về sau vẫn chưa chứng minh đủ căn cứ nâng FR03 lên 12 fully eligible cases. Không tự tạo successful conformance evidence từ diagnostic control inputs. Không coi WebKit keyboard discrepancy là confirmed SUT defect khi chưa đủ evidence. Không tuyên bố masking bảo đảm tuyệt đối privacy. |

Current totals after I022: 22 interactions, 20 artifacts, all 20 pending human review; I002 and I007 have no artifact row.

## Coverage-gap attempt and checkpoint 7 artifact ART021

| Artifact ID | Prompt + tool + time | AI output | Verdict | Evidence-based reasoning | Student fix |
|---|---|---|---|---|---|
| ART021 | OpenAI Codex GPT-6; HW04-I023; 2026-12-05 13:38 +07:00 | FR03 three password-class tests and revised negative case; FR09 B-TC-036 reserve; final coverage matrix, review updates, defect drafts and redacted report candidates; local checkpoint 7 | INCOMPLETE | Student review 2026-12-06 12:32:29 +0700: Coverage analysis recorded 45 implemented scripts, 33 technically eligible AI candidates, one additional partial-oracle case and 11 supplementary cases. FR03 had only 9 eligible candidates, so 12 eligible cases per feature were not established. Scripts are not equivalent to fully eligible cases. | Subsequent refinement is recorded in later interactions; student instruction and review remain separate from AI implementation. |

Current totals after I023: 23 interactions, 21 artifacts, all 21 pending human review; I002 and I007 have no artifact row.

## ART022 — Official requirements and checkpoint 8 review

| Artifact ID | Prompt + tool + time | AI output | Verdict | Reasoning | Student fix |
|---|---|---|---|---|---|
| ART022 | OpenAI Codex GPT-6.1; HW04-I024; 2026-12-05 Asia/Saigon; exact time not recorded | Official requirements note and partial FR03 review in supporting/final_automation_coverage.md; checkpoint 8 | INCOMPLETE | Student review 2026-12-06 12:32:29 +0700: At I024 controlled experiments, WebKit verification, final technical audit and submission checklist were incomplete; later I025 work is subsequent refinement and is not attributed retroactively to I024. | Subsequent I025 diagnostics and audit were performed by AI following the student request. |

## ART023 — Controlled FR03 and final technical audit

| Artifact ID | Prompt + tool + time | AI output | Verdict | Reasoning | Student fix |
|---|---|---|---|---|---|
| ART023 | OpenAI Codex GPT-6.1; HW04-I025; 2026-12-05 14:02 +07:00 | Chromium password-policy and WebKit focus probes; coverage update, final technical audit, human review guide | INCOMPLETE | Student review 2026-12-06 12:32:29 +0700: Controlled password-policy diagnostics had confounding variables. WebKit keyboard/focus behavior was investigated but not fully verified under alternative browser or platform configurations. AI disclosed the limitations and did not claim unsupported defects. | No additional student code change is claimed; further independent configuration checks remain open. |

Totals: 25 interactions, 23 artifacts, 23 pending human review; I002 and I007 have no artifact row.


## Evidence inventory and FR03 assertion captures — ART024

| Artifact ID | Prompt + tool + time | AI output | Verdict | Evidence-based reasoning | Student fix |
|---|---|---|---|---|---|
| ART024 | OpenAI Codex; HW04-I039; 2026-12-07 21:46:52 +0700 | Five FR03 assertion screenshots from existing Chromium report; updated evidence manifest and four defect drafts | VALID | Student review 2026-12-11 09:20:00 +0700: The five assertion screenshots were successfully captured from actual historical Chromium HTML reports. Each image is traceable to its source execution, and the expected/actual observations are consistent with the corresponding assertions. The distinction between test execution date (05/12/2026) and screenshot capture date (07/12/2026) is properly documented. The limitations of each screenshot are explicitly disclosed. The evidence does not overclaim randomness, password mismatch behavior, or other unverified requirements. | Student Review: Accept ART024 as VALID. Preserve all documented limitations. Do not interpret this verdict as approval of the underlying test eligibility, confirmed defects, or final privacy clearance. |


## Privacy history and exposure audit — ART025

| Artifact ID | Prompt + tool + time | AI output | Verdict | Evidence-based reasoning | Student fix |
|---|---|---|---|---|---|
| ART025 | OpenAI Codex; HW04-I043; 2026-12-11 09:36:37 +0700 | supporting/final_privacy_audit.md: Git history, local/public exposure, backup and remediation assessment | PENDING HUMAN REVIEW | Awaiting student review of findings, scan limits, credential response and privacy decisions; no approval or remediation inferred. | None recorded yet |
