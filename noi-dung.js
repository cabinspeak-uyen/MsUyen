/* =====================================================================
   NỘI DUNG WEBSITE MS UYÊN — sửa ở file này là web tự cập nhật
   ---------------------------------------------------------------------
   Cách sửa trên GitHub: mở file noi-dung.js → bấm biểu tượng cây bút ✏️
   → sửa chữ trong dấu nháy "..." → bấm "Commit changes".
   Lưu ý: giữ nguyên dấu phẩy , và dấu ngoặc { } [ ] như mẫu.
   ===================================================================== */

/* ---------- LIÊN HỆ ---------- */
const LIEN_HE = {
  zalo: "0344755430",                 // số Zalo, viết liền không cách
  zaloHienThi: "0344 755 430",        // số hiển thị trên web
  tiktok: "https://www.tiktok.com/@tienganhhk_msuyen"                          // dán link kênh TikTok vào đây, ví dụ "https://www.tiktok.com/@ten-kenh"
};

/* ---------- KHÓA HỌC ----------
   nhom: "hang-khong" | "chung-chi" | "giao-tiep"
   noiBat: true  → gắn nhãn "Khóa chính"
   dongHanh: true → hiện quyền lợi "Đồng hành đến ngày trúng tuyển"
   khaiGiang: lịch khai giảng (để "" nếu chưa có) */
const KHOA_HOC = [
  { nhom:"hang-khong", ten:"Luyện phỏng vấn Tiếp viên hàng không", dongHanh:true,
    moTa:"Tư duy trả lời phỏng vấn cho các hãng trong nước và quốc tế — từ giới thiệu bản thân đến câu hỏi tình huống ở vòng final.",
    y:["Bộ câu hỏi và câu trả lời mẫu theo từng hãng","Luyện phản xạ nói tự nhiên, phát âm chuẩn","Câu hỏi tình huống: khách nổi giận, tranh ghế, chậm chuyến"],
    hinhThuc:"Online & Offline · 1-1 hoặc nhóm", khaiGiang:"" },
  { nhom:"hang-khong", ten:"Luyện phỏng vấn Nhân viên mặt đất", dongHanh:true,
    moTa:"Học từ người từng làm mặt đất: tiếng Anh tại quầy check-in, đón khách đến, nối chuyến và cách trả lời nhà tuyển dụng.",
    y:["Phản xạ giao tiếp tại quầy check-in","Tình huống thực tế ở sân bay","Luyện phỏng vấn theo format tuyển dụng"],
    hinhThuc:"Online & Offline · 1-1 hoặc nhóm", khaiGiang:"" },
  { nhom:"chung-chi", ten:"IELTS tinh gọn tự nhiên", noiBat:true,
    moTa:"Lộ trình cho người mới bắt đầu hướng tới 7.0 — Speaking, Writing Task 1 & 2, Reading. Có test trình độ và tư vấn lộ trình 1-1 trước khi học.",
    y:["Giáo trình riêng cho từng kỹ năng","Học viên ở tỉnh xa học online","Phù hợp học sinh cấp 3 (2k9, 2k10)"],
    hinhThuc:"Online & Offline · 1-1 hoặc nhóm", khaiGiang:"" },
  { nhom:"chung-chi", ten:"TOEIC",
    moTa:"Kỹ thuật làm bài Reading Part 7: dò đáp án, tìm từ đồng nghĩa, chèn câu — giải thích từng câu dễ hiểu.",
    y:["Mẹo làm bài theo từng dạng câu hỏi","Từ vựng theo chủ đề công sở, du lịch"],
    hinhThuc:"Online & Offline · 1-1 hoặc nhóm", khaiGiang:"" },
  { nhom:"chung-chi", ten:"APTIS B2",
    moTa:"Lộ trình 4 kỹ năng có đề cương rõ ràng và giáo trình riêng cho học viên.",
    y:["Lộ trình 5 tháng, đủ 4 kỹ năng","Giáo trình bám sát format đề"],
    hinhThuc:"Online & Offline · 1-1 hoặc nhóm", khaiGiang:"" },
  { nhom:"chung-chi", ten:"VSTEP",
    moTa:"Ôn thi VSTEP đủ 4 kỹ năng theo đúng format đề — phù hợp sinh viên và người đi làm cần chuẩn đầu ra tiếng Anh.",
    y:["Tài liệu tinh gọn, bám sát format đề","Lớp nhóm nhỏ buổi tối"],
    hinhThuc:"Online & Offline · 1-1 hoặc nhóm", khaiGiang:"" },
  { nhom:"chung-chi", ten:"PTE",
    moTa:"Ôn luyện theo format máy chấm, tập trung kỹ thuật cho từng dạng bài.",
    y:["Chiến lược theo từng dạng bài"],
    hinhThuc:"Online & Offline · 1-1 hoặc nhóm", khaiGiang:"" },
  { nhom:"giao-tiep", ten:"Phản xạ tiếng Anh giao tiếp cuộc sống",
    moTa:"Cụm động từ theo chủ đề và luyện dịch phản xạ Việt → Anh, để nói ra câu ngay mà không cần dịch trong đầu.",
    y:["Bài học phrasal verb theo chủ đề","Luyện dịch phản xạ theo tình huống"],
    hinhThuc:"Online & Offline · 1-1 hoặc nhóm", khaiGiang:"" }
];

