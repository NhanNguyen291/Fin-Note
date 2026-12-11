/* =========================================================
   FinNote VN — DỮ LIỆU HỌC TẬP
   Cách thêm nội dung: sao chép một object mẫu, sửa nội dung,
   giữ nguyên tên trường. Không cần sửa app.js.
   ========================================================= */

/* ---------- 1. CHUYÊN ĐỀ KIẾN THỨC ----------
   Mỗi chuyên đề: { id, name, lessons: [ { title, summary, keyPoints[], practicalNote } ] } */
const LEARNING_MODULES = [
  {
    id: 'regulation', name: 'Quy định & Cơ chế giao dịch',
    lessons: [
      { title: 'Chu kỳ thanh toán T+2',
        summary: 'Cổ phiếu mua hôm nay (T) về tài khoản vào chiều ngày T+2 và có thể bán từ phiên chiều T+2.',
        keyPoints: ['Tiền bán chứng khoán về tài khoản ngày T+2', 'Có thể bán chứng khoán chờ về trong phiên chiều T+2', 'Ngày nghỉ lễ, cuối tuần không tính là ngày giao dịch'],
        practicalNote: 'Nhiều CTCK cho ứng trước tiền bán (có tính phí) — kiểm tra biểu phí trước khi dùng.' },
      { title: 'Biên độ dao động giá',
        summary: 'Giới hạn tăng/giảm giá trong ngày so với giá tham chiếu, khác nhau theo từng sàn.',
        keyPoints: ['HOSE: ±7%', 'HNX: ±10%', 'UPCoM: ±15%', 'Ngày giao dịch đầu tiên biên độ rộng hơn (HOSE ±20%)'],
        practicalNote: 'Giá trần màu tím, sàn màu xanh lam trên bảng giá. Trần “trắng bên bán” là tín hiệu cầu rất mạnh.' },
      { title: 'Các loại lệnh cơ bản',
        summary: 'Lệnh LO, ATO, ATC, MP được dùng trong các phiên khác nhau.',
        keyPoints: ['LO: lệnh giới hạn, đặt giá cụ thể', 'ATO/ATC: khớp tại giá mở cửa/đóng cửa', 'MP: lệnh thị trường trong phiên liên tục (HOSE)', 'Đơn vị giao dịch lô chẵn: 100 cổ phiếu'],
        practicalNote: 'Lệnh ATC ưu tiên khớp trước LO — dễ khớp giá xấu khi thanh khoản mỏng.' }
    ]
  },
  {
    id: 'financial', name: 'Đọc hiểu BCTC',
    lessons: [
      { title: 'Ba báo cáo cốt lõi',
        summary: 'Bảng cân đối kế toán, Kết quả kinh doanh và Lưu chuyển tiền tệ cho cái nhìn tổng thể về doanh nghiệp.',
        keyPoints: ['CĐKT: tài sản = nợ phải trả + vốn chủ sở hữu tại một thời điểm', 'KQKD: doanh thu, chi phí, lợi nhuận trong một kỳ', 'LCTT: dòng tiền thật từ kinh doanh, đầu tư, tài chính'],
        practicalNote: 'Ưu tiên đọc BCTC đã kiểm toán/soát xét; chú ý ý kiến ngoại trừ của kiểm toán viên.' },
      { title: 'Chất lượng lợi nhuận',
        summary: 'Lợi nhuận đẹp chưa chắc có tiền. Hãy đối chiếu với dòng tiền kinh doanh.',
        keyPoints: ['Phải thu tăng nhanh hơn doanh thu là dấu hiệu cảnh báo', 'Lợi nhuận bất thường (bán tài sản, thoái vốn) không lặp lại', 'Hàng tồn kho phình to có thể phải trích lập dự phòng'],
        practicalNote: 'Doanh nghiệp BĐS hay ghi nhận lợi nhuận dồn vào quý 4 khi bàn giao dự án.' }
    ]
  },
  {
    id: 'macro', name: 'Vĩ mô & Tiền tệ',
    lessons: [
      { title: 'Lãi suất và thị trường chứng khoán',
        summary: 'Lãi suất là “giá của tiền”, ảnh hưởng trực tiếp tới định giá và dòng tiền vào cổ phiếu.',
        keyPoints: ['Lãi suất giảm → chi phí vốn giảm, P/E mục tiêu cao hơn', 'Lãi suất tăng → tiền chảy về tiết kiệm, trái phiếu', 'Theo dõi lãi suất liên ngân hàng qua đêm'],
        practicalNote: 'Các đợt NHNN hạ lãi suất điều hành thường hỗ trợ nhóm ngân hàng, chứng khoán, BĐS.' },
      { title: 'Lạm phát và CPI',
        summary: 'CPI đo mức thay đổi giá tiêu dùng; lạm phát cao buộc NHNN thắt chặt tiền tệ.',
        keyPoints: ['Tổng cục Thống kê công bố CPI hàng tháng', 'Quốc hội đặt mục tiêu lạm phát hàng năm', 'Lạm phát cao làm giảm giá trị thực của lợi nhuận'],
        practicalNote: 'Giá xăng dầu và thực phẩm chiếm tỷ trọng lớn trong rổ CPI Việt Nam.' }
    ]
  },
  {
    id: 'technical', name: 'Phân tích Kỹ thuật cơ bản',
    lessons: [
      { title: 'Hỗ trợ và kháng cự',
        summary: 'Vùng giá mà lực mua (hỗ trợ) hoặc lực bán (kháng cự) thường xuất hiện mạnh.',
        keyPoints: ['Hỗ trợ bị phá vỡ có thể trở thành kháng cự', 'Vùng giá càng được kiểm định nhiều lần càng đáng tin', 'Kết hợp khối lượng để xác nhận phá vỡ'],
        practicalNote: 'Vì T+2, mua tại hỗ trợ cần chấp nhận rủi ro giá giảm trước khi hàng về.' },
      { title: 'Khối lượng và đường MA',
        summary: 'Khối lượng xác nhận xu hướng; đường trung bình động (MA) làm mượt biến động giá.',
        keyPoints: ['Giá tăng kèm khối lượng tăng: xu hướng khỏe', 'MA20 cho xu hướng ngắn hạn, MA200 cho dài hạn', 'Giá cắt lên MA kèm khối lượng là tín hiệu tích cực'],
        practicalNote: 'Cổ phiếu thanh khoản thấp dễ bị “làm giá”, tín hiệu kỹ thuật kém tin cậy.' }
    ]
  }
];

/* ---------- 2. TỪ ĐIỂN 4 TRỤ CỘT ----------
   Mỗi mục: { pillar, term, english, definition, marketImpact } */
const GLOSSARY_PILLARS = ['Tiền tệ & NHNN', 'Tỷ giá & Vốn ngoại', 'Trái phiếu & Lợi suất', 'Giao dịch & Định giá'];

