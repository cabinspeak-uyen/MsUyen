/* BÀI 1 – Writing Task 1, biểu đồ tròn (số liệu minh họa do Ms Uyên soạn để luyện tập).
   Muốn thêm bài mới: chép file này thành bai-02.js, sửa nội dung,
   rồi mở bằng đường dẫn  hoc-thu/writing-task1/index.html?bai=02                      */
const BAI = {
  so: "01",
  ten: "Khách làm thủ tục bay bằng cách nào?",
  dang: "Biểu đồ tròn · số liệu một thời điểm",
  de: "The charts below show how business and leisure passengers checked in for their flights at one airport in 2025.",
  yeuCau: "Tóm tắt các đặc điểm chính và so sánh khi cần. Viết ít nhất 150 từ. (Số liệu minh họa để luyện tập.)",
  bieuDo: {
    muc: [
      { en: "Mobile app", vi: "ứng dụng điện thoại" },
      { en: "Self-service kiosk", vi: "ki-ốt tự phục vụ" },
      { en: "Website", vi: "trang web" },
      { en: "Check-in counter", vi: "quầy làm thủ tục" }
    ],
    nhom: [
      { en: "Business passengers", vi: "khách đi công tác", so: [52, 23, 17, 8] },
      { en: "Leisure passengers", vi: "khách đi du lịch", so: [14, 27, 18, 41] }
    ]
  },
  buoc: [
    {
      ten: "Đề bài", y: "Đọc đề và nhìn biểu đồ trước khi viết chữ nào.",
      bai: [
        { loai: "chon", hoi: "Số liệu trong bài thuộc loại nào?", dung: [0], lua: [
          { t: "Một thời điểm (static)", g: "Đúng. Cả hai biểu đồ đều là năm 2025, nên bài này tập trung so sánh, không tả tăng giảm." },
          { t: "Thay đổi theo thời gian (dynamic)", g: "Chưa đúng. Chỉ có một mốc là năm 2025, nên không có xu hướng tăng hay giảm để tả." }
        ]},
        { loai: "chon", hoi: "Thì chính của bài viết là gì?", dung: [1], lua: [
          { t: "Hiện tại đơn", g: "Chưa đúng. Số liệu thuộc về năm 2025, một thời điểm đã qua." },
          { t: "Quá khứ đơn", g: "Đúng. Năm 2025 đã qua, nên viết was, were, used, chose." },
          { t: "Hiện tại hoàn thành", g: "Chưa đúng. Đề cho mốc thời gian cụ thể đã kết thúc." }
        ]}
      ]
    },
    {
      ten: "Mở bài", y: "Viết lại đề bằng lời của mình trong một câu.",
      bai: [
        { loai: "chon", hoi: "Câu nào viết lại đề tốt nhất?", dung: [2], lua: [
          { t: "The charts below show how business and leisure passengers checked in.", g: "Câu này chép gần như nguyên đề và còn thiếu địa điểm, thời gian." },
          { t: "The charts show that business passengers love technology.", g: "Đây là suy đoán của người viết. Task 1 chỉ tả số liệu." },
          { t: "The pie charts compare the check-in methods used by two groups of air travellers at an airport in 2025.", g: "Đúng. Câu này đổi động từ, đổi cấu trúc và vẫn đủ đối tượng, nơi chốn, thời gian." }
        ]},
        { loai: "viet", id: "mb", vi: "Hai biểu đồ tròn minh họa cách khách đi công tác và khách đi du lịch làm thủ tục cho chuyến bay tại một sân bay vào năm 2025.",
          cum: ["pie charts", "business", "leisure", "2025"],
          goiY: "illustrate how + mệnh đề; check in for a flight",
          mau: "The pie charts illustrate how business and leisure travellers checked in for their flights at an airport in 2025." }
      ]
    },
    {
      ten: "Tổng quan", y: "Nêu điểm nổi bật nhất, chưa đưa số liệu chi tiết.",
      bai: [
        { loai: "chon", nhieu: true, hoi: "Chọn 2 ý xứng đáng nằm trong đoạn tổng quan.", dung: [0, 2], lua: [
          { t: "Mỗi nhóm khách có một cách làm thủ tục phổ biến nhất khác nhau.", g: "Nên chọn. Đây là khác biệt lớn nhất giữa hai biểu đồ." },
          { t: "23% khách công tác dùng ki-ốt.", g: "Không nên. Đây là chi tiết, để dành cho thân bài." },
          { t: "Tỷ lệ dùng trang web gần như bằng nhau ở hai nhóm.", g: "Nên chọn. Đây là điểm giống nhau rõ nhất." },
          { t: "Khách du lịch không biết dùng ứng dụng.", g: "Không nên. Biểu đồ không cho biết lý do." }
        ]},
        { loai: "viet", id: "ov1", vi: "Nhìn chung, ứng dụng điện thoại là lựa chọn phổ biến nhất của khách công tác, trong khi khách du lịch chủ yếu làm thủ tục tại quầy.",
          cum: ["overall", "most popular", "whereas / while", "counter"],
          goiY: "the most popular choice among …; mainly + động từ",
          mau: "Overall, the mobile app was the most popular choice among business travellers, whereas leisure passengers mainly checked in at the counter." },
        { loai: "viet", id: "ov2", vi: "Cũng có thể thấy rõ rằng tỷ lệ khách dùng trang web gần như bằng nhau ở cả hai nhóm.",
          cum: ["proportion / percentage", "website", "both"],
          goiY: "It is also clear that …; almost identical",
          mau: "It is also clear that the proportion of passengers using the website was almost identical in both groups." }
      ]
    },
    {
      ten: "Chia thân bài", y: "Chọn cách gom số liệu để người đọc dễ thấy so sánh.",
      bai: [
        { loai: "chon", hoi: "Bạn sẽ chia hai đoạn thân bài thế nào?", dung: [1], lua: [
          { t: "Đoạn 1 tả khách công tác, đoạn 2 tả khách du lịch", g: "Làm được, nhưng số liệu cần so sánh bị tách ra hai đoạn nên bài dễ thành liệt kê." },
          { t: "Đoạn 1 tả hai cách chênh lệch lớn, đoạn 2 tả hai cách gần bằng nhau", g: "Cách này hợp nhất với đề. Mỗi đoạn có một ý rõ và câu nào cũng so sánh được hai nhóm khách." },
          { t: "Mỗi cách làm thủ tục viết một đoạn", g: "Bài sẽ có bốn đoạn rất ngắn và khó liên kết." }
        ]},
        { loai: "ghi", id: "note", hoi: "Ghi nhanh: bạn sẽ đưa những cách nào vào từng đoạn?", mau: "Đoạn 1: mobile app (52% và 14%), check-in counter (8% và 41%). Đoạn 2: kiosk (23% và 27%), website (17% và 18%)." }
      ]
    },
    {
      ten: "Thân bài 1", y: "Hai cách có chênh lệch lớn: ứng dụng và quầy.",
      bai: [
        { loai: "so", hoi: "Điền số liệu từ biểu đồ (%).", hang: [0, 3] },
        { loai: "viet", id: "b11", vi: "Khác biệt nổi bật nhất nằm ở ứng dụng điện thoại: hơn một nửa khách công tác (52%) chọn cách này, so với chỉ 14% khách du lịch.",
          cum: ["difference / gap", "half", "52%", "compared with / compared to", "14%"],
          goiY: "the most striking difference; just over half of …",
          mau: "The most striking difference was in the use of the mobile app: just over half of business travellers (52%) chose this method, compared with only 14% of leisure passengers." },
        { loai: "viet", id: "b12", vi: "Ngược lại, quầy thủ tục được 41% khách du lịch sử dụng, cao gấp khoảng năm lần con số của khách công tác (8%).",
          cum: ["contrast", "41%", "five times", "8%"],
          goiY: "By contrast, …; roughly five times the figure for …",
          mau: "By contrast, the check-in counter was used by 41% of leisure passengers, roughly five times the figure for business travellers (8%)." }
      ]
    },
    {
      ten: "Thân bài 2", y: "Hai cách gần bằng nhau: ki-ốt và trang web.",
      bai: [
        { loai: "so", hoi: "Điền số liệu từ biểu đồ (%).", hang: [1, 2] },
        { loai: "viet", id: "b21", vi: "Hai cách còn lại có chênh lệch nhỏ hơn nhiều. Ki-ốt tự phục vụ chiếm 27% khách du lịch và 23% khách công tác.",
          cum: ["remaining / other two", "kiosk", "27%", "23%"],
          goiY: "showed much smaller gaps; account for + số liệu",
          mau: "The remaining two methods showed much smaller gaps. Self-service kiosks accounted for 27% of leisure passengers and 23% of business travellers." },
        { loai: "viet", id: "b22", vi: "Trang web được hai nhóm dùng với tỷ lệ tương đương, lần lượt là 18% và 17%.",
          cum: ["similar", "18%", "17%", "respectively"],
          goiY: "similar proportions of the two groups; respectively đứng cuối câu",
          mau: "The website was used by similar proportions of the two groups, at 18% and 17% respectively." },
        { loai: "viet", id: "b23", vi: "Tính chung, hai cách trực tuyến là ứng dụng và trang web chiếm 69% khách công tác nhưng chỉ 32% khách du lịch.",
          cum: ["together", "online", "69%", "32%"],
          goiY: "Taken together, …; made up + số liệu",
          mau: "Taken together, the two online options, the app and the website, made up 69% of business travellers but only 32% of leisure passengers." }
      ]
    },
    { ten: "Bài hoàn chỉnh", y: "Ghép các câu thành bài, đọc lại rồi sửa cho mượt.", cuoi: true, doan: [["mb"], ["ov1", "ov2"], ["b11", "b12"], ["b21", "b22", "b23"]],
      soat: ["Có đủ mở bài, tổng quan và hai đoạn thân bài", "Đoạn tổng quan không có số liệu chi tiết", "Động từ chính ở thì quá khứ đơn", "Số liệu khớp với biểu đồ", "Không nêu ý kiến hay lý do ngoài biểu đồ"] }
  ]
};