/* Quyền lợi chỉ dành cho khóa luyện phỏng vấn */
const DONG_HANH = {
  tieuDe:"Học một lần – Đồng hành đến ngày trúng tuyển",
  moTa:"Khóa học không dừng ở buổi cuối. Mỗi khi có hãng mới về tuyển, học viên cũ vẫn được:",
  y:["Cập nhật thông tin tuyển dụng sớm","Hướng dẫn hồ sơ và chiến lược cho từng hãng","Luyện lại phỏng vấn theo format riêng của hãng đó"],
  ghiChu:"Ms Uyên từng làm mặt đất và đã đậu 2 hãng quốc tế, nên thông tin luôn sát với thực tế tuyển dụng."
};

/* ---------- CLIP ----------
   Thêm clip mới: tải file .mp4 vào thư mục videos/, ảnh bìa .jpg vào posters/
   rồi chép thêm 1 dòng như mẫu bên dưới.
   chuDe: "tiep-vien" | "tuyen-dung" | "hang-khong" | "hau-truong" | "giao-tiep" | "ielts" | "toeic"
   khung: "doc" (dọc 9:16) | "vuong" (1:1) | "ngang" (16:9) */
const CLIP = [
  { file:"tuyen-dung-eva-air-2027",       chuDe:"tuyen-dung", khung:"doc",   ten:"EVA Air tuyển tiếp viên Việt", phu:"Lịch phỏng vấn Hà Nội 26/01 · TP.HCM 27/01/2027" },
  { file:"tv-5-luu-y-hang-dai-loan",      chuDe:"tiep-vien", khung:"doc",   ten:"5 lưu ý khi thi hãng Đài Loan", phu:"EVA Air · China Airlines · Starlux" },
  { file:"tv-eva-p4-mistake-you-made",    chuDe:"tiep-vien", khung:"ngang", ten:"EVA Air · Tell me about a mistake you made", phu:"Câu trả lời ăn điểm vs lỗi của người khác" },
  { file:"tv-cau4-biggest-weakness",      chuDe:"tiep-vien", khung:"doc",   ten:"Câu hỏi #4 · What is your biggest weakness?", phu:"Luyện phản xạ 3 giây, sửa lỗi từng câu" },
  { file:"tv-cau-hoi-kho-diem-yeu",       chuDe:"tiep-vien", khung:"doc",   ten:"Câu hỏi khó: Điểm yếu?", phu:"3 bước: thừa nhận, kể, chứng minh" },
  { file:"tv-trung-dong-tell-me-60s",     chuDe:"tiep-vien", khung:"doc",   ten:"Hãng Trung Đông · Tell me about yourself", phu:"Khung trả lời 60 giây" },
  { file:"tv-tell-me-about-yourself-story", chuDe:"tiep-vien", khung:"doc", ten:"Tell me about yourself – kể chuyện", phu:"Từ ước mơ bay đến sẵn sàng cho nghề" },
  { file:"hk-bai3-20-cau-do-an-do-uong",  chuDe:"hang-khong", khung:"doc",  ten:"Bài 3 · 20 câu tiếng Anh hàng không", phu:"Phục vụ đồ ăn, đồ uống – nghe và nhắc lại" },
  { file:"toeic-ets2026-test7-part5",     chuDe:"toeic",     khung:"ngang", ten:"TOEIC ETS 2026 · Reading Test 7", phu:"Giải chi tiết Part 5 – ngữ pháp, từ vựng" },
  { file:"tv-bai1-tell-me-about-yourself", chuDe:"tiep-vien", khung:"vuong", ten:"Bài 1 · Tell me about yourself", phu:"Giới thiệu bản thân" },
  { file:"tv-bai2-why-cabin-crew",         chuDe:"tiep-vien", khung:"vuong", ten:"Bài 2 · Why cabin crew?", phu:"Vì sao muốn làm tiếp viên?" },
  { file:"tv-bai3-angry-passenger",        chuDe:"tiep-vien", khung:"vuong", ten:"Bài 3 · An angry passenger", phu:"Xử lý khách nổi giận" },
  { file:"tv-bai4-good-customer-service",  chuDe:"tiep-vien", khung:"vuong", ten:"Bài 4 · Good customer service", phu:"Thế nào là dịch vụ tốt?" },
  { file:"tv-bai5-why-hire-you",           chuDe:"tiep-vien", khung:"vuong", ten:"Bài 5 · Why should we hire you?", phu:"Vì sao chúng tôi nên chọn bạn?" },
  { file:"tv-eva-air-interview",           chuDe:"tiep-vien", khung:"doc",   ten:"Phỏng vấn EVA Air", phu:"Câu hỏi & câu trả lời mẫu" },
  { file:"tv-tra-loi-hay-van-rot",         chuDe:"tiep-vien", khung:"doc",   ten:"Trả lời hay vẫn rớt?", phu:"Câu hỏi “trùm cuối” của giám khảo" },
  { file:"tv-tinh-huong-tranh-ghe",        chuDe:"tiep-vien", khung:"ngang", ten:"Two passengers arguing over a seat", phu:"Câu hỏi tình huống vòng final" },
  { file:"hau-truong-qatar-p6",            chuDe:"hau-truong",khung:"doc",   ten:"Hậu trường Qatar Airways · P6", phu:"Tàu bay gặp sự cố — từ vựng ngành" },
  { file:"giao-tiep-bai3-check-in",        chuDe:"giao-tiep", khung:"vuong", ten:"Bài 3 · Hotel check-in", phu:"Nhận phòng khách sạn tự nhiên" },
  { file:"ielts-task1-map",                chuDe:"ielts",     khung:"doc",   ten:"IELTS Writing Task 1 · Map", phu:"Bài Map chỉ cần 3 bước" },
  { file:"toeic-p7-cau153-154",            chuDe:"toeic",     khung:"ngang", ten:"TOEIC Part 7 · Câu 153–154", phu:"E-mail đổi chuyến bay" },
  { file:"toeic-p7-cau158-160",            chuDe:"toeic",     khung:"ngang", ten:"TOEIC Part 7 · Câu 158–160", phu:"E-mail nội bộ: mục đích & chèn câu" }
];