const GLOSSARY_TERMS = [
  // --- Tiền tệ & NHNN ---
  { pillar: 'Tiền tệ & NHNN', term: 'Lãi suất điều hành', english: 'Policy rate', definition: 'Các mức lãi suất NHNN công bố (tái cấp vốn, tái chiết khấu) để định hướng thị trường.', marketImpact: 'Hạ lãi suất thường hỗ trợ cổ phiếu; tăng lãi suất gây áp lực định giá.' },
  { pillar: 'Tiền tệ & NHNN', term: 'Nghiệp vụ thị trường mở (OMO)', english: 'Open Market Operations', definition: 'NHNN mua/bán giấy tờ có giá để bơm hoặc hút thanh khoản hệ thống ngân hàng.', marketImpact: 'Bơm ròng hỗ trợ thanh khoản; hút ròng (tín phiếu) khiến thị trường thận trọng.' },
  { pillar: 'Tiền tệ & NHNN', term: 'Tăng trưởng tín dụng', english: 'Credit growth', definition: 'Mức tăng dư nợ cho vay của hệ thống, NHNN phân bổ “room” cho từng ngân hàng.', marketImpact: 'Room tín dụng rộng là động lực lợi nhuận cho cổ phiếu ngân hàng.' },
  { pillar: 'Tiền tệ & NHNN', term: 'Dự trữ bắt buộc', english: 'Reserve requirement', definition: 'Tỷ lệ tiền gửi ngân hàng phải gửi tại NHNN, không được cho vay.', marketImpact: 'Giảm tỷ lệ này giải phóng vốn, tốt cho thanh khoản.' },
  { pillar: 'Tiền tệ & NHNN', term: 'Lãi suất liên ngân hàng', english: 'Interbank rate', definition: 'Lãi suất các ngân hàng vay mượn lẫn nhau, phản ánh thanh khoản hệ thống.', marketImpact: 'Lãi suất qua đêm tăng vọt là dấu hiệu căng thẳng thanh khoản.' },
  // --- Tỷ giá & Vốn ngoại ---
  { pillar: 'Tỷ giá & Vốn ngoại', term: 'Tỷ giá trung tâm', english: 'Central exchange rate', definition: 'Tỷ giá USD/VND NHNN công bố hàng ngày, làm gốc cho biên độ giao dịch.', marketImpact: 'Tỷ giá tăng mạnh khiến khối ngoại bán ròng và NHNN có thể thắt chặt.' },
  { pillar: 'Tỷ giá & Vốn ngoại', term: 'Chỉ số DXY', english: 'US Dollar Index', definition: 'Đo sức mạnh USD so với rổ 6 đồng tiền chính.', marketImpact: 'DXY tăng tạo áp lực mất giá lên VND.' },
  { pillar: 'Tỷ giá & Vốn ngoại', term: 'Room ngoại', english: 'Foreign ownership limit', definition: 'Tỷ lệ sở hữu tối đa nhà đầu tư nước ngoài được nắm tại một doanh nghiệp.', marketImpact: 'Cổ phiếu hết room thường giao dịch thỏa thuận với giá chênh.' },
  { pillar: 'Tỷ giá & Vốn ngoại', term: 'Vốn FDI', english: 'Foreign Direct Investment', definition: 'Vốn nước ngoài đầu tư trực tiếp vào sản xuất, kinh doanh dài hạn.', marketImpact: 'Giải ngân FDI tốt hỗ trợ tỷ giá và cổ phiếu KCN.' },
  { pillar: 'Tỷ giá & Vốn ngoại', term: 'Nâng hạng thị trường', english: 'Market upgrade', definition: 'Việc FTSE/MSCI xếp Việt Nam từ cận biên lên mới nổi.', marketImpact: 'Thu hút dòng vốn từ các quỹ thụ động theo chỉ số mới nổi.' },
  // --- Trái phiếu & Lợi suất ---
  { pillar: 'Trái phiếu & Lợi suất', term: 'Lợi suất trái phiếu chính phủ', english: 'Government bond yield', definition: 'Tỷ suất sinh lời của TPCP, được coi là lãi suất phi rủi ro.', marketImpact: 'Lợi suất tăng làm tăng chi phí vốn, kéo định giá cổ phiếu xuống.' },
  { pillar: 'Trái phiếu & Lợi suất', term: 'Đường cong lợi suất', english: 'Yield curve', definition: 'Đồ thị lợi suất theo các kỳ hạn khác nhau.', marketImpact: 'Đường cong đảo ngược thường báo hiệu suy thoái.' },
  { pillar: 'Trái phiếu & Lợi suất', term: 'Trái phiếu doanh nghiệp', english: 'Corporate bond', definition: 'Công cụ nợ do doanh nghiệp phát hành để huy động vốn.', marketImpact: 'Rủi ro chậm trả nợ gốc/lãi ảnh hưởng mạnh tới nhóm BĐS.' },
  { pillar: 'Trái phiếu & Lợi suất', term: 'Coupon', english: 'Coupon rate', definition: 'Lãi suất danh nghĩa trái phiếu trả định kỳ trên mệnh giá.', marketImpact: 'Coupon quá cao so với mặt bằng là dấu hiệu rủi ro tín dụng.' },
  { pillar: 'Trái phiếu & Lợi suất', term: 'Thời gian đáo hạn bình quân', english: 'Duration', definition: 'Đo độ nhạy giá trái phiếu với thay đổi lãi suất.', marketImpact: 'Duration càng dài, giá trái phiếu càng biến động khi lãi suất thay đổi.' },
  // --- Giao dịch & Định giá ---
  { pillar: 'Giao dịch & Định giá', term: 'Margin', english: 'Margin trading', definition: 'Vay tiền CTCK để mua chứng khoán, dùng chính cổ phiếu làm tài sản đảm bảo.', marketImpact: 'Dư nợ margin cao làm thị trường dễ giảm sâu khi bị bán giải chấp.' },
  { pillar: 'Giao dịch & Định giá', term: 'Call margin', english: 'Margin call', definition: 'Yêu cầu bổ sung tài sản khi tỷ lệ ký quỹ xuống dưới ngưỡng duy trì.', marketImpact: 'Bán giải chấp dây chuyền tạo các phiên giảm sàn hàng loạt.' },
  { pillar: 'Giao dịch & Định giá', term: 'Thanh khoản', english: 'Liquidity', definition: 'Khả năng mua bán nhanh mà không làm giá biến động lớn.', marketImpact: 'Thanh khoản thấp khiến tín hiệu giá dễ bị nhiễu.' },
  { pillar: 'Giao dịch & Định giá', term: 'Vốn hóa thị trường', english: 'Market capitalization', definition: 'Giá cổ phiếu nhân với số cổ phiếu đang lưu hành.', marketImpact: 'Nhóm vốn hóa lớn (VN30) dẫn dắt chỉ số VN-Index.' },
  { pillar: 'Giao dịch & Định giá', term: 'Free-float', english: 'Free float', definition: 'Tỷ lệ cổ phiếu tự do chuyển nhượng, không bị cổ đông chiến lược nắm giữ.', marketImpact: 'Free-float thấp làm giảm trọng số trong các rổ chỉ số ETF.' }
];

/* ---------- 3. CHỈ SỐ & CÔNG THỨC ----------
   Mỗi chỉ số: { name, group, formula, meaning, warning } */
const RATIO_GROUPS = ['Định giá', 'Sinh lời', 'An toàn vốn', 'Ngân hàng'];

