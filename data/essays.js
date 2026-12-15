// Structured as a 3-level Work Tree directly from "TTHCM 9 Vấn đề.docx":
// Level 1: issue (1..9) -> Level 2: branchLabel (Tổng hợp / Luận điểm X.Y) -> Level 3: question + 4-pt outline
window.TTHCM_ESSAYS = [
  // ===================== VẤN ĐỀ 1 =====================
  {
    id: 1, issue: 1, issueTitle: 'Vấn đề 1: Ý nghĩa của việc học tập môn Tư tưởng Hồ Chí Minh đối với sinh viên', chapter: 'Chương I',
    type: 'core', branchCode: 'Tổng hợp VĐ 1', branchTitle: 'Toàn bộ 3 ý nghĩa học tập môn TTHCM',
    question: 'Phân tích ý nghĩa của việc học tập môn Tư tưởng Hồ Chí Minh đối với sinh viên hiện nay. Từ đó liên hệ với bản thân bạn trong học tập và rèn luyện.',
    intro: 'Tư tưởng Hồ Chí Minh là tài sản tinh thần vô cùng to lớn và quý giá của Đảng và dân tộc ta, cùng với chủ nghĩa Mác - Lênin làm nền tảng tư tưởng và kim chỉ nam cho hành động của cách mạng Việt Nam. Đối với sinh viên, học tập môn học này mang lại những ý nghĩa thiết thực cả về nhận thức, đạo đức lẫn phương pháp hành động.',
    points: [
      { title: 'Luận điểm 1: Nâng cao năng lực tư duy lý luận và củng cố lập trường cách mạng', detail: 'Hình thành tư duy biện chứng, phân tích vấn đề khoa học; hiểu rõ con đường giải phóng dân tộc, xây dựng và bảo vệ Tổ quốc; củng cố niềm tin khoa học, kiên định độc lập dân tộc gắn liền với CNXH.', evidence: 'Chặng đường lịch sử từ CMT8/1945, các cuộc kháng chiến đến công cuộc Đổi mới hiện nay.' },
      { title: 'Luận điểm 2: Giáo dục đạo đức cách mạng và nâng cao ý thức, trách nhiệm công dân', detail: 'Định hướng thực hành đạo đức theo tinh thần cần, kiệm, liêm, chính, chí công vô tư; bồi dưỡng lòng yêu nước chân chính, bản lĩnh chính trị và trách nhiệm công dân với nước CHXHCN Việt Nam.', evidence: 'Tấm gương đạo đức suốt đời tận trung với nước, tận hiếu với dân của Chủ tịch Hồ Chí Minh.' },
      { title: 'Luận điểm 3: Xây dựng, rèn luyện phương pháp và phong cách công tác khoa học, hiệu quả', detail: 'Học tập 6 phong cách tiêu biểu của Bác (tư duy biện chứng toàn diện; diễn đạt súc tích; làm việc có kế hoạch; xử lý linh hoạt không mất nguyên tắc; ứng xử khiêm tốn; sinh hoạt giản dị, kỷ luật) theo tinh thần "dĩ bất biến, ứng vạn biến".', evidence: 'Cuộc đời tự học suốt đời, học đi đôi với hành, đi từ thực tiễn đến lý luận rồi trở lại phục vụ thực tiễn.' }
    ],
    practice: '• Nhận thức: Có "la bàn" phân biệt đúng sai trên mạng xã hội, tỉnh táo phản bác luận điệu xuyên tạc.\n• Đạo đức: Thực hành Cần (chăm chỉ học), Kiệm (không lãng phí thời gian, tiền bạc), Liêm – Chính (trung thực thi cử, không gian lận), tham gia Tiếp sức mùa thi, Mùa hè xanh.\n• Phương pháp: Gắn lý thuyết với nghiên cứu khoa học, thực tập, làm việc nhóm, ứng dụng linh hoạt công cụ số 4.0 nhưng rèn luyện thực chất.',
    conclusion: 'Học tập môn TTHCM là nhu cầu tự thân để sinh viên phát triển toàn diện tri thức, đạo đức và kỹ năng, góp phần xây dựng và bảo vệ Tổ quốc.',
    keywords: ['Tư duy lý luận & lập trường', 'Đạo đức & trách nhiệm công dân', '6 phong cách công tác', 'Dĩ bất biến, ứng vạn biến']
  },
  {
    id: 2, issue: 1, issueTitle: 'Vấn đề 1: Ý nghĩa của việc học tập môn Tư tưởng Hồ Chí Minh đối với sinh viên', chapter: 'Chương I',
    type: 'branch', branchCode: 'Luận điểm 1.1', branchTitle: 'Nâng cao năng lực tư duy lý luận và củng cố lập trường cách mạng',
    question: 'Phân tích vai trò của môn Tư tưởng Hồ Chí Minh trong việc nâng cao năng lực tư duy lý luận, củng cố lập trường cách mạng cho sinh viên trước tác động của thông tin đa chiều trên mạng xã hội hiện nay.',
    intro: 'Trong bối cảnh bùng nổ thông tin và mạng xã hội hiện nay, việc trang bị tư duy lý luận khoa học và lập trường chính trị vững vàng là yêu cầu cấp thiết đối với mỗi sinh viên.',
    points: [
      { title: 'Hình thành năng lực tư duy biện chứng và phương pháp phân tích khoa học', detail: 'Môn học không chỉ cung cấp kiến thức lịch sử mà giúp sinh viên biết nhìn nhận vấn đề toàn diện, sâu sắc trên nền tảng chủ nghĩa Mác - Lênin vận dụng sáng tạo vào điều kiện Việt Nam.', evidence: 'Thắng lợi CMT8/1945, kháng chiến chống Pháp – Mỹ và thành tựu công cuộc Đổi mới chứng minh tính đúng đắn của con đường Bác chọn.' },
      { title: 'Củng cố niềm tin khoa học và tình cảm cách mạng', detail: 'Giúp sinh viên kiên định mục tiêu độc lập dân tộc gắn liền với chủ nghĩa xã hội, không dao động trước các luận điệu sai trái.', evidence: 'Tư tưởng Hồ Chí Minh cùng chủ nghĩa Mác - Lênin là nền tảng tư tưởng, kim chỉ nam cho hành động của Đảng.' }
    ],
    practice: 'Khi tiếp nhận thông tin trên mạng xã hội, sinh viên biết kiểm chứng nguồn tin, dùng "la bàn" lý luận để phân biệt đúng sai, chủ động phản bác luận điệu xuyên tạc và không chia sẻ tin giả.',
    conclusion: 'Nâng cao tư duy lý luận giúp sinh viên làm chủ nhận thức và giữ vững bản lĩnh chính trị trong thời đại số.',
    keywords: ['Tư duy biện chứng', 'Niềm tin khoa học', 'ĐLDT gắn liền CNXH', 'La bàn phân biệt đúng sai']
  },
  {
    id: 3, issue: 1, issueTitle: 'Vấn đề 1: Ý nghĩa của việc học tập môn Tư tưởng Hồ Chí Minh đối với sinh viên', chapter: 'Chương I',
    type: 'branch', branchCode: 'Luận điểm 1.2', branchTitle: 'Giáo dục đạo đức cách mạng và nâng cao ý thức, trách nhiệm công dân',
    question: 'Làm rõ ý nghĩa giáo dục đạo đức cách mạng và nâng cao ý thức, trách nhiệm công dân của môn Tư tưởng Hồ Chí Minh đối với sinh viên. Liên hệ việc thực hành cần, kiệm, liêm, chính của bản thân.',
    intro: 'Tư tưởng Hồ Chí Minh không phải lý luận khô khan mà thấm đẫm giá trị đạo đức nhân văn, định hướng trực tiếp cho quá trình hình thành nhân cách và trách nhiệm công dân của sinh viên.',
    points: [
      { title: 'Định hướng thực hành đạo đức cách mạng', detail: 'Giúp sinh viên gắn hiểu biết lý thuyết với rèn luyện đạo đức theo tinh thần cần, kiệm, liêm, chính, chí công vô tư trong đời sống hằng ngày.', evidence: 'Tấm gương suốt đời tận trung với nước, tận hiếu với dân, sống và làm việc vì nhân dân phục vụ của Chủ tịch Hồ Chí Minh.' },
      { title: 'Bồi dưỡng lòng yêu nước chân chính và trách nhiệm công dân', detail: 'Nâng cao bản lĩnh chính trị và ý thức cống hiến đối với nước CHXHCN Việt Nam bằng những hành động cụ thể, thiết thực.', evidence: 'Phương châm phục vụ nhân dân thể hiện qua từng việc làm giản dị hằng ngày của Bác.' }
    ],
    practice: 'Sinh viên thực hành Cần (chăm chỉ học tập, nghiên cứu), Kiệm (không lãng phí thời gian, tiền bạc), Liêm – Chính (trung thực trong thi cử, không gian lận, sống thẳng thắn), tích cực tham gia Tiếp sức mùa thi, Mùa hè xanh.',
    conclusion: 'Giáo dục đạo đức cách mạng qua môn học giúp sinh viên rèn luyện nhân cách trong sáng và trở thành công dân có trách nhiệm.',
    keywords: ['Cần, kiệm, liêm, chính', 'Tận trung với nước, tận hiếu với dân', 'Trung thực thi cử', 'Hoạt động cộng đồng']
  },
  {
    id: 4, issue: 1, issueTitle: 'Vấn đề 1: Ý nghĩa của việc học tập môn Tư tưởng Hồ Chí Minh đối với sinh viên', chapter: 'Chương I',
    type: 'branch', branchCode: 'Luận điểm 1.3', branchTitle: 'Xây dựng, rèn luyện phương pháp và phong cách công tác khoa học',
    question: 'Phân tích 6 phong cách công tác tiêu biểu của Hồ Chí Minh và vận dụng tinh thần "dĩ bất biến, ứng vạn biến" vào phương pháp học tập, làm việc của sinh viên thời đại 4.0.',
    intro: 'Bên cạnh tư duy lý luận và đạo đức, môn Tư tưởng Hồ Chí Minh trực tiếp trang bị cho sinh viên hệ thống phương pháp và phong cách làm việc khoa học, hiệu quả theo tấm gương của Bác.',
    points: [
      { title: 'Sáu phong cách tiêu biểu của Hồ Chí Minh', detail: '(1) Tư duy biện chứng, toàn diện; (2) Diễn đạt súc tích, rõ ràng; (3) Làm việc có kế hoạch, có tổ chức; (4) Xử lý vấn đề linh hoạt nhưng không mất nguyên tắc; (5) Ứng xử khiêm tốn, gần gũi; (6) Sinh hoạt giản dị, kỷ luật.', evidence: 'Cuộc đời học tập suốt đời và phong cách làm việc khoa học của Bác.' },
      { title: 'Tinh thần "dĩ bất biến, ứng vạn biến" & học đi đôi với hành', detail: 'Kiên định về nguyên tắc nhưng sáng tạo, linh hoạt về phương pháp; đi từ thực tiễn đến lý luận rồi trở lại phục vụ thực tiễn.', evidence: 'Phương pháp tự học và giải quyết linh hoạt các tình huống cách mạng của Hồ Chí Minh.' }
    ],
    practice: 'Không học lý thuyết suông; chủ động nghiên cứu khoa học, thực tập thực tế, biết lắng nghe khi làm việc nhóm; trong kỷ nguyên 4.0 biết ứng dụng linh hoạt công cụ số nhưng vẫn giữ vững mục tiêu rèn luyện thực chất.',
    conclusion: 'Rèn luyện phương pháp và phong cách Hồ Chí Minh là hành trang thiết yếu giúp sinh viên học tập hiệu quả và làm việc chuyên nghiệp.',
    keywords: ['6 phong cách tiêu biểu', 'Dĩ bất biến, ứng vạn biến', 'Học đi đôi với hành', 'Ứng dụng công cụ số 4.0']
  },

  // ===================== VẤN ĐỀ 2 =====================
  {
    id: 5, issue: 2, issueTitle: 'Vấn đề 2: Độc lập dân tộc là quyền thiêng liêng, bất khả xâm phạm', chapter: 'Chương III',
    type: 'core', branchCode: 'Tổng hợp VĐ 2', branchTitle: 'Toàn bộ 3 luận điểm về quyền độc lập dân tộc',
    question: 'Phân tích quan điểm của Hồ Chí Minh: "Độc lập, tự do là quyền thiêng liêng, bất khả xâm phạm của tất cả các dân tộc". Liên hệ với trách nhiệm của thế hệ trẻ trong sự nghiệp bảo vệ Tổ quốc hiện nay.',
    intro: 'Khát vọng độc lập, tự do là giá trị tinh thần thiêng liêng, bất hủ qua hàng nghìn năm lịch sử dân tộc Việt Nam. Trong hệ thống tư tưởng Hồ Chí Minh, độc lập dân tộc trước hết và trên hết là quyền thiêng liêng, bất khả xâm phạm của tất cả các dân tộc trên thế giới.',
    points: [
      { title: 'Luận điểm 1: Khát vọng độc lập, tự do là giá trị truyền thống thiêng liêng và lý tưởng xuyên suốt cuộc đời Hồ Chí Minh', detail: 'Sinh ra trong cảnh nước mất nhà tan, thấu hiểu nỗi đau nô lệ, Người nung nấu ý chí tìm đường cứu nước, giải phóng đồng bào.', evidence: 'Năm 1919, Bác khẳng định: "Cái mà tôi cần nhất trên đời là đồng bào tôi được tự do, Tổ quốc tôi được độc lập."' },
      { title: 'Luận điểm 2: Quyền bình đẳng, quyền sống, quyền tự do và tự quyết là quyền dân tộc cơ bản của mọi quốc gia', detail: 'Nâng vấn đề độc lập dân tộc lên tầm giá trị phổ quát của nhân loại; suy rộng từ quyền con người thành quyền dân tộc.', evidence: 'Yêu sách 8 điểm tại Vécxây (1919); Chánh cương vắn tắt (1930); Tuyên ngôn Độc lập (2/9/1945) dẫn Tuyên ngôn Mỹ (1776) & Pháp (1791).' },
      { title: 'Luận điểm 3: Độc lập là quyền bất khả xâm phạm, gắn với quyết tâm sắt đá hy sinh bảo vệ chủ quyền', detail: 'Độc lập không phải thứ cầu xin mà phải giành lấy và giữ vững bằng ý chí toàn dân; gắn độc lập thật sự với tự do, cơm no áo ấm và toàn vẹn lãnh thổ.', evidence: 'Tuyên ngôn Độc lập (1945); Lời kêu gọi toàn quốc kháng chiến (19/12/1946); Lời kêu gọi chống Mỹ (17/7/1966): "Không có gì quý hơn độc lập, tự do."' }
    ],
    practice: '• Đất nước: Kiên trì đối ngoại độc lập tự chủ; bảo vệ vững chắc chủ quyền biên giới, biển đảo, chủ quyền kinh tế, văn hóa và an ninh mạng.\n• Sinh viên: (1) Bồi dưỡng lòng yêu nước, nhận thức đúng về chủ quyền biển đảo; (2) Cảnh giác, phản bác luận điệu xuyên tạc và diễn biến hòa bình trên mạng; (3) Học tập, làm chủ KHCN, rèn luyện sức khỏe, sẵn sàng bảo vệ Tổ quốc.',
    conclusion: 'Quan điểm độc lập, tự do là quyền thiêng liêng, bất khả xâm phạm là sợi chỉ đỏ xuyên suốt tư tưởng Hồ Chí Minh và nền tảng tinh thần bảo vệ Tổ quốc hôm nay.',
    keywords: ['Lý tưởng suốt đời (1919)', 'Suy rộng quyền con người → quyền dân tộc', 'Mốc 1919 – 1930 – 1945 – 1946 – 1966', 'Không có gì quý hơn độc lập, tự do']
  },
  {
    id: 6, issue: 2, issueTitle: 'Vấn đề 2: Độc lập dân tộc là quyền thiêng liêng, bất khả xâm phạm', chapter: 'Chương III',
    type: 'branch', branchCode: 'Luận điểm 2.1', branchTitle: 'Khát vọng độc lập, tự do là giá trị truyền thống & lý tưởng suốt đời của Bác',
    question: 'Chứng minh khát vọng độc lập, tự do là giá trị truyền thống thiêng liêng của dân tộc và là lý tưởng xuyên suốt cuộc đời hoạt động cách mạng của Hồ Chí Minh.',
    intro: 'Trong suốt lịch sử dựng nước và giữ nước của dân tộc Việt Nam, độc lập và tự do luôn là giá trị cao quý nhất; Hồ Chí Minh chính là hiện thân rực rỡ nhất của khát vọng ấy.',
    points: [
      { title: 'Bắt nguồn từ thực tiễn mất nước và truyền thống yêu nước dân tộc', detail: 'Chứng kiến cảnh nước mất nhà tan, nhân dân bị thực dân áp bức, Hồ Chí Minh nung nấu quyết tâm ra đi tìm đường cứu nước, giải phóng đồng bào.', evidence: 'Câu nói năm 1919: "Cái mà tôi cần nhất trên đời là đồng bào tôi được tự do, Tổ quốc tôi được độc lập."' },
      { title: 'Xuyên suốt toàn bộ sự nghiệp cách mạng', detail: 'Từ khi gửi Yêu sách 8 điểm (1919), lập Đảng (1930), đọc Tuyên ngôn Độc lập (1945) đến hai cuộc kháng chiến, mục tiêu độc lập gắn với tự do, hạnh phúc của nhân dân không bao giờ thay đổi.', evidence: 'Chuỗi văn kiện lịch sử 1919, 1930, 1945, 1946 và 1966.' }
    ],
    practice: 'Sinh viên nuôi dưỡng lòng yêu nước nồng nàn, niềm tự hào dân tộc, biết trân trọng giá trị hòa bình hôm nay và biến lý tưởng thành hành động học tập, cống hiến thiết thực.',
    conclusion: 'Lý tưởng độc lập, tự do xuyên suốt cuộc đời Bác đã trở thành nguồn cảm hứng bất tận cho mọi thế hệ người Việt Nam.',
    keywords: ['Truyền thống dựng nước giữ nước', 'Câu nói năm 1919', 'Lý tưởng xuyên suốt']
  },
  {
    id: 7, issue: 2, issueTitle: 'Vấn đề 2: Độc lập dân tộc là quyền thiêng liêng, bất khả xâm phạm', chapter: 'Chương III',
    type: 'branch', branchCode: 'Luận điểm 2.2', branchTitle: 'Quyền bình đẳng, tự quyết là quyền cơ bản của mọi dân tộc (1919 – 1930 – 1945)',
    question: 'Làm rõ sự phát triển sáng tạo của Hồ Chí Minh từ "quyền con người" thành "quyền dân tộc" trong Tuyên ngôn Độc lập (2/9/1945) và ý nghĩa phổ quát đối với nhân loại.',
    intro: 'Hồ Chí Minh không chỉ đấu tranh cho riêng dân tộc Việt Nam mà đã nâng vấn đề độc lập dân tộc lên tầm giá trị pháp lý và nhân văn phổ quát của toàn nhân loại.',
    points: [
      { title: 'Bước phát triển từ Yêu sách 1919 và Chánh cương 1930', detail: 'Năm 1919 gửi Yêu sách 8 điểm tại Vécxây đòi quyền bình đẳng pháp lý và tự do tối thiểu; năm 1930 xác định mục tiêu đánh đổ đế quốc Pháp và phong kiến, làm cho nước Nam hoàn toàn độc lập.', evidence: 'Yêu sách của nhân dân An Nam (1919) & Chánh cương vắn tắt của Đảng (1930).' },
      { title: 'Suy rộng sáng tạo trong Tuyên ngôn Độc lập (2/9/1945)', detail: 'Trích Tuyên ngôn Độc lập Mỹ (1776) và Tuyên ngôn Nhân quyền & Dân quyền Pháp (1791), từ quyền bình đẳng cá nhân suy rộng thành quyền bình đẳng các dân tộc.', evidence: '"Tất cả các dân tộc trên thế giới đều sinh ra bình đẳng, dân tộc nào cũng có quyền sống, quyền sung sướng và quyền tự do."' }
    ],
    practice: 'Việt Nam kiên trì đường lối đối ngoại độc lập, tự chủ, tôn trọng luật pháp quốc tế; sinh viên nâng cao hiểu biết về chủ quyền quốc gia và giá trị nhân quyền gắn liền với quyền dân tộc.',
    conclusion: 'Tư tưởng suy rộng quyền con người thành quyền dân tộc là đóng góp mang tầm thời đại của Hồ Chí Minh cho phong trào giải phóng dân tộc thế giới.',
    keywords: ['Yêu sách 8 điểm (1919)', 'Chánh cương vắn tắt (1930)', 'Tuyên ngôn 1776 & 1791', 'Tuyên ngôn Độc lập 2/9/1945']
  },
  {
    id: 8, issue: 2, issueTitle: 'Vấn đề 2: Độc lập dân tộc là quyền thiêng liêng, bất khả xâm phạm', chapter: 'Chương III',
    type: 'branch', branchCode: 'Luận điểm 2.3', branchTitle: 'Quyết tâm sắt đá bảo vệ quyền độc lập bất khả xâm phạm (1945 – 1946 – 1966)',
    question: 'Phân tích ý chí bảo vệ quyền độc lập bất khả xâm phạm của Hồ Chí Minh qua 3 mốc lịch sử 1945, 1946, 1966 và chân lý "Không có gì quý hơn độc lập, tự do". Liên hệ trách nhiệm bảo vệ chủ quyền của sinh viên.',
    intro: 'Theo Hồ Chí Minh, độc lập dân tộc không phải là thứ có thể cầu xin mà phải giành lấy và giữ vững bằng ý chí kiên cường, bất khuất của cả dân tộc.',
    points: [
      { title: 'Ba mốc văn kiện thể hiện quyết tâm sắt đá', detail: '(1) Tuyên ngôn Độc lập 1945: quyết đem tất cả tinh thần, lực lượng, tính mạng, của cải để giữ vững tự do độc lập; (2) Lời kêu gọi toàn quốc kháng chiến 19/12/1946: "thà hy sinh tất cả, chứ nhất định không chịu mất nước, nhất định không chịu làm nô lệ"; (3) Lời kêu gọi chống Mỹ 17/7/1966: chân lý "Không có gì quý hơn độc lập, tự do."', evidence: 'Ba mốc lịch sử 2/9/1945, 19/12/1946 và 17/7/1966.' },
      { title: 'Độc lập thật sự gắn với tự do, cơm no áo ấm và toàn vẹn lãnh thổ', detail: 'Tư tưởng ấy gắn chặt độc lập dân tộc với hạnh phúc của nhân dân và thống nhất đất nước.', evidence: 'Sức mạnh tinh thần đưa dân tộc vượt qua hai cuộc kháng chiến vĩ đại.' }
    ],
    practice: 'Sinh viên bảo vệ chủ quyền biên giới, biển đảo, chủ quyền kinh tế – văn hóa – an ninh mạng; cảnh giác trước âm mưu diễn biến hòa bình; rèn luyện trí tuệ và sức khỏe sẵn sàng bảo vệ Tổ quốc.',
    conclusion: 'Chân lý "Không có gì quý hơn độc lập, tự do" mãi là ngọn đuốc dẫn đường cho sự nghiệp bảo vệ Tổ quốc Việt Nam XHCN.',
    keywords: ['2/9/1945', '19/12/1946', '17/7/1966', 'Không có gì quý hơn độc lập, tự do', 'Chủ quyền biển đảo & an ninh mạng']
  },

  // ===================== VẤN ĐỀ 3 =====================
  {
    id: 9, issue: 3, issueTitle: 'Vấn đề 3: Cách mạng giải phóng dân tộc (Luận điểm 1, 3, 4)', chapter: 'Chương III',
    type: 'core', branchCode: 'Tổng hợp VĐ 3', branchTitle: 'Toàn bộ 3 luận điểm trọng tâm (LĐ 1, LĐ 3, LĐ 4)',
    question: 'Phân tích quan điểm của Hồ Chí Minh về cách mạng giải phóng dân tộc thông qua 3 luận điểm: con đường cách mạng vô sản, lực lượng đại đoàn kết toàn dân tộc, và tính chủ động, sáng tạo có khả năng giành thắng lợi trước chính quốc. Liên hệ thực tiễn & sinh viên.',
    intro: 'Từ thực tiễn đất nước bị xâm lược và khủng hoảng đường lối cứu nước, Hồ Chí Minh đã xây dựng hệ thống luận điểm khoa học, sáng tạo về cách mạng giải phóng dân tộc.',
    points: [
      { title: 'Luận điểm 1: Phải đi theo con đường cách mạng vô sản', detail: '3 cơ sở: thất bại của phong trào phong kiến (Cần Vương, Yên Thế) & tư sản (Đông Du, Duy Tân); khảo nghiệm CM Mỹ (1776), Pháp (1789) là "cách mạng không đến nơi"; tiếp thu CM Tháng 10 Nga (1917) & Luận cương Lênin (7/1920). Sáng tạo: đặt giải phóng dân tộc lên trước hết rồi đến xã hội, giai cấp, con người.', evidence: '"Muốn cứu nước và giải phóng dân tộc không có con đường nào khác con đường cách mạng vô sản." Thắng lợi 1945, 1954, 1975.' },
      { title: 'Luận điểm 2 (LĐ 3 GT): Dựa trên lực lượng đại đoàn kết toàn dân tộc, lấy liên minh công - nông làm nền tảng', detail: 'Cách mạng là sự nghiệp quần chúng ("Cách mệnh là việc chung cả dân chúng"). Liên minh công - nông là gốc vì đông đảo nhất, bị áp bức nặng nhất, tinh thần cách mạng triệt để nhất và trực tiếp sản xuất của cải.', evidence: 'Đường Kách mệnh (1927): "Công nông là gốc cách mệnh." Xô Viết Nghệ - Tĩnh (1930–1931), Mặt trận Việt Minh (1941), Liên Việt (1951).' },
      { title: 'Luận điểm 3 (LĐ 4 GT): Chủ động, sáng tạo, có khả năng giành thắng lợi trước cách mạng vô sản ở chính quốc', detail: 'Quan hệ thuộc địa – chính quốc là bình đẳng, khăng khít ("con đỉa hai vòi" → phải cắt cả hai vòi). Cơ sở khoa học: vai trò sống còn của thuộc địa, mâu thuẫn gay gắt, lực lượng đông đảo có tinh thần dân tộc.', evidence: '"Đem sức ta mà tự giải phóng cho ta." CMT8/1945 thắng lợi trong 15 ngày; Điện Biên Phủ 1954 làm sụp đổ thực dân cũ.' }
    ],
    practice: '• Đất nước: Kiên định ĐLDT gắn liền CNXH; củng cố đại đoàn kết trên nền tảng công – nông – trí thức; tự lực tự cường trong hội nhập.\n• Sinh viên: Tin tưởng con đường CNXH; đoàn kết, tôn trọng khác biệt trong tập thể; chủ động, sáng tạo, không ỷ lại, tích cực nghiên cứu và khởi nghiệp đổi mới.',
    conclusion: 'Ba luận điểm trên làm nên sức sống trường tồn của tư tưởng Hồ Chí Minh và đóng góp lý luận vô giá vào kho tàng cách mạng thế giới.',
    keywords: ['Cách mạng vô sản', 'Giải phóng dân tộc trước hết', 'Công nông là gốc', 'Con đỉa hai vòi', 'Đem sức ta mà tự giải phóng cho ta']
  },
  {
    id: 10, issue: 3, issueTitle: 'Vấn đề 3: Cách mạng giải phóng dân tộc (Luận điểm 1, 3, 4)', chapter: 'Chương III',
    type: 'branch', branchCode: 'Luận điểm 3.1', branchTitle: 'CMGPDT muốn thắng lợi phải đi theo con đường cách mạng vô sản (LĐ 1 GT)',
    question: 'Vì sao Hồ Chí Minh khẳng định: "Muốn cứu nước và giải phóng dân tộc không có con đường nào khác con đường cách mạng vô sản"? Chỉ rõ nét vận dụng sáng tạo của Người.',
    intro: 'Trước sự bế tắc của các phong trào yêu nước đầu thế kỷ XX, Hồ Chí Minh đã khảo nghiệm thực tiễn trong nước và thế giới để lựa chọn con đường cách mạng vô sản.',
    points: [
      { title: 'Ba cơ sở lịch sử – lý luận của sự lựa chọn', detail: '(1) Thất bại của khuynh hướng phong kiến (Cần Vương, Yên Thế) & tư sản (Đông Du, Duy Tân); (2) Cách mạng Mỹ (1776), Pháp (1789) là "cách mạng không đến nơi" vì bên trong vẫn tước đoạt công nông, bên ngoài vẫn áp bức thuộc địa; (3) Ánh sáng CM Tháng 10 Nga (1917) và bước ngoặt tháng 7/1920 đọc Sơ thảo Luận cương Lênin.', evidence: 'Kết luận lịch sử: "Muốn cứu nước và giải phóng dân tộc không có con đường nào khác con đường cách mạng vô sản."' },
      { title: 'Nét vận dụng sáng tạo của Hồ Chí Minh', detail: 'Khác với châu Âu (giải phóng giai cấp rồi đến dân tộc), ở Việt Nam Bác đặt giải phóng dân tộc lên trước hết và trên hết, rồi đến giải phóng xã hội, giai cấp, con người; gắn ĐLDT với CNXH.', evidence: 'Thắng lợi CMT8 (1945), Điện Biên Phủ (1954), Đại thắng 1975 và công cuộc Đổi mới.' }
    ],
    practice: 'Sinh viên củng cố niềm tin khoa học vào con đường đi lên CNXH mà Đảng và Bác đã chọn, kiên định trước các luận điệu xuyên tạc.',
    conclusion: 'Lựa chọn con đường cách mạng vô sản đã chấm dứt khủng hoảng đường lối cứu nước và mở ra kỷ nguyên mới cho dân tộc Việt Nam.',
    keywords: ['3 cơ sở lựa chọn', 'Cách mạng không đến nơi', 'Luận cương Lênin (7/1920)', 'Giải phóng dân tộc lên trước hết']
  },
  {
    id: 11, issue: 3, issueTitle: 'Vấn đề 3: Cách mạng giải phóng dân tộc (Luận điểm 1, 3, 4)', chapter: 'Chương III',
    type: 'branch', branchCode: 'Luận điểm 3.2', branchTitle: 'Lực lượng đại đoàn kết toàn dân tộc, lấy liên minh công - nông làm nền tảng (LĐ 3 GT)',
    question: 'Phân tích quan điểm của Hồ Chí Minh về lực lượng cách mạng giải phóng dân tộc và lý giải vì sao liên minh công – nông là nền tảng, là gốc của cách mạng.',
    intro: 'Kết hợp truyền thống đoàn kết giữ nước ("chở thuyền là dân, lật thuyền cũng là dân") với nguyên lý Mác - Lênin về vai trò quần chúng, Hồ Chí Minh xác định lực lượng cách mạng là toàn dân tộc trên nền tảng công – nông.',
    points: [
      { title: 'Lực lượng là toàn thể dân tộc Việt Nam yêu nước', detail: 'Có dân là có tất cả; "Cách mệnh là việc chung cả dân chúng chứ không phải việc một hai người", không phân biệt giai cấp, dân tộc, tôn giáo, đảng phái miễn chung mục tiêu giải phóng dân tộc.', evidence: 'Sự lớn mạnh của Mặt trận Việt Minh (1941), Liên Việt (1951) và Mặt trận Tổ quốc Việt Nam.' },
      { title: 'Liên minh công – nông là nền tảng, là gốc cách mạng', detail: 'Công nhân và nông dân là hai giai cấp đông đảo nhất, bị áp bức bóc lột nặng nề nhất nên có tinh thần cách mạng triệt để nhất, đồng thời là lực lượng trực tiếp sản xuất ra của cải nuôi sống xã hội.', evidence: 'Đường Kách mệnh (1927): "Công nông là người chủ cách mệnh, công nông là gốc cách mệnh." Cao trào Xô Viết Nghệ - Tĩnh (1930–1931).' }
    ],
    practice: 'Hiện nay tiếp tục củng cố khối đại đoàn kết trên nền tảng liên minh công – nông – trí thức; sinh viên rèn luyện tinh thần hợp tác, đoàn kết và tôn trọng khác biệt trong tập thể.',
    conclusion: 'Xác định đúng lực lượng toàn dân tộc và nền tảng công – nông là nguồn gốc tạo nên sức mạnh vô địch của cách mạng Việt Nam.',
    keywords: ['Việc chung cả dân chúng', 'Công nông là gốc cách mệnh (1927)', 'Xô Viết Nghệ - Tĩnh', 'Mặt trận Việt Minh (1941)']
  },
  {
    id: 12, issue: 3, issueTitle: 'Vấn đề 3: Cách mạng giải phóng dân tộc (Luận điểm 1, 3, 4)', chapter: 'Chương III',
    type: 'branch', branchCode: 'Luận điểm 3.3', branchTitle: 'Tính chủ động, sáng tạo, khả năng thắng lợi trước chính quốc (LĐ 4 GT)',
    question: 'Phân tích luận điểm sáng tạo đặc sắc nhất của Hồ Chí Minh: Cách mạng giải phóng dân tộc cần chủ động, sáng tạo, có khả năng giành thắng lợi trước cách mạng vô sản ở chính quốc. Rút ra bài học cho sinh viên.',
    intro: 'Vượt lên quan điểm còn hạn chế của Quốc tế Cộng sản đương thời, Hồ Chí Minh khẳng định cách mạng thuộc địa không thụ động mà hoàn toàn có thể chủ động giành thắng lợi trước chính quốc.',
    points: [
      { title: 'Quan hệ bình đẳng, khăng khít – hình ảnh "con đỉa hai vòi"', detail: 'Hai cuộc cách mạng tác động qua lại, không lệ thuộc vào nhau. Chủ nghĩa đế quốc như con đỉa có hai vòi (hút máu vô sản chính quốc và nhân dân thuộc địa) → muốn giết chết phải đồng thời cắt cả hai vòi.', evidence: 'Phương châm "đem sức ta mà tự giải phóng cho ta".' },
      { title: 'Cơ sở khoa học và thực tiễn chứng minh', detail: 'Thuộc địa cung cấp nguyên liệu, thị trường, nhân công sống còn cho đế quốc; mâu thuẫn thuộc địa cực kỳ gay gắt; lực lượng đông đảo và có tinh thần dân tộc sâu sắc khi được chủ nghĩa Mác - Lênin soi đường.', evidence: 'CMT8/1945 thắng lợi trong 15 ngày khi vô sản Pháp chưa giành chính quyền; Điện Biên Phủ 1954 làm sụp đổ chủ nghĩa thực dân cũ.' }
    ],
    practice: 'Sinh viên phát huy tinh thần chủ động, sáng tạo, tự lực tự cường: không ỷ lại, không thụ động chờ đợi, tự tìm tòi tri thức, rèn luyện kỹ năng khởi nghiệp và đổi mới sáng tạo.',
    conclusion: 'Tính chủ động, sáng tạo là đóng góp lý luận xuất sắc nhất của Hồ Chí Minh và là bài học tự cường quý báu cho thế hệ trẻ hôm nay.',
    keywords: ['Vượt lên Quốc tế Cộng sản', 'Con đỉa hai vòi', 'Đem sức ta mà tự giải phóng cho ta', 'CMT8/1945 (15 ngày)']
  },

  // ===================== VẤN ĐỀ 4 =====================
  {
    id: 13, issue: 4, issueTitle: 'Vấn đề 4: Nhà nước dân chủ (Nhà nước của nhân dân & vì nhân dân)', chapter: 'Chương IV',
    type: 'core', branchCode: 'Tổng hợp VĐ 4', branchTitle: 'Cả hai trụ cột: Nhà nước của nhân dân & Nhà nước vì nhân dân',
    question: 'Phân tích quan điểm của Hồ Chí Minh về Nhà nước của nhân dân và Nhà nước vì nhân dân. Từ đó liên hệ với việc xây dựng Nhà nước pháp quyền XHCN ở Việt Nam hiện nay và trách nhiệm của sinh viên.',
    intro: 'Sau Cách mạng Tháng 8/1945, Hồ Chí Minh dày công xây dựng kiểu Nhà nước dân chủ thực sự — Nhà nước của nhân dân, do nhân dân và vì nhân dân, trong đó bản chất của nhân dân và vì nhân dân là hai trụ cột quan trọng nhất.',
    points: [
      { title: 'Luận điểm 1: Nhà nước của nhân dân', detail: 'Mọi quyền lực đều thuộc về nhân dân ("dân là chủ"). Thực thi qua: (a) Dân chủ trực tiếp (hoàn bị nhất); (b) Dân chủ gián tiếp với 3 đặc trưng: quyền lực là thừa ủy quyền (cán bộ là công bộc của dân); nhân dân có quyền kiểm soát, phê bình, bãi miễn, giải tán thiết chế; luật pháp dân chủ là công cụ quyền lực của nhân dân.', evidence: '"Trong nước Việt Nam Dân chủ Cộng hòa của chúng ta, tất cả mọi quyền lực đều là của nhân dân."' },
      { title: 'Luận điểm 2: Nhà nước vì nhân dân', detail: 'Phục vụ lợi ích chính đáng của dân, không đặc quyền đặc lợi, trong sạch, cần kiệm liêm chính. 3 nội dung: mục tiêu mưu cầu tự do hạnh phúc cho dân; thước đo phải "được lòng dân"; cán bộ vừa là người đầy tớ trung thành (chữ Đức) vừa là người lãnh đạo nhân dân (chữ Tài).', evidence: '"Việc gì có lợi cho dân, ta phải hết sức làm. Việc gì có hại cho dân, ta phải hết sức tránh."' }
    ],
    practice: '• Hiện nay: Thực hành "dân biết, dân bàn, dân làm, dân kiểm tra, dân giám sát, dân thụ hưởng"; cải cách hành chính, chuyển đổi số, chính quyền điện tử.\n• Sinh viên: Chấp hành Hiến pháp, pháp luật; thực hiện quyền dân chủ (bầu cử, xây dựng học đường dân chủ); sau này làm việc tận tụy, nói không với cửa quyền, vô cảm.',
    conclusion: 'Tư tưởng Nhà nước của nhân dân và vì nhân dân là nền móng lý luận giúp Nhà nước ta ngày càng gắn bó máu thịt với nhân dân.',
    keywords: ['Dân là chủ', 'Dân chủ trực tiếp & gián tiếp', 'Thừa ủy quyền – Công bộc', 'Được lòng dân', 'Đầy tớ (Đức) & Lãnh đạo (Tài)']
  },
  {
    id: 14, issue: 4, issueTitle: 'Vấn đề 4: Nhà nước dân chủ (Nhà nước của nhân dân & vì nhân dân)', chapter: 'Chương IV',
    type: 'branch', branchCode: 'Luận điểm 4.1', branchTitle: 'Nhà nước của nhân dân (Dân là chủ; Dân chủ trực tiếp & gián tiếp)',
    question: 'Phân tích bản chất "Nhà nước của nhân dân" và làm rõ 2 hình thức thực thi quyền lực (dân chủ trực tiếp, dân chủ gián tiếp) trong tư tưởng Hồ Chí Minh.',
    intro: 'Khác hoàn toàn với nhà nước phong kiến hay thực dân, Nhà nước kiểu mới theo Hồ Chí Minh trước hết là Nhà nước của nhân dân — nơi nhân dân giữ địa vị chủ thể tối cao của quyền lực.',
    points: [
      { title: 'Nguyên lý "dân là chủ" & Dân chủ trực tiếp', detail: 'Tất cả mọi quyền lực trong nhà nước và xã hội đều thuộc về nhân dân. Trong dân chủ trực tiếp, nhân dân trực tiếp quyết định mọi vấn đề hệ trọng của quốc gia — Bác đánh giá đây là hình thức dân chủ hoàn bị nhất.', evidence: '"Trong nước Việt Nam Dân chủ Cộng hòa của chúng ta, tất cả mọi quyền lực đều là của nhân dân."' },
      { title: 'Ba đặc trưng cốt lõi của Dân chủ gián tiếp', detail: '(1) Quyền lực nhà nước là thừa ủy quyền của nhân dân, cán bộ là công bộc gánh vác việc chung cho dân; (2) Nhân dân có quyền kiểm soát, phê bình, bãi miễn đại biểu và giải tán thiết chế đi ngược lợi ích chung; (3) Luật pháp dân chủ là công cụ quyền lực của nhân dân.', evidence: 'Phương châm "dân biết, dân bàn, dân làm, dân kiểm tra, dân giám sát, dân thụ hưởng" hiện nay.' }
    ],
    practice: 'Sinh viên nâng cao ý thức pháp luật, tham gia bầu cử Quốc hội và HĐND các cấp một cách trách nhiệm, đóng góp ý kiến xây dựng môi trường học đường dân chủ.',
    conclusion: 'Thực thi hiệu quả cả dân chủ trực tiếp và gián tiếp bảo đảm quyền làm chủ thực sự của nhân dân.',
    keywords: ['Dân là chủ', 'Dân chủ trực tiếp hoàn bị nhất', 'Thừa ủy quyền', 'Quyền bãi miễn & giám sát', 'Luật pháp là công cụ của dân']
  },
  {
    id: 15, issue: 4, issueTitle: 'Vấn đề 4: Nhà nước dân chủ (Nhà nước của nhân dân & vì nhân dân)', chapter: 'Chương IV',
    type: 'branch', branchCode: 'Luận điểm 4.2', branchTitle: 'Nhà nước vì nhân dân (Mục tiêu, Thước đo & Hai vai trò của cán bộ)',
    question: 'Phân tích bản chất "Nhà nước vì nhân dân" và mối quan hệ thống nhất giữa hai vai trò "người đầy tớ thật trung thành" và "người lãnh đạo nhân dân" của cán bộ theo tư tưởng Hồ Chí Minh.',
    intro: 'Trong tư tưởng Hồ Chí Minh, Nhà nước vì nhân dân là nhà nước phục vụ lợi ích chính đáng của dân, không có đặc quyền đặc lợi, với đội ngũ cán bộ thống nhất hai vai trò đầy tớ và lãnh đạo.',
    points: [
      { title: 'Mục tiêu phục vụ dân và thước đo "được lòng dân"', detail: 'Mục tiêu là mưu cầu tự do, hạnh phúc cho nhân dân; thước đo là "dân tin, dân mến, dân yêu", đặt quyền lợi của dân lên trên hết thảy, chí công vô tư.', evidence: '"Việc gì có lợi cho dân, ta phải hết sức làm. Việc gì có hại cho dân, ta phải hết sức tránh."' },
      { title: 'Sự thống nhất giữa vai trò Đầy tớ (chữ Đức) và Lãnh đạo (chữ Tài)', detail: 'Là người đầy tớ thì trọng chữ Đức: trung thành, tận tụy, cần kiệm liêm chính, lo trước thiên hạ vui sau thiên hạ. Là người lãnh đạo thì trọng chữ Tài: minh mẫn, sáng suốt, nhìn xa trông rộng, trọng dụng hiền tài, ra quyết sách đúng bảo vệ lợi ích lâu dài của dân.', evidence: 'Cải cách hành chính, chính quyền điện tử lấy sự hài lòng của người dân làm thước đo.' }
    ],
    practice: 'Sinh viên rèn luyện đồng thời cả Đức và Tài; trong hoạt động Đoàn – Hội hay công việc tương lai luôn tận tụy phục vụ, nói không với thái độ cửa quyền, vô cảm.',
    conclusion: 'Sự thống nhất giữa chữ Đức của người đầy tớ và chữ Tài của người lãnh đạo làm nên bản chất nhân văn của Nhà nước vì nhân dân.',
    keywords: ['Lợi cho dân hết sức làm', 'Được lòng dân', 'Đầy tớ trung thành (Đức)', 'Người lãnh đạo (Tài)']
  },

  // ===================== VẤN ĐỀ 5 =====================
  {
    id: 16, issue: 5, issueTitle: 'Vấn đề 5: Nhà nước trong sạch, vững mạnh & phòng, chống tiêu cực', chapter: 'Chương IV',
    type: 'core', branchCode: 'Tổng hợp VĐ 5', branchTitle: 'Biểu hiện tiêu cực – Nguyên nhân – 5 Biện pháp phòng, chống',
    question: 'Phân tích tư tưởng Hồ Chí Minh về phòng, chống tiêu cực để xây dựng Nhà nước trong sạch, vững mạnh. Liên hệ với công cuộc phòng, chống tham nhũng, tiêu cực hiện nay và trách nhiệm của sinh viên.',
    intro: 'Hồ Chí Minh sớm cảnh báo bất kỳ ai nắm quyền lực cũng có nguy cơ tha hóa, lạm quyền nếu thiếu kiểm soát và rèn luyện. Do đó, phòng, chống tiêu cực là nhiệm vụ sống còn giữ vững uy tín của Đảng và niềm tin nhân dân.',
    points: [
      { title: 'Luận điểm 1: Ba nhóm biểu hiện tiêu cực chủ yếu', detail: '(1) Đặc quyền, đặc lợi: cậy quyền, cửa quyền, hách dịch, vơ vét của công; (2) Tham ô, lãng phí, quan liêu: Bác gọi là "giặc nội xâm", "bạn đồng minh của thực dân, phong kiến", nguy hiểm hơn giặc ngoại xâm; (3) Tư túng, chia rẽ, kiêu ngạo: kéo bè kết phái, cục bộ địa phương.', evidence: 'Cảnh báo kinh điển coi tham ô, lãng phí, quan liêu là "giặc nội xâm" phá hoại từ bên trong.' },
      { title: 'Luận điểm 2: Nguyên nhân nảy sinh tiêu cực', detail: '• Chủ quan (cốt lõi): "căn bệnh mẹ" chủ nghĩa cá nhân, thiếu tu dưỡng đạo đức.\n• Khách quan: công tác cán bộ và tổ chức chưa khoa học, phối hợp Đảng – Nhà nước chưa chặt, trình độ xã hội còn thấp, tàn dư chế độ cũ, âm mưu mua chuộc của thế lực thù địch.', evidence: 'Chủ nghĩa cá nhân đặt lợi ích riêng lên trên lợi ích chung.' },
      { title: 'Luận điểm 3: Năm biện pháp cơ bản phòng, chống tiêu cực', detail: '(1) Phát huy dân chủ, quyền giám sát của nhân dân; (2) Giữ nghiêm kỷ cương, pháp luật (không vùng cấm, không ngoại lệ); (3) Lấy giáo dục đạo đức, tự phê bình & phê bình làm chủ yếu; (4) Đề cao tính nêu gương (chức càng cao trách nhiệm càng lớn); (5) Phát huy sức mạnh chủ nghĩa yêu nước.', evidence: 'Kết hợp đồng bộ giữa "xây" (giáo dục, nêu gương, dân chủ) và "chống" (pháp luật nghiêm minh).' }
    ],
    practice: '• Hiện nay: Đấu tranh phòng, chống tham nhũng quyết liệt, kiên trì, không ngừng nghỉ, không vùng cấm, không ngoại lệ.\n• Sinh viên: Trung thực học tập & thi cử (không gian lận, chạy điểm, đạo văn); sống tiết kiệm chống lãng phí; mạnh dạn phê bình tiêu cực trong lớp, Đoàn – Hội.',
    conclusion: 'Thực hiện đồng bộ 5 biện pháp của Bác là chìa khóa xây dựng bộ máy công quyền liêm chính, hiệu lực, hiệu quả.',
    keywords: ['3 nhóm tiêu cực', 'Giặc nội xâm', 'Bệnh mẹ: chủ nghĩa cá nhân', '5 biện pháp đồng bộ', 'Không vùng cấm, không ngoại lệ']
  },
  {
    id: 17, issue: 5, issueTitle: 'Vấn đề 5: Nhà nước trong sạch, vững mạnh & phòng, chống tiêu cực', chapter: 'Chương IV',
    type: 'branch', branchCode: 'Luận điểm 5.1', branchTitle: 'Ba nhóm tiêu cực & bản chất "giặc nội xâm" (tham ô, lãng phí, quan liêu)',
    question: 'Tại sao Hồ Chí Minh gọi tham ô, lãng phí, quan liêu là "giặc nội xâm" nguy hiểm hơn cả giặc ngoại xâm? Phân tích 3 nhóm tiêu cực cần phòng, chống trong Nhà nước.',
    intro: 'Trong tư tưởng xây dựng Nhà nước trong sạch, Hồ Chí Minh chỉ mặt đặt tên ba nhóm tiêu cực nguy hiểm, đặc biệt cảnh báo về thứ "giặc ở trong lòng".',
    points: [
      { title: 'Ba nhóm biểu hiện tiêu cực trong bộ máy Nhà nước', detail: '(1) Đặc quyền, đặc lợi (cửa quyền, hách dịch, lạm quyền); (2) Tham ô (lấy của công làm của tư), lãng phí (tiêu xài bừa bãi tiền bạc, thời gian, sức dân), quan liêu (xa rời thực tiễn, xa dân); (3) Tư túng, chia rẽ, kiêu ngạo (bè phái, cục bộ).', evidence: 'Cả ba nhóm đều làm xói mòn uy tín Chính phủ và sức mạnh đoàn kết.' },
      { title: 'Vì sao tham ô, lãng phí, quan liêu là "giặc nội xâm" nguy hiểm hơn giặc ngoại xâm?', detail: 'Vì nó là "bạn đồng minh của thực dân, phong kiến", âm thầm phá hoại đạo đức cách mạng, làm rỗng ngân khố quốc gia và suy yếu bộ máy nhà nước từ bên trong.', evidence: 'Nhiều vụ án tham nhũng lớn bị xử lý nghiêm minh cho thấy tác hại nặng nề nếu không chặn đứng từ sớm.' }
    ],
    practice: 'Sinh viên nhận diện và tránh xa thói lãng phí thời gian, tài nguyên chung, bệnh hình thức và gian lận trong học tập.',
    conclusion: 'Nhận diện rõ 3 nhóm tiêu cực và bản chất "giặc nội xâm" là bước đầu tiên để giữ vững sự trong sạch của Nhà nước.',
    keywords: ['Đặc quyền đặc lợi', 'Tham ô – Lãng phí – Quan liêu', 'Giặc nội xâm', 'Tư túng, chia rẽ, kiêu ngạo']
  },
  {
    id: 18, issue: 5, issueTitle: 'Vấn đề 5: Nhà nước trong sạch, vững mạnh & phòng, chống tiêu cực', chapter: 'Chương IV',
    type: 'branch', branchCode: 'Luận điểm 5.2', branchTitle: 'Nguyên nhân nảy sinh tiêu cực (Chủ quan & Khách quan)',
    question: 'Phân tích nguyên nhân chủ quan và khách quan nảy sinh tiêu cực trong bộ máy Nhà nước theo tư tưởng Hồ Chí Minh. Vì sao Người coi chủ nghĩa cá nhân là "căn bệnh mẹ"?',
    intro: 'Để trị tận gốc các căn bệnh tiêu cực trong bộ máy công quyền, Hồ Chí Minh đã phân tích khoa học cả nguyên nhân chủ quan lẫn khách quan.',
    points: [
      { title: 'Nguyên nhân chủ quan (cốt lõi): "Căn bệnh mẹ" chủ nghĩa cá nhân', detail: 'Bắt nguồn từ việc cán bộ thiếu ý thức tu dưỡng, rèn luyện đạo đức cách mạng, đặt lợi ích riêng lên trên lợi ích chung — từ đó đẻ ra tham ô, lãng phí, quan liêu, đặc quyền đặc lợi.', evidence: 'Tư tưởng Hồ Chí Minh khẳng định muốn chống tiêu cực phải quét sạch chủ nghĩa cá nhân.' },
      { title: 'Nguyên nhân khách quan', detail: 'Công tác cán bộ và tổ chức vận hành bộ máy chưa thật khoa học; phối hợp Đảng – Nhà nước chưa chặt; trình độ phát triển xã hội còn thấp; tàn dư chế độ cũ; âm mưu chống phá, mua chuộc của các thế lực thù địch.', evidence: 'Đòi hỏi phải kết hợp vừa tu dưỡng cá nhân vừa hoàn thiện cơ chế quản lý.' }
    ],
    practice: 'Mỗi sinh viên tự soi, tự sửa hằng ngày, kiềm chế tâm lý vị kỷ, đặt lợi ích tập thể lên trên lợi ích cá nhân hẹp hòi.',
    conclusion: 'Chỉ rõ cả hai nhóm nguyên nhân giúp giải pháp phòng, chống tiêu cực vừa trúng gốc tư tưởng vừa chặt chẽ về thể chế.',
    keywords: ['Bệnh mẹ: chủ nghĩa cá nhân', '5 nguyên nhân khách quan', 'Tự tu dưỡng & hoàn thiện cơ chế']
  },
  {
    id: 19, issue: 5, issueTitle: 'Vấn đề 5: Nhà nước trong sạch, vững mạnh & phòng, chống tiêu cực', chapter: 'Chương IV',
    type: 'branch', branchCode: 'Luận điểm 5.3', branchTitle: 'Năm biện pháp cơ bản phòng, chống tiêu cực trong Nhà nước',
    question: 'Trình bày 5 biện pháp cơ bản phòng, chống tiêu cực trong Nhà nước theo Hồ Chí Minh và liên hệ trách nhiệm chống tiêu cực, gian lận học thuật của sinh viên.',
    intro: 'Trên cơ sở nhận diện rõ biểu hiện và nguyên nhân tiêu cực, Hồ Chí Minh đề ra hệ thống năm biện pháp đồng bộ, thiết thực để làm trong sạch bộ máy Nhà nước.',
    points: [
      { title: 'Năm biện pháp đồng bộ của Hồ Chí Minh', detail: '(1) Phát huy dân chủ rộng rãi, phát huy quyền giám sát của nhân dân; (2) Giữ nghiêm kỷ cương, pháp luật, xử lý công bằng không vùng cấm, không ngoại lệ; (3) Lấy giáo dục đạo đức, cảm hóa, tự phê bình & phê bình làm chủ yếu, lâu dài; (4) Đề cao tính nêu gương — cán bộ chức vụ càng cao trách nhiệm nêu gương càng lớn; (5) Phát huy sức mạnh chủ nghĩa yêu nước chống thói hư tật xấu.', evidence: 'Công cuộc phòng, chống tham nhũng, tiêu cực của Đảng và Nhà nước hiện nay vận dụng trực tiếp tinh thần "không vùng cấm, không ngoại lệ".' }
    ],
    practice: 'Sinh viên thực hành chống tiêu cực ngay từ việc nhỏ: trung thực trong thi cử, không chạy điểm, không đạo văn; tiết kiệm tài nguyên nhà trường; mạnh dạn phê bình sai trái và không tiếp tay cho hành vi thiếu minh bạch.',
    conclusion: 'Năm biện pháp đồng bộ kết hợp nhuần nhuyễn giữa dân chủ, pháp luật, giáo dục và nêu gương là giải pháp căn bản xây dựng Nhà nước liêm chính.',
    keywords: ['Phát huy dân chủ', 'Kỷ cương pháp luật', 'Giáo dục đạo đức làm chủ yếu', 'Cán bộ nêu gương', 'Chủ nghĩa yêu nước']
  },

  // ===================== VẤN ĐỀ 6 =====================
  {
    id: 20, issue: 6, issueTitle: 'Vấn đề 6: Đại đoàn kết toàn dân tộc (Vai trò và Điều kiện)', chapter: 'Chương V',
    type: 'core', branchCode: 'Tổng hợp VĐ 6', branchTitle: 'Toàn bộ Vai trò (2 LĐ) và Điều kiện (4 ĐK) đại đoàn kết',
    question: 'Phân tích tư tưởng Hồ Chí Minh về vai trò của đại đoàn kết toàn dân tộc và các điều kiện để xây dựng khối đại đoàn kết toàn dân tộc. Liên hệ thực tiễn hiện nay và vai trò của sinh viên.',
    intro: 'Đại đoàn kết toàn dân tộc là truyền thống quý báu và nguồn sức mạnh vô địch của dân tộc Việt Nam. Hồ Chí Minh đã nâng tư tưởng đại đoàn kết lên tầm khoa học và nghệ thuật lãnh đạo cách mạng, chỉ rõ vai trò chiến lược và bốn điều kiện cốt lõi.',
    points: [
      { title: 'Nội dung 1 – Vai trò (2 luận điểm)', detail: '(1) Ý nghĩa chiến lược, quyết định thành công của cách mạng: chiến lược lâu dài, nhất quán, không phải thủ đoạn nhất thời ("điểm mẹ"); (2) Mục tiêu, nhiệm vụ hàng đầu: quán triệt trong mọi đường lối của Đảng, đồng thời là đòi hỏi khách quan từ quần chúng.', evidence: '"Đoàn kết, đoàn kết, đại đoàn kết. Thành công, thành công, đại thành công." Lễ ra mắt Đảng Lao động VN (3/3/1951): 8 chữ "ĐOÀN KẾT TOÀN DÂN, PHỤNG SỰ TỔ QUỐC."' },
      { title: 'Nội dung 2 – Bốn điều kiện xây dựng khối đại đoàn kết', detail: '(1) Lấy lợi ích chung (độc lập, tự do, hạnh phúc của dân) làm điểm quy tụ, tôn trọng lợi ích khác biệt chính đáng; (2) Kế thừa truyền thống yêu nước, nhân nghĩa, đoàn kết; (3) Có lòng khoan dung, độ lượng ("năm ngón tay"); (4) Có niềm tin vào nhân dân ("nước lấy dân làm gốc").', evidence: '"Nếu nước được độc lập mà dân không được hưởng hạnh phúc, tự do thì độc lập cũng chẳng có nghĩa lý gì." Hình ảnh "Năm ngón tay có ngón vắn ngón dài".' }
    ],
    practice: '• Hiện nay: Phát huy Mặt trận Tổ quốc VN gắn kết 54 dân tộc, tôn giáo và kiều bào; tỏa sáng trong phòng chống dịch bệnh, bão lũ.\n• Sinh viên: Lắng nghe, tôn trọng khác biệt khi làm việc nhóm; bao dung, không kỳ thị; tích cực thiện nguyện và lan tỏa năng lượng tích cực trên mạng xã hội.',
    conclusion: 'Giữ vững và phát huy khối đại đoàn kết toàn dân tộc trên nền tảng công – nông – trí thức giúp đất nước vượt qua mọi thử thách, phát triển hùng cường.',
    keywords: ['Chiến lược – Điểm mẹ', '8 chữ 3/3/1951', 'Lợi ích chung', 'Khoan dung – 5 ngón tay', 'Tin dân – Lấy dân làm gốc']
  },
  {
    id: 21, issue: 6, issueTitle: 'Vấn đề 6: Đại đoàn kết toàn dân tộc (Vai trò và Điều kiện)', chapter: 'Chương V',
    type: 'branch', branchCode: 'Luận điểm 6.1', branchTitle: 'Vai trò của đại đoàn kết toàn dân tộc (Chiến lược & Mục tiêu hàng đầu)',
    question: 'Phân tích vai trò có ý nghĩa chiến lược và là mục tiêu, nhiệm vụ hàng đầu của đại đoàn kết toàn dân tộc trong tư tưởng Hồ Chí Minh.',
    intro: 'Trong nghệ thuật lãnh đạo cách mạng của Hồ Chí Minh, đại đoàn kết toàn dân tộc giữ vị trí đặc biệt quan trọng, vừa là chiến lược lâu dài vừa là mục tiêu, nhiệm vụ hàng đầu.',
    points: [
      { title: 'Vấn đề có ý nghĩa chiến lược, quyết định thành công của cách mạng', detail: 'Là chiến lược nhất quán xuyên suốt cả cách mạng dân tộc dân chủ lẫn cách mạng XHCN, tuyệt đối không phải thủ đoạn chính trị nhất thời. Phương pháp tập hợp có thể linh hoạt nhưng chủ trương đại đoàn kết là bất biến.', evidence: '"Đoàn kết là sức mạnh, là then chốt của thành công", là "điểm mẹ". "Đoàn kết, đoàn kết, đại đoàn kết. Thành công, thành công, đại thành công."' },
      { title: 'Mục tiêu, nhiệm vụ hàng đầu của cách mạng Việt Nam', detail: 'Phải được quán triệt trong mọi đường lối, chủ trương, chính sách của Đảng; là đòi hỏi khách quan từ quần chúng nhân dân được Đảng thức tỉnh, tập hợp thành sức mạnh có tổ chức.', evidence: 'Ngày 3/3/1951, Bác tuyên bố mục đích của Đảng Lao động Việt Nam gồm 8 chữ: "ĐOÀN KẾT TOÀN DÂN, PHỤNG SỰ TỔ QUỐC."' }
    ],
    practice: 'Mặt trận Tổ quốc gắn kết 54 dân tộc, các tôn giáo và đồng bào ở nước ngoài; sinh viên góp phần củng cố tinh thần đoàn kết ngay từ lớp học và cộng đồng.',
    conclusion: 'Khẳng định đúng vai trò chiến lược và mục tiêu hàng đầu của đại đoàn kết là bí quyết làm nên mọi thắng lợi của cách mạng Việt Nam.',
    keywords: ['Chiến lược lâu dài, bất biến', 'Điểm mẹ', 'Đại đoàn kết – Đại thành công', '8 chữ 3/3/1951']
  },
  {
    id: 22, issue: 6, issueTitle: 'Vấn đề 6: Đại đoàn kết toàn dân tộc (Vai trò và Điều kiện)', chapter: 'Chương V',
    type: 'branch', branchCode: 'Luận điểm 6.2', branchTitle: 'Bốn điều kiện xây dựng khối đại đoàn kết toàn dân tộc',
    question: 'Phân tích 4 điều kiện xây dựng khối đại đoàn kết toàn dân tộc theo tư tưởng Hồ Chí Minh và làm rõ ý nghĩa hình ảnh "Năm ngón tay có ngón vắn ngón dài".',
    intro: 'Để biến chủ trương đại đoàn kết thành sức mạnh hiện thực, Hồ Chí Minh chỉ ra bốn điều kiện nền tảng mang đậm tính nhân văn và thực tiễn.',
    points: [
      { title: 'Điều kiện 1 & 2: Lợi ích chung & Truyền thống yêu nước nhân nghĩa', detail: '(1) Lấy lợi ích chung (độc lập dân tộc, tự do, hạnh phúc của dân) làm mẫu số quy tụ, đồng thời tôn trọng lợi ích khác biệt chính đáng; (2) Kế thừa truyền thống yêu nước, nhân nghĩa, đoàn kết hàng nghìn năm của dân tộc.', evidence: '"Nếu nước được độc lập mà dân không được hưởng hạnh phúc, tự do thì độc lập cũng chẳng có nghĩa lý gì."' },
      { title: 'Điều kiện 3 & 4: Khoan dung độ lượng ("5 ngón tay") & Niềm tin vào nhân dân', detail: '(3) Trân trọng phần thiện dù nhỏ nhất ở mỗi người, dùng tình thân ái cảm hóa người lầm đường biết hối cải — như năm ngón tay vắn dài đều họp lại nơi bàn tay, đều là con Lạc cháu Hồng; (4) Yêu dân, tin dân, dựa vào dân ("nước lấy dân làm gốc", "chở thuyền và lật thuyền cũng là dân").', evidence: 'Hình ảnh "Năm ngón tay cũng có ngón vắn ngón dài..." và nguyên lý cách mạng là sự nghiệp quần chúng.' }
    ],
    practice: 'Sinh viên tôn trọng khác biệt vùng miền, hoàn cảnh khi học tập và làm việc nhóm; giữ thái độ bao dung, không kỳ thị và lan tỏa điều tích cực trên mạng xã hội.',
    conclusion: 'Bốn điều kiện trên là kim chỉ nam giữ vững sự đồng thuận xã hội và sức mạnh tổng hợp của khối đại đoàn kết.',
    keywords: ['Mẫu số chung lợi ích', 'Truyền thống nhân nghĩa', 'Khoan dung – 5 ngón tay', 'Tin dân – Lấy dân làm gốc']
  },

  // ===================== VẤN ĐỀ 7 =====================
  {
    id: 23, issue: 7, issueTitle: 'Vấn đề 7: Nguyên tắc đoàn kết quốc tế', chapter: 'Chương V',
    type: 'core', branchCode: 'Tổng hợp VĐ 7', branchTitle: 'Cả hai nguyên tắc đoàn kết quốc tế',
    question: 'Phân tích tư tưởng Hồ Chí Minh về các nguyên tắc đoàn kết quốc tế. Từ đó liên hệ với đường lối đối ngoại của Việt Nam hiện nay và trách nhiệm của sinh viên trong bối cảnh hội nhập quốc tế.',
    intro: 'Để kết hợp sức mạnh dân tộc với sức mạnh thời đại, Hồ Chí Minh đặc biệt coi trọng đoàn kết quốc tế nhưng khẳng định phải tuân thủ hai nguyên tắc cốt lõi: thống nhất mục tiêu, lợi ích, có lý, có tình và độc lập, tự chủ.',
    points: [
      { title: 'Luận điểm 1: Thống nhất mục tiêu và lợi ích, có lý, có tình', detail: 'Tìm điểm tương đồng về mục tiêu, lợi ích; kết hợp lợi ích dân tộc với nghĩa vụ quốc tế. Chiến lược với 3 đối tượng: (1) Phong trào CS&CN quốc tế: ĐLDT gắn CNXH trên nền tảng Mác - Lênin; (2) Các dân tộc trên thế giới: độc lập, tự do, bình đẳng; (3) Lực lượng hòa bình tiến bộ: hòa bình chống xâm lược, hòa hiếu kết hợp nhân đạo cộng sản.', evidence: 'Mặt trận nhân dân thế giới rộng lớn ủng hộ Việt Nam trong hai cuộc kháng chiến chống Pháp và Mỹ.' },
      { title: 'Luận điểm 2: Độc lập, tự chủ, tự lực, tự cường', detail: 'Nội lực là yếu tố quyết định, ngoại lực chỉ phát huy khi nội lực vững mạnh ("tự lực cánh sinh, dựa vào sức mình là chính"). Đảng phải có đường lối độc lập, tự chủ; các Đảng lớn nhỏ đều bình đẳng, tôn trọng lẫn nhau.', evidence: 'Hình ảnh "nội lực là cái chiêng, ngoại giao là cái tiếng — chiêng có to thì tiếng mới vang xa." Tranh thủ viện trợ Liên Xô, Trung Quốc, các nước XHCN làm nên đại thắng 1954 & 1975.' }
    ],
    practice: '• Đối ngoại hiện nay: Độc lập, tự chủ, hòa bình, hợp tác, đa phương hóa, đa dạng hóa; Việt Nam là bạn, đối tác tin cậy và thành viên có trách nhiệm.\n• Sinh viên: Trau dồi ngoại ngữ, kỹ năng số, văn hóa đa quốc gia; giao lưu cởi mở có lý có tình, quảng bá văn hóa Việt; tiếp thu chọn lọc tri thức nhân loại mà không đánh mất bản sắc.',
    conclusion: 'Hai nguyên tắc đoàn kết quốc tế là di sản ngoại giao quý báu tiếp tục nâng cao vị thế Việt Nam trên trường quốc tế.',
    keywords: ['Thống nhất mục tiêu, có lý có tình', '3 đối tượng quốc tế', 'Độc lập, tự chủ, tự lực cánh sinh', 'Chiêng to tiếng mới vang xa']
  },
  {
    id: 24, issue: 7, issueTitle: 'Vấn đề 7: Nguyên tắc đoàn kết quốc tế', chapter: 'Chương V',
    type: 'branch', branchCode: 'Luận điểm 7.1', branchTitle: 'Thống nhất mục tiêu, lợi ích, có lý, có tình (3 đối tượng quốc tế)',
    question: 'Phân tích nguyên tắc "thống nhất mục tiêu và lợi ích, có lý, có tình" cùng chiến lược đoàn kết với 3 đối tượng quốc tế của Hồ Chí Minh.',
    intro: 'Đoàn kết quốc tế trong tư tưởng Hồ Chí Minh không phải sự tập hợp tùy tiện mà dựa trên cơ sở tìm kiếm điểm tương đồng về mục tiêu, lợi ích và ứng xử có lý, có tình với từng đối tượng.',
    points: [
      { title: 'Nguyên tắc chung: Tìm điểm tương đồng & kết hợp nghĩa vụ quốc tế', detail: 'Đặt cách mạng Việt Nam trong bối cảnh thời đại, kết hợp hài hòa lợi ích dân tộc với trào lưu cách mạng thế giới và nghĩa vụ quốc tế đối với nhân loại.', evidence: 'Sức lan tỏa của tư tưởng hòa bình dựa trên công lý của Bác.' },
      { title: 'Chiến lược với 3 đối tượng cụ thể', detail: '(1) Phong trào CS & công nhân quốc tế: giương cao ngọn cờ ĐLDT gắn CNXH trên nền tảng Mác - Lênin, chủ nghĩa quốc tế vô sản, có lý có tình; (2) Các dân tộc trên thế giới: ngọn cờ độc lập, tự do, bình đẳng, ủng hộ giải phóng dân tộc; (3) Lực lượng tiến bộ yêu chuộng hòa bình: ngọn cờ hòa bình, chống chiến tranh xâm lược, kết hợp truyền thống hòa hiếu với nhân đạo cộng sản.', evidence: 'Hình thành mặt trận nhân dân thế giới rộng lớn ủng hộ Việt Nam trong hai cuộc kháng chiến.' }
    ],
    practice: 'Sinh viên khi giao lưu quốc tế hay tham gia mạng xã hội xuyên biên giới giữ thái độ cởi mở, tôn trọng khác biệt, có lý có tình và tích cực quảng bá nét đẹp văn hóa Việt Nam.',
    conclusion: 'Ứng xử có lý, có tình trên nền tảng mục tiêu chung là nghệ thuật ngoại giao giúp Việt Nam mở rộng tối đa bạn bè quốc tế.',
    keywords: ['Có lý, có tình', '3 ngọn cờ – 3 đối tượng', 'Truyền thống hòa hiếu', 'Mặt trận nhân dân thế giới']
  },
  {
    id: 25, issue: 7, issueTitle: 'Vấn đề 7: Nguyên tắc đoàn kết quốc tế', chapter: 'Chương V',
    type: 'branch', branchCode: 'Luận điểm 7.2', branchTitle: 'Độc lập, tự chủ, tự lực, tự cường (Nội lực là cái chiêng)',
    question: 'Phân tích nguyên tắc "độc lập, tự chủ, tự lực, tự cường" trong đoàn kết quốc tế theo tư tưởng Hồ Chí Minh và làm rõ ý nghĩa câu ví "chiêng có to thì tiếng mới vang xa".',
    intro: 'Hồ Chí Minh luôn coi trọng sự ủng hộ của bạn bè quốc tế nhưng đặt ra nguyên tắc bất di bất dịch: không lệ thuộc, phải dựa vào nội lực và giữ vững độc lập, tự chủ.',
    points: [
      { title: 'Nội lực quyết định – "Tự lực cánh sinh, dựa vào sức mình là chính"', detail: 'Ngoại lực chỉ phát huy tác dụng khi nội lực dân tộc vững mạnh. Hình ảnh "nội lực là cái chiêng, ngoại giao và ủng hộ quốc tế là cái tiếng — chiêng có to thì tiếng mới vang xa".', evidence: '"Một dân tộc không tự lực cánh sinh mà cứ ngồi chờ sự giúp đỡ của bên ngoài thì không xứng đáng được hưởng độc lập."' },
      { title: 'Đường lối độc lập, tự chủ của Đảng', detail: 'Độc lập nghĩa là tự điều khiển mọi công việc của mình, không có sự can thiệp bên ngoài; các Đảng dù lớn hay nhỏ đều bình đẳng, tôn trọng lẫn nhau.', evidence: 'Tranh thủ hiệu quả viện trợ từ Liên Xô, Trung Quốc và các nước XHCN làm nên đại thắng 1954 và 1975.' }
    ],
    practice: 'Việt Nam hội nhập sâu rộng nhưng giữ vững chủ quyền; sinh viên giữ tinh thần tự lực tự cường, tiếp thu chọn lọc tri thức nhân loại mà không đánh mất bản sắc dân tộc.',
    conclusion: 'Độc lập, tự chủ là bản lĩnh giúp Việt Nam hội nhập mà không hòa tan, chủ động nắm giữ vận mệnh quốc gia.',
    keywords: ['Nội lực là cái chiêng', 'Tự lực cánh sinh', 'Đường lối độc lập, tự chủ', 'Hội nhập không hòa tan']
  },

  // ===================== VẤN ĐỀ 8 =====================
  {
    id: 26, issue: 8, issueTitle: 'Vấn đề 8: Vai trò và các chuẩn mực đạo đức cách mạng', chapter: 'Chương VI',
    type: 'core', branchCode: 'Tổng hợp VĐ 8', branchTitle: 'Vai trò đạo đức (3 khía cạnh) & 4 chuẩn mực đạo đức cách mạng',
    question: 'Phân tích quan điểm của Hồ Chí Minh về vai trò và các chuẩn mực đạo đức cách mạng. Liên hệ với việc tu dưỡng, rèn luyện đạo đức của sinh viên hiện nay.',
    intro: 'Chủ tịch Hồ Chí Minh luôn coi đạo đức là nền tảng của con người và xã hội. Tư tưởng đạo đức của Người thể hiện rõ qua việc khẳng định vai trò làm gốc của đạo đức và hệ thống bốn chuẩn mực đạo đức cách mạng.',
    points: [
      { title: 'Nội dung 1 – Vai trò đạo đức (3 khía cạnh)', detail: '(1) Là cái gốc, nền tảng tinh thần của người cách mạng; (2) Tạo sức mạnh nội sinh giúp gánh nặng, đi xa, tránh biến chất trước cám dỗ; (3) Thước đo lòng cao thượng và nền tảng tạo niềm tin nhân dân (gắn Đức với Tài, coi Đức là gốc).', evidence: 'Sửa đổi lối làm việc (1947): "Cũng như sông thì có nguồn mới có nước... Cây phải có gốc... Người cách mạng phải có đạo đức, không có đạo đức thì dù tài giỏi mấy cũng không lãnh đạo được nhân dân."' },
      { title: 'Nội dung 2 – Bốn chuẩn mực đạo đức cách mạng', detail: '(1) Trung với nước, hiếu với dân (bao trùm, quan trọng nhất); (2) Cần, kiệm, liêm, chính, chí công vô tư (nội dung cốt lõi hằng ngày — như bốn mùa, bốn phương); (3) Thương yêu con người, sống có tình có nghĩa (trước hết cho người nghèo khổ, nghiêm khắc với mình, khoan dung với người); (4) Tinh thần quốc tế trong sáng ("bốn phương vô sản đều là anh em").', evidence: 'Bác lập hũ gạo cứu đói năm 1945, nhường áo ấm cho tù binh Pháp, căn dặn "phải có tình đồng chí thương yêu lẫn nhau".' }
    ],
    practice: '• Thực tiễn: Chống suy thoái đạo đức, lối sống thực dụng, vô cảm trong kinh tế thị trường.\n• Sinh viên: Học tập tốt, hiếu thảo cha mẹ, kính trọng thầy cô; thực hành cần kiệm liêm chính trên giảng đường (tự học, tiết kiệm, không đạo văn, không gian lận thi cử); sống tình nghĩa qua thiện nguyện, hiến máu nhân đạo.',
    conclusion: 'Vai trò làm gốc và bốn chuẩn mực đạo đức cách mạng là hệ giá trị bền vững để mỗi sinh viên tự hoàn thiện nhân cách.',
    keywords: ['Sông có nguồn, cây có gốc', 'Gắn Đức với Tài', 'Trung với nước, hiếu với dân', 'Cần kiệm liêm chính – Chí công vô tư', 'Thương yêu con người', 'Quốc tế trong sáng']
  },
  {
    id: 27, issue: 8, issueTitle: 'Vấn đề 8: Vai trò và các chuẩn mực đạo đức cách mạng', chapter: 'Chương VI',
    type: 'branch', branchCode: 'Luận điểm 8.1', branchTitle: 'Vai trò của đạo đức cách mạng (Cái gốc, Sức mạnh nội sinh, Thước đo)',
    question: 'Phân tích và chứng minh luận điểm của Hồ Chí Minh: "Đạo đức là gốc, là nền tảng tinh thần của người cách mạng" qua hình ảnh "sông có nguồn, cây có gốc" (Sửa đổi lối làm việc, 1947).',
    intro: 'Trong toàn bộ di sản tư tưởng Hồ Chí Minh, đạo đức luôn được đặt ở vị trí nền tảng hàng đầu, quyết định sự thành bại của người cách mạng.',
    points: [
      { title: 'Đạo đức là cái gốc, nền tảng tinh thần và sức mạnh nội sinh', detail: 'Không có đạo đức thì dù tài giỏi mấy cũng không lãnh đạo được nhân dân. Đạo đức tạo sức mạnh nội sinh giúp người cách mạng vượt gian khổ, tránh hủ hóa, biến chất trước cám dỗ.', evidence: 'Sửa đổi lối làm việc (1947): "Cũng như sông thì có nguồn mới có nước, không có nguồn thì sông cạn. Cây phải có gốc, không có gốc thì cây héo..."' },
      { title: 'Thước đo lòng cao thượng & thống nhất Đức với Tài', detail: 'Nhân dân không yêu mến ai chỉ vì trên trán viết chữ cộng sản, mà vì tư cách và đạo đức tốt. Đức là gốc, Tài phải gắn chặt trên nền tảng đạo đức.', evidence: 'Mối quan hệ biện chứng Đức – Tài trong công tác cán bộ và giáo dục thế hệ trẻ.' }
    ],
    practice: 'Sinh viên không chỉ chạy theo điểm số hay kỹ năng chuyên môn mà phải rèn luyện đạo đức nghề nghiệp, lối sống trung thực, chống chủ nghĩa cá nhân và sự vô cảm.',
    conclusion: 'Khẳng định đạo đức là gốc nhắc nhở mỗi người phải luôn lấy tu dưỡng đạo đức làm nền tảng cho mọi tài năng và cống hiến.',
    keywords: ['Sửa đổi lối làm việc (1947)', 'Sông có nguồn, cây có gốc', 'Sức mạnh nội sinh', 'Gắn Đức với Tài']
  },
  {
    id: 28, issue: 8, issueTitle: 'Vấn đề 8: Vai trò và các chuẩn mực đạo đức cách mạng', chapter: 'Chương VI',
    type: 'branch', branchCode: 'Luận điểm 8.2', branchTitle: 'Chuẩn mực 1: Trung với nước, hiếu với dân',
    question: 'Phân tích sự kế thừa và phát triển mới của Hồ Chí Minh trong chuẩn mực "Trung với nước, hiếu với dân". Vì sao đây là phẩm chất đạo đức bao trùm và quan trọng nhất?',
    intro: 'Kế thừa đạo đức truyền thống nhưng thổi vào nội dung cách mạng mới, Hồ Chí Minh xác lập "trung với nước, hiếu với dân" là chuẩn mực đạo đức bao trùm và chi phối toàn bộ các phẩm chất khác.',
    points: [
      { title: 'Lật ngược và nâng tầm đạo đức truyền thống', detail: 'Từ "trung với vua, hiếu với cha mẹ" mang tính hạn hẹp phong kiến → cách mạng hóa thành "trung với nước, hiếu với dân", bởi nước là nước của dân và dân là chủ nhân của đất nước.', evidence: 'Chi phối toàn bộ các chuẩn mực khác (cần kiệm liêm chính, thương yêu con người, quốc tế trong sáng).' },
      { title: 'Nội hàm cụ thể của Trung với nước & Hiếu với dân', detail: 'Trung với nước: tuyệt đối trung thành với lợi ích quốc gia, dân tộc, sự nghiệp cách mạng của Đảng. Hiếu với dân: thương dân, tin dân, kính trọng dân, lấy dân làm gốc, chăm lo đời sống của dân; cán bộ là công bộc chứ không phải quan lại đè đầu cưỡi cổ dân.', evidence: 'Tấm gương trọn đời vì nước, vì dân của Chủ tịch Hồ Chí Minh.' }
    ],
    practice: 'Sinh viên thể hiện qua tinh thần học tập tốt, hiếu thảo với cha mẹ, kính trọng thầy cô, có trách nhiệm với cộng đồng và Tổ quốc.',
    conclusion: '"Trung với nước, hiếu với dân" là thước đo nền tảng định hướng mọi hành động đạo đức của người Việt Nam.',
    keywords: ['Kế thừa trung với vua, hiếu với cha mẹ', 'Phẩm chất bao trùm nhất', 'Nước của dân – Dân là chủ', 'Công bộc của dân']
  },
  {
    id: 29, issue: 8, issueTitle: 'Vấn đề 8: Vai trò và các chuẩn mực đạo đức cách mạng', chapter: 'Chương VI',
    type: 'branch', branchCode: 'Luận điểm 8.3', branchTitle: 'Chuẩn mực 2: Cần, kiệm, liêm, chính, chí công vô tư',
    question: 'Phân tích nội hàm chuẩn mực đạo đức "Cần, kiệm, liêm, chính, chí công vô tư" trong tư tưởng Hồ Chí Minh và liên hệ thực hành của sinh viên trên giảng đường.',
    intro: '"Cần, kiệm, liêm, chính, chí công vô tư" là nội dung cốt lõi của đạo đức cách mạng, gắn với sinh hoạt hằng ngày và là biểu hiện cụ thể của trung với nước, hiếu với dân.',
    points: [
      { title: 'Nội hàm 4 đức tính Cần – Kiệm – Liêm – Chính', detail: '• Cần: siêng năng, chăm chỉ, dẻo dai, có kế hoạch, sáng tạo, năng suất cao.\n• Kiệm: tiết kiệm thời gian, sức lực, tiền của công & tư, chống lãng phí xa hoa nhưng không keo kiệt.\n• Liêm: trong sạch, không tham ô, không tham tiền tài địa vị; chỉ ham học, ham làm, ham tiến bộ.\n• Chính: thẳng thắn, đứng đắn, không tự kiêu, không nịnh trên nạt dưới, đặt việc nước lên trên hết.', evidence: 'Bác ví cần, kiệm, liêm, chính như "bốn mùa của trời, bốn phương của đất — thiếu một mùa không thành trời, thiếu một phương không thành đất."' },
      { title: 'Chí công vô tư & mối quan hệ biện chứng', detail: 'Là phẩm chất cao nhất: hoàn toàn vì lợi ích chung, công tâm, chiến thắng chủ nghĩa cá nhân. Thực hiện trọn vẹn cần, kiệm, liêm, chính tất yếu dẫn đến chí công vô tư.', evidence: 'Là nền tảng rèn luyện đạo đức hằng ngày của cán bộ và mỗi công dân.' }
    ],
    practice: 'Trên giảng đường: cần cù tự học & nghiên cứu; tiết kiệm thời gian và tiền bạc; trung thực thi cử, không đạo văn hay gian lận; sống thẳng thắn bảo vệ cái đúng.',
    conclusion: 'Rèn luyện cần, kiệm, liêm, chính, chí công vô tư giúp sinh viên hình thành nhân cách trong sáng và đạo đức nghề nghiệp vững vàng.',
    keywords: ['Cần – Kiệm – Liêm – Chính', 'Bốn mùa, bốn phương', 'Chí công vô tư', 'Chiến thắng chủ nghĩa cá nhân']
  },
  {
    id: 30, issue: 8, issueTitle: 'Vấn đề 8: Vai trò và các chuẩn mực đạo đức cách mạng', chapter: 'Chương VI',
    type: 'branch', branchCode: 'Luận điểm 8.4', branchTitle: 'Chuẩn mực 3 & 4: Thương yêu con người & Tinh thần quốc tế trong sáng',
    question: 'Phân tích chuẩn mực "Thương yêu con người, sống có tình có nghĩa" và "Tinh thần quốc tế trong sáng" trong tư tưởng đạo đức Hồ Chí Minh.',
    intro: 'Bên cạnh lòng trung hiếu và cần kiệm liêm chính, đạo đức Hồ Chí Minh còn tỏa sáng bởi chủ nghĩa nhân văn sâu sắc và tinh thần quốc tế trong sáng.',
    points: [
      { title: 'Thương yêu con người, sống có tình có nghĩa', detail: 'Kết hợp truyền thống nhân nghĩa dân tộc với chủ nghĩa nhân đạo cộng sản; trước hết dành cho người nghèo khổ, bị áp bức. Xây dựng trên lập trường giai cấp công nhân: nghiêm khắc với mình, khoan dung với người, dùng tự phê bình & phê bình chân thành giúp nhau tiến bộ, không dĩ hòa vi quý hay vùi dập.', evidence: 'Bác lập hũ gạo cứu đói (1945), nhường áo ấm cho tù binh Pháp, căn dặn "phải có tình đồng chí thương yêu lẫn nhau".' },
      { title: 'Tinh thần quốc tế trong sáng', detail: 'Phẩm chất đạo đức cộng sản chủ nghĩa: "bốn phương vô sản đều là anh em", tôn trọng và đoàn kết với nhân dân các dân tộc bị áp bức và lực lượng tiến bộ thế giới vì hòa bình, độc lập, tự do và công lý.', evidence: 'Tình đoàn kết thủy chung của Hồ Chí Minh và nhân dân Việt Nam với bạn bè quốc tế.' }
    ],
    practice: 'Sinh viên sống yêu thương, sẻ chia với bạn bè và người khó khăn qua thiện nguyện, hiến máu nhân đạo; đồng thời giữ thái độ giao lưu quốc tế văn minh, chân thành.',
    conclusion: 'Hai chuẩn mực này nâng tầm đạo đức Hồ Chí Minh thành giá trị nhân văn cao đẹp, hòa quyện giữa dân tộc và nhân loại.',
    keywords: ['Nhân nghĩa + Nhân đạo cộng sản', 'Hũ gạo cứu đói (1945)', 'Tình đồng chí thương yêu', 'Bốn phương vô sản là anh em']
  },

  // ===================== VẤN ĐỀ 9 =====================
  {
    id: 31, issue: 9, issueTitle: 'Vấn đề 9: Nội dung và phương pháp xây dựng con người', chapter: 'Chương VI',
    type: 'core', branchCode: 'Tổng hợp VĐ 9', branchTitle: 'Nội dung (vừa hồng vừa chuyên) & 4 Phương pháp xây dựng con người',
    question: 'Phân tích quan điểm của Hồ Chí Minh về nội dung và phương pháp xây dựng con người. Liên hệ với công cuộc phát triển nguồn nhân lực hiện nay và định hướng tự rèn luyện của bản thân sinh viên.',
    intro: 'Trong tư tưởng Hồ Chí Minh, con người vừa là mục tiêu, vừa là động lực của cách mạng: "Vì lợi ích mười năm thì phải trồng cây, vì lợi ích trăm năm thì phải trồng người" và "Muốn xây dựng chủ nghĩa xã hội, trước hết cần phải có những con người xã hội chủ nghĩa."',
    points: [
      { title: 'Nội dung 1 – Xây dựng con người toàn diện "vừa hồng vừa chuyên" (4 khía cạnh)', detail: '(1) Ý thức làm chủ, tinh thần tập thể XHCN, "mình vì mọi người, mọi người vì mình"; (2) Cần kiệm xây dựng đất nước, hăng hái bảo vệ Tổ quốc; (3) Lòng yêu nước nồng nàn gắn với tinh thần quốc tế trong sáng; (4) Phương pháp làm việc khoa học, phong cách quần chúng, dân chủ, nêu gương. Kết hợp nâng cao đạo đức, quét sạch chủ nghĩa cá nhân với bồi dưỡng trí tuệ, chuyên môn.', evidence: 'Mục tiêu con người toàn diện "vừa hồng vừa chuyên" xuyên suốt di sản giáo dục của Bác.' },
      { title: 'Nội dung 2 – Bốn phương pháp xây dựng con người', detail: '(1) Tự rèn luyện, tu dưỡng thường xuyên ("tu thân, chính tâm", tự soi tự sửa); (2) Phát huy vai trò nêu gương, nhất là người đứng đầu, nhân rộng người tốt việc tốt; (3) Đề cao vai trò giáo dục và đào tạo; (4) Chú trọng vai trò tổ chức Đảng, chính quyền, đoàn thể qua phong trào Thi đua yêu nước, Người tốt việc tốt và sự giám sát của nhân dân.', evidence: '• Nêu gương: "Một tấm gương sống còn có giá trị hơn một trăm bài diễn văn tuyên truyền."\n• Giáo dục: "Hiền dữ phải đâu là tính sẵn / Phần nhiều do giáo dục mà nên."' }
    ],
    practice: '• Hiện nay: Phát triển con người toàn diện & nguồn nhân lực chất lượng cao là đột phá chiến lược; giáo dục là quốc sách hàng đầu.\n• Sinh viên: Phấn đấu "vừa hồng vừa chuyên" (chuyên ngành, ngoại ngữ, kỹ năng số, tư duy phản biện + bản lĩnh, đạo đức); kỷ luật tự học, tham gia CLB học thuật & NCKH; sống chan hòa "mình vì mọi người", học gương người tốt việc tốt và rèn luyện thể chất.',
    conclusion: 'Rèn luyện con người "vừa hồng vừa chuyên" theo 4 phương pháp của Bác là chìa khóa tạo nguồn lực nội sinh xây dựng đất nước phồn vinh, hạnh phúc.',
    keywords: ['Trồng người (100 năm)', 'Vừa hồng vừa chuyên', '4 khía cạnh nội dung', 'Tự rèn luyện – Nêu gương – Giáo dục – Phong trào']
  },
  {
    id: 32, issue: 9, issueTitle: 'Vấn đề 9: Nội dung và phương pháp xây dựng con người', chapter: 'Chương VI',
    type: 'branch', branchCode: 'Luận điểm 9.1', branchTitle: 'Nội dung xây dựng con người toàn diện "vừa hồng vừa chuyên" (4 khía cạnh)',
    question: 'Phân tích mục tiêu xây dựng con người toàn diện "vừa hồng vừa chuyên" qua 4 khía cạnh nội dung trong tư tưởng Hồ Chí Minh.',
    intro: 'Với tầm nhìn chiến lược trăm năm trồng người, Hồ Chí Minh xác định mô hình con người mới xã hội chủ nghĩa phải phát triển toàn diện, thống nhất cả đức lẫn tài — "vừa hồng vừa chuyên".',
    points: [
      { title: 'Ý nghĩa "vừa hồng vừa chuyên"', detail: '"Hồng" là mục đích sống cao đẹp, bản lĩnh chính trị vững vàng, lý tưởng cách mạng và đạo đức trong sáng; "Chuyên" là tri thức văn hóa, năng lực chuyên môn, khoa học kỹ thuật và sức khỏe tốt.', evidence: '"Muốn xây dựng chủ nghĩa xã hội, trước hết cần phải có những con người xã hội chủ nghĩa."' },
      { title: 'Bốn khía cạnh nội dung cụ thể', detail: '(1) Ý thức làm chủ, tinh thần tập thể XHCN ("mình vì mọi người, mọi người vì mình"); (2) Cần kiệm xây dựng đất nước, hăng hái bảo vệ Tổ quốc; (3) Lòng yêu nước nồng nàn gắn với tinh thần quốc tế trong sáng; (4) Phương pháp làm việc khoa học, phong cách quần chúng, dân chủ, nêu gương — đi đôi với quét sạch chủ nghĩa cá nhân.', evidence: 'Định hướng phát triển nguồn nhân lực chất lượng cao vừa có đức vừa có tài hiện nay.' }
    ],
    practice: 'Sinh viên chủ động trau dồi chuyên ngành, ngoại ngữ, kỹ năng số, tư duy phản biện song song với giữ vững bản lĩnh chính trị, đạo đức nghề nghiệp và rèn luyện thể chất.',
    conclusion: 'Bốn khía cạnh của con người "vừa hồng vừa chuyên" là chuẩn mực toàn diện để thế hệ trẻ rèn luyện và cống hiến.',
    keywords: ['Vừa hồng vừa chuyên', 'Mình vì mọi người', '4 khía cạnh nội dung', 'Quét sạch chủ nghĩa cá nhân']
  },
  {
    id: 33, issue: 9, issueTitle: 'Vấn đề 9: Nội dung và phương pháp xây dựng con người', chapter: 'Chương VI',
    type: 'branch', branchCode: 'Luận điểm 9.2', branchTitle: 'Bốn phương pháp xây dựng con người (Tự rèn luyện, Nêu gương, Giáo dục, Phong trào)',
    question: 'Phân tích 4 phương pháp xây dựng con người của Hồ Chí Minh (đặc biệt vai trò của giáo dục và nêu gương) và định hướng tự rèn luyện của sinh viên hiện nay.',
    intro: 'Để sự nghiệp "trồng người" đạt hiệu quả thực chất, Hồ Chí Minh đề ra hệ thống bốn phương pháp xây dựng con người đồng bộ, kết hợp giữa tự giác cá nhân với sức mạnh của giáo dục, nêu gương và tổ chức.',
    points: [
      { title: 'Tự rèn luyện & Vai trò của tổ chức, phong trào quần chúng', detail: '• Tự rèn luyện: mỗi cá nhân tự giác "tu thân, chính tâm", tự soi, tự sửa qua thực tiễn, kết hợp cơ chế quản lý khoa học và môi trường dân chủ.\n• Tổ chức & quần chúng: phát huy vai trò Đảng, chính quyền, đoàn thể qua phong trào Thi đua yêu nước, Người tốt việc tốt và dựa vào giám sát của nhân dân.', evidence: 'Kết hợp sức mạnh nội tại cá nhân với sức mạnh tập thể và cộng đồng.' },
      { title: 'Vai trò đặc biệt của Nêu gương và Giáo dục – Đào tạo', detail: '• Nêu gương: cán bộ, người đứng đầu đi trước làm gương về cả đức lẫn tài; nhân rộng gương người tốt việc tốt.\n• Giáo dục – Đào tạo: công cụ chủ lực hình thành và phát triển nhân cách con người mới.', evidence: '• "Một tấm gương sống còn có giá trị hơn một trăm bài diễn văn tuyên truyền."\n• "Hiền dữ phải đâu là tính sẵn / Phần nhiều do giáo dục mà nên."' }
    ],
    practice: 'Sinh viên rèn luyện kỷ luật tự học, tham gia CLB học thuật và nghiên cứu khoa học, học hỏi những tấm gương người tốt việc tốt xung quanh và tích cực tham gia các phong trào thi đua.',
    conclusion: 'Bốn phương pháp đồng bộ là con đường thiết thực nhất để đào tạo thế hệ trẻ trở thành nguồn nhân lực chất lượng cao cho đất nước.',
    keywords: ['Tu thân, chính tâm', 'Một tấm gương sống', 'Hiền dữ do giáo dục mà nên', 'Thi đua yêu nước & Người tốt việc tốt']
  }
];