/* ---------- CÂU CHUYỆN NGHỀ ----------
   Khi có bài: điền noiDung (mỗi đoạn là 1 chuỗi trong []), đổi sapDang thành false */
const CAU_CHUYEN = [
  { ten:"Một ngày làm nhân viên check-in", the:"Nghề mặt đất", sapDang:true, noiDung:[] },
  { ten:"Hành trình đi thi tiếp viên của Ms Uyên", the:"Thi tiếp viên", sapDang:true, noiDung:[] },
  { ten:"Tình huống khó với hành khách và cách mình xử lý", the:"Tình huống thật", sapDang:true, noiDung:[] }
];

/* ---------- GÓC HỌC THỬ ---------- */
const HOC_THU = [
  { link:"hoc-thu/little-stem/index.html", hinh:"littlestem", ten:"Little STEM English cho bé 3–5 tuổi", phu:"10 chủ đề cho bé: chạm tranh để nghe, tập nói nhận sao, tìm hình, lật thẻ, tô màu và thí nghiệm nhỏ cùng bố mẹ." },
  { link:"hoc-thu/giao-tiep-co-ban/index.html", hinh:"giaotiep", ten:"Giao tiếp tiếng Anh cơ bản A1–A2", phu:"12 chủ đề đời sống: ở nhà, trường mầm non, đi chợ, vui chơi, nói với con. Nghe mẫu, ghi âm chấm điểm từng từ, đóng vai hội thoại và thi nói." },
  { link:"hoc-thu/tu-vung-nam-moi/index.html", hinh:"nammoi", ten:"Từ vựng giao tiếp: New Year Plans", phu:"15 cụm từ về công việc, sức khỏe và bình an: thẻ từ có phát âm, trắc nghiệm, gõ từ, luyện dịch và 15 câu hỏi phản xạ." },
  { link:"hoc-thu/writing-task1/index.html", hinh:"writing", ten:"Viết IELTS Writing Task 1 từng bước", phu:"Tự viết một bài hoàn chỉnh qua 7 bước, từ phân tích đề đến thân bài. Có gợi ý, kiểm tra cụm từ, đếm từ và bài mẫu." },
  { link:"hoc-thu/tu-vung-toeic/index.html", hinh:"toeic", ten:"Từ vựng TOEIC – 20 đề luyện", phu:"3.200 từ Listening & Reading theo 20 đề luyện, kèm nghĩa tiếng Việt: tìm từ, che nghĩa tự kiểm tra, thẻ lật flashcard và nghe phát âm." },
  { link:"hoc-thu/aptis-speaking/index.html", hinh:"aptis", ten:"Từ vựng APTIS Speaking B2", phu:"110 thẻ lật từ vựng theo từng phần thi APTIS Speaking (Part 1–4), có nghe phát âm, chế độ danh sách và kiểm tra nhanh." },
  { link:"hoc-thu/speaking-part3/index.html", ten:"Part 3 Quest – Luyện IELTS Speaking Part 3", hinh:"speaking", phu:"Trò chơi luyện nói Part 3 theo khung A.R.E.A: 4 chủ đề × 4 dạng câu hỏi, bấm giờ 30–45 giây, tự chấm checklist và có bài mẫu." },
  { link:"hoc-thu/kitty-hawk/index.html", hinh:"kitty", ten:"Kitty Hawk 1903", phu:"Trò chơi đọc hiểu song ngữ về lịch sử ngành bay — luyện IELTS Reading, có giọng đọc Anh – Việt." }
];