const FINANCIAL_RATIOS = [
  { name: 'P/E', group: 'Định giá', formula: 'Giá cổ phiếu / EPS', meaning: 'Số năm lợi nhuận cần để “hoàn vốn” với giá hiện tại.', warning: 'EPS có lợi nhuận bất thường làm P/E thấp giả tạo.' },
  { name: 'P/B', group: 'Định giá', formula: 'Giá cổ phiếu / Giá trị sổ sách mỗi cổ phiếu', meaning: 'Thị trường trả giá bao nhiêu cho mỗi đồng vốn chủ sở hữu.', warning: 'Tài sản có thể ghi sổ cao hơn giá trị thực (BĐS, nợ xấu ẩn).' },
  { name: 'ROE', group: 'Sinh lời', formula: 'LNST / Vốn chủ sở hữu bình quân', meaning: 'Hiệu quả sinh lời trên vốn của cổ đông.', warning: 'ROE cao nhờ đòn bẩy nợ lớn thì rủi ro cao.' },
  { name: 'ROA', group: 'Sinh lời', formula: 'LNST / Tổng tài sản bình quân', meaning: 'Hiệu quả sử dụng toàn bộ tài sản.', warning: 'Không so sánh ROA giữa ngân hàng và doanh nghiệp sản xuất.' },
  { name: 'Biên lợi nhuận gộp', group: 'Sinh lời', formula: 'Lợi nhuận gộp / Doanh thu thuần', meaning: 'Khả năng định giá bán và kiểm soát giá vốn.', warning: 'Biên gộp tăng đột biến một quý có thể do hoàn nhập dự phòng.' },
  { name: 'D/E', group: 'An toàn vốn', formula: 'Tổng nợ vay / Vốn chủ sở hữu', meaning: 'Mức độ sử dụng đòn bẩy tài chính.', warning: 'Bỏ sót nợ ngoài bảng hoặc trái phiếu sắp đáo hạn.' },
  { name: 'CFO/LNST', group: 'An toàn vốn', formula: 'Lưu chuyển tiền thuần từ HĐKD / LNST', meaning: 'Lợi nhuận có chuyển thành tiền thật hay không; tốt khi > 1.', warning: 'CFO âm nhiều kỳ liên tiếp dù có lãi là dấu hiệu nguy hiểm.' },
  { name: 'WACC', group: 'Định giá', formula: 'E/V × Re + D/V × Rd × (1 − t)', meaning: 'Chi phí vốn bình quân, dùng làm tỷ lệ chiết khấu trong DCF.', warning: 'Thay đổi nhỏ trong WACC làm kết quả định giá DCF lệch rất lớn.' },
  { name: 'NIM', group: 'Ngân hàng', formula: 'Thu nhập lãi thuần / Tài sản sinh lãi bình quân', meaning: 'Biên lãi ròng — động cơ lợi nhuận cốt lõi của ngân hàng.', warning: 'NIM cao có thể đến từ cho vay rủi ro cao.' },
  { name: 'Tỷ lệ nợ xấu NPL', group: 'Ngân hàng', formula: 'Nợ nhóm 3–5 / Tổng dư nợ cho vay', meaning: 'Chất lượng tài sản của ngân hàng.', warning: 'Nợ tái cơ cấu và nợ nhóm 2 có thể che giấu nợ xấu thực tế.' }
];

/* ---------- 4. TRỌN BỘ 44 MÔ HÌNH NẾN NHẬT ----------
   trend: 'down' | 'up' | 'flat' (tự động vẽ 2 nến dẫn xu hướng mờ phía trước)
   level: 'support' | 'resistance' | null (vẽ đường hỗ trợ/kháng cự nét đứt)
   candles: mảng tọa độ [0..100] (0 là đỉnh khung vẽ, 100 là đáy khung vẽ)
   image: (tùy chọn) đường dẫn ảnh thật nếu muốn thay thế hình vẽ SVG */
const CANDLE_GROUPS = [
  'Đảo chiều 1 nến',
  'Đảo chiều 2 nến',
  'Đảo chiều 3 nến',
  'Mô hình Tiếp diễn',
  'Lưỡng lự & Động lượng'
];

