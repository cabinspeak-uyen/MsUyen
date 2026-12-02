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
  tiktok: ""                          // dán link kênh TikTok vào đây, ví dụ "https://www.tiktok.com/@ten-kenh"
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
   chuDe: "tiep-vien" | "hau-truong" | "giao-tiep" | "ielts" | "toeic"
   khung: "doc" (dọc 9:16) | "vuong" (1:1) | "ngang" (16:9) */
const CLIP = [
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
  { link:"hoc-thu/kitty-hawk/index.html", ten:"Kitty Hawk 1903", phu:"Trò chơi đọc hiểu song ngữ về lịch sử ngành bay — luyện IELTS Reading, có giọng đọc Anh – Việt." }
];