/* ---------- ẢNH LỚP HỌC ----------
   Thêm ảnh mới: tải file .jpg vào thư mục lop-hoc/ rồi chép thêm 1 dòng như mẫu.
   noiBat: true → ảnh được làm nổi bật (dùng cho kết quả học viên) */
const LOP_HOC = [
  { file:"ket-qua-ielts-6-5", chu:"Thêm 1 bạn đạt IELTS 6.5 sau 3 tháng luyện (Listening 8.0)", noiBat:true },
  { file:"ielts-chieu-sinh",  chu:"Lớp IELTS · Thứ 2–6, 19h–21h" },
  { file:"giao-tiep-t4-5",    chu:"Lớp giao tiếp · Thứ 4–5, 19h–21h" },
  { file:"ielts-giai-de",     chu:"IELTS giải đề · kiểm tra Writing Task 2 cuối tuần" },
  { file:"toeic-7h-sang-1",   chu:"Lớp TOEIC ca sáng 7h" },
  { file:"ielts-academic",    chu:"IELTS Academic · cả lớp chạy hết công suất" },
  { file:"ielts-online-1-1",  chu:"IELTS Academic online 1-1 và 2-1 — học viên ở Đức, bác sĩ, sinh viên ngôn ngữ Anh" },
  { file:"ielts-troi-mua",    chu:"Trời mưa mà lớp IELTS vẫn đông đủ" },
  { file:"vstep-3-5",         chu:"Lớp VSTEP · Thứ 3–5, 19h · tài liệu tinh gọn" },
  { file:"toeic-8h-sang",     chu:"Lớp TOEIC 8h sáng" },
  { file:"ielts-lop-3",       chu:"Lớp IELTS" },
  { file:"ielts-lop-toi-1",   chu:"Lớp IELTS buổi tối" },
  { file:"toeic-7h-sang-2",   chu:"TOEIC ca sáng 7h — vẫn dạy đều" },
  { file:"lop-hoc-1",         chu:"Giờ học trên lớp" },
  { file:"ielts-lop-toi-2",   chu:"Lớp IELTS làm bài tại lớp" }
];

/* ---------- HỌC VIÊN ĐẬU HÃNG ----------
   Thêm kết quả mới: chép thêm 1 dòng. so = con số nổi bật, chu = dòng mô tả */
const DAU_HANG = [
  { hang:"Vietnam Airlines", so:"9 đậu", chu:"Đợt tuyển 9/10 và tháng 12 · có bạn đậu cùng lúc 2 hãng" },
  { hang:"Sun PhuQuoc Airways", so:"6 đậu", chu:"Có tên trong danh sách tiếp viên mới · có bạn đã bay" },
  { hang:"China Airlines", so:"4 đậu", chu:"5 bạn vào Final · 4 bạn đậu · +1 bạn Standby" },
  { hang:"Vietravel Airlines", so:"4 đậu", chu:"Đậu tiếp viên · có bạn đang training" },
  { hang:"EVA Air", so:"2 đậu", chu:"Có bạn đang bay · TOEIC 555 → 775 chỉ trong 7 ngày" },
  { hang:"ANA", so:"1 đậu", chu:"All Nippon Airways – Nhật Bản" },
  { hang:"Đậu cùng lúc 2 hãng", so:"2 bạn", chu:"Vietravel + VNA · VNA + Sun PhuQuoc" },
  { hang:"Vietjet Air", so:"Phi công", chu:"Từ ôn phỏng vấn visa du học Mỹ đến phi công" }
];