const CANDLESTICK_PATTERNS = [
  // ==================== NHÓM 1: ĐẢO CHIỀU 1 NẾN (8 MÔ HÌNH) ====================
  {
    name: '1. Nến Búa', english: 'Hammer', group: 'Đảo chiều 1 nến', signal: 'bullish', signalLabel: 'Đảo chiều tăng',
    trend: 'down', level: 'support',
    candles: [{ o: 64, h: 58, l: 92, c: 59 }],
    psychology: 'Giá bị bán tháo mạnh trong phiên nhưng bên mua nhập cuộc quyết liệt đẩy giá đóng cửa lên sát đỉnh. Thân nhỏ ở trên, bóng dưới dài gấp ít nhất 2 lần thân.',
    context: 'Xuất hiện cuối xu hướng giảm, đặc biệt mạnh khi bóng nến “quét” xuống dưới vùng hỗ trợ rồi rút chân đóng cửa phía trên.',
    tradeIdea: 'Chờ giá vượt đỉnh nến búa để vào lệnh; dừng lỗ đặt dưới đáy bóng nến, mục tiêu R:R tối thiểu 1:2.'
  },
  {
    name: '2. Nến Búa Ngược', english: 'Inverted Hammer', group: 'Đảo chiều 1 nến', signal: 'bullish', signalLabel: 'Đảo chiều tăng',
    trend: 'down', level: 'support',
    candles: [{ o: 84, h: 46, l: 88, c: 78 }],
    psychology: 'Bên mua thử đẩy giá lên mạnh trong phiên; dù bị bên bán ép lại nhưng giá vẫn đóng cửa cao hơn mở cửa. Bóng trên dài, thân nhỏ ở đáy.',
    context: 'Xuất hiện sau nhịp giảm kéo dài tại vùng hỗ trợ, báo hiệu bên mua bắt đầu thăm dò phản công.',
    tradeIdea: 'Bắt buộc chờ nến tiếp theo đóng cửa cao hơn đỉnh búa ngược để xác nhận; dừng lỗ dưới đáy nến.'
  },
  {
    name: '3. Nến Người Treo Cổ', english: 'Hanging Man', group: 'Đảo chiều 1 nến', signal: 'bearish', signalLabel: 'Đảo chiều giảm',
    trend: 'up', level: 'resistance',
    candles: [{ o: 24, h: 20, l: 58, c: 30 }],
    psychology: 'Hình dáng giống hệt nến búa nhưng xuất hiện sau xu hướng tăng. Bóng dưới dài cảnh báo áp lực bán chốt lời bất ngờ xuất hiện mạnh.',
    context: 'Hình thành gần vùng kháng cự sau đà tăng kéo dài, cảnh báo phe mua đang cạn dần động lượng.',
    tradeIdea: 'Chờ giá phá xuống dưới đáy nến người treo cổ mới bán/chốt lời; dừng lỗ đặt trên đỉnh cây nến.'
  },
  {
    name: '4. Nến Sao Băng', english: 'Shooting Star', group: 'Đảo chiều 1 nến', signal: 'bearish', signalLabel: 'Đảo chiều giảm',
    trend: 'up', level: 'resistance',
    candles: [{ o: 42, h: 12, l: 48, c: 47 }],
    psychology: 'Bên mua cố đẩy giá bứt phá lên cao nhưng bị bên bán dập tắt hoàn toàn, ép giá đóng cửa sát đáy phiên. Bóng trên dài gấp đôi thân nhỏ phía dưới.',
    context: 'Xuất hiện tại vùng kháng cự mạnh hoặc ở đỉnh một cú phá vỡ giả (false breakout).',
    tradeIdea: 'Vào lệnh bán khi giá phá xuống dưới đáy nến sao băng; dừng lỗ đặt phía trên đỉnh bóng nến.'
  },
  {
    name: '5. Doji Chuồn Chuồn', english: 'Dragonfly Doji', group: 'Đảo chiều 1 nến', signal: 'bullish', signalLabel: 'Đảo chiều tăng',
    trend: 'down', level: 'support',
    candles: [{ o: 58, h: 58, l: 92, c: 58 }],
    psychology: 'Giá mở cửa, cao nhất và đóng cửa trùng nhau ở đỉnh phiên sau khi bị đạp sâu xuống đáy. Thể hiện sự từ chối giảm giá cực đoan.',
    context: 'Có giá trị cao nhất ở đáy xu hướng giảm hoặc chạm vùng hỗ trợ dài hạn.',
    tradeIdea: 'Đợi nến tăng kế tiếp đóng cửa trên đỉnh Doji để xác nhận lực cầu; dừng lỗ dưới đáy bóng nến.'
  },
  {
    name: '6. Doji Bia Mộ', english: 'Gravestone Doji', group: 'Đảo chiều 1 nến', signal: 'bearish', signalLabel: 'Đảo chiều giảm',
    trend: 'up', level: 'resistance',
    candles: [{ o: 46, h: 12, l: 46, c: 46 }],
    psychology: 'Bên mua đẩy giá tăng vọt trong phiên nhưng bên bán xóa sạch toàn bộ nhịp tăng trước giờ đóng cửa, đưa giá về đúng mức mở cửa tại đáy.',
    context: 'Thường xuất hiện gần đỉnh thị trường hoặc vùng kháng cự cứng sau một nhịp tăng nóng.',
    tradeIdea: 'Chờ nến giảm tiếp theo phá đáy Doji bia mộ để xác nhận đảo chiều; dừng lỗ trên đỉnh bóng nến.'
  },
  {
    name: '7. Nến Thắt Lưng Tăng', english: 'Bullish Belt Hold', group: 'Đảo chiều 1 nến', signal: 'bullish', signalLabel: 'Đảo chiều tăng',
    trend: 'down', level: 'support',
    candles: [{ o: 88, h: 48, l: 88, c: 52 }],
    psychology: 'Nến mở cửa tạo khoảng trống giảm (gap down) tại mức thấp nhất phiên, sau đó tăng một mạch suốt phiên và đóng cửa gần đỉnh, không có bóng dưới.',
    context: 'Xuất hiện sau xu hướng giảm, cho thấy tâm lý hoảng loạn đầu phiên bị hấp thụ hoàn toàn bởi lực cầu lớn.',
    tradeIdea: 'Mua khi giá tiếp tục duy trì trên nửa trên của thân nến; dừng lỗ đặt dưới đáy nến thắt lưng.'
  },
  {
    name: '8. Nến Thắt Lưng Giảm', english: 'Bearish Belt Hold', group: 'Đảo chiều 1 nến', signal: 'bearish', signalLabel: 'Đảo chiều giảm',
    trend: 'up', level: 'resistance',
    candles: [{ o: 16, h: 16, l: 56, c: 52 }],
    psychology: 'Mở cửa nhảy vọt lên mức cao nhất phiên (gap up) nhưng lập tức bị xả hàng suốt phiên và đóng cửa sát đáy, không có bóng trên.',
    context: 'Xuất hiện ở đỉnh sóng tăng, thường là dấu hiệu phân phối (bull trap) của dòng tiền lớn.',
    tradeIdea: 'Bán/chốt lời khi giá phá đáy nến; dừng lỗ đặt trên đỉnh mức mở cửa của nến.'
  },

  // ==================== NHÓM 2: ĐẢO CHIỀU 2 NẾN (12 MÔ HÌNH) ====================
  {
    name: '9. Nhấn Chìm Tăng', english: 'Bullish Engulfing', group: 'Đảo chiều 2 nến', signal: 'bullish', signalLabel: 'Đảo chiều tăng',
    trend: 'down', level: 'support',
    candles: [{ o: 66, h: 62, l: 84, c: 80 }, { o: 84, h: 48, l: 88, c: 52 }],
    psychology: 'Nến đầu là nến giảm nhỏ; nến thứ hai là nến tăng thân lớn bao trùm toàn bộ thân nến trước đó, phe mua giành lại quyền kiểm soát hoàn toàn.',
    context: 'Xuất hiện ở đáy xu hướng giảm hoặc vùng hỗ trợ quan trọng kèm khối lượng giao dịch tăng vọt.',
    tradeIdea: 'Mua khi giá vượt đỉnh nến nhấn chìm (hoặc hồi về 50% thân nến); dừng lỗ dưới đáy cụm 2 nến.'
  },
  {
    name: '10. Nhấn Chìm Giảm', english: 'Bearish Engulfing', group: 'Đảo chiều 2 nến', signal: 'bearish', signalLabel: 'Đảo chiều giảm',
    trend: 'up', level: 'resistance',
    candles: [{ o: 38, h: 20, l: 42, c: 24 }, { o: 20, h: 16, l: 58, c: 54 }],
    psychology: 'Sau một nến tăng nhỏ, nến giảm thứ hai mở cửa cao hơn nhưng bị bán tháo mạnh, đóng cửa thấp hơn đáy nến trước và nuốt trọn thân nến tăng.',
    context: 'Hình thành tại đỉnh xu hướng tăng hoặc vùng kháng cự mạnh, cảnh báo sự đảo chiều tâm lý đột ngột.',
    tradeIdea: 'Bán/chốt lời khi giá phá đáy nến nhấn chìm giảm; dừng lỗ đặt trên đỉnh cao nhất của cụm nến.'
  },
  {
    name: '11. Nến Xuyên Thấu', english: 'Piercing Line', group: 'Đảo chiều 2 nến', signal: 'bullish', signalLabel: 'Đảo chiều tăng',
    trend: 'down', level: 'support',
    candles: [{ o: 54, h: 50, l: 84, c: 80 }, { o: 88, h: 60, l: 92, c: 63 }],
    psychology: 'Nến thứ hai mở cửa tạo khoảng trống giảm (gap down) nhưng lực cầu mạnh kéo giá đóng cửa vượt lên trên 50% thân nến giảm thứ nhất.',
    context: 'Xuất hiện ở cuối đà giảm, báo hiệu bên bán không còn đủ sức duy trì áp lực giảm giá sau khi mở cửa.',
    tradeIdea: 'Chờ giá vượt đỉnh nến thứ hai để xác nhận; dừng lỗ đặt dưới đáy thấp nhất của nến thứ hai.'
  },
  {
    name: '12. Mây Đen Che Phủ', english: 'Dark Cloud Cover', group: 'Đảo chiều 2 nến', signal: 'bearish', signalLabel: 'Đảo chiều giảm',
    trend: 'up', level: 'resistance',
    candles: [{ o: 48, h: 18, l: 52, c: 22 }, { o: 14, h: 10, l: 42, c: 39 }],
    psychology: 'Nến thứ hai mở cửa hưng phấn vượt đỉnh nến tăng trước đó nhưng nhanh chóng bị bán ngược xuống, đóng cửa sâu dưới mức 50% thân nến đầu.',
    context: 'Thường gặp ở vùng kháng cự hoặc cuối sóng tăng, cho thấy phe mua bị mắc kẹt ở vùng giá cao.',
    tradeIdea: 'Xác nhận khi nến thứ ba giảm tiếp phá đáy nến mây đen; dừng lỗ đặt trên đỉnh nến thứ hai.'
  },
  {
    name: '13. Harami Tăng', english: 'Bullish Harami', group: 'Đảo chiều 2 nến', signal: 'bullish', signalLabel: 'Đảo chiều tăng',
    trend: 'down', level: 'support',
    candles: [{ o: 52, h: 48, l: 90, c: 86 }, { o: 76, h: 62, l: 80, c: 66 }],
    psychology: 'Một nến giảm thân dài theo sau là một nến tăng nhỏ nằm lọt thỏm bên trong thân nến trước (giống hình ảnh người mẹ mang thai). Đà giảm đột ngột chững lại.',
    context: 'Xuất hiện sau chuỗi giảm mạnh, báo hiệu áp lực bán đã cạn kiệt và thị trường sắp chuyển pha.',
    tradeIdea: 'Đợi nến thứ ba đóng cửa vượt đỉnh nến mẹ (nến 1) để vào lệnh an toàn; dừng lỗ dưới đáy nến 1.'
  },
  {
    name: '14. Harami Giảm', english: 'Bearish Harami', group: 'Đảo chiều 2 nến', signal: 'bearish', signalLabel: 'Đảo chiều giảm',
    trend: 'up', level: 'resistance',
    candles: [{ o: 50, h: 12, l: 54, c: 16 }, { o: 26, h: 22, l: 40, c: 36 }],
    psychology: 'Sau một nến tăng dài hưng phấn, xuất hiện một nến giảm nhỏ nằm gọn trong phạm vi thân nến tăng trước đó, cho thấy phe mua không thể đẩy giá cao hơn.',
    context: 'Hình thành ở đỉnh xu hướng tăng hoặc vùng kháng cự, cảnh báo đà tăng đã hụt hơi.',
    tradeIdea: 'Chờ giá phá xuống dưới đáy nến mẹ (nến 1) để xác nhận đảo chiều giảm; dừng lỗ trên đỉnh nến 1.'
  },
  {
    name: '15. Harami Chữ Thập Tăng', english: 'Bullish Harami Cross', group: 'Đảo chiều 2 nến', signal: 'bullish', signalLabel: 'Đảo chiều tăng mạnh',
    trend: 'down', level: 'support',
    candles: [{ o: 52, h: 48, l: 90, c: 86 }, { o: 70, h: 60, l: 80, c: 70 }],
    psychology: 'Biến thể mạnh hơn của Harami Tăng: nến thứ hai là một cây nến Doji nằm gọn bên trong thân nến giảm dài trước đó, thể hiện sự đảo chiều tâm lý sắc nét.',
    context: 'Xuất hiện ở đáy xu hướng giảm tại vùng hỗ trợ cứng.',
    tradeIdea: 'Vào lệnh khi giá phá lên trên đỉnh cụm nến; dừng lỗ đặt dưới đáy của nến giảm đầu tiên.'
  },
  {
    name: '16. Harami Chữ Thập Giảm', english: 'Bearish Harami Cross', group: 'Đảo chiều 2 nến', signal: 'bearish', signalLabel: 'Đảo chiều giảm mạnh',
    trend: 'up', level: 'resistance',
    candles: [{ o: 50, h: 12, l: 54, c: 16 }, { o: 32, h: 22, l: 42, c: 32 }],
    psychology: 'Nến thứ hai là nến Doji nằm lọt trong thân nến tăng mạnh trước đó, cho thấy sự lưỡng lự cực độ ngay tại đỉnh sóng tăng.',
    context: 'Xuất hiện ở vùng kháng cự mạnh sau một nhịp tăng kéo dài.',
    tradeIdea: 'Bán/chốt lời khi giá phá đáy nến tăng đầu tiên; dừng lỗ đặt trên đỉnh nến đầu tiên.'
  },
  {
    name: '17. Đáy Nhíp', english: 'Tweezer Bottoms', group: 'Đảo chiều 2 nến', signal: 'bullish', signalLabel: 'Đảo chiều tăng',
    trend: 'down', level: 'support',
    candles: [{ o: 60, h: 56, l: 88, c: 84 }, { o: 84, h: 58, l: 88, c: 62 }],
    psychology: 'Hai cây nến liên tiếp có mức giá thấp nhất bằng nhau (nến đầu giảm, nến sau tăng), chứng tỏ vùng hỗ trợ đã chặn đứng đà giảm hai lần liên tiếp.',
    context: 'Hình thành tại đáy xu hướng giảm hoặc vùng hỗ trợ kỹ thuật cứng (đáy cũ, đường MA lớn).',
    tradeIdea: 'Vào lệnh khi giá phá vỡ đỉnh của cụm nến đáy nhíp; dừng lỗ đặt ngay dưới vùng đáy chung của 2 nến.'
  },
  {
    name: '18. Đỉnh Nhíp', english: 'Tweezer Tops', group: 'Đảo chiều 2 nến', signal: 'bearish', signalLabel: 'Đảo chiều giảm',
    trend: 'up', level: 'resistance',
    candles: [{ o: 44, h: 14, l: 48, c: 18 }, { o: 18, h: 14, l: 46, c: 42 }],
    psychology: 'Hai cây nến liên tiếp chạm cùng một mức giá cao nhất nhưng đều bị từ chối (nến đầu tăng, nến sau giảm), tạo thành vùng kháng cự ngắn hạn rõ nét.',
    context: 'Xuất hiện sau một nhịp tăng giá khi phe mua hai lần thất bại trong việc chinh phục đỉnh mới.',
    tradeIdea: 'Mở vị thế bán/hạ tỷ trọng khi giá thủng đáy của cụm nến đỉnh nhíp; dừng lỗ trên đỉnh chung của 2 nến.'
  },
  {
    name: '19. Nến Đẩy Tăng', english: 'Bullish Kicker', group: 'Đảo chiều 2 nến', signal: 'bullish', signalLabel: 'Đảo chiều tăng cực mạnh',
    trend: 'down', level: null,
    candles: [{ o: 64, h: 60, l: 88, c: 84 }, { o: 58, h: 28, l: 60, c: 32 }],
    psychology: 'Một trong những tín hiệu đảo chiều mạnh nhất: sau nến giảm, nến thứ hai mở cửa nhảy vọt (gap up) vượt hẳn đỉnh nến trước và tiếp tục tăng mạnh.',
    context: 'Thường xuất hiện khi có tin tức cơ bản đột biến tích cực làm thay đổi hoàn toàn định giá của thị trường.',
    tradeIdea: 'Có thể vào lệnh ngay khi nến tăng thứ hai đóng cửa hoặc canh nhịp lấp nhẹ khoảng trống; dừng lỗ dưới đáy nến tăng.'
  },
  {
    name: '20. Nến Đẩy Giảm', english: 'Bearish Kicker', group: 'Đảo chiều 2 nến', signal: 'bearish', signalLabel: 'Đảo chiều giảm cực mạnh',
    trend: 'up', level: null,
    candles: [{ o: 40, h: 14, l: 44, c: 18 }, { o: 48, h: 46, l: 78, c: 74 }],
    psychology: 'Sau một nến tăng, nến thứ hai bất ngờ mở cửa tạo khoảng trống giảm sâu (gap down) dưới đáy nến trước và lao dốc không phanh.',
    context: 'Thường đi kèm tin xấu bất ngờ khiến toàn bộ phe mua trước đó rơi vào trạng thái thua lỗ tức thì.',
    tradeIdea: 'Thoát vị thế mua ngay lập tức khi thấy mô hình hoàn tất; dừng lỗ đặt trên đỉnh nến giảm thứ hai.'
  },

  // ==================== NHÓM 3: ĐẢO CHIỀU 3 NẾN (12 MÔ HÌNH) ====================
  {
    name: '21. Sao Mai', english: 'Morning Star', group: 'Đảo chiều 3 nến', signal: 'bullish', signalLabel: 'Đảo chiều tăng mạnh',
    trend: 'down', level: 'support',
    candles: [{ o: 52, h: 48, l: 82, c: 78 }, { o: 84, h: 80, l: 92, c: 87 }, { o: 80, h: 52, l: 84, c: 56 }],
    psychology: 'Gồm 3 nến: nến giảm mạnh, tiếp theo là nến thân nhỏ (do dự) ở đáy, và kết thúc bằng nến tăng mạnh đóng cửa sâu vào thân nến thứ nhất.',
    context: 'Mô hình đảo chiều 3 nến kinh điển ở đáy xu hướng giảm, thể hiện quá trình chuyển giao quyền lực từ phe bán sang phe mua.',
    tradeIdea: 'Vào lệnh sau khi nến thứ ba đóng cửa hoàn tất mô hình; dừng lỗ đặt dưới đáy của nến ngôi sao ở giữa.'
  },
  {
    name: '22. Sao Hôm', english: 'Evening Star', group: 'Đảo chiều 3 nến', signal: 'bearish', signalLabel: 'Đảo chiều giảm mạnh',
    trend: 'up', level: 'resistance',
    candles: [{ o: 48, h: 18, l: 52, c: 22 }, { o: 16, h: 10, l: 22, c: 13 }, { o: 20, h: 16, l: 48, c: 44 }],
    psychology: 'Đối lập với Sao Mai: sau một nến tăng mạnh là một nến thân nhỏ chững lại ở đỉnh, rồi một nến giảm lớn dập tắt hoàn toàn đà tăng trước đó.',
    context: 'Xuất hiện ở đỉnh sóng tăng hoặc vùng kháng cự lớn, báo hiệu sự kết thúc của xu hướng tăng.',
    tradeIdea: 'Chốt lời hoặc bán khi nến thứ ba đóng cửa; dừng lỗ đặt phía trên đỉnh của nến ngôi sao ở giữa.'
  },
  {
    name: '23. Sao Mai Doji', english: 'Morning Doji Star', group: 'Đảo chiều 3 nến', signal: 'bullish', signalLabel: 'Đảo chiều tăng mạnh',
    trend: 'down', level: 'support',
    candles: [{ o: 52, h: 48, l: 82, c: 78 }, { o: 86, h: 80, l: 93, c: 86 }, { o: 80, h: 50, l: 84, c: 54 }],
    psychology: 'Giống Sao Mai nhưng nến ở giữa là một cây nến Doji tạo khoảng trống giảm, nhấn mạnh sự cân bằng tuyệt đối trước khi phe mua bùng nổ ở nến thứ ba.',
    context: 'Độ tin cậy cao hơn Sao Mai thường khi xuất hiện tại vùng hỗ trợ mạnh.',
    tradeIdea: 'Mua khi nến thứ ba đóng cửa vượt 50% thân nến đầu; dừng lỗ đặt dưới đáy bóng nến Doji.'
  },
  {
    name: '24. Sao Hôm Doji', english: 'Evening Doji Star', group: 'Đảo chiều 3 nến', signal: 'bearish', signalLabel: 'Đảo chiều giảm mạnh',
    trend: 'up', level: 'resistance',
    candles: [{ o: 48, h: 18, l: 52, c: 22 }, { o: 14, h: 8, l: 20, c: 14 }, { o: 20, h: 16, l: 48, c: 44 }],
    psychology: 'Nến ở giữa là nến Doji nhảy gap lên đỉnh rồi chững lại, sau đó nến thứ ba giảm mạnh xác nhận phe bán đã chiếm quyền kiểm soát.',
    context: 'Tín hiệu tạo đỉnh rất tin cậy tại các vùng kháng cự khung ngày hoặc khung tuần.',
    tradeIdea: 'Bán/chốt lời ngay khi nến thứ ba đóng cửa; dừng lỗ đặt trên đỉnh bóng nến Doji.'
  },
  {
    name: '25. Ba Chàng Lính Trắng', english: 'Three White Soldiers', group: 'Đảo chiều 3 nến', signal: 'bullish', signalLabel: 'Đảo chiều tăng bền vững',
    trend: 'down', level: null,
    candles: [{ o: 88, h: 66, l: 92, c: 70 }, { o: 72, h: 48, l: 76, c: 52 }, { o: 54, h: 28, l: 58, c: 32 }],
    psychology: 'Ba cây nến tăng thân dài liên tiếp, mỗi cây mở cửa trong thân nến trước và đóng cửa gần mức cao nhất phiên với bóng trên rất ngắn.',
    context: 'Xuất hiện sau giai đoạn giảm giá hoặc tích lũy đi ngang, xác nhận dòng tiền lớn nhập cuộc quyết liệt.',
    tradeIdea: 'Canh nhịp điều chỉnh nhỏ sau nến thứ ba để vào lệnh (tránh mua đuổi nếu đã tăng quá nóng); dừng lỗ dưới đáy nến đầu.'
  },
  {
    name: '26. Ba Con Quạ Đen', english: 'Three Black Crows', group: 'Đảo chiều 3 nến', signal: 'bearish', signalLabel: 'Đảo chiều giảm mạnh',
    trend: 'up', level: null,
    candles: [{ o: 14, h: 10, l: 36, c: 32 }, { o: 30, h: 26, l: 56, c: 52 }, { o: 50, h: 46, l: 78, c: 74 }],
    psychology: 'Ba cây nến giảm thân dài liên tiếp đóng cửa sát đáy phiên, cho thấy áp lực bán tháo áp đảo hoàn toàn qua 3 phiên liên tục.',
    context: 'Hình thành ở vùng đỉnh sau nhịp tăng dài, cảnh báo đợt điều chỉnh sâu hoặc xu hướng giảm mới.',
    tradeIdea: 'Ưu tiên thoát vị thế mua khi thấy nến thứ hai/thứ ba xác nhận; dừng lỗ đặt trên đỉnh nến đầu tiên.'
  },
  {
    name: '27. Ba Nến Trong Tăng', english: 'Three Inside Up', group: 'Đảo chiều 3 nến', signal: 'bullish', signalLabel: 'Đảo chiều tăng',
    trend: 'down', level: 'support',
    candles: [{ o: 54, h: 50, l: 90, c: 86 }, { o: 80, h: 66, l: 84, c: 70 }, { o: 68, h: 42, l: 72, c: 46 }],
    psychology: 'Là mô hình Harami Tăng (2 nến đầu) được xác nhận bằng một nến tăng thứ ba đóng cửa vượt hẳn lên trên đỉnh của cây nến giảm đầu tiên.',
    context: 'Giúp khắc phục nhược điểm thiếu xác nhận của Harami, rất hiệu quả ở đáy hỗ trợ.',
    tradeIdea: 'Vào lệnh ngay khi nến thứ ba đóng cửa phá đỉnh nến 1; dừng lỗ đặt dưới đáy nến 1.'
  },
  {
    name: '28. Ba Nến Trong Giảm', english: 'Three Inside Down', group: 'Đảo chiều 3 nến', signal: 'bearish', signalLabel: 'Đảo chiều giảm',
    trend: 'up', level: 'resistance',
    candles: [{ o: 48, h: 12, l: 52, c: 16 }, { o: 22, h: 18, l: 36, c: 32 }, { o: 34, h: 30, l: 60, c: 56 }],
    psychology: 'Là mô hình Harami Giảm (2 nến đầu) kèm theo nến giảm thứ ba đóng cửa thủng xuống dưới đáy của cây nến tăng đầu tiên.',
    context: 'Xác nhận rõ ràng sự đảo chiều giảm tại vùng kháng cự.',
    tradeIdea: 'Bán/chốt lời khi nến thứ ba đóng cửa phá đáy nến 1; dừng lỗ đặt trên đỉnh nến 1.'
  },
  {
    name: '29. Ba Nến Ngoài Tăng', english: 'Three Outside Up', group: 'Đảo chiều 3 nến', signal: 'bullish', signalLabel: 'Đảo chiều tăng',
    trend: 'down', level: 'support',
    candles: [{ o: 68, h: 64, l: 86, c: 82 }, { o: 86, h: 54, l: 90, c: 58 }, { o: 56, h: 36, l: 60, c: 40 }],
    psychology: 'Gồm cụm Nhấn Chìm Tăng (2 nến đầu) và được củng cố bởi nến tăng thứ ba tiếp tục đóng cửa cao hơn đỉnh nến nhấn chìm.',
    context: 'Tín hiệu xác nhận kép cho thấy lực cầu áp đảo bền vững ở đáy xu hướng.',
    tradeIdea: 'Mua sau khi nến thứ ba đóng cửa; dừng lỗ đặt dưới đáy của nến thứ hai.'
  },
  {
    name: '30. Ba Nến Ngoài Giảm', english: 'Three Outside Down', group: 'Đảo chiều 3 nến', signal: 'bearish', signalLabel: 'Đảo chiều giảm',
    trend: 'up', level: 'resistance',
    candles: [{ o: 34, h: 16, l: 38, c: 20 }, { o: 16, h: 12, l: 48, c: 44 }, { o: 46, h: 42, l: 66, c: 62 }],
    psychology: 'Gồm cụm Nhấn Chìm Giảm (2 nến đầu) kèm theo nến giảm thứ ba tiếp tục đẩy giá đóng cửa thấp hơn đáy nến nhấn chìm.',
    context: 'Xác nhận áp lực phân phối mạnh ở vùng đỉnh.',
    tradeIdea: 'Thoát lệnh mua hoặc mở vị thế bán khi nến thứ ba hoàn tất; dừng lỗ trên đỉnh nến thứ hai.'
  },
  {
    name: '31. Em Bé Bị Bỏ Rơi Tăng', english: 'Bullish Abandoned Baby', group: 'Đảo chiều 3 nến', signal: 'bullish', signalLabel: 'Đảo chiều tăng hiếm gặp',
    trend: 'down', level: 'support',
    candles: [{ o: 50, h: 46, l: 78, c: 74 }, { o: 88, h: 84, l: 94, c: 88 }, { o: 74, h: 46, l: 78, c: 50 }],
    psychology: 'Nến Doji ở giữa tạo khoảng trống (gap) tách biệt hoàn toàn khỏi bóng nến giảm thứ nhất và bóng nến tăng thứ ba, tạo thành một “hòn đảo” cô lập ở đáy.',
    context: 'Rất hiếm gặp trên thị trường cổ phiếu nhưng có độ chính xác đảo chiều cực cao.',
    tradeIdea: 'Mua ngay khi nến thứ ba đóng cửa lấp khoảng trống đi lên; dừng lỗ đặt dưới đáy nến Doji cô lập.'
  },
  {
    name: '32. Em Bé Bị Bỏ Rơi Giảm', english: 'Bearish Abandoned Baby', group: 'Đảo chiều 3 nến', signal: 'bearish', signalLabel: 'Đảo chiều giảm hiếm gặp',
    trend: 'up', level: 'resistance',
    candles: [{ o: 52, h: 24, l: 56, c: 28 }, { o: 12, h: 6, l: 16, c: 12 }, { o: 28, h: 24, l: 56, c: 52 }],
    psychology: 'Nến Doji ở đỉnh nhảy gap tách rời hoàn toàn khỏi hai cây nến hai bên, cho thấy những người mua đuổi ở đỉnh bị cô lập hoàn toàn.',
    context: 'Tín hiệu đảo chiều giảm cực mạnh ở đỉnh sóng tăng.',
    tradeIdea: 'Bán dứt khoát khi nến giảm thứ ba đóng cửa; dừng lỗ đặt trên đỉnh nến Doji ở giữa.'
  },

  // ==================== NHÓM 4: MÔ HÌNH TIẾP DIỄN (8 MÔ HÌNH) ====================
  {
    name: '33. Ba Phương Pháp Tăng Giá', english: 'Rising Three Methods', group: 'Mô hình Tiếp diễn', signal: 'bullish', signalLabel: 'Tiếp diễn tăng',
    trend: 'up', level: null,
    candles: [
      { o: 84, h: 36, l: 88, c: 40 },
      { o: 44, h: 40, l: 58, c: 54 },
      { o: 52, h: 48, l: 68, c: 64 },
      { o: 62, h: 58, l: 76, c: 72 },
      { o: 68, h: 16, l: 72, c: 20 }
    ],
    psychology: 'Một nến tăng dài, theo sau là 3 nến giảm thân nhỏ nằm gọn trong phạm vi nến đầu (chốt lời nhẹ, thanh khoản thấp), và kết thúc bằng nến tăng mạnh vượt đỉnh cũ.',
    context: 'Xuất hiện giữa một xu hướng tăng rõ ràng, là nhịp nghỉ lành mạnh trước khi cổ phiếu bước vào sóng tăng kế tiếp.',
    tradeIdea: 'Mua khi nến thứ năm đóng cửa bứt phá qua đỉnh nến thứ nhất; dừng lỗ đặt dưới đáy của cụm nến điều chỉnh.'
  },
  {
    name: '34. Ba Phương Pháp Giảm Giá', english: 'Falling Three Methods', group: 'Mô hình Tiếp diễn', signal: 'bearish', signalLabel: 'Tiếp diễn giảm',
    trend: 'down', level: null,
    candles: [
      { o: 18, h: 14, l: 66, c: 62 },
      { o: 58, h: 44, l: 62, c: 48 },
      { o: 50, h: 34, l: 54, c: 38 },
      { o: 40, h: 24, l: 44, c: 28 },
      { o: 32, h: 28, l: 86, c: 82 }
    ],
    psychology: 'Một nến giảm mạnh, theo sau là 3 nến hồi phục nhỏ nằm gọn trong thân nến đầu (bắt đáy yếu ớt), rồi một nến giảm dài phá đáy tiếp tục xu hướng giảm.',
    context: 'Xuất hiện giữa xu hướng giảm, bẫy những nhà đầu tư bắt đáy sớm.',
    tradeIdea: 'Bán khi nến thứ năm phá thủng đáy nến thứ nhất; dừng lỗ đặt trên đỉnh của cụm 3 nến hồi.'
  },
  {
    name: '35. Khoảng Trống Tăng Tasuki', english: 'Upside Tasuki Gap', group: 'Mô hình Tiếp diễn', signal: 'bullish', signalLabel: 'Tiếp diễn tăng',
    trend: 'up', level: null,
    candles: [{ o: 84, h: 58, l: 88, c: 62 }, { o: 48, h: 24, l: 52, c: 28 }, { o: 32, h: 28, l: 54, c: 50 }],
    psychology: 'Hai nến tăng tạo khoảng trống tăng (gap up) ở giữa, nến thứ ba là nến giảm điều chỉnh nhưng đóng cửa vẫn giữ được phía trên hoặc chưa lấp hết gap.',
    context: 'Cho thấy khoảng trống tăng giá đóng vai trò là vùng hỗ trợ động vững chắc trong xu hướng tăng.',
    tradeIdea: 'Canh mua khi giá bật tăng trở lại từ vùng gap; dừng lỗ đặt ngay dưới đáy của nến thứ nhất (dưới vùng gap).'
  },
  {
    name: '36. Khoảng Trống Giảm Tasuki', english: 'Downside Tasuki Gap', group: 'Mô hình Tiếp diễn', signal: 'bearish', signalLabel: 'Tiếp diễn giảm',
    trend: 'down', level: null,
    candles: [{ o: 16, h: 12, l: 42, c: 38 }, { o: 52, h: 48, l: 76, c: 72 }, { o: 68, h: 46, l: 72, c: 50 }],
    psychology: 'Hai nến giảm tạo khoảng trống giảm (gap down), nến thứ ba hồi lên nhưng không thể lấp đầy khoảng trống giảm trước đó.',
    context: 'Vùng gap giảm trở thành kháng cự chặn đứng nỗ lực hồi phục của phe mua.',
    tradeIdea: 'Bán/hạ tỷ trọng khi giá thất bại trong việc lấp gap; dừng lỗ đặt trên đỉnh nến giảm đầu tiên.'
  },
  {
    name: '37. Nến Giữ Nhịp Tăng', english: 'Bullish Mat Hold', group: 'Mô hình Tiếp diễn', signal: 'bullish', signalLabel: 'Tiếp diễn tăng mạnh',
    trend: 'up', level: null,
    candles: [
      { o: 86, h: 44, l: 90, c: 48 },
      { o: 40, h: 36, l: 54, c: 50 },
      { o: 48, h: 44, l: 62, c: 58 },
      { o: 56, h: 52, l: 70, c: 66 },
      { o: 62, h: 14, l: 66, c: 18 }
    ],
    psychology: 'Tương tự Ba Phương Pháp Tăng Giá nhưng nến thứ hai mở cửa nhảy gap lên cao hơn đỉnh nến đầu rồi mới điều chỉnh nhẹ 3 phiên, chứng tỏ lực cầu mạnh hơn hẳn.',
    context: 'Mô hình tiếp diễn tăng có xác suất thành công rất cao trong các sóng tăng mạnh.',
    tradeIdea: 'Mua khi nến thứ năm vượt đỉnh của toàn bộ cụm nến; dừng lỗ đặt dưới đáy nến điều chỉnh thấp nhất.'
  },
  {
    name: '38. Nến Giữ Nhịp Giảm', english: 'Bearish Mat Hold', group: 'Mô hình Tiếp diễn', signal: 'bearish', signalLabel: 'Tiếp diễn giảm mạnh',
    trend: 'down', level: null,
    candles: [
      { o: 16, h: 12, l: 56, c: 52 },
      { o: 60, h: 46, l: 64, c: 50 },
      { o: 52, h: 38, l: 56, c: 42 },
      { o: 44, h: 30, l: 48, c: 34 },
      { o: 38, h: 34, l: 88, c: 84 }
    ],
    psychology: 'Sau nến giảm mạnh, giá mở cửa gap down rồi hồi nhẹ 3 phiên trước khi bị bán tháo tiếp thủng đáy cũ.',
    context: 'Xác nhận xu hướng giảm vẫn đang chi phối hoàn toàn thị trường.',
    tradeIdea: 'Bán khi nến thứ năm phá đáy cụm nến; dừng lỗ đặt trên đỉnh nhịp hồi 3 nến.'
  },
  {
    name: '39. Đường Tách Nhau Tăng', english: 'Bullish Separating Lines', group: 'Mô hình Tiếp diễn', signal: 'bullish', signalLabel: 'Tiếp diễn tăng',
    trend: 'up', level: null,
    candles: [{ o: 46, h: 42, l: 74, c: 70 }, { o: 46, h: 16, l: 48, c: 20 }],
    psychology: 'Trong xu hướng tăng xuất hiện một nến giảm điều chỉnh, nhưng phiên hôm sau giá mở cửa nhảy vọt bằng đúng mức mở cửa của nến giảm trước đó và tăng mạnh.',
    context: 'Cho thấy phiên giảm trước đó chỉ là nhịp rũ bỏ nhất thời, phe mua lập tức lấy lại vị thế.',
    tradeIdea: 'Mua khi nến tăng thứ hai đóng cửa vượt đỉnh nến giảm; dừng lỗ đặt dưới đáy nến giảm đầu tiên.'
  },
  {
    name: '40. Đường Tách Nhau Giảm', english: 'Bearish Separating Lines', group: 'Mô hình Tiếp diễn', signal: 'bearish', signalLabel: 'Tiếp diễn giảm',
    trend: 'down', level: null,
    candles: [{ o: 54, h: 26, l: 58, c: 30 }, { o: 54, h: 52, l: 84, c: 80 }],
    psychology: 'Trong xu hướng giảm xuất hiện nến hồi tăng, nhưng phiên kế tiếp mở cửa giảm về đúng giá mở cửa của nến tăng trước đó và tiếp tục lao dốc.',
    context: 'Xác nhận nhịp hồi kỹ thuật đã thất bại và xu hướng giảm tiếp diễn.',
    tradeIdea: 'Bán/thoát hàng khi nến giảm thứ hai đóng cửa; dừng lỗ đặt trên đỉnh nến tăng trước đó.'
  },

  // ==================== NHÓM 5: LƯỠNG LỰ & ĐỘNG LƯỢNG (4 MÔ HÌNH) ====================
  {
    name: '41. Doji Tiêu Chuẩn', english: 'Standard Doji', group: 'Lưỡng lự & Động lượng', signal: 'neutral', signalLabel: 'Cân bằng cung cầu',
    trend: 'flat', level: null,
    candles: [{ o: 50, h: 22, l: 78, c: 50 }],
    psychology: 'Giá mở cửa và đóng cửa bằng nhau, tạo hình chữ thập. Phản ánh sự cân bằng tuyệt đối giữa lực mua và lực bán trong phiên.',
    context: 'Nếu xuất hiện giữa vùng đi ngang thì là nhiễu; nếu xuất hiện sau chuỗi nến tăng/giảm mạnh thì cảnh báo sắp có biến động lớn.',
    tradeIdea: 'Không giao dịch đơn lẻ theo Doji; dùng để siết dừng lỗ và chờ cây nến xác nhận tiếp theo.'
  },
  {
    name: '42. Doji Chân Dài', english: 'Long-Legged Doji', group: 'Lưỡng lự & Động lượng', signal: 'neutral', signalLabel: 'Biến động & Do dự cao',
    trend: 'flat', level: null,
    candles: [{ o: 50, h: 10, l: 90, c: 50 }],
    psychology: 'Giá mở cửa và đóng cửa bằng nhau nhưng bóng trên và bóng dưới đều rất dài. Thị trường giằng co dữ dội cả hai chiều nhưng cuối cùng không bên nào thắng.',
    context: 'Thường xuất hiện trước hoặc sau các tin tức vĩ mô quan trọng, đánh dấu bước ngoặt tâm lý thị trường.',
    tradeIdea: 'Chờ giá phá vỡ hẳn khỏi đỉnh hoặc đáy của bóng nến Doji chân dài rồi mới giao dịch theo hướng phá vỡ.'
  },
  {
    name: '43. Nến Con Xoay', english: 'Spinning Top', group: 'Lưỡng lự & Động lượng', signal: 'neutral', signalLabel: 'Thị trường lưỡng lự',
    trend: 'flat', level: null,
    candles: [{ o: 54, h: 18, l: 82, c: 46 }],
    psychology: 'Thân nến rất nhỏ nằm ở giữa, bóng trên và bóng dưới đều dài. Cả phe mua lẫn phe bán đều cố đẩy giá đi xa nhưng không giữ được lợi thế.',
    context: 'Thường xuất hiện trong vùng tích lũy hoặc báo hiệu xu hướng hiện tại đang tạm nghỉ lấy đà.',
    tradeIdea: 'Kiên nhẫn đứng ngoài quan sát cho đến khi xuất hiện nến thân lớn phá vỡ vùng giằng co.'
  },
  {
    name: '44. Nến Cường Lực (Tăng & Giảm)', english: 'Bullish & Bearish Marubozu', group: 'Lưỡng lự & Động lượng', signal: 'bullish', signalLabel: 'Động lượng cực mạnh',
    trend: 'flat', level: null,
    candles: [{ o: 84, h: 84, l: 16, c: 16 }, { o: 16, h: 16, l: 84, c: 84 }],
    psychology: 'Thân nến cực dài và hầu như không có bóng nến trên/dưới. Nến xanh cho thấy bên mua kiểm soát từ lúc mở cửa đến đóng cửa; nến đỏ cho thấy bên bán áp đảo tuyệt đối.',
    context: 'Thường xuất hiện khi phá vỡ (breakout) kháng cự/hỗ trợ quan trọng kèm thanh khoản lớn.',
    tradeIdea: 'Giao dịch thuận chiều nến Marubozu (đặc biệt khi giá hồi nhẹ về vùng 1/3 thân nến); dừng lỗ đặt dưới đáy (hoặc trên đỉnh) cây nến.'
  }
];