// =========================================================================
// NGÂN HÀNG DỮ LIỆU TIẾNG VIỆT LỚP 4 PHONG PHÚ & SIÊU XE ROBOT
// (Chuẩn chương trình GDPT 2018 - Đầy đủ HK1 & HK2 Lớp 4)
// =========================================================================

window.GAME_DATA = {
  // 4 Siêu Xe Robot trong Gara
  cars: [
    {
      id: 'red-bolt',
      name: 'Tia Chớp Đỏ F1',
      desc: 'Siêu xe đua công thức 1 tốc độ cao, tích hợp lõi Robot cân bằng cực nhạy.',
      cost: 0,
      primary: '#ef4444',
      secondary: '#991b1b',
      accent: '#facc15',
      visor: '#38bdf8',
      speedStat: 85,
      turboStat: 80
    },
    {
      id: 'cyber-blue',
      name: 'Chiến Binh Cyber X',
      desc: 'Xe đua tương lai chạy bằng năng lượng plasma xanh, bứt tốc cực mượt.',
      cost: 0,
      primary: '#2563eb',
      secondary: '#1e3a8a',
      accent: '#22d3ee',
      visor: '#fde047',
      speedStat: 82,
      turboStat: 88
    },
    {
      id: 'thunder-yellow',
      name: 'Sấm Sét Vàng Bee-9',
      desc: 'Chiến binh Robot biến hình siêu khỏe, nổi tiếng với cú nhảy vượt vật cản!',
      cost: 60,
      primary: '#eab308',
      secondary: '#a16207',
      accent: '#1e293b',
      visor: '#38bdf8',
      speedStat: 90,
      turboStat: 92
    },
    {
      id: 'titan-dragon',
      name: 'Rồng Lửa Titan V12',
      desc: 'Huyền thoại đường đua Trạng Nguyên! Động cơ rồng lửa đốt cháy mọi chặng đường.',
      cost: 120,
      primary: '#7c3aed',
      secondary: '#4c1d95',
      accent: '#ff6b00',
      visor: '#4ade80',
      speedStat: 98,
      turboStat: 99
    }
  ],

  // Câu nói cổ vũ của Robot ROBO-4
  robotCheers: [
    'Siêu đỉnh! Kích hoạt Nitro tăng tốc thôi! 🚀',
    'Chuẩn không cần chỉnh! Tay đua lớp 4 quá giỏi! ⚡',
    'Tuyệt vời! Động cơ Turbo đang gầm vang! 🔥',
    'Bứt phá ngoạn mục! Tiến thẳng về đích nào! 🏁',
    'Trí tuệ siêu phàm! Robot ROBO-4 rất tự hào về bạn! 🤖',
    'Cú bứt tốc hoàn hảo! Không đối thủ nào đuổi kịp! 🏎️'
  ],
  robotOops: [
    'Ối! Chệch bánh xíu thôi, đọc kỹ giải thích rồi đua tiếp nhé! 🔧',
    'Không sao đâu! Tay đua giỏi nào cũng từng cua trượt một chút! 💪',
    'Cố lên nào! Câu sau mình lấy lại tốc độ ngay thôi! 🏎️',
    'Thất bại là mẹ thành công! Sửa lỗi xong là chạy nhanh hơn nữa! ⚡'
  ],

  // =========================================================================
  // CHẶNG 1: TRẮC NGHIỆM ĐUA TỐC ĐỘ (75 câu đa dạng mọi chuyên đề Lớp 4)
  // =========================================================================
  speedQuestions: [
    // --- TỪ LOẠI: DANH TỪ, ĐỘNG TỪ, TÍNH TỪ ---
    {
      topic: 'Từ loại - Danh từ',
      prompt: 'Trong các nhóm từ sau, nhóm nào gồm toàn các DANH TỪ?',
      options: [
        'bàn ghế, học sinh, dòng sông, bầu trời',
        'chạy nhảy, vui vẻ, quyển sách, cái cây',
        'xanh biếc, cao lớn, thông minh, chăm chỉ',
        'học tập, viết bài, lắng nghe, suy nghĩ'
      ],
      answer: 0,
      explain: 'Danh từ là từ chỉ sự vật (người, vật, hiện tượng tự nhiên...): bàn ghế, học sinh, dòng sông, bầu trời.'
    },
    {
      topic: 'Từ loại - Danh từ',
      prompt: 'Từ nào dưới đây là DANH TỪ chỉ hiện tượng tự nhiên?',
      options: ['cầu vồng', 'rực rỡ', 'thổi mạnh', 'bầu bạn'],
      answer: 0,
      explain: '"Cầu vồng" là danh từ chỉ hiện tượng tự nhiên (cùng nhóm với mưa, nắng, sấm, chớp, gió, bão).'
    },
    {
      topic: 'Từ loại - Danh từ',
      prompt: 'Từ nào sau đây là DANH TỪ chỉ khái niệm (điều không nhìn thấy bằng mắt)?',
      options: ['quyển vở', 'lòng dũng cảm', 'con mèo', 'cái kéo'],
      answer: 1,
      explain: '"Lòng dũng cảm" là danh từ chỉ khái niệm trừu tượng (giống như đạo đức, truyền thống, kỷ niệm).'
    },
    {
      topic: 'Từ loại - Động từ',
      prompt: 'Từ nào dưới đây là ĐỘNG TỪ chỉ hoạt động?',
      options: ['dũng cảm', 'nghiên cứu', 'mặt trời', 'rực rỡ'],
      answer: 1,
      explain: '"Nghiên cứu" là động từ chỉ hoạt động trí óc. "Dũng cảm", "rực rỡ" là tính từ; "mặt trời" là danh từ.'
    },
    {
      topic: 'Từ loại - Động từ',
      prompt: 'Nhóm từ nào dưới đây gồm toàn ĐỘNG TỪ chỉ trạng thái?',
      options: [
        'vui mừng, hồi hộp, lo lắng, yêu thương',
        'chạy, nhảy, leo trèo, bơi lội',
        'cao lớn, mập mạp, nhỏ nhắn, xinh xắn',
        'bác sĩ, kĩ sư, phi công, giáo viên'
      ],
      answer: 0,
      explain: 'Động từ chỉ trạng thái biểu thị tâm lí, cảm xúc hoặc tình trạng của sự vật: vui mừng, hồi hộp, lo lắng, yêu thương.'
    },
    {
      topic: 'Từ loại - Động từ',
      prompt: 'Trong câu: "Chú robot lắp ráp xong chiếc xe đua rồi mỉm cười tự hào", có mấy ĐỘNG TỪ?',
      options: ['1 động từ', '2 động từ', '3 động từ', '4 động từ'],
      answer: 1,
      explain: 'Có 2 động từ chỉ hoạt động là "lắp ráp" và "mỉm cười" ("tự hào" là tính từ/trạng thái bổ nghĩa, nhưng động từ chính là lắp ráp, mỉm cười).'
    },
    {
      topic: 'Từ loại - Tính từ',
      prompt: 'Tìm TÍNH TỪ trong câu: "Chú robot nhỏ bé chạy rất nhanh trên đường đua."',
      options: ['robot, đường đua', 'chạy, trên', 'nhỏ bé, nhanh', 'chú, rất'],
      answer: 2,
      explain: '"Nhỏ bé" (chỉ hình dáng) và "nhanh" (chỉ đặc điểm tốc độ) là các tính từ.'
    },
    {
      topic: 'Từ loại - Tính từ',
      prompt: 'Từ nào dưới đây là TÍNH TỪ chỉ mức độ màu sắc?',
      options: ['xanh biếc', 'bầu trời', 'tô màu', 'bay lượn'],
      answer: 0,
      explain: '"Xanh biếc" là tính từ miêu tả sắc độ xanh đậm và tươi đẹp.'
    },
    {
      topic: 'Từ loại - Phân biệt',
      prompt: 'Từ "ước mơ" trong câu "Ước mơ của em là chế tạo một chú robot thông minh." là từ loại gì?',
      options: ['Động từ', 'Tính từ', 'Danh từ', 'Đại từ'],
      answer: 2,
      explain: 'Trong câu này "ước mơ" làm chủ ngữ, chỉ điều mong muốn -> là Danh từ.'
    },
    {
      topic: 'Từ loại - Phân biệt',
      prompt: 'Trong câu "Em rất ước mơ được lái siêu xe đua", từ "ước mơ" thuộc từ loại nào?',
      options: ['Danh từ', 'Động từ', 'Tính từ', 'Quan hệ từ'],
      answer: 1,
      explain: 'Đứng sau từ "rất" và chỉ hoạt động/trạng thái mong muốn của chủ ngữ "Em" -> là Động từ.'
    },
    {
      topic: 'Từ loại - Phân biệt',
      prompt: 'Từ "niềm vui" thuộc từ loại nào?',
      options: ['Danh từ', 'Động từ', 'Tính từ', 'Trạng từ'],
      answer: 0,
      explain: 'Có tiếng "niềm" đứng trước biến từ chỉ cảm xúc thành Danh từ ("niềm vui", "nỗi buồn", "sự cố gắng").'
    },

    // --- VIẾT HOA DANH TỪ RIÊNG (VIỆT NAM & NƯỚC NGOÀI) ---
    {
      topic: 'Viết hoa danh từ riêng',
      prompt: 'Tên địa lí Việt Nam nào sau đây được viết hoa ĐÚNG quy tắc?',
      options: [
        'Thành phố Hồ chí Minh',
        'Sông Cửu Long',
        'đảo Phú quốc',
        'Vịnh hạ Long'
      ],
      answer: 1,
      explain: 'Khi viết tên địa lí Việt Nam, cần viết hoa chữ cái đầu của mỗi tiếng tạo thành tên riêng: Cửu Long.'
    },
    {
      topic: 'Viết hoa tên nước ngoài',
      prompt: 'Tên nhà bác học nước ngoài nào sau đây được viết ĐÚNG quy tắc chính tả lớp 4?',
      options: ['Ê-Đi-Xơn', 'Ê-đi-xơn', 'ê-đi-xơn', 'Ê Đi Xơn'],
      answer: 1,
      explain: 'Tên người nước ngoài phiên âm viết hoa chữ cái đầu của mỗi bộ phận, giữa các tiếng trong cùng một bộ phận có dấu gạch nối: Ê-đi-xơn.'
    },
    {
      topic: 'Viết hoa tên nước ngoài',
      prompt: 'Tên địa lí nước ngoài nào dưới đây viết ĐÚNG quy tắc?',
      options: ['Niu Oóc', 'Pa-ri', 'Luân-Đôn', 'tô-ki-ô'],
      answer: 1,
      explain: '"Pa-ri" viết hoa chữ cái đầu của bộ phận và dùng gạch nối giữa các tiếng.'
    },
    {
      topic: 'Viết hoa danh từ riêng',
      prompt: 'Tên cơ quan, tổ chức nào dưới đây được viết hoa ĐÚNG?',
      options: [
        'Trường Tiểu Học Nguyễn Du',
        'Trường Tiểu học Nguyễn Du',
        'trường tiểu học Nguyễn Du',
        'Trường tiểu Học Nguyễn Du'
      ],
      answer: 1,
      explain: 'Tên cơ quan, trường học viết hoa chữ cái đầu của mỗi bộ phận tạo thành tên: Trường / Tiểu học / Nguyễn Du.'
    },

    // --- CẤU TẠO TỪ: TỪ ĐƠN, TỪ GHÉP, TỪ LÁY ---
    {
      topic: 'Từ đơn - Từ phức',
      prompt: 'Dòng nào dưới đây chỉ gồm toàn TỪ ĐƠN?',
      options: [
        'xe, nhà, cây, gió, mây',
        'xe đạp, nhà cửa, cây cối, gió bão',
        'lung linh, lấp lánh, rực rỡ',
        'học sinh, bàn ghế, sách vở'
      ],
      answer: 0,
      explain: 'Từ đơn là từ chỉ gồm một tiếng có nghĩa: xe, nhà, cây, gió, mây.'
    },
    {
      topic: 'Từ láy',
      prompt: 'Từ nào sau đây là TỪ LÁY?',
      options: ['xe cộ', 'máy móc', 'long lanh', 'bàn ghế'],
      answer: 2,
      explain: '"Long lanh" là từ láy âm đầu "l", các tiếng hòa phối âm thanh với nhau.'
    },
    {
      topic: 'Từ láy',
      prompt: 'Trong các từ sau, từ nào KHÔNG PHẢI là từ láy?',
      options: ['lung linh', 'róc rách', 'tươi tốt', 'xinh xắn'],
      answer: 2,
      explain: '"Tươi tốt" là từ ghép (vì cả "tươi" và "tốt" đều có nghĩa rõ ràng), không phải từ láy!'
    },
    {
      topic: 'Từ ghép',
      prompt: 'Nhóm từ nào gồm toàn TỪ GHÉP?',
      options: [
        'sách vở, xe máy, quần áo',
        'lấp lánh, rì rào, vi vu',
        'mênh mông, bát ngát, lung linh',
        'chầm chậm, nho nhỏ, đo đỏ'
      ],
      answer: 0,
      explain: '"Sách vở, xe máy, quần áo" đều là các từ ghép tạo bởi các tiếng có nghĩa.'
    },
    {
      topic: 'Từ láy gợi tả',
      prompt: 'Từ láy nào dưới đây dùng để miêu tả ÂM THANH của dòng suối?',
      options: ['long lanh', 'róc rách', 'rực rỡ', 'mênh mông'],
      answer: 1,
      explain: '"Róc rách" là từ láy tượng thanh, gợi tả tiếng nước suối chảy qua khe đá.'
    },

    // --- BIỆN PHÁP TU TỪ: NHÂN HÓA & SO SÁNH ---
    {
      topic: 'Biện pháp Nhân hóa',
      prompt: 'Câu thơ nào dưới đây có sử dụng biện pháp NHÂN HÓA?',
      options: [
        'Mặt trời như quả cầu lửa khổng lồ.',
        'Chị gió khẽ hát ru hàng tre xanh ngủ ngon.',
        'Dòng sông quê em uốn lượn quanh co.',
        'Trên bầu trời có nhiều đám mây trắng.'
      ],
      answer: 1,
      explain: 'Gió được gọi là "Chị" và có hành động "hát ru", hàng tre "ngủ ngon" giống như con người.'
    },
    {
      topic: 'Biện pháp Nhân hóa',
      prompt: 'Trong câu "Bác đồng hồ tích tắc nhắc em dậy sớm đi học", chiếc đồng hồ được nhân hóa bằng cách nào?',
      options: [
        'Chỉ tả hình dáng của đồng hồ',
        'Gọi bằng từ gọi người (Bác) và tả hoạt động của người (nhắc)',
        'So sánh đồng hồ với mặt trời',
        'Liệt kê các bộ phận của đồng hồ'
      ],
      answer: 1,
      explain: 'Đồng hồ được gọi là "Bác" và có hành động "nhắc" giống như con người.'
    },
    {
      topic: 'Biện pháp Nhân hóa',
      prompt: 'Câu "Trâu ơi ta bảo trâu này / Trâu ra ngoài ruộng trâu cày với ta" nhân hóa con trâu bằng cách nào?',
      options: [
        'Trò chuyện, xưng hô thân mật với vật như với người',
        'So sánh trâu với chiếc máy cày',
        'Miêu tả màu lông của con trâu',
        'Đặt tên riêng cho con trâu'
      ],
      answer: 0,
      explain: 'Người nông dân gọi "Trâu ơi" và trò chuyện "ta bảo trâu này" thân mật như với người bạn.'
    },
    {
      topic: 'Biện pháp Nhân hóa',
      prompt: 'Từ ngữ nhân hóa trong câu "Những bông hoa hướng dương đang vươn vai đón nắng mai" là từ nào?',
      options: ['những bông hoa', 'vươn vai', 'nắng mai', 'hướng dương'],
      answer: 1,
      explain: '"Vươn vai" là động từ chỉ hoạt động của con người được dùng để miêu tả bông hoa.'
    },
    {
      topic: 'Biện pháp So sánh',
      prompt: 'Trong câu: "Những ngôi sao trên bầu trời đêm lấp lánh như hàng nghìn viên kim cương", sự vật nào được so sánh với nhau?',
      options: [
        'Bầu trời đêm và kim cương',
        'Những ngôi sao và hàng nghìn viên kim cương',
        'Bầu trời đêm và những ngôi sao',
        'Lấp lánh và kim cương'
      ],
      answer: 1,
      explain: 'Từ so sánh là "như", nối hai sự vật: "những ngôi sao" với "hàng nghìn viên kim cương".'
    },
    {
      topic: 'Biện pháp So sánh',
      prompt: 'Câu văn nào dưới đây có sử dụng biện pháp SO SÁNH?',
      options: [
        'Mùa thu đến, lá vàng rơi đầy sân trường.',
        'Mặt hồ phẳng lặng tựa một tấm gương khổng lồ.',
        'Em rất thích lắp ráp mô hình xe đua robot.',
        'Ông mặt trời mỉm cười nhìn các bạn nhỏ.'
      ],
      answer: 1,
      explain: 'Mặt hồ phẳng lặng được so sánh với "một tấm gương khổng lồ" qua từ so sánh "tựa".'
    },
    {
      topic: 'Biện pháp So sánh',
      prompt: 'Trong câu: "Trẻ em như búp trên cành", từ so sánh là từ nào?',
      options: ['Trẻ em', 'như', 'búp', 'trên cành'],
      answer: 1,
      explain: 'Từ so sánh là "như", so sánh trẻ em với búp non trên cành.'
    },

    // --- CHỦ NGỮ, VỊ NGỮ, TRẠNG NGỮ (TRỌNG TÂM LỚP 4) ---
    {
      topic: 'Chủ ngữ - Vị ngữ',
      prompt: 'Bộ phận CHỦ NGỮ trong câu "Chiếc xe đua màu đỏ lao vút qua vạch đích." là:',
      options: [
        'Chiếc xe đua',
        'Chiếc xe đua màu đỏ',
        'lao vút qua vạch đích',
        'vạch đích'
      ],
      answer: 1,
      explain: 'Chủ ngữ trả lời cho câu hỏi "Cái gì lao vút qua vạch đích?" -> "Chiếc xe đua màu đỏ".'
    },
    {
      topic: 'Chủ ngữ - Vị ngữ',
      prompt: 'Bộ phận VỊ NGỮ trong câu "Đàn chim én chao liệng trên bầu trời mùa xuân." là:',
      options: [
        'Đàn chim én',
        'bầu trời mùa xuân',
        'chao liệng trên bầu trời mùa xuân',
        'chim én chao liệng'
      ],
      answer: 2,
      explain: 'Vị ngữ trả lời cho câu hỏi "Đàn chim én làm gì?" -> "chao liệng trên bầu trời mùa xuân".'
    },
    {
      topic: 'Trạng ngữ chỉ thời gian',
      prompt: 'Bộ phận TRẠNG NGỮ trong câu "Vào sáng Chủ nhật, hai anh em cùng nhau lắp ráp robot." là:',
      options: [
        'hai anh em',
        'Vào sáng Chủ nhật',
        'cùng nhau lắp ráp robot',
        'lắp ráp robot'
      ],
      answer: 1,
      explain: '"Vào sáng Chủ nhật" là trạng ngữ chỉ thời gian, trả lời cho câu hỏi "Khi nào?".'
    },
    {
      topic: 'Trạng ngữ chỉ nơi chốn',
      prompt: 'Trạng ngữ "Trên đường đua rực rỡ ánh đèn," trong câu "Trên đường đua rực rỡ ánh đèn, các siêu xe chuẩn bị xuất phát." bổ sung ý nghĩa gì?',
      options: [
        'Chỉ thời gian',
        'Chỉ nơi chốn',
        'Chỉ nguyên nhân',
        'Chỉ mục đích'
      ],
      answer: 1,
      explain: 'Trạng ngữ này trả lời cho câu hỏi "Ở đâu?" -> là trạng ngữ chỉ nơi chốn.'
    },
    {
      topic: 'Trạng ngữ chỉ nguyên nhân',
      prompt: 'Trong câu "Vì chăm chỉ luyện tập mỗi ngày, Minh đã đạt giải Nhất Trạng Nguyên.", trạng ngữ "Vì chăm chỉ luyện tập mỗi ngày" là trạng ngữ chỉ gì?',
      options: ['Chỉ nơi chốn', 'Chỉ thời gian', 'Chỉ nguyên nhân', 'Chỉ phương tiện'],
      answer: 2,
      explain: 'Bắt đầu bằng "Vì...", trả lời cho câu hỏi "Vì sao?" -> là trạng ngữ chỉ nguyên nhân.'
    },
    {
      topic: 'Trạng ngữ chỉ mục đích',
      prompt: 'Câu nào dưới đây có TRẠNG NGỮ CHỈ MỤC ĐÍCH?',
      options: [
        'Để chiếc xe chạy nhanh hơn, robot đã bật chế độ Nitro.',
        'Hôm qua, lớp em đi tham quan bảo tàng.',
        'Bằng đôi bàn tay khéo léo, bạn Nam vẽ rất đẹp.',
        'Ngoài sân trường, hoa phượng nở đỏ rực.'
      ],
      answer: 0,
      explain: '"Để chiếc xe chạy nhanh hơn" trả lời cho câu hỏi "Để làm gì?" -> trạng ngữ chỉ mục đích.'
    },
    {
      topic: 'Trạng ngữ chỉ phương tiện',
      prompt: 'Trạng ngữ trong câu "Bằng trí thông minh và lòng kiên trì, chú robot đã vượt qua mê cung." là trạng ngữ chỉ gì?',
      options: ['Chỉ thời gian', 'Chỉ phương tiện', 'Chỉ nơi chốn', 'Chỉ mục đích'],
      answer: 1,
      explain: 'Bắt đầu bằng từ "Bằng...", trả lời câu hỏi "Bằng cái gì?" -> trạng ngữ chỉ phương tiện.'
    },

    // --- DẤU CÂU ---
    {
      topic: 'Dấu câu - Dấu gạch ngang',
      prompt: 'Trong đoạn hội thoại, dấu gạch ngang đặt ở đầu dòng có tác dụng gì?',
      options: [
        'Đánh dấu lời nói trực tiếp của nhân vật.',
        'Dùng để kết thúc một câu hỏi.',
        'Dùng để ngăn cách chủ ngữ và vị ngữ.',
        'Dùng để biểu thị cảm xúc ngạc nhiên.'
      ],
      answer: 0,
      explain: 'Dấu gạch ngang đặt ở đầu dòng dùng để đánh dấu lời nói trực tiếp của nhân vật hoặc các ý liệt kê.'
    },
    {
      topic: 'Dấu câu - Dấu ngoặc kép',
      prompt: 'Dấu ngoặc kép trong câu: Bác Hồ dạy: "Non sông Việt Nam có trở nên tươi đẹp hay không..." có tác dụng gì?',
      options: [
        'Dẫn lời nói trực tiếp của nhân vật.',
        'Đánh dấu tên một địa danh.',
        'Giải thích nghĩa của từ đứng trước.',
        'Thể hiện câu cảm thán.'
      ],
      answer: 0,
      explain: 'Dấu ngoặc kép dùng để dẫn lời nói trực tiếp của nhân vật hoặc người khác.'
    },
    {
      topic: 'Dấu câu - Dấu ngoặc đơn',
      prompt: 'Dấu ngoặc đơn trong câu "Vịnh Hạ Long (tỉnh Quảng Ninh) là di sản thiên nhiên thế giới." có tác dụng gì?',
      options: [
        'Báo hiệu phần chú thích, giải thích thêm.',
        'Dẫn lời nói của nhân vật.',
        'Kết thúc câu kể.',
        'Ngăn cách các từ cùng giữ một chức vụ.'
      ],
      answer: 0,
      explain: 'Dấu ngoặc đơn dùng để đánh dấu phần chú thích (giải thích vị trí địa lí của Vịnh Hạ Long).'
    },
    {
      topic: 'Dấu câu - Dấu hai chấm',
      prompt: 'Trong câu "Gara có rất nhiều siêu xe: Tia Chớp Đỏ, Cyber X, Sấm Sét Vàng.", dấu hai chấm có tác dụng gì?',
      options: [
        'Báo hiệu bộ phận đứng sau là phần liệt kê, giải thích.',
        'Kết thúc một câu hỏi.',
        'Thể hiện sự ngập ngừng.',
        'Ngăn cách trạng ngữ với chủ ngữ.'
      ],
      answer: 0,
      explain: 'Dấu hai chấm ở đây báo hiệu phần đứng sau liệt kê tên các chiếc siêu xe.'
    },

    // --- CHÍNH TẢ CHUYÊN SÂU ---
    {
      topic: 'Chính tả s / x',
      prompt: 'Từ nào dưới đây viết ĐÚNG chính tả?',
      options: ['sản suất', 'xản xuất', 'sản xuất', 'xản suất'],
      answer: 2,
      explain: 'Từ viết đúng chính tả là "sản xuất" (sản trong tài sản, xuất trong xuất phát).'
    },
    {
      topic: 'Chính tả s / x',
      prompt: 'Điền từ viết ĐÚNG chính tả: "Các chú robot đang ... xếp lại các mảnh ghép."',
      options: ['sắp', 'xắp', 'sấp', 'xấp'],
      answer: 0,
      explain: 'Viết đúng là "sắp xếp".'
    },
    {
      topic: 'Chính tả ch / tr',
      prompt: 'Chọn từ viết ĐÚNG chính tả: "Đội tuyển đã giành được ... vô địch."',
      options: ['chức', 'trức', 'chứt', 'trứt'],
      answer: 0,
      explain: 'Viết đúng là "chức vô địch".'
    },
    {
      topic: 'Chính tả ch / tr',
      prompt: 'Từ nào dưới đây viết ĐÚNG chính tả?',
      options: ['chong chóng', 'trong tróng', 'chong tróng', 'trong chóng'],
      answer: 0,
      explain: 'Đồ chơi quay trong gió viết đúng là "chong chóng".'
    },
    {
      topic: 'Chính tả r / d / gi',
      prompt: 'Từ nào dưới đây viết SAI chính tả?',
      options: ['giành giật', 'dành dụm', 'tranh dành', 'dỗ dành'],
      answer: 2,
      explain: 'Viết đúng phải là "tranh giành" (dùng "gi" khi mang nghĩa cố lấy về phần mình).'
    },
    {
      topic: 'Chính tả r / d / gi',
      prompt: 'Chọn từ viết ĐÚNG chính tả để điền vào chỗ trống: "Tiếng động cơ ... vang khắp trường đua."',
      options: ['dền', 'rền', 'giền', 'rềnh'],
      answer: 1,
      explain: 'Tiếng vang lớn kéo dài viết đúng là "rền vang" (như sấm rền).'
    },
    {
      topic: 'Chính tả hỏi / ngã',
      prompt: 'Từ nào dưới đây viết ĐÚNG chính tả?',
      options: ['nghỉ ngơi', 'nghĩ ngơi', 'ngỉ ngơi', 'ngĩ ngơi'],
      answer: 0,
      explain: '"Nghỉ ngơi" dùng dấu hỏi (nghỉ); còn "suy nghĩ" mới dùng dấu ngã (nghĩ).'
    },
    {
      topic: 'Chính tả hỏi / ngã',
      prompt: 'Từ nào dưới đây viết ĐÚNG chính tả?',
      options: ['sửa chửa', 'sửa chữa', 'sữa chữa', 'sữa chửa'],
      answer: 1,
      explain: 'Viết đúng là "sửa chữa" (sửa dấu hỏi, chữa dấu ngã).'
    },
    {
      topic: 'Chính tả l / n',
      prompt: 'Chọn cặp từ viết ĐÚNG chính tả: "Bé ...ắn ...ót viết từng dòng chữ đẹp."',
      options: ['lắn - lót', 'nắn - nót', 'lắn - nót', 'nắn - lót'],
      answer: 1,
      explain: 'Từ láy đúng là "nắn nót" (cẩn thận, tỉ mỉ trong từng nét chữ).'
    },
    {
      topic: 'Chính tả c / k / g / gh',
      prompt: 'Quy tắc chính tả nào sau đây là ĐÚNG?',
      options: [
        'k, gh, ngh chỉ đứng trước e, ê, i.',
        'c, g, ng chỉ đứng trước e, ê, i.',
        'k, gh, ngh đứng trước mọi nguyên âm.',
        'gh chỉ đứng trước a, o, u.'
      ],
      answer: 0,
      explain: 'Quy tắc vàng: k, gh, ngh luôn đi với e, ê, i (ví dụ: kì diệu, ghi nhớ, nghiên cứu).'
    },
    {
      topic: 'Chính tả hỏi / ngã',
      prompt: 'Chọn từ viết ĐÚNG chính tả: "Tay đua rất ... cảm vượt qua khúc cua hiểm trở."',
      options: ['dủng', 'dũng', 'rũng', 'giũng'],
      answer: 1,
      explain: 'Viết đúng là "dũng cảm" (âm đầu d, dấu ngã).'
    },

    // --- THÀNH NGỮ, TỤC NGỮ, CA DAO & MỞ RỘNG VỐN TỪ ---
    {
      topic: 'Thành ngữ - Tục ngữ',
      prompt: 'Câu tục ngữ "Có công mài sắt, có ngày nên kim" khuyên chúng ta điều gì?',
      options: [
        'Phải biết giữ gìn đồ dùng bằng sắt.',
        'Phải kiên trì, nhẫn nại thì ắt sẽ thành công.',
        'Nên học nghề rèn sắt để làm ra kim khâu.',
        'Phải biết đoàn kết giúp đỡ bạn bè.'
      ],
      answer: 1,
      explain: 'Câu tục ngữ khuyên ta kiên trì, bền bỉ vượt khó thì việc khó đến đâu cũng thành công.'
    },
    {
      topic: 'Thành ngữ - Tục ngữ',
      prompt: 'Điền từ còn thiếu vào câu tục ngữ: "Đi một ngày đàng, học một ... khôn."',
      options: ['thúng', 'sàng', 'rổ', 'giỏ'],
      answer: 1,
      explain: 'Câu tục ngữ đúng là: "Đi một ngày đàng, học một sàng khôn".'
    },
    {
      topic: 'Thành ngữ - Tục ngữ',
      prompt: 'Điền từ còn thiếu: "Đói cho sạch, ... cho thơm."',
      options: ['rách', 'nghèo', 'khổ', 'thiếu'],
      answer: 0,
      explain: '"Đói cho sạch, rách cho thơm" khuyên dù khó khăn vẫn phải giữ phẩm chất trong sạch, tự trọng.'
    },
    {
      topic: 'Thành ngữ - Tục ngữ',
      prompt: 'Điền từ còn thiếu: "Cây ngay không sợ ... đứng."',
      options: ['gãy', 'chết', 'nghiêng', 'đổ'],
      answer: 1,
      explain: '"Cây ngay không sợ chết đứng" ca ngợi người sống ngay thẳng, trung thực.'
    },
    {
      topic: 'Thành ngữ - Tục ngữ',
      prompt: 'Thành ngữ nào dưới đây nói về ý chí, nghị lực vượt qua khó khăn?',
      options: [
        'Lá lành đùm lá rách',
        'Lửa thử vàng, gian nan thử sức',
        'Uống nước nhớ nguồn',
        'Kính trên nhường dưới'
      ],
      answer: 1,
      explain: '"Lửa thử vàng, gian nan thử sức" ca ngợi bản lĩnh kiên cường trước thử thách.'
    },
    {
      topic: 'Thành ngữ - Tục ngữ',
      prompt: 'Câu tục ngữ "Thương người như thể thương thân" nói về phẩm chất tốt đẹp nào?',
      options: ['Lòng nhân ái, yêu thương mọi người', 'Tính trung thực', 'Tính tiết kiệm', 'Lòng dũng cảm'],
      answer: 0,
      explain: 'Câu tục ngữ khuyên ta yêu thương, giúp đỡ người khác như yêu thương chính bản thân mình.'
    },
    {
      topic: 'Thành ngữ - Tục ngữ',
      prompt: 'Câu tục ngữ "Kiến tha lâu cũng đầy tổ" có ý nghĩa gần giống câu nào dưới đây?',
      options: [
        'Tích tiểu thành đại',
        'Uống nước nhớ nguồn',
        'Một con ngựa đau cả tàu bỏ cỏ',
        'Ăn vóc học hay'
      ],
      answer: 0,
      explain: 'Cả hai câu đều khuyên chăm chỉ tích góp từng chút nhỏ sẽ tạo nên thành quả lớn.'
    },
    {
      topic: 'Thành ngữ - Tục ngữ',
      prompt: 'Câu ca dao "Công cha như núi Thái Sơn / Nghĩa mẹ như nước trong nguồn chảy ra" nói về điều gì?',
      options: [
        'Vẻ đẹp của núi sông Việt Nam',
        'Công ơn sinh thành, dưỡng dục to lớn của cha mẹ',
        'Tình bạn thân thiết ở trường',
        'Lòng yêu thích du lịch khám phá'
      ],
      answer: 1,
      explain: 'Bài ca dao ca ngợi công lao trời biển của cha mẹ và nhắc nhở con cái phải hiếu thảo.'
    },
    {
      topic: 'Thành ngữ - Tục ngữ',
      prompt: 'Thành ngữ "Thắng không kiêu, bại không nản" khuyên chúng ta điều gì?',
      options: [
        'Chỉ nên chơi những trò chơi chắc chắn thắng.',
        'Khi thành công không kiêu ngạo, khi thất bại không bỏ cuộc.',
        'Không cần cố gắng khi gặp bài toán khó.',
        'Luôn khoe khoang khi giành được cúp.'
      ],
      answer: 1,
      explain: 'Đây là tinh thần tuyệt vời của mọi nhà vô địch: khiêm tốn khi thắng và kiên cường khi thua!'
    },
    {
      topic: 'Từ đồng nghĩa',
      prompt: 'Từ nào ĐỒNG NGHĨA với từ "dũng cảm"?',
      options: ['nhút nhát', 'gan dạ', 'hiền lành', 'thật thà'],
      answer: 1,
      explain: '"Gan dạ" đồng nghĩa với "dũng cảm" (không sợ hiểm nguy).'
    },
    {
      topic: 'Từ đồng nghĩa',
      prompt: 'Từ nào ĐỒNG NGHĨA với từ "giang sơn"?',
      options: ['nhà cửa', 'đất nước', 'rừng cây', 'trường học'],
      answer: 1,
      explain: '"Giang sơn" (sông núi) đồng nghĩa với "đất nước, Tổ quốc, non sông".'
    },
    {
      topic: 'Từ trái nghĩa',
      prompt: 'Từ nào TRÁI NGHĨA với từ "đoàn kết"?',
      options: ['gắn bó', 'yêu thương', 'chia rẽ', 'hòa thuận'],
      answer: 2,
      explain: '"Chia rẽ" trái nghĩa với "đoàn kết".'
    },
    {
      topic: 'Từ trái nghĩa',
      prompt: 'Từ nào TRÁI NGHĨA với từ "khiêm tốn"?',
      options: ['lễ phép', 'kiêu ngạo', 'thật thà', 'siêng năng'],
      answer: 1,
      explain: '"Kiêu ngạo" (tự cho mình hơn người) trái nghĩa với "khiêm tốn".'
    },
    {
      topic: 'Mở rộng vốn từ - Trung thực',
      prompt: 'Từ nào dưới đây cùng nghĩa với "trung thực"?',
      options: ['gian dối', 'thật thà', 'lười biếng', 'ích kỉ'],
      answer: 1,
      explain: '"Thật thà" cùng nghĩa với "trung thực" (không nói dối, luôn ngay thẳng).'
    },
    {
      topic: 'Mở rộng vốn từ - Du lịch',
      prompt: 'Từ "thám hiểm" có nghĩa là gì?',
      options: [
        'Đi thăm bạn bè ở gần nhà.',
        'Đi tìm hiểu những nơi xa lạ, khó khăn, có thể nguy hiểm.',
        'Xem phim hoạt hình về siêu xe.',
        'Chơi trò chơi điện tử ở nhà.'
      ],
      answer: 1,
      explain: '"Thám hiểm" là hành trình khám phá những vùng đất mới lạ, đầy thử thách.'
    },
    {
      topic: 'Mở rộng vốn từ - Ước mơ',
      prompt: 'Nhóm từ nào dưới đây nói về những ước mơ cao đẹp?',
      options: [
        'hoài bão, lí tưởng, khát vọng',
        'lo âu, sợ hãi, buồn bã',
        'ồn ào, náo nhiệt, đông đúc',
        'chậm chạp, lề mề, uể oải'
      ],
      answer: 0,
      explain: '"Hoài bão, lí tưởng, khát vọng" đều chỉ những ước mơ lớn lao, tốt đẹp.'
    },
    {
      topic: 'Mở rộng vốn từ - Lạc quan',
      prompt: 'Người luôn tin tưởng vào điều tốt đẹp ở tương lai là người có tính cách gì?',
      options: ['Lạc quan', 'Bi quan', 'Nóng nảy', 'Cẩu thả'],
      answer: 0,
      explain: '"Lạc quan" là thái độ sống tích cực, luôn tin vào những điều tốt đẹp phía trước.'
    },
    {
      topic: 'Hiểu nghĩa tiếng "tài"',
      prompt: 'Trong các từ sau, từ nào có tiếng "tài" mang nghĩa là "có khả năng hơn người bình thường"?',
      options: ['tài sản', 'tiền tài', 'tài giỏi', 'gia tài'],
      answer: 2,
      explain: 'Trong "tài giỏi, tài năng, nhân tài", tiếng "tài" nghĩa là khả năng xuất sắc; còn "tài sản, gia tài" chỉ của cải.'
    },
    {
      topic: 'Hiểu nghĩa tiếng "chí"',
      prompt: 'Từ nào dưới đây có tiếng "chí" mang nghĩa là "ý muốn bền bỉ theo đuổi mục đích tốt đẹp"?',
      options: ['chí hướng', 'chí lí', 'chí tình', 'chí thân'],
      answer: 0,
      explain: '"Chí hướng, ý chí, quyết chí" dùng tiếng "chí" với nghĩa ý chí, quyết tâm.'
    },
    {
      topic: 'Hiểu nghĩa tiếng "nhân"',
      prompt: 'Từ nào dưới đây có tiếng "nhân" mang nghĩa là "lòng thương người"?',
      options: ['nhân dân', 'công nhân', 'nhân hậu', 'nhân loại'],
      answer: 2,
      explain: '"Nhân hậu, nhân ái, nhân từ" dùng tiếng "nhân" với nghĩa lòng yêu thương con người.'
    },
    {
      topic: 'Các kiểu câu',
      prompt: 'Câu "Bạn có muốn cùng mình chế tạo một chú robot không?" thuộc kiểu câu nào?',
      options: ['Câu kể', 'Câu hỏi (nghi vấn)', 'Câu khiến', 'Câu cảm'],
      answer: 1,
      explain: 'Câu dùng để hỏi điều chưa biết, có từ "có... không" và kết thúc bằng dấu chấm hỏi (?).'
    },
    {
      topic: 'Các kiểu câu',
      prompt: 'Câu "Hãy thắt dây an toàn trước khi khởi động động cơ Nitro!" thuộc kiểu câu nào?',
      options: ['Câu kể', 'Câu hỏi', 'Câu khiến (cầu khiến)', 'Câu cảm'],
      answer: 2,
      explain: 'Câu có từ "Hãy" dùng để nêu yêu cầu, đề nghị -> là câu khiến.'
    },
    {
      topic: 'Các kiểu câu',
      prompt: 'Câu "Ôi, chiếc xe Rồng Lửa Titan đẹp tuyệt vời làm sao!" thuộc kiểu câu nào?',
      options: ['Câu cảm (cảm thán)', 'Câu kể', 'Câu hỏi', 'Câu khiến'],
      answer: 0,
      explain: 'Câu có từ cảm thán "Ôi", "làm sao" và dấu chấm than (!) để bộc lộ cảm xúc -> là câu cảm.'
    }
  ],

  // =========================================================================
  // CHẶNG 2: GHÉP CẶP ROBOT (10 bộ chủ đề phong phú = 60 cặp!)
  // =========================================================================
  matchSets: [
    {
      title: 'Bộ 1: Ghép cặp TỪ TRÁI NGHĨA (Phẩm chất)',
      pairs: [
        ['Dũng cảm', 'Nhút nhát'],
        ['Nhanh nhẹn', 'Chậm chạp'],
        ['Đoàn kết', 'Chia rẽ'],
        ['Trung thực', 'Gian dối'],
        ['Chăm chỉ', 'Lười biếng'],
        ['Khiêm tốn', 'Kiêu ngạo']
      ]
    },
    {
      title: 'Bộ 2: Ghép cặp TỪ ĐỒNG NGHĨA',
      pairs: [
        ['Thông minh', 'Sáng dạ'],
        ['Siêng năng', 'Cần cù'],
        ['Bao la', 'Mênh mông'],
        ['Can đảm', 'Gan dạ'],
        ['Nhân hậu', 'Hiền lành'],
        ['Tổ quốc', 'Đất nước']
      ]
    },
    {
      title: 'Bộ 3: Ghép THÀNH NGỮ với Ý NGHĨA (Đạo đức)',
      pairs: [
        ['Uống nước nhớ nguồn', 'Biết ơn người đi trước'],
        ['Lá lành đùm lá rách', 'Giúp đỡ người khó khăn'],
        ['Thắng không kiêu', 'Khiêm tốn khi thành công'],
        ['Bại không nản', 'Không bỏ cuộc khi thất bại'],
        ['Học thầy không tày học bạn', 'Học hỏi thêm từ bạn bè'],
        ['Tốt gỗ hơn tốt nước sơn', 'Coi trọng phẩm chất bên trong']
      ]
    },
    {
      title: 'Bộ 4: Ghép TỪ với NHÓM TỪ LOẠI',
      pairs: [
        ['Siêu xe, Robot', 'Danh từ chỉ đồ vật'],
        ['Chạy, Bay, Nhảy', 'Động từ hoạt động'],
        ['Rực rỡ, Xanh biếc', 'Tính từ chỉ màu sắc'],
        ['Bác sĩ, Kĩ sư', 'Danh từ chỉ nghề nghiệp'],
        ['Vui mừng, Hồi hộp', 'Động từ trạng thái'],
        ['Sông Hồng, Hà Nội', 'Danh từ riêng']
      ]
    },
    {
      title: 'Bộ 5: Ghép cặp TỪ TRÁI NGHĨA (Thiên nhiên & Tốc độ)',
      pairs: [
        ['Rộng lớn', 'Chật hẹp'],
        ['Sáng rực', 'Tối om'],
        ['Cứng rắn', 'Mềm yếu'],
        ['Khổng lồ', 'Tí hon'],
        ['Tăng tốc', 'Giảm tốc'],
        ['Nóng bức', 'Mát mẻ']
      ]
    },
    {
      title: 'Bộ 6: Ghép 2 vế câu TỤC NGỮ - CA DAO',
      pairs: [
        ['Có công mài sắt,', 'có ngày nên kim.'],
        ['Đi một ngày đàng,', 'học một sàng khôn.'],
        ['Ăn quả nhớ kẻ', 'trồng cây.'],
        ['Gần mực thì đen,', 'gần đèn thì rạng.'],
        ['Lửa thử vàng,', 'gian nan thử sức.'],
        ['Đói cho sạch,', 'rách cho thơm.']
      ]
    },
    {
      title: 'Bộ 7: Ghép ĐỊA DANH VIỆT NAM với TỈNH / THÀNH',
      pairs: [
        ['Vịnh Hạ Long', 'Quảng Ninh'],
        ['Hồ Hoàn Kiếm', 'Hà Nội'],
        ['Sông Hương', 'Huế'],
        ['Chợ Bến Thành', 'TP. Hồ Chí Minh'],
        ['Cầu Rồng', 'Đà Nẵng'],
        ['Đảo Phú Quốc', 'Kiên Giang']
      ]
    },
    {
      title: 'Bộ 8: Ghép TỪ LÁY với Ý NGHĨA GỢI TẢ',
      pairs: [
        ['Róc rách', 'Tiếng nước suối chảy'],
        ['Vi vu', 'Tiếng gió thổi nhẹ'],
        ['Lấp lánh', 'Ánh sáng chiếu đẹp mắt'],
        ['Khúc khích', 'Tiếng cười nhỏ vui vẻ'],
        ['Ầm ầm', 'Tiếng sấm hoặc động cơ lớn'],
        ['Lung linh', 'Ánh sáng rung động huyền ảo']
      ]
    },
    {
      title: 'Bộ 9: Ghép CÂU VĂN với BIỆN PHÁP TU TỪ / TRẠNG NGỮ',
      pairs: [
        ['Chị gió hát ru hàng tre', 'Biện pháp Nhân hóa'],
        ['Xe lao nhanh như tia chớp', 'Biện pháp So sánh'],
        ['Vào mùa xuân, hoa đào nở', 'Trạng ngữ chỉ thời gian'],
        ['Trên sân trường, bé nô đùa', 'Trạng ngữ chỉ nơi chốn'],
        ['Nhờ chăm học, em đạt điểm 10', 'Trạng ngữ chỉ nguyên nhân'],
        ['Để thắng cuộc, robot bật Nitro', 'Trạng ngữ chỉ mục đích']
      ]
    },
    {
      title: 'Bộ 10: Ghép DẤU CÂU với TÁC DỤNG',
      pairs: [
        ['Dấu chấm (.)', 'Kết thúc câu kể'],
        ['Dấu chấm hỏi (?)', 'Kết thúc câu hỏi'],
        ['Dấu chấm than (!)', 'Kết thúc câu cảm, câu khiến'],
        ['Dấu ngoặc đơn ( )', 'Đánh dấu phần chú thích'],
        ['Dấu ngoặc kép " "', 'Dẫn lời nói trực tiếp'],
        ['Dấu gạch ngang (-)', 'Đánh dấu đầu dòng hội thoại']
      ]
    }
  ],

  // =========================================================================
  // CHẶNG 3: LẮP RÁP ĐỘNG CƠ (22 câu đa dạng: Tục ngữ, Tu từ, Trạng ngữ)
  // =========================================================================
  buildQuestions: [
    {
      topic: 'Tục ngữ về ý chí',
      hint: 'Câu tục ngữ khuyên ta kiên trì rèn luyện thì việc khó cũng thành công.',
      words: ['Có công', 'mài sắt,', 'có ngày', 'nên kim.'],
      explain: '"Có công mài sắt, có ngày nên kim" là bài học tuyệt vời về lòng kiên trì!'
    },
    {
      topic: 'Tục ngữ về lòng biết ơn',
      hint: 'Câu tục ngữ nhắc nhở chúng ta luôn nhớ ơn những người đi trước.',
      words: ['Uống nước', 'nhớ nguồn,', 'ăn quả', 'nhớ kẻ', 'trồng cây.'],
      explain: 'Lòng biết ơn là truyền thống quý báu của dân tộc Việt Nam.'
    },
    {
      topic: 'Tục ngữ về học tập',
      hint: 'Câu tục ngữ khuyên ta đi nhiều, trải nghiệm nhiều để mở mang kiến thức.',
      words: ['Đi một', 'ngày đàng,', 'học một', 'sàng khôn.'],
      explain: 'Mỗi chuyến đi, mỗi bài học đều giúp trí tuệ của ta thêm phong phú!'
    },
    {
      topic: 'Tục ngữ về đoàn kết',
      hint: 'Câu tục ngữ nói về sức mạnh của tinh thần đoàn kết.',
      words: ['Một cây', 'làm chẳng', 'nên non,', 'ba cây', 'chụm lại', 'nên hòn', 'núi cao.'],
      explain: 'Đoàn kết tạo nên sức mạnh to lớn để vượt qua mọi thử thách!'
    },
    {
      topic: 'Câu có biện pháp Nhân hóa',
      hint: 'Sắp xếp thành câu văn miêu tả ông mặt trời buổi sáng thật sinh động.',
      words: ['Ông mặt trời', 'thức dậy,', 'tỏa nắng vàng', 'ấm áp', 'khắp sân trường.'],
      explain: 'Câu văn có chủ ngữ "Ông mặt trời" được nhân hóa với hành động "thức dậy".'
    },
    {
      topic: 'Câu có biện pháp So sánh',
      hint: 'Sắp xếp thành câu văn so sánh chiếc xe đua chạy nhanh như tia chớp.',
      words: ['Chiếc xe đua', 'robot', 'lao vút đi', 'nhanh như', 'một tia chớp.'],
      explain: 'Hình ảnh so sánh "nhanh như một tia chớp" giúp câu văn thêm ấn tượng!'
    },
    {
      topic: 'Tục ngữ về lòng nhân ái',
      hint: 'Câu tục ngữ khuyên người may mắn biết sẻ chia với người gặp khó khăn.',
      words: ['Lá lành', 'đùm', 'lá rách.'],
      explain: '"Lá lành đùm lá rách" thể hiện tinh thần tương thân tương ái.'
    },
    {
      topic: 'Tục ngữ về nghị lực',
      hint: 'Câu tục ngữ khuyên ta không nản lòng mỗi khi vấp ngã.',
      words: ['Thất bại', 'là mẹ', 'thành công.'],
      explain: 'Mỗi lần sai là một lần rút kinh nghiệm để làm tốt hơn!'
    },
    {
      topic: 'Câu văn tả cảnh',
      hint: 'Sắp xếp thành câu văn có đủ Chủ ngữ và Vị ngữ tả dòng sông quê hương.',
      words: ['Dòng sông', 'quê em', 'uốn lượn', 'như dải lụa', 'đào mềm mại.'],
      explain: 'Chủ ngữ: "Dòng sông quê em", Vị ngữ: "uốn lượn như dải lụa đào mềm mại".'
    },
    {
      topic: 'Tục ngữ về trung thực',
      hint: 'Câu tục ngữ ca ngợi người sống ngay thẳng, không sợ điều xấu.',
      words: ['Cây ngay', 'không sợ', 'chết đứng.'],
      explain: '"Cây ngay không sợ chết đứng" đề cao đức tính trung thực, ngay thẳng.'
    },
    {
      topic: 'Tục ngữ về tự trọng',
      hint: 'Câu tục ngữ khuyên ta dù khó khăn vẫn giữ phẩm chất trong sạch.',
      words: ['Đói cho sạch,', 'rách', 'cho thơm.'],
      explain: 'Giữ gìn danh dự và phẩm chất tốt đẹp là điều quý giá nhất.'
    },
    {
      topic: 'Tục ngữ về học tập',
      hint: 'Câu tục ngữ đề cao việc học hỏi lẫn nhau giữa bạn bè.',
      words: ['Học thầy', 'không tày', 'học bạn.'],
      explain: 'Ngoài học từ thầy cô, học hỏi những điều hay từ bạn bè cũng rất bổ ích!'
    },
    {
      topic: 'Tục ngữ về kiên trì',
      hint: 'Câu tục ngữ lấy hình ảnh chú kiến nhỏ để nói về sự tích góp bền bỉ.',
      words: ['Kiến tha lâu', 'cũng', 'đầy tổ.'],
      explain: 'Mỗi ngày học thêm một chút kiến thức, lâu dần ta sẽ rất giỏi!'
    },
    {
      topic: 'Câu có Trạng ngữ thời gian',
      hint: 'Sắp xếp câu có trạng ngữ chỉ thời gian ở đầu câu.',
      words: ['Mỗi buổi sáng,', 'chú robot nhỏ', 'lại khởi động', 'động cơ', 'để tập đua.'],
      explain: '"Mỗi buổi sáng" là trạng ngữ chỉ thời gian.'
    },
    {
      topic: 'Câu có Trạng ngữ nguyên nhân',
      hint: 'Sắp xếp câu có trạng ngữ chỉ nguyên nhân ở đầu câu.',
      words: ['Nhờ chăm chỉ', 'luyện tập,', 'đội đua lớp 4', 'đã giành', 'cúp vô địch.'],
      explain: '"Nhờ chăm chỉ luyện tập" là trạng ngữ chỉ nguyên nhân.'
    },
    {
      topic: 'Câu có Trạng ngữ mục đích',
      hint: 'Sắp xếp câu có trạng ngữ chỉ mục đích ở đầu câu.',
      words: ['Để bảo vệ', 'môi trường,', 'chúng em', 'cùng nhau', 'trồng nhiều cây xanh.'],
      explain: '"Để bảo vệ môi trường" là trạng ngữ chỉ mục đích.'
    },
    {
      topic: 'Câu có Trạng ngữ nơi chốn',
      hint: 'Sắp xếp câu có trạng ngữ chỉ nơi chốn ở đầu câu.',
      words: ['Trên bầu trời', 'cao rộng,', 'những cánh diều', 'no gió', 'bay lượn.'],
      explain: '"Trên bầu trời cao rộng" là trạng ngữ chỉ nơi chốn.'
    },
    {
      topic: 'Câu có biện pháp Nhân hóa',
      hint: 'Sắp xếp câu miêu tả chị gió mùa thu dịu dàng.',
      words: ['Chị gió thu', 'nhẹ nhàng', 'dạo chơi', 'qua từng', 'tán lá bàng.'],
      explain: 'Gió được gọi là "Chị" và có hành động "dạo chơi" như con người.'
    },
    {
      topic: 'Tục ngữ về lòng nhân ái',
      hint: 'Câu tục ngữ khuyên biết yêu thương mọi người xung quanh.',
      words: ['Thương người', 'như thể', 'thương thân.'],
      explain: 'Yêu thương người khác như chính bản thân mình là bài học nhân ái quý báu.'
    },
    {
      topic: 'Tục ngữ về tinh thần thi đấu',
      hint: 'Câu thành ngữ về thái độ đúng đắn khi thắng và khi thua.',
      words: ['Thắng', 'không kiêu,', 'bại', 'không nản.'],
      explain: 'Tinh thần thể thao và học tập tuyệt vời của mọi tay đua Trạng Nguyên!'
    }
  ],

  // =========================================================================
  // CHẶNG 4: VƯỢT CHƯỚNG NGẠI VẬT (26 câu: Câu đố, Tìm lỗi sai, Đọc hiểu, Loại trừ)
  // =========================================================================
  obstacleQuestions: [
    {
      topic: 'Câu đố dân gian',
      obstacleIcon: '🧱',
      prompt: 'Giải câu đố sau để phá tường gạch:\n"Thân em xưa ở bụi tre\nMùa đông xếp lại, mùa hè mở ra."\nLà cái gì?',
      options: ['Cái ô (dù)', 'Cái quạt giấy', 'Cái chổi', 'Cái nón lá'],
      answer: 1,
      explain: 'Quạt giấy có nan làm từ tre, mùa đông xếp lại, mùa hè nóng bức thì mở ra quạt mát.'
    },
    {
      topic: 'Câu đố dân gian',
      obstacleIcon: '⚡',
      prompt: 'Phá rào chắn laser bằng câu đố:\n"Không chân mà chạy khắp nơi\nKhi thì hiu hắt, khi thời bão giông."\nLà hiện tượng gì?',
      options: ['Mưa', 'Gió', 'Mây', 'Sấm sét'],
      answer: 1,
      explain: 'Gió không có chân nhưng thổi đi khắp nơi, lúc nhẹ nhàng hiu hắt, lúc mạnh thành bão giông.'
    },
    {
      topic: 'Câu đố đồ dùng học tập',
      obstacleIcon: '🔥',
      prompt: 'Vượt vòng lửa bằng câu đố:\n"Mình trắng nõn nà\nCàng đi càng ngắn\nGiúp thầy cô viết bảng."\nLà cái gì?',
      options: ['Cục tẩy', 'Viên phấn trắng', 'Cây thước kẻ', 'Bút chì'],
      answer: 1,
      explain: 'Viên phấn trắng khi viết lên bảng sẽ mòn dần nên "càng đi càng ngắn"!'
    },
    {
      topic: 'Câu đố thiên nhiên',
      obstacleIcon: '🌪️',
      prompt: 'Vượt cơn lốc xoáy:\n"Cầu gì không bắc qua sông\nKhông trèo qua suối mà chồng lên mây\nHiện lên sau lúc mưa bay\nBảy màu rực rỡ đẹp thay giữa trời?"',
      options: ['Cầu vồng', 'Cầu Long Biên', 'Mặt trăng', 'Ngôi sao'],
      answer: 0,
      explain: 'Cầu vồng có 7 sắc màu rực rỡ, thường xuất hiện trên bầu trời sau cơn mưa rào khi có nắng.'
    },
    {
      topic: 'Câu đố con vật',
      obstacleIcon: '🪨',
      prompt: 'Phá tảng đá chắn đường:\n"Con gì tám cẳng hai càng\nChẳng đi mà lại bò ngang cả ngày?"',
      options: ['Con tôm', 'Con cua', 'Con ốc sên', 'Con nhện'],
      answer: 1,
      explain: 'Con cua có 8 chân (cẳng), 2 chiếc càng lớn và luôn bò ngang!'
    },
    {
      topic: 'Câu đố đồ vật',
      obstacleIcon: '⚙️',
      prompt: 'Giải mã khóa cổng:\n"Không có chân, không có tay\nMà đi khắp chốn, chạy ngày chạy đêm\nNhắc em thức dậy đúng giờ."\nLà cái gì?',
      options: ['Chiếc đồng hồ', 'Chiếc xe đạp', 'Cái quạt máy', 'Cái đèn pin'],
      answer: 0,
      explain: 'Chiếc đồng hồ có kim chạy suốt ngày đêm để báo giờ cho chúng ta.'
    },
    {
      topic: 'Câu đố cây cối',
      obstacleIcon: '🌵',
      prompt: 'Vượt rào gai:\n"Cây gì thân thẳng, đốt đều\nRuột rỗng mà lại dẻo dai vô cùng\nGắn liền với lũy làng xưa?"',
      options: ['Cây bàng', 'Cây tre', 'Cây phượng', 'Cây đa'],
      answer: 1,
      explain: 'Cây tre có thân thẳng, chia đốt đều, ruột rỗng, dẻo dai và là biểu tượng của làng quê Việt Nam.'
    },
    {
      topic: 'Câu đố phương tiện',
      obstacleIcon: '🚧',
      prompt: 'Vượt trạm gác:\n"Chân thì tròn xoe, quay tít mù\nUống xăng hoặc điện, chạy vù vù\nBốn bánh lăn nhanh trên đường lớn."\nLà xe gì?',
      options: ['Xe ô tô', 'Xe đạp', 'Thuyền buồm', 'Khinh khí cầu'],
      answer: 0,
      explain: 'Xe ô tô có bốn bánh tròn, chạy bằng xăng hoặc điện trên đường lớn!'
    },
    {
      topic: 'Câu đố chữ viết',
      obstacleIcon: '🧱',
      prompt: 'Phá khối mật mã:\n"Để nguyên thắp sáng căn phòng\nBỏ huyền lại hóa màu đen như mực."\nLà từ gì?',
      options: ['Đèn', 'Nến', 'Trăng', 'Sao'],
      answer: 0,
      explain: 'Từ "đèn" để nguyên dùng để thắp sáng; bỏ dấu huyền thành "đen" (màu đen)!'
    },
    {
      topic: 'Câu đố chữ viết',
      obstacleIcon: '⚡',
      prompt: 'Giải mã từ ngữ:\n"Để nguyên bắc nhịp qua sông\nBỏ huyền thành chữ ghép trong bài văn."\nLà từ gì?',
      options: ['Đò', 'Cầu', 'Thuyền', 'Bờ'],
      answer: 1,
      explain: 'Từ "cầu" bắc qua sông; bỏ dấu huyền thành "câu" (câu văn, câu thơ)!'
    },
    {
      topic: 'Tìm lỗi chính tả',
      obstacleIcon: '🚧',
      prompt: 'Chướng ngại vật ẩn chứa 1 từ viết SAI chính tả! Hãy tìm từ viết sai đó:\n"Chú rô-bốt đang sữa chữa động cơ cho chiếc xe đua màu xanh."',
      options: ['rô-bốt', 'sữa chữa', 'động cơ', 'màu xanh'],
      answer: 1,
      explain: 'Phải viết là "sửa chữa" (dấu hỏi). Còn "sữa" (dấu ngã) là sữa uống!'
    },
    {
      topic: 'Tìm lỗi chính tả',
      obstacleIcon: '🛢️',
      prompt: 'Tìm từ viết SAI chính tả trong câu sau:\n"Các bạn học sinh lớp 4 đang chăm chú lắng nge cô giáo giảng bài."',
      options: ['học sinh', 'chăm chú', 'lắng nge', 'giảng bài'],
      answer: 2,
      explain: 'Theo quy tắc chính tả, trước e, ê, i phải dùng "ngh": viết đúng là "lắng nghe".'
    },
    {
      topic: 'Tìm lỗi chính tả',
      obstacleIcon: '⚡',
      prompt: 'Tìm từ viết SAI chính tả trong câu sau:\n"Bầu trời mùa thu trong xanh, gió thổi mát rượi khiến ai cũng thấy dể chịu."',
      options: ['trong xanh', 'mát rượi', 'dể chịu', 'bầu trời'],
      answer: 2,
      explain: 'Viết đúng phải là "dễ chịu" (dấu ngã).'
    },
    {
      topic: 'Tìm lỗi chính tả',
      obstacleIcon: '🧱',
      prompt: 'Tìm từ viết SAI chính tả trong câu sau:\n"Tay đua đã xuất sắt vượt qua 10 chướng ngại vật để về đích đầu tiên."',
      options: ['xuất sắt', 'chướng ngại vật', 'về đích', 'đầu tiên'],
      answer: 0,
      explain: 'Viết đúng phải là "xuất sắc" (vần ắc, không phải ắt).'
    },
    {
      topic: 'Tìm lỗi chính tả',
      obstacleIcon: '🔥',
      prompt: 'Tìm từ viết SAI chính tả trong câu sau:\n"Em rất thích đọc truyện cổ tích vì mỗi câu chuyện đều mang ý nghỉa nhân văn."',
      options: ['cổ tích', 'câu chuyện', 'ý nghỉa', 'nhân văn'],
      answer: 2,
      explain: 'Viết đúng phải là "ý nghĩa" (dấu ngã).'
    },
    {
      topic: 'Tìm lỗi dùng dấu câu',
      obstacleIcon: '🚧',
      prompt: 'Câu nào dưới đây dùng ĐÚNG dấu câu ở cuối câu?',
      options: [
        'Bạn có thích lắp ráp robot không.',
        'Ôi, chiếc xe đua này chạy nhanh quá!',
        'Hôm nay trời nắng rất đẹp?',
        'Em đang học bài Tiếng Việt lớp 4?'
      ],
      answer: 1,
      explain: 'Câu cảm thán bộc lộ sự ngạc nhiên, thích thú ("Ôi, ... quá!") dùng dấu chấm than (!) ở cuối câu.'
    },
    {
      topic: 'Đọc hiểu thơ',
      obstacleIcon: '🪨',
      prompt: 'Đọc 2 câu thơ:\n"Tre xanh, xanh tự bao giờ?\nChuyện ngày xưa đã có bờ tre xanh."\nHai câu thơ ca ngợi điều gì về cây tre Việt Nam?',
      options: [
        'Cây tre mọc rất cao và thẳng',
        'Cây tre gắn bó lâu đời với lịch sử dân tộc Việt Nam',
        'Cây tre chỉ mọc ở miền núi',
        'Cây tre dùng để làm đồ chơi'
      ],
      answer: 1,
      explain: 'Hai câu thơ của nhà thơ Nguyễn Duy khẳng định tre đã gắn bó lâu đời với làng quê và lịch sử dân tộc.'
    },
    {
      topic: 'Đọc hiểu thơ',
      obstacleIcon: '🛡️',
      prompt: 'Đọc đoạn thơ:\n"Hạt gạo làng ta\nCó vị phù sa\nCủa sông Kinh Thầy\nCó hương sen thơm\nTrong hồ nước đầy"\nTác giả muốn nhắc ta điều gì về hạt gạo?',
      options: [
        'Hạt gạo kết tinh tinh hoa của đất trời, quê hương và công sức lao động.',
        'Hạt gạo chỉ trồng được ở hồ sen.',
        'Hạt gạo có màu vàng rực rỡ.',
        'Hạt gạo rất dễ trồng, không cần chăm sóc.'
      ],
      answer: 0,
      explain: 'Bài thơ "Hạt gạo làng ta" của Trần Đăng Khoa ca ngợi giá trị quý báu của hạt gạo kết tinh từ đất nước và mồ hôi người nông dân.'
    },
    {
      topic: 'Đọc hiểu thơ',
      obstacleIcon: '⚡',
      prompt: 'Đọc 2 câu thơ:\n"Nếu chúng mình có phép lạ\nHóa trái bom thành trái ngon"\nHai câu thơ thể hiện ước mơ gì của các bạn nhỏ?',
      options: [
        'Ước mơ có thật nhiều bánh kẹo.',
        'Ước mơ một thế giới hòa bình, không còn chiến tranh.',
        'Ước mơ trở thành nhà ảo thuật.',
        'Ước mơ trồng được nhiều cây ăn quả.'
      ],
      answer: 1,
      explain: 'Bài thơ "Nếu chúng mình có phép lạ" (Định Hải) thể hiện khát vọng hòa bình cao đẹp của thiếu nhi.'
    },
    {
      topic: 'Đọc hiểu ngắn',
      obstacleIcon: '🛡️',
      prompt: 'Đọc câu văn: "Nhờ chăm chỉ luyện tập mỗi ngày, chú robot nhỏ đã vượt qua dốc cao để cán đích đầu tiên."\nNguyên nhân giúp chú robot cán đích đầu tiên là gì?',
      options: [
        'Vì đường đua rất bằng phẳng',
        'Vì chú robot chăm chỉ luyện tập mỗi ngày',
        'Vì các xe khác bị hỏng',
        'Vì có gió đẩy từ phía sau'
      ],
      answer: 1,
      explain: 'Cụm từ "Nhờ chăm chỉ luyện tập mỗi ngày" nêu rõ nguyên nhân giúp chú robot chiến thắng.'
    },
    {
      topic: 'Đọc hiểu ngắn',
      obstacleIcon: '⚙️',
      prompt: 'Đọc đoạn văn: "Cậu bé Ê-đi-xơn luôn tò mò quan sát mọi vật xung quanh và đặt ra hàng trăm câu hỏi Vì sao. Nhờ đó, lớn lên ông trở thành nhà phát minh vĩ đại."\nĐức tính nào đã giúp Ê-đi-xơn thành công?',
      options: [
        'Tính ham học hỏi, tò mò khám phá khoa học',
        'Tính nóng vội, hấp tấp',
        'Chỉ thích chơi một mình',
        'Sợ đặt câu hỏi với người lớn'
      ],
      answer: 0,
      explain: 'Sự ham học hỏi và tinh thần khám phá không ngừng đã tạo nên nhà phát minh vĩ đại Ê-đi-xơn.'
    },
    {
      topic: 'Tìm từ lạc loài',
      obstacleIcon: '⚙️',
      prompt: 'Trong các từ sau, từ nào KHÔNG cùng nhóm nghĩa với các từ còn lại?',
      options: ['kiên trì', 'nhẫn nại', 'bền bỉ', 'vội vàng'],
      answer: 3,
      explain: '"Kiên trì, nhẫn nại, bền bỉ" đều chỉ ý chí bền vững; còn "vội vàng" mang nghĩa hấp tấp.'
    },
    {
      topic: 'Tìm từ lạc loài',
      obstacleIcon: '🧱',
      prompt: 'Trong các từ sau, từ nào KHÔNG cùng từ loại với các từ còn lại?',
      options: ['siêu xe', 'robot', 'tăng tốc', 'đường đua'],
      answer: 2,
      explain: '"Siêu xe, robot, đường đua" là Danh từ; còn "tăng tốc" là Động từ!'
    },
    {
      topic: 'Tìm từ lạc loài',
      obstacleIcon: '🌪️',
      prompt: 'Từ nào KHÔNG cùng nhóm nghĩa "Trung thực" với các từ còn lại?',
      options: ['thật thà', 'ngay thẳng', 'chân thật', 'dũng cảm'],
      answer: 3,
      explain: '"Thật thà, ngay thẳng, chân thật" đều thuộc nhóm nghĩa trung thực; "dũng cảm" thuộc nhóm nghĩa gan dạ.'
    },
    {
      topic: 'Tìm từ lạc loài',
      obstacleIcon: '🔥',
      prompt: 'Từ nào KHÔNG cùng nhóm "Từ láy" với các từ còn lại?',
      options: ['long lanh', 'rì rào', 'bàn ghế', 'lấp lánh'],
      answer: 2,
      explain: '"Bàn ghế" là từ ghép (gồm 2 danh từ có nghĩa riêng), các từ còn lại đều là từ láy.'
    }
  ]
};