/* Poster kết quả & feedback — ảnh nằm trong thư mục ket-qua/ */
const ANH_KET_QUA = [
  { file:"dau-2-hang-vna-sun", chu:"Đậu 2 hãng: Vietnam Airlines & Sun PhuQuoc Airways" },
  { file:"dau-2-hang-vietravel-vna", chu:"Đậu 2 hãng: Vietravel Airlines & Vietnam Airlines" },
  { file:"china-airlines-4-dau", chu:"China Airlines: 5 bạn vào Final, 4 bạn đậu" },
  { file:"dau-vietravel", chu:"Đậu tiếp viên Vietravel Airlines" },
  { file:"vna-dot-9-10", chu:"Học viên đậu Vietnam Airlines – đợt tuyển 9/10" },
  { file:"vna-feedback", chu:"+1 Vietnam Airlines – feedback học viên" },
  { file:"sun-danh-sach-tiep-vien-moi", chu:"Có tên trong danh sách tiếp viên mới Sun PhuQuoc Airways" },
  { file:"cat-canh-1", chu:"Các em lần lượt cất cánh – EVA Air, TOEIC 745 · 815" },
  { file:"chuan-bi-di-bay-2", chu:"Sun PhuQuoc Airways & Vietravel Airlines" },
  { file:"phi-cong-vietjet-3", chu:"Từ ôn visa du học Mỹ đến phi công Vietjet" },
  { file:"sun-mail-kham-suc-khoe", chu:"Nhận mail mời khám sức khoẻ – Sun PhuQuoc Airways" },
  { file:"sun-lich-kham-suc-khoe", chu:"Mail khám sức khoẻ đầu vào – Sun PhuQuoc Airways" },
  { file:"mail-moi-final", chu:"Nhận mail mời phỏng vấn Final" },
  { file:"vna-vao-final", chu:"Học viên vào Final Vietnam Airlines" },
  { file:"vna-hoc-vien-nam", chu:"Học viên tại vòng tuyển Vietnam Airlines" },
  { file:"thao-luan-nhom-trung-de", chu:"Vòng thảo luận nhóm: trúng đề đã luyện cùng cô" },
  { file:"chon-hang-eva-ana-kuwait", chu:"Học viên được nhiều hãng gọi: phân vân EVA Air, ANA, Kuwait Airways" },
  { file:"review-vna-17-12", chu:"Review vòng tuyển Vietnam Airlines 17/12 tại SGN" },
  { file:"feedback-mong-lung", chu:"Feedback học viên: từ mông lung đến tự tin" },
  { file:"loi-cam-on", chu:"Lời cảm ơn gửi các em học viên" }
];

/* ---------- ĐOÁN ĐỀ IELTS WRITING TASK 1 ----------
   Thêm đề mới: tải ảnh .jpg vào thư mục doan-de/ rồi chép thêm 1 dòng.
   dang: "map" | "process" | "diagram" | "pie" | "bar" | "line" | "table" */
const DOAN_DE = [
  { file:"map-thi-tran-dalton",       dang:"map",     ten:"Thị trấn Dalton 1815 – 2015" },
  { file:"map-so-thu-uc",             dang:"map",     ten:"Sở thú ở Úc 1960 – nay" },
  { file:"map-bai-bien-uc",           dang:"map",     ten:"Khu bãi biển ở Úc 1950 – nay" },
  { file:"map-cong-vien-nho",         dang:"map",     ten:"Công viên nhỏ 1980 – nay" },
  { file:"process-bai-rac-xay-dung",  dang:"process", ten:"Bãi chôn lấp rác hiện đại – Xây dựng" },
  { file:"process-bai-rac-su-dung",   dang:"process", ten:"Bãi chôn lấp rác hiện đại – Sử dụng" },
  { file:"process-bai-rac-dong-bai",  dang:"process", ten:"Bãi chôn lấp rác hiện đại – Đóng bãi" },
  { file:"diagram-may-loc-nuoc",      dang:"diagram", ten:"Máy lọc nước đơn giản" },
  { file:"diagram-lo-xong-khoi",      dang:"diagram", ten:"Lò xông khói tại nhà" },
  { file:"pie-cac-loai-khoa-hoc",     dang:"pie",     ten:"Các loại khóa học 1984 · 1994 · 2004" }
];
