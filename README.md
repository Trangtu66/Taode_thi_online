# Hệ thống luyện thi trực tuyến – Trường THPT

Trang web: <https://trangtu66.github.io/Taode_thi_online/> · Cổng toàn trường: <https://trangtu66.github.io/Taode_thi_online/luyen_thi.html>

**📽 Bài giảng điện tử Toán 10, 11, 12** (xem thử trên trình duyệt, tải file PowerPoint): <https://trangtu66.github.io/Taode_thi_online/bai_giang_dien_tu.html> · thư mục [`mon/toan/bai_giang_dien_tu/`](mon/toan/bai_giang_dien_tu/)

Kho gồm hai phần: **trang web** (thư mục gốc) và **kho học liệu theo môn** (`mon/`).

## 0. Kế hoạch bài dạy (Word) – kho riêng theo năm học

KHBD từng bài, bản hoà nhập, sơ đồ tư duy của Toán và Ngữ văn lưu ở kho riêng mỗi năm học (từ 18/11/2026), không nằm trong kho này để trang web không vượt giới hạn 1 GB của GitHub Pages:

| Năm học | Kho | Tải trọn bộ (.zip) |
|---|---|---|
| 2026–2027 | [Hoc_lieu_2026-2027](https://github.com/Trangtu66/Hoc_lieu_2026-2027) | [Releases 2026-2027](https://github.com/Trangtu66/Hoc_lieu_2026-2027/releases/tag/2026-2027) |

Cấu trúc mỗi kho: `<môn>/lop<khối>/KHBD/`, `HoaNhap/`, `SoDoTuDuy/`. Trang [Kho học liệu](https://trangtu66.github.io/Taode_thi_online/hoc_lieu.html) tải thẳng từ các kho này. Các môn khác đang tạm ẩn, KHBD cũ vẫn ở `mon/<môn>/khbd/`.

## 1. Kho học liệu theo môn – `mon/<môn>/`

Môn nào cũng có đúng các ngăn như môn Toán:

```
mon/
├── toan/                 Môn Toán (Tổ Toán)
│   ├── khbd/             (đã chuyển) KHBD Word ở kho Hoc_lieu_<năm học> – xem mục 0
│   ├── bai_giang_dien_tu/ Bài giảng điện tử (PowerPoint có hiệu ứng, video mở đầu, Rung chuông vàng)   lop10/ lop11/ lop12/
│   ├── video/            Video mở đầu của bài học (720p)   lop10/ lop11/ lop12/
│   ├── trac_nghiem/      Đề trực tuyến: nguồn JSON + đề Word có đáp án, lời giải   lop10/ lop11/ lop12/
│   └── ma_tran/          Ma trận, bản đặc tả đề luyện tập / kiểm tra
├── ngu_van/              Môn Ngữ văn (bản demo)
├── hoa_hoc/  sinh_hoc/  lich_su/  dia_li/  gdkt_pl/  tieng_anh/   (bản demo: bài củng cố lớp 10)
│   └── mỗi môn: khbd/  slide/  trac_nghiem/  ma_tran/
└── vat_li/               Môn Vật lí (đang xây dựng)
```

Mã môn dùng trong tên thư mục: `toan`, `ngu_van`, `vat_li`, `hoa_hoc`, `sinh_hoc`, `lich_su`, `dia_li`, `gdkt_pl`, `tin_hoc`, `cong_nghe`, `tieng_anh`.

Quy ước tên file: `KHBD_<MÔN><Khối>_<TênBài>_T<Tiết>.docx`, `Slide_<MÔN><Khối>_<TênBài>_T<Tiết>.pptx`
(ví dụ `KHBD_TOAN11_Bai7_T15-16.docx`, `Slide_TOAN11_Bai7_T15-16.pptx`).

## 2. Trang web – thư mục gốc (KHÔNG di chuyển)

Mã QR in trên slide, KHBD và các link đã gửi học sinh trỏ thẳng vào những file này, nên chúng phải nằm yên ở gốc:

| File | Vai trò |
|---|---|
| `index.html` | Trang chủ môn Toán (chuyển link `#e=` sang `lam_bai.html` – giữ nguyên đoạn này) |
| `luyen_thi.html` | Cổng luyện thi toàn trường: chọn môn |
| `luyen_tap.html` | Luyện tập Toán theo bài, chương, định kỳ, tốt nghiệp |
| `lam_bai.html` | Trang làm bài và chấm điểm (dùng chung mọi môn) |
| `quan_ly.html`, `ket_qua.html`, `xep_hang.html` | Quản lí bài, kết quả, xếp hạng (ô “Dữ liệu” xem học kỳ đã lưu trữ) |
| `tao_de.html` | Địa chỉ Trình soạn đề cho giáo viên (mở `lam_bai.html#tao`) |
| `dau_truong.html` | Đấu trường kiến thức: Rung chuông vàng, Kéo co, Đua xe trên máy chiếu, học sinh trả lời bằng điện thoại qua mã QR (mục Dành cho Giáo viên ở trang chủ) |
| `menu_tro_choi.css` | Mục "🎮 Trò chơi" trên thanh menu chung (sau Góc Giáo viên): `dau_truong.html?vao=bell` (Rung chuông vàng), `?vao=tug` (Kéo co), `?vao=race` (Đua xe) |
| `admin.html` | Quản trị dữ liệu: xoá bộ nhớ đệm (mọi người); sao lưu .json, lưu trữ cuối học kỳ `KetQua → LichSu_…` (mã quản trị) |
| `hien_ma.js`, `bieu_tuong.js` | Nút hiện/ẩn mã GV; biểu tượng SVG dùng chung |
| `cau_hinh.js` | Danh sách bài + địa chỉ nhận kết quả |
| `de_luyen_tap.js`, `van_demo.js`, `mon_demo.js` | Danh mục đề hiển thị trên cổng |
| `cc_*.html` | Bài củng cố cuối tiết (Toán) – đích của mã QR |
| `lt_*`, `oc_*`, `dk_*`, `tn_*.html` | Đề luyện tập 3 dạng, ôn chương, định kỳ, tốt nghiệp (Toán) |
| `van_*.html` | Bài trực tuyến môn Ngữ văn |
| `hoa_*`, `sinh_*`, `su_*`, `dia_*`, `gdkt_*`, `anh_*.html` | Bài trực tuyến Hóa, Sinh, Sử, Địa, GDKT&PL, Tiếng Anh |
| `*.png`, `hinh_de/` | Ảnh minh hoạ trong đề (các trang làm bài đang dùng) |

Trang làm bài của môn mới đặt tên theo mẫu `<mã môn>_<loại>_<bài>_k<khối>.html`, ví dụ `ly_cc_bai1_k10.html`.

## 3. Không đưa lên kho

`NHAN_KET_QUA/` (mã giáo viên, mã Apps Script) và đề kiểm tra chính thức trước giờ thi.

---

## 4. Sơ đồ tư duy bài học

> Chuẩn màu: 🔵 tiêu đề gốc `#1E40AF` · nhánh tím `#7C3AED` · xanh lá `#065F46` · đỏ `#B91C1C` · cam `#B45309` · lá sáng `#EDE9FE / #D1FAE5 / #FEE2E2 / #FEF3C7`

---

## 🗺️ Sơ đồ tư duy tổng quan – Toán 10 Học kì I

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    T10["🎯 TOÁN 10 –<br/>HỌC KÌ I<br/>Kết nối tri thức"]:::root
    T10 --> CH1["📘 Chương 1<br/>Mệnh đề – Tập<br/>hợp<br/>Bài 1–2 + BTCC1"]:::nhom1
    T10 --> CH2["📗 Chương 2<br/>Bất phương trình<br/>Bài 3–4 + BTCC2"]:::nhom2
    T10 --> CH3["📙 Chương 3<br/>Hệ thức lượng tam<br/>giác<br/>Bài 5–6 + BTCC3"]:::nhom3

    CH1 --> B1["Bài 1. Mệnh đề<br/>Mệnh đề, phủ định,<br/>kéo theo<br/>Tương đương, định lí"]:::bai
    CH1 --> B2["Bài 2. Tập hợp<br/>Tập con, giao, hợp,<br/>hiệu<br/>Tập số R và<br/>khoảng"]:::bai
    CH1 --> BT1["BT cuối Chương 1<br/>Luyện tập tổng hợp"]:::bt

    CH2 --> B3["Bài 3. BPT bậc<br/>nhất hai ẩn<br/>Miền nghiệm, đường thẳng<br/>biên<br/>Hệ BPT – miền<br/>nghiệm chung"]:::bai
    CH2 --> B4["STEM Bài 4. Hệ<br/>BPT<br/>Bài toán khẩu phần<br/>ăn<br/>Tìm max/min trên miền<br/>đa giác"]:::stem
    CH2 --> BT2["BT cuối Chương 2<br/>BPT + hệ BPT<br/>tổng hợp"]:::bt

    CH3 --> B5["Bài 5. Giá trị<br/>lượng giác<br/>góc 0°–180°<br/>sin, cos, tan, cot"]:::bai
    CH3 --> B6["Bài 6. Định lí<br/>sin & cos<br/>Diện tích, R ngoại<br/>tiếp<br/>r nội tiếp"]:::bai
    CH3 --> BT3["BT cuối Chương 3<br/>Hệ thức lượng tam<br/>giác<br/>Bài toán đo đạc<br/>thực tế"]:::bt

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

---

## 🗺️ Sơ đồ tư duy tổng quan – Toán 11 Học kì I

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    T11["🎯 TOÁN 11 –<br/>HỌC KÌ I<br/>Kết nối tri thức"]:::root
    T11 --> LG["📘 Chương 1<br/>Lượng giác<br/>Bài 1–4 + BTCC1"]:::nhom1
    T11 --> DS["📗 Chương 2<br/>Dãy số<br/>Bài 5–7"]:::nhom2

    LG --> L1["Bài 1. Góc lượng<br/>giác<br/>Đường tròn đơn vị<br/>Giá trị lượng giác<br/>(mọi góc)"]:::bai
    LG --> L2["Bài 2. Công thức<br/>lượng giác<br/>Cộng, nhân đôi, hạ<br/>bậc<br/>Tích → tổng, tổng<br/>→ tích"]:::bai
    LG --> L3["Bài 3. Hàm số<br/>lượng giác<br/>y=sinx, y=cosx, y=tanx,<br/>y=cotx<br/>Tập xác định, chu<br/>kì, đồ thị"]:::bai
    LG --> L4["Bài 4. Phương trình<br/>lượng giác<br/>sinx=a, cosx=a<br/>tanx=a, cotx=a"]:::bai
    LG --> LBT["BT cuối Chương 1<br/>Lượng giác tổng hợp"]:::bt

    DS --> D5["Bài 5. Dãy số<br/>Định nghĩa, cách cho<br/>dãy<br/>Dãy tăng, giảm, bị<br/>chặn"]:::bai
    DS --> D6["Bài 6. Cấp số<br/>cộng<br/>Công thức số hạng,<br/>tổng<br/>Trung bình cộng"]:::bai
    DS --> D7["Bài 7. Cấp số<br/>nhân<br/>Công thức số hạng,<br/>tổng<br/>Trung bình nhân"]:::bai

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

---

## 🗺️ Sơ đồ tư duy tổng quan – Toán 12 Học kì I

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    T12["🎯 TOÁN 12 –<br/>HỌC KÌ I<br/>Kết nối tri thức"]:::root
    T12 --> CH1["📘 Chương 1<br/>Ứng dụng đạo hàm<br/>Bài 1–4"]:::nhom1
    T12 --> CD1["📗 Chuyên đề 1<br/>Biến số ngẫu nhiên"]:::nhom2

    CH1 --> T1["Bài 1. Tính đơn<br/>điệu & Cực trị<br/>y' > 0 đồng<br/>biến / y' <<br/>0 nghịch biến<br/>Cực đại: y' đổi<br/>dấu + → −"]:::bai
    CH1 --> T2["Bài 2. GTLN –<br/>GTNN<br/>Trên [a,b]: so sánh<br/>cực trị + f(a),<br/>f(b)<br/>Bài toán tối ưu<br/>thực tiễn"]:::bai
    CH1 --> T3["Bài 3. Đường tiệm<br/>cận<br/>TC ngang: lim x→±∞<br/>TC đứng: lim x→x₀<br/>= ±∞<br/>TC xiên: y =<br/>kx + b"]:::bai
    CH1 --> T4["Bài 4. Khảo sát<br/>hàm số<br/>5 bước: TXĐ →<br/>biến thiên → cực<br/>trị<br/>→ giới hạn/tiệm cận<br/>→ vẽ đồ thị"]:::bai

    CD1 --> C1["Bài 1. Biến số<br/>ngẫu nhiên rời rạc<br/>Bảng phân phối xác<br/>suất<br/>Kỳ vọng E(X), phương<br/>sai D(X)"]:::bai

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

---

## 🗺️ Sơ đồ tư duy tổng quan – Vật lí 12 Học kì I

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    VL12["⚡ VẬT LÍ 12<br/>– HỌC KÌ I<br/>Kết nối tri thức"]:::root
    VL12 --> NLD["🔥 Nhiệt lực học<br/>Bài 1–6 (T1–12)"]:::nhom

    NLD --> V1["Bài 1. Cấu trúc<br/>chất & Chuyển thể<br/>Mô hình ĐH phân<br/>tử<br/>Rắn → Lỏng →<br/>Khí"]:::bai
    NLD --> V2["Bài 2. Nội năng<br/>– ĐL I NĐ<br/>U = ΣĐN +<br/>ΣTN phân tử<br/>ΔU = A +<br/>Q"]:::bai
    NLD --> V3["Bài 3. Nhiệt độ<br/>– Thang đo<br/>T(K) = t(°C) +<br/>273<br/>0 K = −273°C"]:::bai
    NLD --> V4["Bài 4. Nhiệt dung<br/>riêng<br/>Q = mcΔt<br/>PT cân bằng nhiệt"]:::bai
    NLD --> V5["Bài 5. Nhiệt nóng<br/>chảy riêng<br/>Q = λm<br/>Nóng chảy & Đông<br/>đặc"]:::bai
    NLD --> V6["Bài 6. Nhiệt hoá<br/>hơi riêng<br/>Q = Lm<br/>Bay hơi & Ngưng<br/>tụ"]:::bai

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

---

## 📌 Sơ đồ tư duy từng bài – Toán 10

### Toán 10 – Bài 1. Mệnh đề *(Tiết 1–4)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>1<BR/>·<BR/>TOÁN<BR/>10<BR/>MỆNH<BR/>ĐỀ"]:::root
    G --> A["① Mệnh đề<br/>và phủ định"]:::n1
    G --> B["② Kéo theo<br/>và tương đương"]:::n2
    G --> C["③ Mệnh đề<br/>có chứa biến"]:::n3
    G --> D["④ Ứng dụng<br/>trong toán học"]:::n4

    A --> A1["Mệnh đề: câu có<br/>T/S xác định"]:::l1
    A --> A2["Phủ định ¬P"]:::l1
    A --> A3["Mệnh đề chứa biến<br/>P(x)"]:::l1

    B --> B1["P ⇒ Q: P<br/>đúng thì Q đúng"]:::l2
    B --> B2["P ⇔ Q: cùng<br/>đúng hoặc cùng sai"]:::l2
    B --> B3["Đảo, phản đảo, đảo<br/>phủ"]:::l2

    C --> C1["∀x: mọi x thỏa<br/>mãn"]:::l3
    C --> C2["∃x: tồn tại x<br/>thỏa mãn"]:::l3
    C --> C3["Phủ định ∀ ↔<br/>∃ và ngược lại"]:::l3

    D --> D1["Điều kiện cần (⇒)"]:::l4
    D --> D2["Điều kiện đủ (⇐)"]:::l4
    D --> D3["ĐK cần và đủ<br/>(⇔)"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai1_t10.html>

---

### Toán 10 – Bài 2. Tập hợp *(Tiết 5–9)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>2<BR/>·<BR/>TOÁN<BR/>10<BR/>TẬP<BR/>HỢP"]:::root
    G --> A["① Khái niệm<br/>tập hợp"]:::n1
    G --> B["② Tập con &<br/>tập hợp bằng nhau"]:::n2
    G --> C["③ Phép toán<br/>tập hợp"]:::n3
    G --> D["④ Tập số R<br/>và khoảng"]:::n4

    A --> A1["Phần tử thuộc ∈<br/>/ không thuộc ∉"]:::l1
    A --> A2["Tập rỗng ∅"]:::l1
    A --> A3["Biểu đồ Venn"]:::l1

    B --> B1["A ⊂ B: mọi<br/>x∈A thì x∈B"]:::l2
    B --> B2["A = B ⟺<br/>A⊂B và B⊂A"]:::l2
    B --> B3["Số tập con của<br/>A: 2ⁿ (|A|=n)"]:::l2

    C --> C1["A ∩ B: phần<br/>tử thuộc cả hai"]:::l3
    C --> C2["A ∪ B: thuộc<br/>ít nhất một"]:::l3
    C --> C3["A \ B: thuộc<br/>A không thuộc B"]:::l3
    C --> C4["Cᵤ(A): bù của A<br/>trong U"]:::l3

    D --> D1["(a;b), [a;b], (a;b], [a;b)"]:::l4
    D --> D2["(a;+∞), (−∞;b)"]:::l4
    D --> D3["Giao, hợp khoảng"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai2_t10.html>

---

### Toán 10 – Bài 3. BPT bậc nhất hai ẩn *(Tiết 10–13)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>3<BR/>·<BR/>TOÁN<BR/>10<BR/>BPT<BR/>BẬC<BR/>NHẤT<BR/>HAI<BR/>ẨN"]:::root
    G --> A["① BPT bậc nhất<br/>hai ẩn"]:::n1
    G --> B["② Miền nghiệm<br/>của BPT"]:::n2
    G --> C["③ Hệ BPT<br/>bậc nhất hai ẩn"]:::n3
    G --> D["④ Ứng dụng<br/>thực tiễn"]:::n4

    A --> A1["ax + by ≤<br/>c (a,b không đồng<br/>thời =0)"]:::l1
    A --> A2["Nghiệm (x₀;y₀): thay thỏa<br/>mãn"]:::l1

    B --> B1["Đường thẳng d: ax+by<br/>= c"]:::l2
    B --> B2["Chọn điểm thử (thường<br/>O)"]:::l2
    B --> B3["Miền nghiệm: nửa mặt<br/>phẳng<br/>bờ là đường thẳng<br/>d"]:::l2

    C --> C1["Miền nghiệm chung =<br/>giao các miền"]:::l3
    C --> C2["Miền đa giác (có<br/>thể vô hạn)"]:::l3
    C --> C3["Đỉnh = giao các<br/>đường biên"]:::l3

    D --> D1["Bài toán lập kế<br/>hoạch SX"]:::l4
    D --> D2["Tìm max/min tuyến tính<br/>tại đỉnh của miền<br/>đa giác"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai3_t10.html>

---

### Toán 10 – STEM Bài 4. Hệ BPT & Khẩu phần ăn *(Tiết 14)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>STEM<BR/>BÀI<BR/>4<BR/>·<BR/>TOÁN<BR/>10<BR/>HỆ<BR/>BPT<BR/>–<BR/>KHẨU<BR/>PHẦN<BR/>ĂN"]:::root
    G --> A["① Mô hình hóa<br/>bài toán thực tế"]:::n1
    G --> B["② Lập hệ BPT<br/>từ ràng buộc"]:::n2
    G --> C["③ Vẽ miền nghiệm<br/>& tìm tối ưu"]:::n3
    G --> D["④ Đánh giá<br/>& mở rộng"]:::n4

    A --> A1["Thực phẩm: protein, lipid,<br/>glucid"]:::l1
    A --> A2["Biến: x (loại 1),<br/>y (loại 2)"]:::l1

    B --> B1["BPT dinh dưỡng: ax+by<br/>≥ nhu cầu"]:::l2
    B --> B2["BPT ngân sách: p₁x+p₂y<br/>≤ budget"]:::l2
    B --> B3["BPT không âm: x≥0,<br/>y≥0"]:::l2

    C --> C1["Vẽ miền nghiệm chung"]:::l3
    C --> C2["Tìm đỉnh đa giác"]:::l3
    C --> C3["Hàm mục tiêu f(x,y)=ax+by<br/>→ min/max"]:::l3

    D --> D1["Kiểm tra điều kiện<br/>thực tế"]:::l4
    D --> D2["Báo cáo STEM: nhóm<br/>4–6 HS"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

---

### Toán 10 – Bài 5. Giá trị lượng giác của góc từ 0° đến 180° *(Tiết 16–17)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>5<BR/>·<BR/>TOÁN<BR/>10<BR/>GIÁ<BR/>TRỊ<BR/>LƯỢNG<BR/>GIÁC<BR/>GÓC<BR/>0°–180°"]:::root
    G --> A["① Định nghĩa<br/>qua đường tròn ĐV"]:::n1
    G --> B["② Bảng giá trị<br/>đặc biệt"]:::n2
    G --> C["③ Tính chất<br/>& hệ thức"]:::n3
    G --> D["④ Ứng dụng<br/>trong tam giác"]:::n4

    A --> A1["sin α = tung<br/>độ M trên đtròn<br/>ĐV"]:::l1
    A --> A2["cos α = hoành<br/>độ M"]:::l1
    A --> A3["tan α = sin/cos<br/>(cos≠0)"]:::l1
    A --> A4["cot α = cos/sin<br/>(sin≠0)"]:::l1

    B --> B1["30°: sin=½, cos=√3/2"]:::l2
    B --> B2["45°: sin=cos=√2/2"]:::l2
    B --> B3["60°: sin=√3/2, cos=½"]:::l2
    B --> B4["120°, 135°, 150°: bù<br/>góc nhọn"]:::l2

    C --> C1["sin²α + cos²α =<br/>1"]:::l3
    C --> C2["sin(180°−α) = sinα"]:::l3
    C --> C3["cos(180°−α) = −cosα"]:::l3

    D --> D1["Quy tắc sin trong<br/>tam giác"]:::l4
    D --> D2["Góc A tù ⟺<br/>cosA < 0"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai5_t10.html>

---

### Toán 10 – Bài 6. Định lí sin, cos & Diện tích tam giác *(Tiết 18–21)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>6<BR/>·<BR/>TOÁN<BR/>10<BR/>ĐỊNH<BR/>LÍ<BR/>SIN,<BR/>COSIN<BR/>&<BR/>DIỆN<BR/>TÍCH"]:::root
    G --> A["① Định lí sin"]:::n1
    G --> B["② Định lí cosin"]:::n2
    G --> C["③ Diện tích<br/>R ngoại & r<br/>nội tiếp"]:::n3
    G --> D["④ Bài toán<br/>đo đạc thực tiễn"]:::n4

    A --> A1["a/sinA = b/sinB =<br/>c/sinC = 2R"]:::l1
    A --> A2["Tìm cạnh khi biết<br/>2 góc + 1<br/>cạnh"]:::l1
    A --> A3["Tìm góc khi biết<br/>3 cạnh"]:::l1

    B --> B1["a² = b²+c²−2bc·cosA"]:::l2
    B --> B2["cosA = (b²+c²−a²)/(2bc)"]:::l2
    B --> B3["Tìm cạnh khi biết<br/>2 cạnh + góc<br/>xen"]:::l2

    C --> C1["S = ½bc·sinA =<br/>½ac·sinB = ½ab·sinC"]:::l3
    C --> C2["R = a/(2sinA) –<br/>bán kính ngoại tiếp"]:::l3
    C --> C3["r = S/p; p=(a+b+c)/2<br/>– bán kính nội<br/>tiếp"]:::l3

    D --> D1["Đo khoảng cách không<br/>trực tiếp"]:::l4
    D --> D2["Xác định chiều cao,<br/>khoảng cách đảo"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai6_t10.html>

---

### Toán 10 – Bài tập cuối Chương III. Hệ thức lượng trong tam giác *(Tiết 22)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>CHƯƠNG<BR/>III<BR/>·<BR/>TOÁN<BR/>10<BR/>HỆ<BR/>THỨC<BR/>LƯỢNG<BR/>TRONG<BR/>TAM<BR/>GIÁC"]:::root
    G --> A["① Góc từ 0°<br/>đến 180°<br/>Giá trị LG đặc<br/>biệt"]:::n1
    G --> B["② Định lí Sin<br/>& Cosin"]:::n2
    G --> C["③ Diện tích &<br/>R, r"]:::n3
    G --> D["④ Bài tập ứng<br/>dụng<br/>thực tiễn"]:::n4

    A --> A1["sin²α + cos²α =<br/>1"]:::l1
    A --> A2["sin(180°–α) = sinα"]:::l1
    A --> A3["cos(180°–α) = –cosα"]:::l1
    A --> A4["Bảng 30°, 45°, 60°,<br/>120°, 135°, 150°"]:::l1

    B --> B1["a/sinA = b/sinB =<br/>c/sinC = 2R"]:::l2
    B --> B2["a² = b²+c²–2bc·cosA"]:::l2
    B --> B3["cosA = (b²+c²–a²)/(2bc)"]:::l2

    C --> C1["S = ½bc·sinA"]:::l3
    C --> C2["R = a/(2sinA) –<br/>ngoại tiếp"]:::l3
    C --> C3["r = S/p; p<br/>= (a+b+c)/2 – nội<br/>tiếp"]:::l3

    D --> D1["Tính S, R, r<br/>khi biết 2 cạnh,<br/>1 góc"]:::l4
    D --> D2["Đo đạc thực tế<br/>(Bài 3.18, 3.19 SGK)"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_chuong3_t10.html>

---

### Toán 10 – Bài 7. Các khái niệm mở đầu *(Tiết 26–27)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>7<BR/>CÁC<BR/>KHÁI<BR/>NIỆM<BR/>MỞ<BR/>ĐẦU"]:::root
    G --> A["① Vectơ"]:::n1
    G --> B["② Cùng phương"]:::n2
    G --> C["③ Cùng hướng –<br/>bằng nhau"]:::n3
    G --> D["④ Vectơ-không"]:::n4

    A --> A1["★ Đoạn thẳng có<br/>hướng"]:::l1
    A --> A2["Kí hiệu AB→, a→"]:::l1
    A --> A3["★ Độ dài |AB→|<br/>= AB"]:::l1
    A --> A4["Biểu diễn lực, vận<br/>tốc"]:::l1

    B --> B1["Giá của vectơ"]:::l2
    B --> B2["★ Giá song song<br/>hoặc trùng nhau"]:::l2
    B --> B3["A, B, C thẳng<br/>hàng ⇔ AB→, AC→<br/>cùng phương"]:::l2

    C --> C1["Cùng phương thì cùng<br/>hoặc ngược hướng"]:::l3
    C --> C2["★ a→ = b→:<br/>cùng độ dài, cùng<br/>hướng"]:::l3
    C --> C3["Mỗi O, a→: duy<br/>nhất A với OA→<br/>= a→"]:::l3

    D --> D1["AA→, BB→ = 0→"]:::l4
    D --> D2["★ Độ dài 0"]:::l4
    D --> D3["Cùng hướng với mọi<br/>vectơ"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai7_t10.html>

---

### Toán 10 – Bài 8. Tổng và hiệu của hai vectơ *(Tiết 28–29)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>8<BR/>TỔNG<BR/>VÀ<BR/>HIỆU<BR/>CỦA<BR/>HAI<BR/>VECTƠ"]:::root
    G --> A["① Tổng hai vectơ"]:::n1
    G --> B["② Hiệu hai vectơ"]:::n2
    G --> C["③ Trung điểm –<br/>trọng tâm"]:::n3
    G --> D["④ Ứng dụng"]:::n4

    A --> A1["★ Quy tắc ba<br/>điểm: AB→ + BC→<br/>= AC→"]:::l1
    A --> A2["★ Quy tắc hình<br/>bình hành: AB→ +<br/>AD→ = AC→"]:::l1
    A --> A3["Giao hoán, kết hợp"]:::l1
    A --> A4["a→ + 0→ =<br/>a→"]:::l1

    B --> B1["Vectơ đối −a→"]:::l2
    B --> B2["a→ − b→ =<br/>a→ + (−b→)"]:::l2
    B --> B3["★ Quy tắc hiệu:<br/>MN→ = ON→ −<br/>OM→"]:::l2

    C --> C1["★ I trung điểm<br/>AB: IA→ + IB→<br/>= 0→"]:::l3
    C --> C2["★ G trọng tâm:<br/>GA→ + GB→ +<br/>GC→ = 0→"]:::l3

    D --> D1["Tổng hợp lực"]:::l4
    D --> D2["Tổng hợp vận tốc"]:::l4
    D --> D3["Tàu qua sông nhanh<br/>nhất"]:::l4
    D --> D4["Kéo pháo lên dốc"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai8_t10.html>

---

### Toán 10 – Bài 9. Tích của một vectơ với một số *(Tiết 30–31)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>9<BR/>TÍCH<BR/>CỦA<BR/>MỘT<BR/>VECTƠ<BR/>VỚI<BR/>MỘT<BR/>SỐ"]:::root
    G --> A["① Định nghĩa k·a→"]:::n1
    G --> B["② Tính chất"]:::n2
    G --> C["③ Cùng phương –<br/>phân tích"]:::n3
    G --> D["④ Trung điểm –<br/>trọng tâm – khối<br/>tâm"]:::n4

    A --> A1["★ k > 0:<br/>cùng hướng a→"]:::l1
    A --> A2["★ k < 0:<br/>ngược hướng a→"]:::l1
    A --> A3["★ |k·a→| = |k|·|a→|"]:::l1
    A --> A4["k·a→ = 0→ khi<br/>k = 0 hoặc<br/>a→ = 0→"]:::l1

    B --> B1["k(t·a→) = (kt)·a→"]:::l2
    B --> B2["(k + t)·a→ =<br/>k·a→ + t·a→"]:::l2
    B --> B3["k(a→ ± b→) =<br/>k·a→ ± k·b→"]:::l2
    B --> B4["1·a→ = a→; (−1)·a→<br/>= −a→"]:::l2

    C --> C1["★ a→, b→ cùng<br/>phương ⇔ a→ =<br/>k·b→"]:::l3
    C --> C2["A, B, C thẳng<br/>hàng ⇔ AC→ =<br/>t·AB→"]:::l3
    C --> C3["★ u→ = x·a→<br/>+ y·b→ (duy nhất)"]:::l3

    D --> D1["★ OA→ + OB→<br/>= 2·OI→"]:::l4
    D --> D2["★ OA→ + OB→<br/>+ OC→ = 3·OG→"]:::l4
    D --> D3["Khối tâm: Σ mᵢ·MAᵢ→<br/>= 0→"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai9_t10.html>

---

### Toán 10 – Bài 10. Vectơ trong mặt phẳng toạ độ *(Tiết 32–34)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>10<BR/>VECTƠ<BR/>TRONG<BR/>MẶT<BR/>PHẲNG<BR/>TOẠ<BR/>ĐỘ"]:::root
    G --> A["① Toạ độ của<br/>vectơ"]:::n1
    G --> B["② Phép toán theo<br/>toạ độ"]:::n2
    G --> C["③ Điểm – độ<br/>dài"]:::n3
    G --> D["④ Trung điểm –<br/>trọng tâm – ứng<br/>dụng"]:::n4

    A --> A1["Hệ trục Oxy, vectơ<br/>đơn vị i→, j→"]:::l1
    A --> A2["★ u→ = x·i→<br/>+ y·j→ ⇔ u→<br/>= (x; y)"]:::l1
    A --> A3["Hai vectơ bằng nhau<br/>⇔ cùng toạ độ"]:::l1

    B --> B1["★ u→ ± v→<br/>= (x ± x';<br/>y ± y')"]:::l2
    B --> B2["★ k·u→ = (kx;<br/>ky)"]:::l2
    B --> B3["Cùng phương: x' =<br/>kx, y' = ky"]:::l2

    C --> C1["★ OM→ = (x;<br/>y), |OM→| = √(x²<br/>+ y²)"]:::l3
    C --> C2["★ MN→ = (x'<br/>− x; y' −<br/>y)"]:::l3
    C --> C3["MN = √((x' −<br/>x)² + (y' −<br/>y)²)"]:::l3

    D --> D1["★ Trung điểm ((x_A<br/>+ x_B)/2; (y_A +<br/>y_B)/2)"]:::l4
    D --> D2["★ Trọng tâm: trung<br/>bình cộng 3 đỉnh"]:::l4
    D --> D3["Dự báo vị trí<br/>tâm bão"]:::l4
    D --> D4["Chuyển động tàu thuỷ,<br/>quân mã"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai10_t10.html>

---

### Toán 10 – Bài 11. Tích vô hướng của hai vectơ *(Tiết 35–37)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>11<BR/>TÍCH<BR/>VÔ<BR/>HƯỚNG<BR/>CỦA<BR/>HAI<BR/>VECTƠ"]:::root
    G --> A["① Góc giữa hai<br/>vectơ"]:::n1
    G --> B["② Tích vô hướng"]:::n2
    G --> C["③ Biểu thức toạ<br/>độ"]:::n3
    G --> D["④ Tính chất –<br/>ứng dụng"]:::n4

    A --> A1["Vẽ chung gốc: (u→,<br/>v→) = góc BAC"]:::l1
    A --> A2["Từ 0° đến 180°"]:::l1
    A --> A3["★ 0°: cùng hướng;<br/>180°: ngược hướng"]:::l1
    A --> A4["u→ ⊥ v→ ⇔<br/>góc 90°"]:::l1

    B --> B1["★ u→·v→ = |u→|·|v→|·cos(u→,<br/>v→)"]:::l2
    B --> B2["★ u→ ⊥ v→<br/>⇔ u→·v→ = 0"]:::l2
    B --> B3["u→² = |u→|²"]:::l2
    B --> B4["Công A = F→·MN→"]:::l2

    C --> C1["★ u→·v→ = xx'<br/>+ yy'"]:::l3
    C --> C2["★ cos(u→, v→) =<br/>(xx' + yy') /<br/>(|u→|·|v→|)"]:::l3
    C --> C3["Vuông góc: xx' +<br/>yy' = 0"]:::l3

    D --> D1["Giao hoán, phân phối"]:::l4
    D --> D2["(u→ ± v→)² =<br/>u→² ± 2u→·v→ +<br/>v→²"]:::l4
    D --> D3["Trực tâm, giải tam<br/>giác"]:::l4
    D --> D4["Công của lực thành<br/>phần"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai11_t10.html>

---

### Toán 10 – Bài tập cuối Chương IV. Vectơ *(Tiết 38)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>CHƯƠNG IV<BR/>VECTƠ"]:::root
    G --> A["① Khái niệm"]:::n1
    G --> B["② Phép toán"]:::n2
    G --> C["③ Toạ độ"]:::n3
    G --> D["④ Tích vô hướng"]:::n4

    A --> A1["Vectơ, độ dài, giá"]:::l1
    A --> A2["★ Cùng phương, cùng<br/>hướng, bằng nhau"]:::l1
    A --> A3["Vectơ-không"]:::l1

    B --> B1["★ Quy tắc ba<br/>điểm, hình bình hành,<br/>hiệu"]:::l2
    B --> B2["★ k·a→: hướng theo<br/>dấu k, độ dài<br/>|k|·|a→|"]:::l2
    B --> B3["Trung điểm, trọng tâm"]:::l2
    B --> B4["Phân tích theo hai<br/>vectơ"]:::l2

    C --> C1["★ u→ = (x;<br/>y), MN→ = (x'<br/>− x; y' −<br/>y)"]:::l3
    C --> C2["Độ dài, khoảng cách"]:::l3
    C --> C3["Cùng phương: x' =<br/>kx, y' = ky"]:::l3
    C --> C4["Trung điểm, trọng tâm"]:::l3

    D --> D1["★ u→·v→ = |u→|·|v→|·cos(u→,<br/>v→)"]:::l4
    D --> D2["★ u→·v→ = xx'<br/>+ yy'"]:::l4
    D --> D3["u→ ⊥ v→ ⇔<br/>u→·v→ = 0"]:::l4
    D --> D4["Công của lực, giải<br/>tam giác"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_chuong4_t10.html>

---

### Toán 10 – Bài 12. Số gần đúng và sai số *(Tiết 39–40)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>12<BR/>SỐ<BR/>GẦN<BR/>ĐÚNG<BR/>VÀ<BR/>SAI<BR/>SỐ"]:::root
    G --> A["① Số gần đúng"]:::n1
    G --> B["② Sai số tuyệt<br/>đối"]:::n2
    G --> C["③ Sai số tương<br/>đối"]:::n3
    G --> D["④ Quy tròn"]:::n4

    A --> A1["Số đúng a̅, số<br/>gần đúng a"]:::l1
    A --> A2["Kết quả đo đạc,<br/>tính toán"]:::l1
    A --> A3["Máy tính cầm tay:<br/>π, √a"]:::l1

    B --> B1["★ Δa = |a<br/>− a̅|"]:::l2
    B --> B2["★ a̅ = a<br/>± d ⇔ a<br/>− d ≤ a̅<br/>≤ a + d"]:::l2
    B --> B3["d: độ chính xác"]:::l2
    B --> B4["Đo: d = nửa<br/>đơn vị thước"]:::l2

    C --> C1["★ δa = Δa<br/>/ |a| ≤ d<br/>/ |a|"]:::l3
    C --> C2["Viết dạng phần trăm"]:::l3
    C --> C3["So sánh chất lượng<br/>phép đo"]:::l3

    D --> D1["Chữ số sau <<br/>5: giữ; ≥ 5:<br/>tăng 1"]:::l4
    D --> D2["★ Sai số ≤<br/>nửa đơn vị hàng<br/>làm tròn"]:::l4
    D --> D3["★ Biết d: tròn<br/>đến hàng thấp nhất<br/>mà d < 1<br/>đơn vị"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai12_t10.html>

---

### Toán 10 – Bài 13. Các số đặc trưng đo xu thế trung tâm *(Tiết 41–42)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>13<BR/>CÁC<BR/>SỐ<BR/>ĐẶC<BR/>TRƯNG<BR/>ĐO<BR/>XU<BR/>THẾ<BR/>TRUNG<BR/>TÂM"]:::root
    G --> A["① Số trung bình"]:::n1
    G --> B["② Trung vị Me"]:::n2
    G --> C["③ Tứ phân vị"]:::n3
    G --> D["④ Mốt"]:::n4

    A --> A1["★ x̄ = (x₁<br/>+ … + xₙ)<br/>/ n"]:::l1
    A --> A2["Bảng tần số: x̄<br/>= (m₁x₁ + …<br/>+ mₖxₖ) / n"]:::l1
    A --> A3["Bị ảnh hưởng bởi<br/>giá trị bất thường"]:::l1

    B --> B1["Sắp xếp không giảm"]:::l2
    B --> B2["★ n lẻ: giá<br/>trị chính giữa; n<br/>chẵn: TB hai giá<br/>trị giữa"]:::l2
    B --> B3["Dùng khi có giá<br/>trị bất thường"]:::l2

    C --> C1["★ Q₂ = Me"]:::l3
    C --> C2["★ Q₁, Q₃: trung<br/>vị nửa trái, nửa<br/>phải"]:::l3
    C --> C3["Chia mẫu thành 4<br/>phần, mỗi phần 25%"]:::l3

    D --> D1["★ Giá trị có<br/>tần số lớn nhất"]:::l4
    D --> D2["Có thể nhiều mốt<br/>hoặc không có"]:::l4
    D --> D3["Dùng cả cho dữ<br/>liệu định tính"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai13_t10.html>

---

### Toán 10 – Bài 14. Các số đặc trưng đo độ phân tán *(Tiết 43–45)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>14<BR/>CÁC<BR/>SỐ<BR/>ĐẶC<BR/>TRƯNG<BR/>ĐO<BR/>ĐỘ<BR/>PHÂN<BR/>TÁN"]:::root
    G --> A["① Khoảng biến thiên<br/>R"]:::n1
    G --> B["② Khoảng tứ phân<br/>vị"]:::n2
    G --> C["③ Phương sai –<br/>độ lệch chuẩn"]:::n3
    G --> D["④ Giá trị bất<br/>thường"]:::n4

    A --> A1["★ R = giá<br/>trị lớn nhất −<br/>giá trị nhỏ nhất"]:::l1
    A --> A2["Đơn giản, dễ tính"]:::l1
    A --> A3["Dễ bị ảnh hưởng<br/>bởi giá trị bất<br/>thường"]:::l1

    B --> B1["★ ΔQ = Q₃<br/>− Q₁"]:::l2
    B --> B2["Độ trải của 50%<br/>số liệu chính giữa"]:::l2
    B --> B3["Ít bị ảnh hưởng<br/>bởi giá trị bất<br/>thường"]:::l2

    C --> C1["★ s² = Σ(xᵢ<br/>− x̄)² / n"]:::l3
    C --> C2["★ s = √s²"]:::l3
    C --> C3["Dùng mọi giá trị<br/>của mẫu"]:::l3
    C --> C4["Càng lớn càng phân<br/>tán"]:::l3

    D --> D1["★ x > Q₃<br/>+ 1,5·ΔQ"]:::l4
    D --> D2["★ x < Q₁<br/>− 1,5·ΔQ"]:::l4
    D --> D3["Biểu đồ hộp"]:::l4
    D --> D4["Do nhầm lẫn, sai<br/>sót"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai14_t10.html>

---

### Toán 10 – Bài tập cuối Chương V. Các số đặc trưng của mẫu số liệu không ghép nhóm *(Tiết 46)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>CHƯƠNG<BR/>V<BR/>CÁC<BR/>SỐ<BR/>ĐẶC<BR/>TRƯNG<BR/>CỦA<BR/>MẪU<BR/>SỐ<BR/>LIỆU"]:::root
    G --> A["① Số gần đúng<br/>– sai số"]:::n1
    G --> B["② Xu thế trung<br/>tâm"]:::n2
    G --> C["③ Độ phân tán"]:::n3
    G --> D["④ Giá trị bất<br/>thường"]:::n4

    A --> A1["★ a̅ = a<br/>± d"]:::l1
    A --> A2["★ δa ≤ d<br/>/ |a|"]:::l1
    A --> A3["Quy tròn theo độ<br/>chính xác"]:::l1

    B --> B1["★ Số trung bình<br/>x̄"]:::l2
    B --> B2["★ Trung vị, tứ<br/>phân vị"]:::l2
    B --> B3["Mốt"]:::l2
    B --> B4["Có giá trị bất<br/>thường: dùng trung vị"]:::l2

    C --> C1["★ R, ΔQ =<br/>Q₃ − Q₁"]:::l3
    C --> C2["★ s² = Σ(xᵢ<br/>− x̄)² / n,<br/>s = √s²"]:::l3
    C --> C3["Càng lớn càng phân<br/>tán"]:::l3

    D --> D1["★ Ngoài [Q₁ −<br/>1,5ΔQ; Q₃ + 1,5ΔQ]"]:::l4
    D --> D2["Biểu đồ hộp"]:::l4
    D --> D3["Kiểm tra lại nguồn<br/>số liệu"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_chuong5_t10.html>

---

### Toán 10 – Ôn tập kiểm tra cuối kì I *(Tiết 47–48)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>ÔN TẬP<br/>CUỐI KÌ I"]:::root
    G --> A["① Chương I – II"]:::n1
    G --> B["② Chương III – Tam giác"]:::n2
    G --> C["③ Chương IV – Vectơ"]:::n3
    G --> D["④ Chương V – Thống kê"]:::n4
    G --> E["⑤ Cấu trúc đề (90 phút)"]:::n5

    A --> A1["Mệnh đề, phủ định, mệnh đề đảo"]:::l1
    A --> A2["★ Tập hợp, tập con, tập rỗng"]:::l1
    A --> A3["Miền nghiệm BPT, hệ BPT"]:::l1
    A --> A4["★ Bài toán lãi lớn nhất, chi phí nhỏ nhất"]:::l1

    B --> B1["★ GTLG góc 0° – 180°"]:::l2
    B --> B2["★ Định lí côsin, sin"]:::l2
    B --> B3["Diện tích tam giác, R"]:::l2

    C --> C1["Quy tắc ba điểm, HBH, trọng tâm"]:::l3
    C --> C2["★ Toạ độ vectơ, trung điểm"]:::l3
    C --> C3["★ Tích vô hướng, vuông góc"]:::l3
    C --> C4["Hợp lực (bài toán lực)"]:::l3

    D --> D1["Số gần đúng, sai số"]:::l4
    D --> D2["★ Trung bình, trung vị, tứ phân vị"]:::l4
    D --> D3["★ R, ΔQ, s², s"]:::l4

    E --> E1["I: 12 câu – 3,0 đ"]:::l5
    E --> E2["II: 2 câu Đ/S – 2,0 đ"]:::l5
    E --> E3["III: 4 câu trả lời ngắn – 2,0 đ"]:::l5
    E --> E4["★ IV: 4 câu tự luận – 3,0 đ"]:::l5

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_ontapck1_t10.html>

---

### Toán 10 – HĐTN. Tìm hiểu một số kiến thức về tài chính *(Tiết 51–52)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>HĐTN<BR/>KIẾN<BR/>THỨC<BR/>TÀI<BR/>CHÍNH"]:::root
    G --> A["① Tiết kiệm"]:::n1
    G --> B["② Đầu tư cổ<br/>phiếu"]:::n2
    G --> C["③ Thuế thu nhập<br/>cá nhân"]:::n3
    G --> D["④ Quản lí tài<br/>chính cá nhân"]:::n4

    A --> A1["★ Lãi kép: T<br/>= A(1 + r%)ⁿ"]:::l1
    A --> A2["Kì hạn tháng: r/12<br/>mỗi tháng"]:::l1
    A --> A3["Lưu giữ giá trị,<br/>an toàn"]:::l1

    B --> B1["Đọc biểu đồ giá<br/>cổ phiếu"]:::l2
    B --> B2["★ Tiền thu =<br/>số cổ phiếu ×<br/>giá"]:::l2
    B --> B3["Có thể lãi hoặc<br/>lỗ – rủi ro"]:::l2

    C --> C1["★ TN tính thuế<br/>= TN chịu thuế<br/>− giảm trừ"]:::l3
    C --> C2["★ Biểu thuế luỹ<br/>tiến 7 bậc"]:::l3
    C --> C3["Hàm bậc nhất theo<br/>từng khoảng"]:::l3

    D --> D1["So sánh tiết kiệm<br/>– đầu tư"]:::l4
    D --> D2["Kế hoạch chi tiêu<br/>gia đình"]:::l4
    D --> D3["Bán nông sản, gửi<br/>tiết kiệm"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_taichinh_t10.html>

---

### Toán 10 – HĐTN. Mạng xã hội: lợi và hại *(Tiết 53–54)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>HĐTN<BR/>MẠNG<BR/>XÃ<BR/>HỘI:<BR/>LỢI<BR/>VÀ<BR/>HẠI"]:::root
    G --> A["① Thu thập dữ<br/>liệu"]:::n1
    G --> B["② Xử lí số<br/>liệu"]:::n2
    G --> C["③ Công nghệ thông<br/>tin"]:::n3
    G --> D["④ Kết luận, hành<br/>động"]:::n4

    A --> A1["Phiếu khảo sát 4<br/>câu hỏi"]:::l1
    A --> A2["★ Ít nhất 30<br/>phiếu"]:::l1
    A --> A3["Google Forms – trung<br/>thực"]:::l1

    B --> B1["★ Bảng tần số<br/>lợi ích/bất lợi"]:::l2
    B --> B2["Số trung bình, trung<br/>vị, Q1, Q3, mốt"]:::l2
    B --> B3["★ R, ΔQ, độ<br/>lệch chuẩn"]:::l2

    C --> C1["Máy tính cầm tay:<br/>MODE 3 1"]:::l3
    C --> C2["★ AVERAGE, MEDIAN, QUARTILE"]:::l3
    C --> C3["STDEVP, VARP; Data Analysis"]:::l3

    D --> D1["So sánh nam –<br/>nữ"]:::l4
    D --> D2["Giá trị bất thường"]:::l4
    D --> D3["Dùng mạng xã hội<br/>an toàn"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_mxh_t10.html>

---

### Toán 10 – Bài 15. Hàm số *(Tiết 55–58)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI 15<br/>Hàm số"]:::root
    G --> A["① Khái niệm hàm số"]:::n1
    G --> B["② Tập xác định"]:::n2
    G --> C["③ Đồ thị"]:::n3
    G --> D["④ Đồng biến – nghịch biến"]:::n4

    A --> A1["★ Mỗi x ∈ D ↦ duy nhất một y"]:::l1
    A --> A2["Tập xác định D, tập giá trị"]:::l1
    A --> A3["Cho bằng bảng, biểu đồ, công thức, lời"]:::l1

    B --> B1["★ √A có nghĩa ⇔ A ≥ 0"]:::l2
    B --> B2["★ 1/B có nghĩa ⇔ B ≠ 0"]:::l2
    B --> B3["Không chỉ rõ D: lấy mọi x để f(x) có nghĩa"]:::l2

    C --> C1["★ Tập các điểm M(x; f(x)), x ∈ D"]:::l3
    C --> C2["Điểm thuộc đồ thị: thay toạ độ"]:::l3
    C --> C3["Chú ý tập xác định (đoạn thẳng, nhiều đoạn)"]:::l3

    D --> D1["★ x₁ < x₂ ⇒ f(x₁) < f(x₂): đồng biến"]:::l4
    D --> D2["★ x₁ < x₂ ⇒ f(x₁) > f(x₂): nghịch biến"]:::l4
    D --> D3["Đồ thị 'đi lên' / 'đi xuống'"]:::l4
    D --> D4["GeoGebra kiểm chứng"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai15_t10.html>

---

### Toán 10 – Bài 16. Hàm số bậc hai *(Tiết 59, 62)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI 16<br/>Hàm số bậc hai"]:::root
    G --> A["① Khái niệm"]:::n1
    G --> B["② Đồ thị – parabol"]:::n2
    G --> C["③ Tính chất"]:::n3
    G --> D["④ Ứng dụng"]:::n4

    A --> A1["★ y = ax² + bx + c (a ≠ 0)"]:::l1
    A --> A2["Tập xác định ℝ"]:::l1
    A --> A3["y = ax² là trường hợp b = c = 0"]:::l1
    A --> A4["Bảng giá trị"]:::l1

    B --> B1["★ Đỉnh I(−b/2a; −Δ/4a)"]:::l2
    B --> B2["★ Trục đối xứng x = −b/2a"]:::l2
    B --> B3["a > 0: lõm lên; a < 0: lõm xuống"]:::l2
    B --> B4["Vẽ: đỉnh → trục → giao điểm → vẽ"]:::l2

    C --> C1["★ a > 0: nghịch biến (−∞; −b/2a), đồng biến (−b/2a; +∞)"]:::l3
    C --> C2["★ a < 0: ngược lại"]:::l3
    C --> C3["GTNN/GTLN = −Δ/4a tại đỉnh"]:::l3

    D --> D1["Diện tích lớn nhất (rào vườn)"]:::l4
    D --> D2["Cầu, cổng parabol (STEM)"]:::l4
    D --> D3["Quỹ đạo vật ném, vòi nước"]:::l4
    D --> D4["GeoGebra: thanh trượt a, b, c"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai16_t10.html>

---

### Toán 10 – STEM: Thiết kế cổng chào parabol *(Tiết 60–61)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>STEM<br/>Cổng chào parabol"]:::root
    G --> A["① Xác định vấn đề"]:::n1
    G --> B["② Kiến thức nền"]:::n2
    G --> C["③ Thiết kế – Chế tạo"]:::n3
    G --> D["④ Chia sẻ – Điều chỉnh"]:::n4

    A --> A1["★ Cổng thật 6 m × 4 m, mô hình 1 : 20"]:::l1
    A --> A2["Tiêu chí: đúng hình, bền, xe qua được, đẹp"]:::l1
    A --> A3["Phiếu học tập số 1"]:::l1

    B --> B1["★ Gốc tại tâm: y = ax² + c"]:::l2
    B --> B2["★ Gốc tại chân: y = ax² + bx"]:::l2
    B --> B3["Cầu ngã ba Huế ≈ 65,2 m"]:::l2
    B --> B4["Cổng Bách khoa ≈ 12,5 m"]:::l2

    C --> C1["★ y = 20 − (4/45)x² (cm)"]:::l3
    C --> C2["Bảng giá trị → khuôn trên bìa A3"]:::l3
    C --> C3["Uốn dây thép/ống nhựa theo khuôn"]:::l3
    C --> C4["Kiểm tra 7 điểm, sai lệch ≤ 0,5 cm"]:::l3

    D --> D1["Trưng bày, thuyết trình"]:::l4
    D --> D2["Thử xe mô hình qua cổng"]:::l4
    D --> D3["Đánh giá đồng đẳng"]:::l4
    D --> D4["Trắc nghiệm củng cố online"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_stem_parabol_t10.html>

---

### Toán 10 – Bài 17. Dấu của tam thức bậc hai *(Tiết 63–64)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI 17<br/>Dấu của tam thức<br/>bậc hai"]:::root
    G --> A["① Tam thức bậc hai"]:::n1
    G --> B["② Định lí về dấu"]:::n2
    G --> C["③ Bất phương trình bậc hai"]:::n3
    G --> D["④ Ứng dụng"]:::n4

    A --> A1["★ f(x) = ax² + bx + c (a ≠ 0)"]:::l1
    A --> A2["Δ = b² − 4ac, Δ' = b'² − ac"]:::l1
    A --> A3["Nghiệm của tam thức"]:::l1

    B --> B1["★ Δ < 0: f cùng dấu a với mọi x"]:::l2
    B --> B2["★ Δ = 0: cùng dấu a, x ≠ −b/2a"]:::l2
    B --> B3["★ Δ > 0: trong trái, ngoài cùng"]:::l2
    B --> B4["Giải thích bằng đồ thị (GeoGebra)"]:::l2

    C --> C1["★ ax² + bx + c > 0 (≥, <, ≤)"]:::l3
    C --> C2["Xét dấu tam thức → tập nghiệm"]:::l3
    C --> C3["Máy tính cầm tay"]:::l3

    D --> D1["Diện tích ≥ 48 m²: x ∈ [4; 6]"]:::l4
    D --> D2["Quả bóng cao trên 5 m"]:::l4
    D --> D3["Lợi nhuận cà phê"]:::l4
    D --> D4["Tham số: Δ < 0 để luôn dương"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai17_t10.html>

---

### Toán 10 – Bài 18. Phương trình quy về phương trình bậc hai *(Tiết 65–66)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI 18<br/>Phương trình quy về<br/>phương trình bậc hai"]:::root
    G --> A["① Dạng 1"]:::n1
    G --> B["② Dạng 2"]:::n2
    G --> C["③ Lưu ý"]:::n3
    G --> D["④ Ứng dụng"]:::n4

    A --> A1["★ √(ax² + bx + c) = √(dx² + ex + f)"]:::l1
    A --> A2["Bình phương hai vế"]:::l1
    A --> A3["Thử lại: biểu thức dưới căn ≥ 0"]:::l1

    B --> B1["★ √(ax² + bx + c) = dx + e"]:::l2
    B --> B2["Bình phương hai vế"]:::l2
    B --> B3["Thử lại: vế phải ≥ 0"]:::l2

    C --> C1["★ Bình phương có thể sinh nghiệm ngoại lai"]:::l3
    C --> C2["Luôn thử lại trước khi kết luận"]:::l3
    C --> C3["Vế phải âm: loại ngay"]:::l3

    D --> D1["Hẹn gặp: bờ biển – hải đăng"]:::l4
    D --> D2["Hùng đón Minh: CH ≈ 25,4 m"]:::l4
    D --> D3["Tứ giác ABCD: S = 24"]:::l4
    D --> D4["Đường đi qua rẫy cà phê"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai18_t10.html>

---

### Toán 10 – Bài tập cuối Chương VI. Hàm số, đồ thị và ứng dụng *(Tiết 67)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>CHƯƠNG VI<br/>Hàm số, đồ thị<br/>và ứng dụng"]:::root
    G --> A["① Hàm số"]:::n1
    G --> B["② Hàm số bậc hai"]:::n2
    G --> C["③ Dấu tam thức – BPT bậc hai"]:::n3
    G --> D["④ Phương trình chứa căn"]:::n4

    A --> A1["★ Mỗi x ∈ D ↦ duy nhất một y"]:::l1
    A --> A2["Tập xác định, tập giá trị"]:::l1
    A --> A3["Đồng biến: đồ thị đi lên; nghịch biến: đi xuống"]:::l1

    B --> B1["★ y = ax² + bx + c (a ≠ 0)"]:::l2
    B --> B2["★ Đỉnh I(−b/2a; −Δ/4a), trục x = −b/2a"]:::l2
    B --> B3["a > 0: GTNN; a < 0: GTLN"]:::l2

    C --> C1["★ Δ < 0: cùng dấu a"]:::l3
    C --> C2["★ Δ > 0: trong trái, ngoài cùng"]:::l3
    C --> C3["Giải BPT: xét dấu tam thức"]:::l3

    D --> D1["★ √A = √B, √A = dx + e"]:::l4
    D --> D2["Bình phương hai vế"]:::l4
    D --> D3["Thử lại, loại nghiệm ngoại lai"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_chuong6_t10.html>

---

### Toán 10 – Bài 19. Phương trình đường thẳng *(Tiết 68–69)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI 19<br/>Phương trình<br/>đường thẳng"]:::root
    G --> A["① Vectơ pháp tuyến"]:::n1
    G --> B["② Phương trình tổng quát"]:::n2
    G --> C["③ Vectơ chỉ phương"]:::n3
    G --> D["④ Phương trình tham số"]:::n4

    A --> A1["★ n ≠ 0, giá vuông góc Δ"]:::l1
    A --> A2["kn (k ≠ 0) cũng là VTPT"]:::l1
    A --> A3["Đường thẳng: 1 điểm + 1 VTPT"]:::l1

    B --> B1["★ a(x − x₀) + b(y − y₀) = 0"]:::l2
    B --> B2["★ ax + by + c = 0 (a² + b² ≠ 0)"]:::l2
    B --> B3["y = ax + b ↔ ax − y + b = 0"]:::l2

    C --> C1["★ u ≠ 0, giá song song/trùng Δ"]:::l3
    C --> C2["n(a; b) ⟂ u(−b; a)"]:::l3
    C --> C3["Qua A, B: u = AB"]:::l3

    D --> D1["★ x = x₀ + at, y = y₀ + bt"]:::l4
    D --> D2["Chuyển động thẳng đều"]:::l4
    D --> D3["Quy đổi độ C – độ F; đường bay"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai19_t10.html>

---

### Toán 10 – Bài 20. Vị trí tương đối giữa hai đường thẳng. Góc và khoảng cách *(Tiết 70–72)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI 20<br/>Vị trí tương đối.<br/>Góc và khoảng cách"]:::root
    G --> A["① Vị trí tương đối"]:::n1
    G --> B["② Góc giữa hai đường thẳng"]:::n2
    G --> C["③ Khoảng cách"]:::n3
    G --> D["④ Ứng dụng"]:::n4

    A --> A1["★ Hệ có nghiệm duy nhất: cắt nhau"]:::l1
    A --> A2["★ Vô nghiệm: song song; vô số nghiệm: trùng nhau"]:::l1
    A --> A3["n₁, n₂ cùng phương: song song/trùng"]:::l1

    B --> B1["★ cos φ = |a₁a₂ + b₁b₂| / (√(a₁² + b₁²)·√(a₂² + b₂²))"]:::l2
    B --> B2["0° ≤ φ ≤ 90°"]:::l2
    B --> B3["★ Vuông góc ⇔ a₁a₂ + b₁b₂ = 0"]:::l2

    C --> C1["★ d(M, Δ) = |ax₀ + by₀ + c| / √(a² + b²)"]:::l3
    C --> C2["Độ dài đường cao, diện tích tam giác"]:::l3
    C --> C3["Hệ số góc: tan α = a"]:::l3

    D --> D1["Ao cá – chỗ nuôi vịt: 12,9 m > 10,7 m"]:::l4
    D --> D2["Trạm phát sóng – quốc lộ"]:::l4
    D --> D3["GeoGebra tính khoảng cách"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai20_t10.html>

---

### Toán 10 – Bài 21. Đường tròn trong mặt phẳng toạ độ *(Tiết 73–74)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI 21<br/>Đường tròn trong<br/>mặt phẳng toạ độ"]:::root
    G --> A["① Phương trình đường tròn"]:::n1
    G --> B["② Dạng khai triển"]:::n2
    G --> C["③ Tiếp tuyến tại M(x₀; y₀)"]:::n3
    G --> D["④ Ứng dụng"]:::n4

    A --> A1["★ (x − a)² + (y − b)² = R²"]:::l1
    A --> A2["Tâm I(a; b), bán kính R"]:::l1
    A --> A3["Qua ba điểm: tâm là giao hai trung trực"]:::l1

    B --> B1["★ x² + y² − 2ax − 2by + c = 0"]:::l2
    B --> B2["★ Điều kiện a² + b² − c > 0"]:::l2
    B --> B3["R = √(a² + b² − c)"]:::l2

    C --> C1["★ VTPT MI = (a − x₀; b − y₀)"]:::l3
    C --> C2["★ (a − x₀)(x − x₀) + (b − y₀)(y − y₀) = 0"]:::l3
    C --> C3["Tiếp xúc: d(I, Δ) = R"]:::l3

    D --> D1["Vùng tưới của béc tưới xoay"]:::l4
    D --> D2["Bể sục hồ bơi (cực trị)"]:::l4
    D --> D3["Vật văng theo tiếp tuyến"]:::l4
    D --> D4["GeoGebra kiểm chứng"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai21_t10.html>

---

### Toán 10 – Bài 22. Ba đường conic *(Tiết 75–78)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI 22<br/>Ba đường conic"]:::root
    G --> A["① Elip"]:::n1
    G --> B["② Hypebol"]:::n2
    G --> C["③ Parabol"]:::n3
    G --> D["④ Ứng dụng"]:::n4

    A --> A1["★ MF₁ + MF₂ = 2a (a > c)"]:::l1
    A --> A2["★ x²/a² + y²/b² = 1, a > b > 0"]:::l1
    A --> A3["c = √(a² − b²)"]:::l1
    A --> A4["Bàn bida, quỹ đạo hành tinh"]:::l1

    B --> B1["★ |MF₁ − MF₂| = 2a (a < c)"]:::l2
    B --> B2["★ x²/a² − y²/b² = 1"]:::l2
    B --> B3["c = √(a² + b²)"]:::l2
    B --> B4["Tháp giải nhiệt, định vị LORAN"]:::l2

    C --> C1["★ MF = d(M, Δ)"]:::l3
    C --> C2["★ y² = 2px (p > 0)"]:::l3
    C --> C3["F(p/2; 0), Δ: x = −p/2"]:::l3
    C --> C4["Ăng-ten, đèn pha"]:::l3

    D --> D1["Tính chất quang học"]:::l4
    D --> D2["Máy tán sỏi thận (gương elip)"]:::l4
    D --> D3["GeoGebra vẽ theo định nghĩa"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai22_t10.html>

---

### Toán 10 – Bài tập cuối Chương VII. Phương pháp toạ độ trong mặt phẳng *(Tiết 79)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>CHƯƠNG VII<br/>Phương pháp toạ độ<br/>trong mặt phẳng"]:::root
    G --> A["① Đường thẳng"]:::n1
    G --> B["② Góc – khoảng cách"]:::n2
    G --> C["③ Đường tròn"]:::n3
    G --> D["④ Ba đường conic"]:::n4

    A --> A1["★ ax + by + c = 0 (VTPT (a; b))"]:::l1
    A --> A2["★ x = x₀ + at, y = y₀ + bt (VTCP (a; b))"]:::l1
    A --> A3["n(a; b) ↔ u(−b; a)"]:::l1

    B --> B1["★ cos φ = |a₁a₂ + b₁b₂| / (√(a₁² + b₁²)√(a₂² + b₂²))"]:::l2
    B --> B2["★ d(M, Δ) = |ax₀ + by₀ + c| / √(a² + b²)"]:::l2
    B --> B3["Vị trí tương đối: số nghiệm của hệ"]:::l2

    C --> C1["★ (x − a)² + (y − b)² = R²"]:::l3
    C --> C2["x² + y² − 2ax − 2by + c = 0, a² + b² − c > 0"]:::l3
    C --> C3["Tiếp tuyến: VTPT MI"]:::l3

    D --> D1["★ Elip: x²/a² + y²/b² = 1, c² = a² − b²"]:::l4
    D --> D2["★ Hypebol: x²/a² − y²/b² = 1, c² = a² + b²"]:::l4
    D --> D3["★ Parabol: y² = 2px, F(p/2; 0)"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_chuong7_t10.html>

---

### Toán 10 – Ôn tập kiểm tra giữa kì II *(Tiết 80)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>ÔN TẬP<br/>GIỮA KÌ II"]:::root
    G --> A["① Hàm số – Hàm số bậc hai"]:::n1
    G --> B["② Tam thức – Phương trình"]:::n2
    G --> C["③ Đường thẳng"]:::n3
    G --> D["④ Đường tròn – Conic"]:::n4

    A --> A1["Tập xác định; đồng biến, nghịch biến"]:::l1
    A --> A2["★ Đỉnh I(−b/2a; −Δ/4a), trục x = −b/2a"]:::l1
    A --> A3["Max – min; bài toán thực tiễn"]:::l1

    B --> B1["★ Dấu tam thức: “trong trái, ngoài cùng”"]:::l2
    B --> B2["f(x) > 0 ∀x ⇔ a > 0, Δ < 0"]:::l2
    B --> B3["★ PT chứa căn: điều kiện, bình phương, thử lại"]:::l2

    C --> C1["★ VTPT ↔ VTCP; PT tổng quát, tham số"]:::l3
    C --> C2["Vị trí tương đối; góc"]:::l3
    C --> C3["★ d(M, Δ) = |ax₀ + by₀ + c| / √(a² + b²)"]:::l3

    D --> D1["★ (x − a)² + (y − b)² = R²; tiếp tuyến"]:::l4
    D --> D2["★ Elip c² = a² − b²; hypebol c² = a² + b²"]:::l4
    D --> D3["Parabol y² = 2px: F(p/2; 0), x = −p/2"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_ontapgk2_t10.html>

---

### Toán 10 – Bài 23. Quy tắc đếm *(Tiết 83–85)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI 23<br/>Quy tắc đếm"]:::root
    G --> A["① Quy tắc cộng"]:::n1
    G --> B["② Sơ đồ hình cây"]:::n2
    G --> C["③ Quy tắc nhân"]:::n3
    G --> D["④ Kết hợp"]:::n4

    A --> A1["★ Hai phương án rời nhau: n₁ + n₂ cách"]:::l1
    A --> A2["Không đếm trùng (A ∩ B = ∅)"]:::l1
    A --> A3["Chọn chuyến đi, chọn món ăn"]:::l1

    B --> B1["Minh hoạ phân chia trường hợp"]:::l2
    B --> B2["Đếm thuận tiện, không bỏ sót"]:::l2
    B --> B3["Chọn vé tàu, chọn món"]:::l2

    C --> C1["★ Hai công đoạn liên tiếp: m₁ · m₂ cách"]:::l3
    C --> C2["Các công đoạn độc lập"]:::l3
    C --> C3["Gắn nhãn ghế, đi Hà Nội – Huế – Đà Nẵng"]:::l3

    D --> D1["★ Chia trường hợp (cộng), mỗi trường hợp chia công đoạn (nhân)"]:::l4
    D --> D2["Lập số, mật khẩu, thực đơn"]:::l4
    D --> D3["Ưu tiên vị trí có điều kiện trước"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai23_t10.html>

---

### Toán 10 – Bài 24. Hoán vị, chỉnh hợp và tổ hợp *(Tiết 86–89)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI 24<br/>Hoán vị, chỉnh hợp<br/>và tổ hợp"]:::root
    G --> A["① Hoán vị"]:::n1
    G --> B["② Chỉnh hợp"]:::n2
    G --> C["③ Tổ hợp"]:::n3
    G --> D["④ Ứng dụng – máy tính"]:::n4

    A --> A1["★ Sắp xếp thứ tự n phần tử"]:::l1
    A --> A2["★ Pₙ = n! ; 0! = 1"]:::l1
    A --> A3["Xếp hàng, lập số từ đủ các chữ số"]:::l1

    B --> B1["★ Chọn k và sắp thứ tự"]:::l2
    B --> B2["★ Aₙᵏ = n!/(n − k)!"]:::l2
    B --> B3["Nhất – nhì – ba, các chức vụ khác nhau"]:::l2

    C --> C1["★ Chọn k, không thứ tự"]:::l3
    C --> C2["★ Cₙᵏ = n!/((n − k)! k!) = Aₙᵏ/k!"]:::l3
    C --> C3["Chọn nhóm, đội hình, đề thi"]:::l3

    D --> D1["Kết hợp quy tắc cộng, nhân"]:::l4
    D --> D2["Máy tính cầm tay: x!, nPr, nCr"]:::l4
    D --> D3["Có thứ tự → chỉnh hợp; không → tổ hợp"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai24_t10.html>

---

### Toán 10 – Bài 25. Nhị thức Newton *(Tiết 90–91)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI 25<br/>Nhị thức Newton"]:::root
    G --> A["① Sơ đồ hình cây"]:::n1
    G --> B["② (a + b)⁴"]:::n2
    G --> C["③ (a + b)⁵"]:::n3
    G --> D["④ Ứng dụng"]:::n4

    A --> A1["Tích các nhị thức: chọn một hạng tử mỗi thừa số"]:::l1
    A --> A2["(a + b)ⁿ có 2ⁿ tích"]:::l1
    A --> A3["Đếm đơn thức đồng dạng bằng tổ hợp"]:::l1

    B --> B1["★ C₄⁰a⁴ + C₄¹a³b + C₄²a²b² + C₄³ab³ + C₄⁴b⁴"]:::l2
    B --> B2["★ Hệ số 1, 4, 6, 4, 1"]:::l2
    B --> B3["Các đơn thức có bậc 4"]:::l2

    C --> C1["★ Hệ số 1, 5, 10, 10, 5, 1"]:::l3
    C --> C2["Số mũ của a giảm, của b tăng"]:::l3
    C --> C3["Thay a, b bằng biểu thức (chú ý dấu)"]:::l3

    D --> D1["Hệ số của xᵏ trong khai triển"]:::l4
    D --> D2["Tính gần đúng (1 + r)ⁿ"]:::l4
    D --> D3["Dân số, lãi suất; di truyền Hardy – Weinberg"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai25_t10.html>

---

### Toán 10 – Bài tập cuối Chương VIII. Đại số tổ hợp *(Tiết 92)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>CHƯƠNG VIII<br/>Đại số tổ hợp"]:::root
    G --> A["① Quy tắc đếm"]:::n1
    G --> B["② Hoán vị – Chỉnh hợp"]:::n2
    G --> C["③ Tổ hợp"]:::n3
    G --> D["④ Nhị thức Newton"]:::n4

    A --> A1["★ Cộng: phương án rời nhau"]:::l1
    A --> A2["★ Nhân: công đoạn nối tiếp"]:::l1
    A --> A3["Sơ đồ hình cây"]:::l1

    B --> B1["★ Pₙ = n!"]:::l2
    B --> B2["★ Aₙᵏ = n!/(n − k)! (có thứ tự)"]:::l2
    B --> B3["Xếp hàng, chức vụ, thứ hạng"]:::l2

    C --> C1["★ Cₙᵏ = n!/((n − k)! k!) (không thứ tự)"]:::l3
    C --> C2["Chọn nhóm; đếm phần bù khi có 'ít nhất'"]:::l3
    C --> C3["Máy tính cầm tay: nPr, nCr"]:::l3

    D --> D1["★ (a + b)⁴: 1, 4, 6, 4, 1"]:::l4
    D --> D2["★ (a + b)⁵: 1, 5, 10, 10, 5, 1"]:::l4
    D --> D3["Hệ số của xᵏ; tính gần đúng"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_chuong8_t10.html>

---

### Toán 10 – Bài 26. Biến cố và định nghĩa cổ điển của xác suất *(Tiết 93–94)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI 26<br/>Biến cố và định nghĩa<br/>cổ điển của xác suất"]:::root
    G --> A["① Biến cố"]:::n1
    G --> B["② Biến cố đối"]:::n2
    G --> C["③ Định nghĩa cổ điển"]:::n3
    G --> D["④ Xác suất bé – ý nghĩa"]:::n4

    A --> A1["Phép thử ngẫu nhiên; không gian mẫu Ω"]:::l1
    A --> A2["★ Biến cố là tập con của Ω"]:::l1
    A --> A3["Biến cố chắc chắn Ω, không thể ∅"]:::l1

    B --> B1["★ Ē: 'E không xảy ra'"]:::l2
    B --> B2["★ Ē = Ω \ E (phần bù)"]:::l2
    B --> B3["Chẵn – lẻ; nguyên tố – không nguyên tố"]:::l2

    C --> C1["★ P(E) = n(E)/n(Ω) (đồng khả năng)"]:::l3
    C --> C2["0 ≤ P(E) ≤ 1; P(Ω) = 1; P(∅) = 0"]:::l3
    C --> C3["Liệt kê, lập bảng khi phép thử đơn giản"]:::l3

    D --> D1["★ Xác suất rất bé: coi như không xảy ra trong một phép thử"]:::l4
    D --> D2["n lần thử: số lần xảy ra ≈ n·P(A)"]:::l4
    D --> D3["Trò chơi bốc thăm, máy bay, sinh con trai – gái"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai26_t10.html>

---

### Toán 10 – Bài 27. Thực hành tính xác suất theo định nghĩa cổ điển *(Tiết 95–97)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI 27<br/>Thực hành tính xác suất<br/>theo định nghĩa cổ điển"]:::root
    G --> A["① Phương pháp tổ hợp"]:::n1
    G --> B["② Sơ đồ hình cây"]:::n2
    G --> C["③ Biến cố đối"]:::n3
    G --> D["④ Ứng dụng"]:::n4

    A --> A1["★ n(Ω), n(E) tính bằng quy tắc đếm, P, A, C"]:::l1
    A --> A2["Không cần liệt kê"]:::l1
    A --> A3["Chọn đội, chọn bi, bốc thăm"]:::l1

    B --> B1["★ Phép thử gồm nhiều phép thử nhỏ"]:::l2
    B --> B2["Mỗi nhánh từ gốc đến ngọn: một kết quả"]:::l2
    B --> B3["Vòng quay, gieo xu, sinh con"]:::l2

    C --> C1["★ P(Ē) = 1 − P(E)"]:::l3
    C --> C2["'Ít nhất' – tính qua biến cố đối"]:::l3
    C --> C3["Ví dụ 3, Luyện tập 4"]:::l3

    D --> D1["Trò chơi bốc thăm: P rất bé"]:::l4
    D --> D2["Lai đậu Hà Lan (Mendel)"]:::l4
    D --> D3["Dự báo, điều tra dân số"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai27_t10.html>

---

### Toán 10 – Bài tập cuối Chương IX. Tính xác suất theo định nghĩa cổ điển *(Tiết 98)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>CHƯƠNG IX<br/>Tính xác suất theo<br/>định nghĩa cổ điển"]:::root
    G --> A["① Biến cố"]:::n1
    G --> B["② Định nghĩa cổ điển"]:::n2
    G --> C["③ Cách đếm"]:::n3
    G --> D["④ Biến cố đối"]:::n4

    A --> A1["Phép thử, không gian mẫu Ω"]:::l1
    A --> A2["★ Biến cố là tập con của Ω"]:::l1
    A --> A3["★ Biến cố đối Ē = Ω \ E"]:::l1

    B --> B1["★ P(E) = n(E)/n(Ω) – đồng khả năng"]:::l2
    B --> B2["0 ≤ P(E) ≤ 1"]:::l2
    B --> B3["Nguyên lí xác suất bé"]:::l2

    C --> C1["★ Tổ hợp, quy tắc đếm"]:::l3
    C --> C2["★ Sơ đồ hình cây (phép thử nhiều bước)"]:::l3
    C --> C3["Liệt kê, lập bảng (phép thử đơn giản)"]:::l3

    D --> D1["★ P(Ē) = 1 − P(E)"]:::l4
    D --> D2["'Ít nhất một' → xét 'không có'"]:::l4
    D --> D3["Bài 9.22: có cả hai màu"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_chuong9_t10.html>

### Toán 10 – HĐTN. Một số nội dung cho hoạt động trải nghiệm hình học *(Tiết 103–104)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>HĐTN<br/>Trải nghiệm hình học"]:::root
    G --> A["① Kiểm tra kết quả hình học"]:::n1
    G --> B["② Đo đạc thực tế"]:::n2
    G --> C["③ Gấp giấy – conic"]:::n3
    G --> D["④ Phòng máy GeoGebra"]:::n4

    A --> A1["Đo cạnh, góc, bán kính"]:::l1
    A --> A2["★ a/sin A = 2R"]:::l1
    A --> A3["★ a² = b² + c² − 2bc·cos A"]:::l1
    A --> A4["★ a·hₐ = 2√(p(p−a)(p−b)(p−c))"]:::l1

    B --> B1["Cọc tiêu, thước dây, thước đo góc"]:::l2
    B --> B2["Khoảng cách khó đến: định lí sin"]:::l2
    B --> B3["Hai vị trí A, B: định lí côsin"]:::l2
    B --> B4["Ghi số đo trung thực"]:::l2

    C --> C1["Gấp giấy tìm trục đối xứng"]:::l3
    C --> C2["Chọn hệ trục, đo toạ độ điểm"]:::l3
    C --> C3["★ Elip: c² = a² − b²"]:::l3
    C --> C4["★ Parabol: y² = 2px"]:::l3

    D --> D1["Đường tròn (A; R), điểm B"]:::l4
    D --> D2["M: giao AC và trung trực BC"]:::l4
    D --> D3["B trong: elip"]:::l4
    D --> D4["B ngoài: nhánh hypebol"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_hinhhoc_t10.html>


---

### Toán 10 – Ôn tập kiểm tra giữa kì I *(Tiết 23)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>ÔN TẬP<BR/>GIỮA KÌ I"]:::root
    G --> A["① Mệnh đề"]:::n1
    G --> B["② Tập hợp"]:::n2
    G --> C["③ BPT, hệ BPT<br/>bậc nhất hai ẩn"]:::n3
    G --> D["④ Hệ thức lượng"]:::n4

    A --> A1["Mệnh đề, mệnh đề<br/>chứa biến"]:::l1
    A --> A2["★ Phủ định; ∀,<br/>∃"]:::l1
    A --> A3["★ Điều kiện cần, đủ;<br/>đảo, tương đương"]:::l1

    B --> B1["Liệt kê; số tập<br/>con 2ⁿ"]:::l2
    B --> B2["★ Giao, hợp, hiệu,<br/>phần bù"]:::l2
    B --> B3["★ Đầu mút khoảng,<br/>đoạn; Ven"]:::l2

    C --> C1["Biểu diễn miền<br/>nghiệm (bờ)"]:::l3
    C --> C2["★ Max – min<br/>F = ax +<br/>by tại đỉnh"]:::l3
    C --> C3["Bài toán trồng trọt,<br/>tiệm bánh"]:::l3

    D --> D1["★ GTLG góc 0°<br/>– 180°, góc bù"]:::l4
    D --> D2["★ Định lí côsin,<br/>sin"]:::l4
    D --> D3["Diện tích, R; đo<br/>khoảng cách"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_ontapgk1_t10.html>

---

### Toán 10 – Chuyên đề 1, Bài 2. Ứng dụng của hệ phương trình bậc nhất ba ẩn *(Tiết 6–9 (chuyên đề))*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>CĐ1<BR/>–<BR/>BÀI<BR/>2<BR/>ỨNG<BR/>DỤNG<BR/>CỦA<BR/>HỆ<BR/>PHƯƠNG<BR/>TRÌNH<BR/>BẬC<BR/>NHẤT<BR/>BA<BR/>ẨN"]:::root
    G --> A["① Ba bước giải"]:::n1
    G --> B["② Hoá học"]:::n2
    G --> C["③ Vật lí"]:::n3
    G --> D["④ Cung – cầu"]:::n4

    A --> A1["B1: chọn ẩn, đặt<br/>điều kiện, lập hệ"]:::l1
    A --> A2["B2: giải hệ (Gauss,<br/>máy tính)"]:::l1
    A --> A3["★ B3: kiểm tra<br/>điều kiện, kết luận"]:::l1
    A --> A4["Gà giống, rừng ngập<br/>mặn"]:::l1

    B --> B1["Bảo toàn số nguyên<br/>tử mỗi nguyên tố"]:::l2
    B --> B2["Vô số nghiệm: chọn<br/>nguyên dương nhỏ nhất"]:::l2
    B --> B3["★ 6CO₂ + 6H₂O<br/>→ C₆H₁₂O₆ + 6O₂"]:::l2
    B --> B4["Đốt octane, methane"]:::l2

    C --> C1["Tại nút: I₁ =<br/>I₂ + I₃"]:::l3
    C --> C2["Định luật Ohm: U<br/>= I·R"]:::l3
    C --> C3["Nhánh song song: cùng<br/>hiệu điện thế"]:::l3
    C --> C4["★ Lập hệ ẩn<br/>I₁, I₂, I₃"]:::l3

    D --> D1["Hàm cung QS, hàm<br/>cầu QD"]:::l4
    D --> D2["★ QSᵢ = QDᵢ<br/>(i = 1, 2,<br/>3)"]:::l4
    D --> D3["Giá hợp lí nhất<br/>cho người mua, người<br/>bán"]:::l4
    D --> D4["Mô hình Leontief"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_cd1bai2_t10.html>

---

### Toán 10 – Bài tập cuối chuyên đề 1. Hệ phương trình bậc nhất ba ẩn *(Tiết 10–11 (chuyên đề))*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>TẬP<BR/>CUỐI<BR/>CHUYÊN<BR/>ĐỀ<BR/>1<BR/>HỆ<BR/>PT<BR/>BẬC<BR/>NHẤT<BR/>BA<BR/>ẨN"]:::root
    G --> A["① Giải hệ ba<br/>ẩn"]:::n1
    G --> B["② Bài toán toán<br/>học"]:::n2
    G --> C["③ Liên môn"]:::n3
    G --> D["④ Thực tiễn"]:::n4

    A --> A1["Dạng tam giác: thế<br/>ngược"]:::l1
    A --> A2["★ Gauss: khử dần<br/>ẩn"]:::l1
    A --> A3["Duy nhất / vô<br/>nghiệm / vô số<br/>nghiệm"]:::l1
    A --> A4["Máy tính cầm tay<br/>kiểm tra"]:::l1

    B --> B1["Đồng nhất hệ số<br/>(1.16)"]:::l2
    B --> B2["★ Parabol qua 3<br/>điểm (1.17)"]:::l2
    B --> B3["Đường tròn qua 3<br/>điểm (1.18)"]:::l2
    B --> B4["Lập hệ từ điều<br/>kiện"]:::l2

    C --> C1["Cân bằng phản ứng<br/>(1.22)"]:::l3
    C --> C2["Pha dung dịch acid<br/>(1.23)"]:::l3
    C --> C3["Mạch điện: nút, Ohm<br/>(1.24)"]:::l3
    C --> C4["Cân bằng cung –<br/>cầu"]:::l3

    D --> D1["★ Lập hệ –<br/>giải – kiểm tra"]:::l4
    D --> D2["Xe chở gạo cứu<br/>trợ (1.19)"]:::l4
    D --> D3["Trộn cà phê, chia<br/>đất (1.20, 1.21)"]:::l4
    D --> D4["Bài toán dân gian<br/>(1.25, 1.26)"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_btcccd1_t10.html>

---

### Toán 10 – Chuyên đề 2, Bài 3. Phương pháp quy nạp toán học *(Tiết 13–16 (chuyên đề))*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>CĐ2 – BÀI 3<br/>Phương pháp<br/>quy nạp toán học"]:::root
    G --> A["① Hai bước"]:::n1
    G --> B["② Đẳng thức"]:::n2
    G --> C["③ Ứng dụng khác"]:::n3
    G --> D["④ Lưu ý"]:::n4

    A --> A1["★ B1: kiểm tra đúng với n = 1 (hoặc n = p)"]:::l1
    A --> A2["★ B2: giả thiết đúng với n = k, chứng minh đúng với n = k + 1"]:::l1
    A --> A3["Kết luận đúng với mọi n"]:::l1
    A --> A4["Hiệu ứng domino"]:::l1

    B --> B1["1 + 3 + … + (2n − 1) = n²"]:::l2
    B --> B2["1 + 2 + … + n = n(n + 1)/2"]:::l2
    B --> B3["Tích (1 − 1/k²)"]:::l2
    B --> B4["aⁿ − bⁿ = (a − b)(…)"]:::l2

    C --> C1["Chia hết: n(n + 1)(n + 2) ⋮ 3"]:::l3
    C --> C2["Bất đẳng thức: 2ⁿ > 2n + 1 (n ≥ 3)"]:::l3
    C --> C3["Hình học: tổng góc đa giác"]:::l3
    C --> C4["Lãi kép: Tₙ = A(1 + r)ⁿ"]:::l3

    D --> D1["Kiểm nghiệm nhiều giá trị chưa đủ"]:::l4
    D --> D2["p(n) = n² − n + 41 sai khi n = 41"]:::l4
    D --> D3["★ Thiếu một bước → lập luận sai"]:::l4
    D --> D4["Nghịch lí 'mọi con mèo cùng màu'"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_cd2bai3_t10.html>

### Toán 10 – Bài tập cuối chuyên đề 2 (phần phương pháp quy nạp toán học) *(Tiết 17 (chuyên đề))*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI TẬP CUỐI<br/>CHUYÊN ĐỀ 2<br/>(quy nạp)"]:::root
    G --> A["① Hai bước quy nạp"]:::n1
    G --> B["② Đẳng thức, tổng"]:::n2
    G --> C["③ Chia hết, bất đẳng thức"]:::n3
    G --> D["④ Nhị thức Newton (HK II)"]:::n4

    A --> A1["★ B1: kiểm tra n = p"]:::l1
    A --> A2["★ B2: giả thiết đúng với n = k ≥ p ⇒ đúng với n = k + 1"]:::l1
    A --> A3["Kết luận"]:::l1

    B --> B1["2.19: Σ(k + 1)2ᵏ = n·2ⁿ⁺¹"]:::l2
    B --> B2["2.20: dự đoán Sₙ = n/(2n + 1)"]:::l2
    B --> B3["Tách phần giống giả thiết quy nạp"]:::l2

    C --> C1["2.21: 10²ⁿ⁺¹ + 1 ⋮ 11"]:::l3
    C --> C2["★ 100(10²ᵏ⁺¹ + 1) − 99"]:::l3
    C --> C3["2.22: 5ⁿ ≥ 3ⁿ + 4ⁿ (n ≥ 2)"]:::l3

    D --> D1["2.23 – 2.28: chữa sau Bài 4"]:::l4
    D --> D2["Chuẩn bị: tam giác Pascal"]:::l4
    D --> D3["Kiểm tra chuyên đề 2 (T18)"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_btcccd2_t10.html>

## 📌 Sơ đồ tư duy từng bài – Toán 11

### Toán 11 – Bài 1. Góc lượng giác – Giá trị lượng giác *(Tiết 1–4)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>1<BR/>·<BR/>TOÁN<BR/>11<BR/>GÓC<BR/>LƯỢNG<BR/>GIÁC<BR/>&<BR/>GIÁ<BR/>TRỊ<BR/>LG"]:::root
    G --> A["① Góc lượng giác<br/>& đường tròn ĐV"]:::n1
    G --> B["② Giá trị lượng<br/>giác<br/>của góc α bất<br/>kỳ"]:::n2
    G --> C["③ Hệ thức cơ<br/>bản"]:::n3
    G --> D["④ Giá trị LG<br/>của các góc đặc<br/>biệt"]:::n4

    A --> A1["Chiều dương: ngược chiều<br/>kim đồng hồ"]:::l1
    A --> A2["Góc LG: α +<br/>k·360°, k ∈ ℤ"]:::l1
    A --> A3["Đường tròn đơn vị<br/>bán kính 1"]:::l1

    B --> B1["sinα = tung độ<br/>M(cosα; sinα)"]:::l2
    B --> B2["cosα = hoành độ<br/>M"]:::l2
    B --> B3["tanα = sinα/cosα (cosα<br/>≠ 0)"]:::l2
    B --> B4["Dấu theo góc phần<br/>tư"]:::l2

    C --> C1["sin²α + cos²α =<br/>1"]:::l3
    C --> C2["1 + tan²α =<br/>1/cos²α"]:::l3
    C --> C3["1 + cot²α =<br/>1/sin²α"]:::l3

    D --> D1["0°, 30°, 45°, 60°,<br/>90°, 180°, 270°, 360°"]:::l4
    D --> D2["Góc bù, phụ, đối,<br/>hơn 90°"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai1_t11.html>

---

### Toán 11 – Bài 2. Công thức lượng giác *(Tiết 5–7)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>2<BR/>·<BR/>TOÁN<BR/>11<BR/>CÔNG<BR/>THỨC<BR/>LƯỢNG<BR/>GIÁC"]:::root
    G --> A["① Công thức<br/>cộng"]:::n1
    G --> B["② Công thức<br/>nhân đôi"]:::n2
    G --> C["③ Công thức<br/>hạ bậc"]:::n3
    G --> D["④ Tích → Tổng<br/>Tổng → Tích"]:::n4

    A --> A1["sin(a±b) = sinacosb ±<br/>cosasinb"]:::l1
    A --> A2["cos(a±b) = cosacosb ∓<br/>sinasinb"]:::l1
    A --> A3["tan(a±b) =<br/>(tana±tanb)/(1∓tanatanb)"]:::l1

    B --> B1["sin2a = 2sinacosa"]:::l2
    B --> B2["cos2a = cos²a−sin²a =<br/>2cos²a−1 = 1−2sin²a"]:::l2
    B --> B3["tan2a = 2tana/(1−tan²a)"]:::l2

    C --> C1["cos²a = (1+cos2a)/2"]:::l3
    C --> C2["sin²a = (1−cos2a)/2"]:::l3

    D --> D1["2sinacosb =<br/>sin(a+b)+sin(a−b)"]:::l4
    D --> D2["sina+sinb =<br/>2sin((a+b)/2)cos((a−b)/2)"]:::l4
    D --> D3["cosa+cosb =<br/>2cos((a+b)/2)cos((a−b)/2)"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai2_t11.html>

---

### Toán 11 – Bài 3. Hàm số lượng giác *(Tiết 8–9)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>3<BR/>·<BR/>TOÁN<BR/>11<BR/>HÀM<BR/>SỐ<BR/>LƯỢNG<BR/>GIÁC"]:::root
    G --> A["① y = sinx"]:::n1
    G --> B["② y = cosx"]:::n2
    G --> C["③ y = tanx<br/>y = cotx"]:::n3
    G --> D["④ Tính chất<br/>& đồ thị"]:::n4

    A --> A1["TXĐ: ℝ; Giá trị:<br/>[−1;1]"]:::l1
    A --> A2["Chu kì: 2π (lẻ)"]:::l1
    A --> A3["Đồ thị: sóng sin"]:::l1

    B --> B1["TXĐ: ℝ; Giá trị:<br/>[−1;1]"]:::l2
    B --> B2["Chu kì: 2π (chẵn)"]:::l2
    B --> B3["Đồ thị: sóng cosin"]:::l2

    C --> C1["tanx: TXĐ ℝ \<br/>{π/2+kπ}; Chu kì π"]:::l3
    C --> C2["cotx: TXĐ ℝ \<br/>{kπ}; Chu kì π"]:::l3

    D --> D1["Tính chẵn/lẻ → đối<br/>xứng trục/tâm"]:::l4
    D --> D2["Biên độ, chu kì<br/>của y=Asin(Bx+C)+D"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai3_t11.html>

---

### Toán 11 – Bài 4. Phương trình lượng giác cơ bản *(Tiết 10)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>4<BR/>·<BR/>TOÁN<BR/>11<BR/>PTLG<BR/>CƠ<BR/>BẢN"]:::root
    G --> A["① sinx = a"]:::n1
    G --> B["② cosx = a"]:::n2
    G --> C["③ tanx = a<br/>cotx = a"]:::n3
    G --> D["④ PT đưa về<br/>dạng cơ bản"]:::n4

    A --> A1["|a| ≤ 1: x<br/>= arcsin(a)+2kπ<br/>hoặc x = π−arcsin(a)+2kπ"]:::l1
    A --> A2["|a| > 1: vô<br/>nghiệm"]:::l1

    B --> B1["|a| ≤ 1: x<br/>= ±arccos(a)+2kπ"]:::l2
    B --> B2["arccos(a) và −arccos(a)"]:::l2

    C --> C1["tanx=a: x = arctan(a)+kπ"]:::l3
    C --> C2["cotx=a: x = arccot(a)+kπ"]:::l3

    D --> D1["Đặt t = u(x)<br/>→ PTLG cơ bản"]:::l4
    D --> D2["Điều kiện xác định"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai4_t11.html>

---

### Toán 11 – Bài 5. Dãy số *(Tiết 11–12)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>5<BR/>·<BR/>TOÁN<BR/>11<BR/>DÃY<BR/>SỐ"]:::root
    G --> A["① Khái niệm<br/>dãy số"]:::n1
    G --> B["② Dãy tăng<br/>Dãy giảm"]:::n2
    G --> C["③ Dãy bị chặn<br/>& dãy hội tụ"]:::n3
    G --> D["④ Công thức<br/>truy hồi"]:::n4

    A --> A1["Dãy số: hàm u:<br/>ℕ* → ℝ"]:::l1
    A --> A2["Số hạng uₙ; dãy<br/>(uₙ)"]:::l1
    A --> A3["Cho bởi: công thức,<br/>tính chất, quy luật"]:::l1

    B --> B1["Tăng: uₙ₊₁ > uₙ<br/>với mọi n"]:::l2
    B --> B2["Giảm: uₙ₊₁ < uₙ<br/>với mọi n"]:::l2
    B --> B3["Kiểm tra: xét uₙ₊₁<br/>− uₙ"]:::l2

    C --> C1["Bị chặn trên: uₙ<br/>≤ M ∀n"]:::l3
    C --> C2["Bị chặn dưới: uₙ<br/>≥ m ∀n"]:::l3

    D --> D1["uₙ₊₁ = f(uₙ) kèm<br/>u₁"]:::l4
    D --> D2["Tính u₁, u₂, u₃<br/>từ công thức"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai5_t11.html>

---

### Toán 11 – Bài 6. Cấp số cộng *(Tiết 13–14)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>6<BR/>·<BR/>TOÁN<BR/>11<BR/>CẤP<BR/>SỐ<BR/>CỘNG"]:::root
    G --> A["① Định nghĩa<br/>CSC"]:::n1
    G --> B["② Số hạng<br/>thứ n"]:::n2
    G --> C["③ Tổng n<br/>số hạng đầu"]:::n3
    G --> D["④ Ứng dụng<br/>thực tiễn"]:::n4

    A --> A1["uₙ₊₁ − uₙ =<br/>d (hằng số)"]:::l1
    A --> A2["Công sai d: dương/âm/zero"]:::l1
    A --> A3["u₁, u₂, u₃... →<br/>d = u₂−u₁"]:::l1

    B --> B1["uₙ = u₁ +<br/>(n−1)d"]:::l2
    B --> B2["uₙ = uₘ +<br/>(n−m)d"]:::l2
    B --> B3["Trung bình cộng: uₙ<br/>= (uₙ₋₁+uₙ₊₁)/2"]:::l2

    C --> C1["Sₙ = n(u₁+uₙ)/2"]:::l3
    C --> C2["Sₙ = nu₁ +<br/>n(n−1)d/2"]:::l3

    D --> D1["Tổng dãy số tự<br/>nhiên 1+2+...+n"]:::l4
    D --> D2["Bài toán ghế khán<br/>đài, ống cống..."]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai6_t11.html>

---

### Toán 11 – Bài 7. Cấp số nhân *(Tiết 15–16)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>7<BR/>·<BR/>TOÁN<BR/>11<BR/>CẤP<BR/>SỐ<BR/>NHÂN"]:::root
    G --> A["① Định nghĩa<br/>CSN"]:::n1
    G --> B["② Số hạng<br/>thứ n"]:::n2
    G --> C["③ Tổng n<br/>số hạng đầu"]:::n3
    G --> D["④ Ứng dụng<br/>thực tiễn"]:::n4

    A --> A1["uₙ₊₁/uₙ = q (hằng<br/>số, q≠0)"]:::l1
    A --> A2["Công bội q"]:::l1
    A --> A3["u₁, u₂, u₃... →<br/>q = u₂/u₁"]:::l1

    B --> B1["uₙ = u₁ ·<br/>q^(n−1)"]:::l2
    B --> B2["Trung bình nhân: uₙ²<br/>= uₙ₋₁·uₙ₊₁"]:::l2

    C --> C1["q≠1: Sₙ = u₁(1−qⁿ)/(1−q)"]:::l3
    C --> C2["q=1: Sₙ = n·u₁"]:::l3
    C --> C3["|q|<1: S∞ = u₁/(1−q)"]:::l3

    D --> D1["Lãi kép: Aₙ =<br/>A₀(1+r)ⁿ"]:::l4
    D --> D2["Tăng trưởng dân số,<br/>vi khuẩn"]:::l4
    D --> D3["Bài toán trả góp,<br/>tích lũy"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai7_t11.html>

---

### Toán 11 – Bài tập cuối Chương II. Dãy số. Cấp số cộng và cấp số nhân *(Tiết 17)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>CHƯƠNG<BR/>II<BR/>DÃY<BR/>SỐ.<BR/>CẤP<BR/>SỐ<BR/>CỘNG<BR/>VÀ<BR/>CẤP<BR/>SỐ<BR/>NHÂN"]:::root
    G --> A["① Dãy số"]:::n1
    G --> B["② Cấp số cộng"]:::n2
    G --> C["③ Cấp số nhân"]:::n3
    G --> D["④ Thực tiễn"]:::n4

    A --> A1["Cách cho: công thức,<br/>truy hồi"]:::l1
    A --> A2["Tăng, giảm: xét u(n+1)<br/>– u(n)"]:::l1
    A --> A3["Bị chặn trên, dưới"]:::l1
    A --> A4["★ Dãy bị chặn<br/>chưa chắc tăng/giảm"]:::l1

    B --> B1["u(n+1) = u(n) +<br/>d"]:::l2
    B --> B2["★ un = u1<br/>+ (n – 1)d"]:::l2
    B --> B3["★ Sn = n(u1<br/>+ un) : 2"]:::l2
    B --> B4["uk = (u(k–1) +<br/>u(k+1)) : 2"]:::l2

    C --> C1["u(n+1) = u(n)·q"]:::l3
    C --> C2["★ un = u1·q^(n–1)"]:::l3
    C --> C3["★ Sn = u1(1<br/>– q^n) : (1<br/>– q)"]:::l3
    C --> C4["uk² = u(k–1)·u(k+1)"]:::l3

    D --> D1["Tiếng chuông đồng hồ"]:::l4
    D --> D2["Phân chia tế bào"]:::l4
    D --> D3["Bậc cầu thang"]:::l4
    D --> D4["Sản lượng cà phê"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_chuong2_t11.html>

---

### Toán 11 – Bài tập cuối Chương III. Các số đặc trưng đo xu thế trung tâm *(Tiết 21)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>CHƯƠNG<BR/>III<BR/>CÁC<BR/>SỐ<BR/>ĐẶC<BR/>TRƯNG<BR/>ĐO<BR/>XU<BR/>THẾ<BR/>TRUNG<BR/>TÂM"]:::root
    G --> A["① Mẫu số liệu<br/>ghép nhóm"]:::n1
    G --> B["② Số trung bình"]:::n2
    G --> C["③ Trung vị, tứ<br/>phân vị"]:::n3
    G --> D["④ Mốt"]:::n4

    A --> A1["Nhóm [a; b), tần<br/>số"]:::l1
    A --> A2["Giá trị đại diện<br/>(a + b) :<br/>2"]:::l1
    A --> A3["Ghép nhóm: không quá<br/>nhiều, quá ít nhóm"]:::l1
    A --> A4["Hiệu chỉnh nhóm rời<br/>rạc k1 – k2"]:::l1

    B --> B1["★ x̄ = Σmi<br/>xi : n"]:::l2
    B --> B2["Xấp xỉ trung bình<br/>mẫu gốc"]:::l2
    B --> B3["Đại diện cho mức<br/>trung bình"]:::l2
    B --> B4["Bị ảnh hưởng giá<br/>trị bất thường"]:::l2

    C --> C1["Nhóm chứa Qr: tần<br/>số tích luỹ"]:::l3
    C --> C2["★ Qr = ap<br/>+ (rn/4 – cộng<br/>dồn trước) : mp<br/>· h"]:::l3
    C --> C3["Q2 là trung vị"]:::l3
    C --> C4["Ngưỡng 25%, 50%, 75%"]:::l3

    D --> D1["Nhóm có tần số<br/>lớn nhất"]:::l4
    D --> D2["★ Mo = aj<br/>+ (mj – mj–1)<br/>: [(mj – mj–1)<br/>+ (mj – mj+1)]<br/>· h"]:::l4
    D --> D3["Nhóm cùng độ dài"]:::l4
    D --> D4["Giá trị xuất hiện<br/>nhiều nhất"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_chuong3_t11.html>

---

### Toán 11 – Ôn tập giữa kì I *(Tiết 22–23)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>ÔN TẬP<BR/>GIỮA KÌ I"]:::root
    G --> A["① Chương I –<br/>Lượng giác"]:::n1
    G --> B["② Chương II –<br/>Dãy số"]:::n2
    G --> C["③ Chương III –<br/>Thống kê"]:::n3
    G --> D["④ Đề giữa kì<br/>90 phút"]:::n4

    A --> A1["Góc lượng giác, radian"]:::l1
    A --> A2["★ Giá trị LG,<br/>công thức LG"]:::l1
    A --> A3["Hàm số LG: TXĐ,<br/>chu kì"]:::l1
    A --> A4["★ PTLG cơ bản"]:::l1

    B --> B1["Dãy số tăng, giảm,<br/>bị chặn"]:::l2
    B --> B2["★ CSC: un, Sn"]:::l2
    B --> B3["★ CSN: un, Sn"]:::l2
    B --> B4["Bài toán thực tiễn"]:::l2

    C --> C1["Mẫu ghép nhóm, giá<br/>trị đại diện"]:::l3
    C --> C2["★ Số trung bình"]:::l3
    C --> C3["Trung vị, tứ phân<br/>vị"]:::l3
    C --> C4["★ Mốt"]:::l3

    D --> D1["Phần I: 12 câu<br/>(3 điểm)"]:::l4
    D --> D2["Phần II: 4 câu<br/>đúng – sai (4<br/>điểm)"]:::l4
    D --> D3["Phần III: 6 câu<br/>trả lời ngắn (3<br/>điểm)"]:::l4
    D --> D4["Phạm vi Bài 1<br/>– Bài 9"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_ontapgk1_t11.html>

---

### Toán 11 – Bài 10. Đường thẳng và mặt phẳng trong không gian *(Tiết 26–28)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>10<BR/>ĐƯỜNG<BR/>THẲNG<BR/>VÀ<BR/>MẶT<BR/>PHẲNG<BR/>TRONG<BR/>KHÔNG<BR/>GIAN"]:::root
    G --> A["① Khái niệm mở<br/>đầu"]:::n1
    G --> B["② Tính chất thừa<br/>nhận"]:::n2
    G --> C["③ Xác định mặt<br/>phẳng"]:::n3
    G --> D["④ Hình chóp, tứ<br/>diện"]:::n4

    A --> A1["Mặt phẳng: không bề<br/>dày, không giới hạn"]:::l1
    A --> A2["A ∈ (P), B<br/>∉ (P)"]:::l1
    A --> A3["Hình biểu diễn: nét<br/>khuất đứt đoạn"]:::l1
    A --> A4["Điểm đồng phẳng"]:::l1

    B --> B1["Một đường thẳng qua<br/>2 điểm"]:::l2
    B --> B2["★ Một mặt phẳng<br/>qua 3 điểm không<br/>thẳng hàng"]:::l2
    B --> B3["2 điểm thuộc (P)<br/>⇒ đường thẳng ⊂<br/>(P)"]:::l2
    B --> B4["★ Giao tuyến: qua<br/>điểm chung"]:::l2

    C --> C1["3 điểm không thẳng<br/>hàng"]:::l3
    C --> C2["Điểm và đường thẳng<br/>không qua nó"]:::l3
    C --> C3["Hai đường thẳng cắt<br/>nhau"]:::l3
    C --> C4["★ Tìm giao tuyến:<br/>2 điểm chung"]:::l3

    D --> D1["Đỉnh, mặt đáy, mặt<br/>bên"]:::l4
    D --> D2["Cạnh bên, cạnh đáy"]:::l4
    D --> D3["Tứ diện: 4 mặt,<br/>6 cạnh"]:::l4
    D --> D4["★ Giao điểm d<br/>và (P): qua đường<br/>trong (P)"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai10_t11.html>

---

### Toán 11 – Bài 11. Hai đường thẳng song song *(Tiết 29–31)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>11<BR/>HAI<BR/>ĐƯỜNG<BR/>THẲNG<BR/>SONG<BR/>SONG"]:::root
    G --> A["① Vị trí tương<br/>đối"]:::n1
    G --> B["② Tính chất"]:::n2
    G --> C["③ Ba đường giao<br/>tuyến"]:::n3
    G --> D["④ Thực tiễn"]:::n4

    A --> A1["Đồng phẳng: cắt nhau,<br/>song song, trùng"]:::l1
    A --> A2["★ Chéo nhau: không<br/>đồng phẳng"]:::l1
    A --> A3["Không có điểm chung:<br/>song song hoặc chéo"]:::l1
    A --> A4["Có đúng 1 mặt<br/>phẳng chứa 2 đường<br/>song song"]:::l1

    B --> B1["★ Qua 1 điểm<br/>có đúng 1 đường<br/>song song"]:::l2
    B --> B2["★ Cùng song song<br/>đường thứ ba ⇒<br/>song song"]:::l2
    B --> B3["Đường trung bình, hình<br/>bình hành"]:::l2
    B --> B4["Trên mỗi mặt phẳng<br/>dùng hình học phẳng"]:::l2

    C --> C1["★ Đồng quy hoặc<br/>đôi một song song"]:::l3
    C --> C2["Hệ quả: giao tuyến<br/>song song 2 đường<br/>song song"]:::l3
    C --> C3["Tìm giao tuyến qua<br/>S song song AB"]:::l3
    C --> C4["Chứng minh song song"]:::l3

    D --> D1["Cầu vượt, đường trên<br/>cao"]:::l4
    D --> D2["Khung cửi, tia laser"]:::l4
    D --> D3["Cánh cửa sổ"]:::l4
    D --> D4["Mặt hyperbol"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai11_t11.html>

---

### Toán 11 – Bài 12. Đường thẳng và mặt phẳng song song *(Tiết 32–33)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>12<BR/>ĐƯỜNG<BR/>THẲNG<BR/>VÀ<BR/>MẶT<BR/>PHẲNG<BR/>SONG<BR/>SONG"]:::root
    G --> A["① Vị trí tương<br/>đối"]:::n1
    G --> B["② Điều kiện"]:::n2
    G --> C["③ Tính chất"]:::n3
    G --> D["④ Thực tiễn"]:::n4

    A --> A1["★ d // (α):<br/>không có điểm chung"]:::l1
    A --> A2["d ∩ (α) =<br/>{M}"]:::l1
    A --> A3["d ⊂ (α): nhiều<br/>hơn 1 điểm chung"]:::l1
    A --> A4["Hình ảnh: cầu, khung<br/>thành"]:::l1

    B --> B1["★ a ⊄ (P),<br/>a // b ⊂<br/>(P) ⇒ a //<br/>(P)"]:::l2
    B --> B2["Đường trung bình"]:::l2
    B --> B3["a, b chéo: có<br/>duy nhất (P) ⊃<br/>a, (P) // b"]:::l2
    B --> B4["Bỏ điều kiện a<br/>⊄ (P) thì sai"]:::l2

    C --> C1["★ a // (P),<br/>(Q) ⊃ a cắt<br/>(P) theo b ⇒<br/>b // a"]:::l3
    C --> C2["Tìm giao tuyến song<br/>song"]:::l3
    C --> C3["Thiết diện hình bình<br/>hành"]:::l3
    C --> C4["Giao tuyến các mặt<br/>tứ diện"]:::l3

    D --> D1["Dây nhợ khi xây<br/>tường"]:::l4
    D --> D2["Mép cửa ra vào"]:::l4
    D --> D3["Xà ngang khung thành"]:::l4
    D --> D4["Mái che, giàn tiêu"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai12_t11.html>

---

### Toán 11 – Bài 13. Hai mặt phẳng song song *(Tiết 34, 37)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>13<BR/>HAI<BR/>MẶT<BR/>PHẲNG<BR/>SONG<BR/>SONG"]:::root
    G --> A["① Định nghĩa"]:::n1
    G --> B["② Điều kiện, tính<br/>chất"]:::n2
    G --> C["③ Định lí Thalès"]:::n3
    G --> D["④ Lăng trụ, hình<br/>hộp"]:::n4

    A --> A1["★ (α) // (β):<br/>không có điểm chung"]:::l1
    A --> A2["d ⊂ (α) //<br/>(β) ⇒ d //<br/>(β)"]:::l1
    A --> A3["Mặt bậc thang, ruộng<br/>bậc thang"]:::l1
    A --> A4["Tháp Pisa: sàn không<br/>song song mặt đất"]:::l1

    B --> B1["★ (α) chứa 2<br/>đường cắt nhau //<br/>(β)"]:::l2
    B --> B2["Qua 1 điểm có<br/>duy nhất 1 mặt<br/>phẳng song song"]:::l2
    B --> B3["★ (R) cắt (P)<br/>// (Q) ⇒ hai<br/>giao tuyến song song"]:::l2
    B --> B4["Cùng song song mặt<br/>thứ ba ⇒ song<br/>song"]:::l2

    C --> C1["★ Ba mặt phẳng<br/>song song chắn đoạn<br/>tỉ lệ"]:::l3
    C --> C2["AB : A'B' =<br/>BC : B'C' =<br/>AC : A'C'"]:::l3
    C --> C3["Chia đoạn theo tỉ<br/>lệ"]:::l3
    C --> C4["Đo mực nước"]:::l3

    D --> D1["Mặt bên là hình<br/>bình hành"]:::l4
    D --> D2["Cạnh bên song song,<br/>bằng nhau"]:::l4
    D --> D3["★ Hình hộp: 4<br/>đường chéo đồng quy"]:::l4
    D --> D4["Mặt đối diện song<br/>song"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai13_t11.html>

---

### Toán 11 – STEM: Thiết kế mô hình mái che sân trường *(Tiết 35–36)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>STEM<BR/>MÔ<BR/>HÌNH<BR/>MÁI<BR/>CHE<BR/>SÂN<BR/>TRƯỜNG"]:::root
    G --> A["① Xác định vấn<br/>đề"]:::n1
    G --> B["② Kiến thức nền"]:::n2
    G --> C["③ Thiết kế –<br/>Chế tạo"]:::n3
    G --> D["④ Chia sẻ –<br/>Điều chỉnh"]:::n4

    A --> A1["Che nắng mưa cho<br/>sân"]:::l1
    A --> A2["Tiêu chí: vững, đúng<br/>tỉ lệ, đúng quan<br/>hệ song song"]:::l1
    A --> A3["Vật liệu: que tre,<br/>bìa"]:::l1
    A --> A4["Phiếu học tập số<br/>1"]:::l1

    B --> B1["★ Cột song song,<br/>xà song song"]:::l2
    B --> B2["★ Nóc mái //<br/>mép mái // mặt<br/>sân"]:::l2
    B --> B3["Đầu hồi song song<br/>(Bài 13)"]:::l2
    B --> B4["Tính kèo: Pythagore; tỉ<br/>lệ 1 : 50"]:::l2

    C --> C1["Bản vẽ hình biểu<br/>diễn, kích thước"]:::l3
    C --> C2["Kèo mô hình ≈<br/>6,7 cm"]:::l3
    C --> C3["Lắp khung, lợp mái<br/>bìa"]:::l3
    C --> C4["Kiểm tra bằng thước,<br/>êke"]:::l3

    D --> D1["Trưng bày, thuyết trình"]:::l4
    D --> D2["Đánh giá đồng đẳng"]:::l4
    D --> D3["Tính diện tích tôn,<br/>dự toán"]:::l4
    D --> D4["Trắc nghiệm củng cố<br/>online"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_stem_maiche_t11.html>

---

### Toán 11 – Bài 14. Phép chiếu song song *(Tiết 38–39)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>14<BR/>PHÉP<BR/>CHIẾU<BR/>SONG<BR/>SONG"]:::root
    G --> A["① Định nghĩa"]:::n1
    G --> B["② Tính chất"]:::n2
    G --> C["③ Hình biểu diễn"]:::n3
    G --> D["④ Thực tiễn"]:::n4

    A --> A1["Mặt phẳng chiếu (α),<br/>phương chiếu Δ"]:::l1
    A --> A2["★ M' = (α)<br/>∩ đường qua M<br/>song song Δ"]:::l1
    A --> A3["Hình chiếu của hình<br/>H"]:::l1
    A --> A4["Đường cùng phương Δ:<br/>chiếu thành điểm"]:::l1

    B --> B1["★ Giữ thẳng hàng<br/>và thứ tự"]:::l2
    B --> B2["★ Song song →<br/>song song (hoặc trùng)"]:::l2
    B --> B3["★ Giữ tỉ số<br/>đoạn cùng giá /<br/>giá song song"]:::l2
    B --> B4["Trung điểm → trung<br/>điểm"]:::l2

    C --> C1["Tam giác → tam<br/>giác"]:::l3
    C --> C2["Hình vuông, chữ nhật,<br/>thoi → hình bình<br/>hành"]:::l3
    C --> C3["Hình thang → hình<br/>thang (giữ tỉ số<br/>đáy)"]:::l3
    C --> C4["★ Hình tròn →<br/>elip"]:::l3

    D --> D1["Bóng nắng, bóng thang"]:::l4
    D --> D2["Công nghệ goal-line"]:::l4
    D --> D3["Chữ nổi 3D"]:::l4
    D --> D4["Phép chiếu xuyên tâm,<br/>luật xa gần"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai14_t11.html>

---

### Toán 11 – Bài tập cuối Chương IV. Quan hệ song song trong không gian *(Tiết 40)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>CHƯƠNG<BR/>IV<BR/>QUAN<BR/>HỆ<BR/>SONG<BR/>SONG<BR/>TRONG<BR/>KHÔNG<BR/>GIAN"]:::root
    G --> A["① Đường thẳng –<br/>mặt phẳng"]:::n1
    G --> B["② Hai đường thẳng<br/>song song"]:::n2
    G --> C["③ Đường thẳng //<br/>mặt phẳng; 2 mặt<br/>phẳng //"]:::n3
    G --> D["④ Phép chiếu song<br/>song"]:::n4

    A --> A1["Tính chất thừa nhận"]:::l1
    A --> A2["★ Giao tuyến: 2<br/>điểm chung"]:::l1
    A --> A3["★ Giao điểm: qua<br/>mặt phẳng phụ"]:::l1
    A --> A4["Hình chóp, tứ diện"]:::l1

    B --> B1["Cắt, song song, chéo"]:::l2
    B --> B2["Bắc cầu"]:::l2
    B --> B3["★ Ba đường giao<br/>tuyến"]:::l2
    B --> B4["Giao tuyến song song"]:::l2

    C --> C1["★ a // b<br/>⊂ (P), a ⊄<br/>(P)"]:::l3
    C --> C2["★ 2 đường cắt<br/>nhau // (β)"]:::l3
    C --> C3["Thalès trong không gian"]:::l3
    C --> C4["Lăng trụ, hình hộp"]:::l3

    D --> D1["Giữ thẳng hàng, song<br/>song"]:::l4
    D --> D2["Giữ tỉ số"]:::l4
    D --> D3["Hình biểu diễn"]:::l4
    D --> D4["Bóng nắng"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_chuong4_t11.html>

---

### Toán 11 – Bài 15. Giới hạn của dãy số *(Tiết 41–42)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>15<BR/>GIỚI<BR/>HẠN<BR/>CỦA<BR/>DÃY<BR/>SỐ"]:::root
    G --> A["① Giới hạn hữu<br/>hạn"]:::n1
    G --> B["② Quy tắc tính"]:::n2
    G --> C["③ Cấp số nhân<br/>lùi vô hạn"]:::n3
    G --> D["④ Giới hạn vô<br/>cực"]:::n4

    A --> A1["★ lim un =<br/>0: |un| nhỏ tuỳ<br/>ý"]:::l1
    A --> A2["lim 1/n^k = 0;<br/>lim q^n = 0<br/>(|q| < 1)"]:::l1
    A --> A3["lim un = a<br/>⇔ lim (un −<br/>a) = 0"]:::l1
    A --> A4["lim c = c"]:::l1

    B --> B1["Tổng, hiệu, tích, thương"]:::l2
    B --> B2["lim √un = √a"]:::l2
    B --> B3["★ Chia tử, mẫu<br/>cho n bậc cao<br/>nhất"]:::l2
    B --> B4["Nhân liên hợp"]:::l2

    C --> C1["|q| < 1"]:::l3
    C --> C2["★ S = u1<br/>: (1 − q)"]:::l3
    C --> C3["Số thập phân tuần<br/>hoàn"]:::l3
    C --> C4["Nghịch lí Zeno"]:::l3

    D --> D1["lim n^k = +∞;<br/>lim q^n = +∞<br/>(q > 1)"]:::l4
    D --> D2["a : (±∞) →<br/>0"]:::l4
    D --> D3["a > 0 chia<br/>0⁺ → +∞"]:::l4
    D --> D4["+∞ · a (a<br/>> 0) → +∞"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai15_t11.html>

---

### Toán 11 – Bài 16. Giới hạn của hàm số *(Tiết 43–44)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>16<BR/>GIỚI<BR/>HẠN<BR/>CỦA<BR/>HÀM<BR/>SỐ"]:::root
    G --> A["① Tại một điểm"]:::n1
    G --> B["② Tại vô cực"]:::n2
    G --> C["③ Giới hạn vô<br/>cực"]:::n3
    G --> D["④ Thực tiễn"]:::n4

    A --> A1["★ xn → x0<br/>⇒ f(xn) → L"]:::l1
    A --> A2["Quy tắc tổng, hiệu,<br/>tích, thương"]:::l1
    A --> A3["Dạng 0/0: rút gọn,<br/>liên hợp"]:::l1
    A --> A4["Một bên: x →<br/>x0⁺, x → x0⁻"]:::l1

    B --> B1["x → ±∞"]:::l2
    B --> B2["lim c = c;<br/>lim 1/x^k = 0"]:::l2
    B --> B3["★ Chia bậc cao<br/>nhất của x"]:::l2
    B --> B4["a√b khi a <<br/>0"]:::l2

    C --> C1["★ L/0 xét dấu<br/>mẫu"]:::l3
    C --> C2["Tích với ±∞: xét<br/>dấu L"]:::l3
    C --> C3["x^k → ±∞ theo<br/>k chẵn/lẻ"]:::l3
    C --> C4["lim = L ⇔<br/>hai giới hạn một<br/>bên bằng L"]:::l3

    D --> D1["Khối lượng tương đối<br/>Einstein"]:::l4
    D --> D2["Hàm Heaviside"]:::l4
    D --> D3["Đường cao tam giác<br/>vuông"]:::l4
    D --> D4["Chi phí trung bình"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai16_t11.html>

---

### Toán 11 – Bài 17. Hàm số liên tục *(Tiết 45–46)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>17<BR/>HÀM<BR/>SỐ<BR/>LIÊN<BR/>TỤC"]:::root
    G --> A["① Liên tục tại<br/>một điểm"]:::n1
    G --> B["② Trên khoảng, đoạn"]:::n2
    G --> C["③ Tính chất"]:::n3
    G --> D["④ Thực tiễn"]:::n4

    A --> A1["★ lim f(x) =<br/>f(x0)"]:::l1
    A --> A2["⇔ hai giới hạn<br/>một bên = f(x0)"]:::l1
    A --> A3["Không liên tục: gián<br/>đoạn"]:::l1
    A --> A4["Hàm dấu gián đoạn<br/>tại 0"]:::l1

    B --> B1["Liên tục tại mọi<br/>điểm của khoảng"]:::l2
    B --> B2["Đoạn: thêm liên tục<br/>phải tại a, trái<br/>tại b"]:::l2
    B --> B3["Đồ thị là đường<br/>liền"]:::l2
    B --> B4["★ Đa thức, sin,<br/>cos liên tục trên<br/>R"]:::l2

    C --> C1["Tổng, hiệu, tích liên<br/>tục"]:::l3
    C --> C2["Thương liên tục nếu<br/>g(x0) ≠ 0"]:::l3
    C --> C3["★ f liên tục<br/>[a; b], f(a)f(b) <<br/>0 ⇒ có c:<br/>f(c) = 0"]:::l3
    C --> C4["Chứng minh phương trình<br/>có nghiệm"]:::l3

    D --> D1["Vận tốc xe 60<br/>km/h"]:::l4
    D --> D2["Cước taxi"]:::l4
    D --> D3["Giá thu mua theo<br/>bậc"]:::l4
    D --> D4["Tìm m để liên<br/>tục"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai17_t11.html>

---

### Toán 11 – Bài tập cuối Chương V. Giới hạn. Hàm số liên tục *(Tiết 47)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>CHƯƠNG<BR/>V<BR/>GIỚI<BR/>HẠN.<BR/>HÀM<BR/>SỐ<BR/>LIÊN<BR/>TỤC"]:::root
    G --> A["① Giới hạn của<br/>dãy số"]:::n1
    G --> B["② Giới hạn của<br/>hàm số"]:::n2
    G --> C["③ Hàm số liên<br/>tục"]:::n3
    G --> D["④ Ứng dụng"]:::n4

    A --> A1["★ lim 1/nᵏ =<br/>0; lim qⁿ =<br/>0 (|q| < 1)"]:::l1
    A --> A2["Phép toán giới hạn"]:::l1
    A --> A3["★ Cấp số nhân<br/>lùi vô hạn: S<br/>= u₁/(1 − q)"]:::l1
    A --> A4["Giới hạn vô cực"]:::l1

    B --> B1["Giới hạn hữu hạn<br/>tại x₀"]:::l2
    B --> B2["★ Giới hạn một<br/>bên"]:::l2
    B --> B3["Giới hạn tại vô<br/>cực"]:::l2
    B --> B4["Khử dạng 0/0, ∞/∞"]:::l2

    C --> C1["★ lim f(x) =<br/>f(x₀)"]:::l3
    C --> C2["Liên tục trên khoảng,<br/>đoạn"]:::l3
    C --> C3["Hàm sơ cấp liên<br/>tục trên TXĐ"]:::l3
    C --> C4["Hàm cho nhiều công<br/>thức"]:::l3

    D --> D1["Số thập phân tuần<br/>hoàn"]:::l4
    D --> D2["Lực hấp dẫn F(r)"]:::l4
    D --> D3["★ f(a)f(b) < 0<br/>⇒ có nghiệm"]:::l4
    D --> D4["Nồng độ, chi phí<br/>trung bình"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_chuong5_t11.html>

---

### Toán 11 – Ôn tập kiểm tra cuối kì I *(Tiết 48–49)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>ÔN TẬP<br/>CUỐI KÌ I"]:::root
    G --> A["① Chương I, II – Lượng giác, dãy số"]:::n1
    G --> B["② Chương III – Thống kê"]:::n2
    G --> C["③ Chương IV – Song song"]:::n3
    G --> D["④ Chương V – Giới hạn"]:::n4

    A --> A1["Giá trị, công thức LG"]:::l1
    A --> A2["★ PTLG cơ bản"]:::l1
    A --> A3["★ CSC, CSN: un, Sn"]:::l1
    A --> A4["Dãy tăng, giảm"]:::l1

    B --> B1["Mẫu ghép nhóm"]:::l2
    B --> B2["Số trung bình, trung vị"]:::l2
    B --> B3["Mốt, tứ phân vị"]:::l2

    C --> C1["Giao tuyến, giao điểm"]:::l3
    C --> C2["★ Đường thẳng song song"]:::l3
    C --> C3["★ Đường thẳng ∥ mặt phẳng"]:::l3
    C --> C4["Hai mặt phẳng song song"]:::l3

    D --> D1["★ Giới hạn dãy số"]:::l4
    D --> D2["Tổng CSN lùi vô hạn"]:::l4
    D --> D3["★ Giới hạn hàm số"]:::l4
    D --> D4["Hàm số liên tục"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_ontapck1_t11.html>

### Toán 11 – HĐTN. Một vài áp dụng của toán học trong tài chính *(Tiết 52–53)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>HĐTN<br/>Toán học<br/>trong tài chính"]:::root
    G --> A["① Số tiền của niên kim"]:::n1
    G --> B["② Giá trị hiện tại"]:::n2
    G --> C["③ Mua trả góp"]:::n3
    G --> D["④ Cơ sở toán học"]:::n4

    A --> A1["Thanh toán đều đặn R"]:::l1
    A --> A2["i: lãi suất mỗi kì"]:::l1
    A --> A3["★ Af = R[(1 + i)ⁿ − 1]/i"]:::l1
    A --> A4["Gửi tiết kiệm tích luỹ"]:::l1

    B --> B1["Tiền tương lai quy về hôm nay"]:::l2
    B --> B2["★ Ap = R[1 − (1 + i)⁻ⁿ]/i"]:::l2
    B --> B3["Giải thưởng trả dần"]:::l2

    C --> C1["Khoản vay Ap"]:::l3
    C --> C2["★ R = i·Ap/[1 − (1 + i)⁻ⁿ]"]:::l3
    C --> C3["Vay mua nhà, xe, máy sấy"]:::l3

    D --> D1["Lãi kép"]:::l4
    D --> D2["Tổng n số hạng đầu CSN"]:::l4
    D --> D3["Đổi lãi suất năm → mỗi kì"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_taichinh_t11.html>

### Toán 11 – HĐTN. Lực căng mặt ngoài của nước *(Tiết 54)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>HĐTN<br/>Lực căng<br/>mặt ngoài"]:::root
    G --> A["① Thu thập dữ liệu"]:::n1
    G --> B["② Bảng tần số ghép nhóm"]:::n2
    G --> C["③ Số đặc trưng"]:::n3
    G --> D["④ Kết luận"]:::n4

    A --> A1["Nhóm 1: nhiệt độ phòng"]:::l1
    A --> A2["Nhóm 2: nước nóng 70 – 80 °C"]:::l1
    A --> A3["★ Đo đường kính, đánh dấu /"]:::l1
    A --> A4["Giấy kẻ ô, tấm nhựa"]:::l1

    B --> B1["Nhóm độ dài 2 cm"]:::l2
    B --> B2["Đếm dấu / → tần số"]:::l2
    B --> B3["Giá trị đại diện"]:::l2

    C --> C1["★ Số trung bình"]:::l3
    C --> C2["Trung vị"]:::l3
    C --> C3["Mốt"]:::l3
    C --> C4["So sánh hai mẫu"]:::l3

    D --> D1["★ Nhiệt độ tăng → bóng lớn hơn"]:::l4
    D --> D2["→ lực căng giảm"]:::l4
    D --> D3["Giặt bằng nước ấm sạch hơn"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_lucang_t11.html>

### Toán 11 – Bài 18. Luỹ thừa với số mũ thực *(Tiết 55–56)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI 18<br/>Luỹ thừa với<br/>số mũ thực"]:::root
    G --> A["① Số mũ nguyên"]:::n1
    G --> B["② Căn bậc n"]:::n2
    G --> C["③ Số mũ hữu tỉ, thực"]:::n3
    G --> D["④ Thực tiễn"]:::n4

    A --> A1["★ a⁰ = 1; a⁻ⁿ = 1/aⁿ (a ≠ 0)"]:::l1
    A --> A2["aᵐ·aⁿ = aᵐ⁺ⁿ; (aᵐ)ⁿ = aᵐⁿ"]:::l1
    A --> A3["a > 1: aᵐ > aⁿ ⇔ m > n"]:::l1
    A --> A4["0 < a < 1: aᵐ > aⁿ ⇔ m < n"]:::l1

    B --> B1["bⁿ = a ⇒ b là căn bậc n của a"]:::l2
    B --> B2["n lẻ: một căn ⁿ√a"]:::l2
    B --> B3["n chẵn, a > 0: ± ⁿ√a"]:::l2
    B --> B4["★ ⁿ√(aⁿ) = |a| khi n chẵn"]:::l2

    C --> C1["★ a^(m/n) = ⁿ√(aᵐ), a > 0"]:::l3
    C --> C2["a^α = lim a^(rₙ)"]:::l3
    C --> C3["Đủ tính chất như số mũ nguyên"]:::l3
    C --> C4["So sánh: đưa về cùng cơ số"]:::l3

    D --> D1["Lãi kép A = P(1 + r)ᴺ"]:::l4
    D --> D2["Kí hiệu khoa học a·10ᵐ"]:::l4
    D --> D3["Dân số A = 19·2^(t/30)"]:::l4
    D --> D4["Máy tính cầm tay"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai18_t11.html>

### Toán 11 – Bài 19. Lôgarit *(Tiết 57–58)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI 19<br/>Lôgarit"]:::root
    G --> A["① Khái niệm"]:::n1
    G --> B["② Quy tắc tính"]:::n2
    G --> C["③ Đổi cơ số"]:::n3
    G --> D["④ Thập phân, tự nhiên"]:::n4

    A --> A1["★ α = logₐM ⇔ aᵅ = M"]:::l1
    A --> A2["0 < a ≠ 1, M > 0"]:::l1
    A --> A3["logₐ1 = 0; logₐa = 1"]:::l1
    A --> A4["a^(logₐM) = M; logₐaᵅ = α"]:::l1

    B --> B1["★ logₐ(MN) = logₐM + logₐN"]:::l2
    B --> B2["logₐ(M/N) = logₐM − logₐN"]:::l2
    B --> B3["logₐMᵅ = α·logₐM"]:::l2
    B --> B4["Không có logₐ(M + N)"]:::l2

    C --> C1["★ logₐM = log_bM / log_ba"]:::l3
    C --> C2["logₐb = 1 / log_ba"]:::l3
    C --> C3["log_(aᵅ)M = (1/α)·logₐM"]:::l3
    C --> C4["Máy tính: phím logₐ□"]:::l3

    D --> D1["log M = lg M (cơ số 10)"]:::l4
    D --> D2["e = lim(1 + 1/x)ˣ ≈ 2,7183"]:::l4
    D --> D3["ln M (cơ số e)"]:::l4
    D --> D4["pH, dB, lãi kép liên tục A = Peᵗʳ"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai19_t11.html>

### Toán 11 – Bài 20. Hàm số mũ và hàm số lôgarit *(Tiết 59)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI 20<br/>Hàm số mũ<br/>và hàm số lôgarit"]:::root
    G --> A["① Hàm số mũ y = aˣ"]:::n1
    G --> B["② Hàm số lôgarit y = logₐx"]:::n2
    G --> C["③ Tính chất"]:::n3
    G --> D["④ Vẽ đồ thị – ứng dụng"]:::n4

    A --> A1["★ 0 < a ≠ 1"]:::l1
    A --> A2["Tập xác định ℝ"]:::l1
    A --> A3["Tập giá trị (0; +∞)"]:::l1
    A --> A4["Qua (0; 1), (1; a)"]:::l1

    B --> B1["★ 0 < a ≠ 1"]:::l2
    B --> B2["Tập xác định (0; +∞)"]:::l2
    B --> B3["Tập giá trị ℝ"]:::l2
    B --> B4["Qua (1; 0), (a; 1)"]:::l2

    C --> C1["★ a > 1: đồng biến"]:::l3
    C --> C2["0 < a < 1: nghịch biến"]:::l3
    C --> C3["Liên tục trên tập xác định"]:::l3
    C --> C4["Đồ thị trên Ox / bên phải Oy"]:::l3

    D --> D1["Lập bảng giá trị, nối điểm"]:::l4
    D --> D2["GeoGebra: đổi cơ số a"]:::l4
    D --> D3["Dân số A = Peʳᵗ"]:::l4
    D --> D4["Phân rã, trí nhớ M(t)"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai20_t11.html>

### Toán 11 – Bài 21. Phương trình, bất phương trình mũ và lôgarit *(Tiết 60–61)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI 21<br/>PT, BPT mũ<br/>và lôgarit"]:::root
    G --> A["① Phương trình mũ"]:::n1
    G --> B["② Phương trình lôgarit"]:::n2
    G --> C["③ Bất phương trình mũ"]:::n3
    G --> D["④ Bất phương trình lôgarit"]:::n4

    A --> A1["★ aˣ = b: b > 0 ⇒ x = logₐb"]:::l1
    A --> A2["b ≤ 0: vô nghiệm"]:::l1
    A --> A3["Cùng cơ số: aᵘ = aᵛ ⇔ u = v"]:::l1
    A --> A4["Lôgarit hoá hai vế"]:::l1

    B --> B1["★ logₐx = b ⇔ x = aᵇ"]:::l2
    B --> B2["Đặt điều kiện trước"]:::l2
    B --> B3["logₐu = logₐv ⇔ u = v (u, v > 0)"]:::l2
    B --> B4["Thử lại điều kiện"]:::l2

    C --> C1["★ a > 1: aᵘ > aᵛ ⇔ u > v"]:::l3
    C --> C2["0 < a < 1: đổi chiều"]:::l3
    C --> C3["aˣ > b, b ≤ 0: S = ℝ"]:::l3
    C --> C4["Xem đồ thị y = aˣ, y = b"]:::l3

    D --> D1["★ a > 1: logₐu > logₐv ⇔ u > v > 0"]:::l4
    D --> D2["0 < a < 1: 0 < u < v"]:::l4
    D --> D3["Kết hợp điều kiện"]:::l4
    D --> D4["Ô tô, áp suất, lãi kép"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai21_t11.html>

### Toán 11 – Bài tập cuối Chương VI. Hàm số mũ và hàm số lôgarit *(Tiết 62)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>CHƯƠNG VI<br/>Hàm số mũ và<br/>hàm số lôgarit"]:::root
    G --> A["① Luỹ thừa"]:::n1
    G --> B["② Lôgarit"]:::n2
    G --> C["③ Hàm số mũ, lôgarit"]:::n3
    G --> D["④ PT, BPT mũ – lôgarit"]:::n4

    A --> A1["★ a^(m/n) = ⁿ√(aᵐ)"]:::l1
    A --> A2["aᵅ·aᵝ = aᵅ⁺ᵝ; (aᵅ)ᵝ = aᵅᵝ"]:::l1
    A --> A3["(ab)ᵅ = aᵅbᵅ"]:::l1
    A --> A4["Lãi kép A = P(1 + r)ᴺ"]:::l1

    B --> B1["★ α = logₐM ⇔ aᵅ = M"]:::l2
    B --> B2["Tích → tổng, thương → hiệu"]:::l2
    B --> B3["Đổi cơ số: logₐM = log_bM / log_ba"]:::l2
    B --> B4["log, ln; số e"]:::l2

    C --> C1["★ a > 1 đồng biến; 0 < a < 1 nghịch biến"]:::l3
    C --> C2["y = aˣ: TXĐ ℝ, TGT (0; +∞)"]:::l3
    C --> C3["y = logₐx: TXĐ (0; +∞), TGT ℝ"]:::l3
    C --> C4["Dân số, phóng xạ, lạm phát"]:::l3

    D --> D1["★ Cùng cơ số; lôgarit hoá; mũ hoá"]:::l4
    D --> D2["Đặt điều kiện, đối chiếu"]:::l4
    D --> D3["★ 0 < a < 1: đổi chiều"]:::l4
    D --> D4["Bài toán thực tế: làm tròn số năm"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_chuong6_t11.html>

### Toán 11 – Bài 22. Hai đường thẳng vuông góc *(Tiết 63–64)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI 22<br/>Hai đường thẳng<br/>vuông góc"]:::root
    G --> A["① Góc giữa hai đường thẳng"]:::n1
    G --> B["② Hai đường thẳng vuông góc"]:::n2
    G --> C["③ Cách tính góc"]:::n3
    G --> D["④ Ứng dụng"]:::n4

    A --> A1["★ (m, n) = (a, b): a // m, b // n, a cắt b"]:::l1
    A --> A2["Không phụ thuộc điểm chọn"]:::l1
    A --> A3["Lấy O ∈ a, kẻ b' // b"]:::l1
    A --> A4["0° ≤ (a, b) ≤ 90°"]:::l1

    B --> B1["★ a ⊥ b ⇔ (a, b) = 90°"]:::l2
    B --> B2["Có thể cắt nhau hoặc chéo nhau"]:::l2
    B --> B3["a ⊥ b, c // b ⇒ a ⊥ c"]:::l2
    B --> B4["Cánh cửa: BC // MQ ⊥ MN"]:::l2

    C --> C1["Chọn điểm thuận tiện"]:::l3
    C --> C2["Kẻ đường song song"]:::l3
    C --> C3["Đưa về tam giác: định lí côsin"]:::l3
    C --> C4["Hình lập phương: 90°, 60°, 45°"]:::l3

    D --> D1["Nút giao khác mức"]:::l4
    D --> D2["Kim tự tháp Kheops ≈ 58,3°"]:::l4
    D --> D3["Cấu kiện nhà gỗ truyền thống"]:::l4
    D --> D4["Khung nhà kho, giàn tiêu"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai22_t11.html>

### Toán 11 – Bài 23. Đường thẳng vuông góc với mặt phẳng *(Tiết 65–67)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI 23<br/>Đường thẳng vuông góc<br/>với mặt phẳng"]:::root
    G --> A["① Định nghĩa, điều kiện"]:::n1
    G --> B["② Tính chất"]:::n2
    G --> C["③ Song song – vuông góc"]:::n3
    G --> D["④ Chứng minh, vận dụng"]:::n4

    A --> A1["★ Δ ⊥ (P): Δ ⊥ mọi đường thẳng của (P)"]:::l1
    A --> A2["★ Δ ⊥ a, Δ ⊥ b; a, b cắt nhau ⊂ (P)"]:::l1
    A --> A3["Δ ⊥ (P) thì Δ cắt (P)"]:::l1
    A --> A4["Cột treo quần áo, dây dọi"]:::l1

    B --> B1["Duy nhất mặt phẳng qua O, ⊥ Δ"]:::l2
    B --> B2["Duy nhất đường thẳng qua O, ⊥ (P)"]:::l2
    B --> B3["Mặt phẳng trung trực của AB"]:::l2
    B --> B4["Tập hợp điểm cách đều A, B"]:::l2

    C --> C1["a ⊥ (P), b // a ⇒ b ⊥ (P)"]:::l3
    C --> C2["★ a, b phân biệt ⊥ (P) ⇒ a // b"]:::l3
    C --> C3["Δ ⊥ (P), (Q) // (P) ⇒ Δ ⊥ (Q)"]:::l3
    C --> C4["a // (P), Δ ⊥ (P) ⇒ Δ ⊥ a"]:::l3

    D --> D1["SA ⊥ đáy ⇒ SA ⊥ mọi cạnh đáy"]:::l4
    D --> D2["BC ⊥ AB, BC ⊥ SA ⇒ BC ⊥ (SAB)"]:::l4
    D --> D3["GeoGebra 3D kiểm chứng"]:::l4
    D --> D4["Tháp Pisa, cột bóng rổ, cọc tiêu"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai23_t11.html>

### Toán 11 – Bài 24. Phép chiếu vuông góc. Góc giữa đường thẳng và mặt phẳng *(Tiết 68–69)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI 24<br/>Phép chiếu vuông góc.<br/>Góc giữa đường thẳng<br/>và mặt phẳng"]:::root
    G --> A["① Phép chiếu vuông góc"]:::n1
    G --> B["② Định lí ba đường vuông góc"]:::n2
    G --> C["③ Góc giữa đường thẳng – mặt phẳng"]:::n3
    G --> D["④ Vận dụng"]:::n4

    A --> A1["★ Chiếu song song, phương Δ ⊥ (P)"]:::l1
    A --> A2["Có mọi tính chất của phép chiếu song song"]:::l1
    A --> A3["A' là hình chiếu của A: AA' ⊥ (P)"]:::l1
    A --> A4["a ⊥ (P): hình chiếu là một điểm"]:::l1

    B --> B1["★ b ⊂ (P): b ⊥ a ⇔ b ⊥ a'"]:::l2
    B --> B2["a' là hình chiếu của a trên (P)"]:::l2
    B --> B3["Chuyển về kiểm tra trong (P)"]:::l2
    B --> B4["Ví dụ: cột, dây, sân"]:::l2

    C --> C1["a ⊥ (P): 90°"]:::l3
    C --> C2["★ Góc giữa a và hình chiếu a'"]:::l3
    C --> C3["0° ≤ α ≤ 90°"]:::l3
    C --> C4["AH ⊥ (P): góc AOH"]:::l3

    D --> D1["SA ⊥ đáy: góc SCA"]:::l4
    D --> D2["Trục Trái Đất 66,5°"]:::l4
    D --> D3["Góc cất cánh máy bay"]:::l4
    D --> D4["(a, P) + (a, Δ) = 90°"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai24_t11.html>

### Toán 11 – Bài 25. Hai mặt phẳng vuông góc *(Tiết 70–73)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI 25<br/>Hai mặt phẳng<br/>vuông góc"]:::root
    G --> A["① Góc giữa hai mặt phẳng"]:::n1
    G --> B["② Điều kiện, tính chất"]:::n2
    G --> C["③ Góc nhị diện"]:::n3
    G --> D["④ Lăng trụ, hình chóp đặc biệt"]:::n4

    A --> A1["★ Góc giữa a ⊥ (P), b ⊥ (Q)"]:::l1
    A --> A2["Cắt nhau theo Δ: m, n ⊥ Δ tại O"]:::l1
    A --> A3["0° ≤ φ ≤ 90°"]:::l1
    A --> A4["(P) ⊥ (Q) ⇔ φ = 90°"]:::l1

    B --> B1["★ (P) ⊃ a, a ⊥ (Q) ⇒ (P) ⊥ (Q)"]:::l2
    B --> B2["(P) ⊥ (Q): a ⊂ (P), a ⊥ Δ ⇒ a ⊥ (Q)"]:::l2
    B --> B3["(P), (Q) ⊥ (R) ⇒ giao tuyến ⊥ (R)"]:::l2
    B --> B4["Cánh cửa ⊥ sàn nhà"]:::l2

    C --> C1["[P, a, Q]: hai nửa mặt phẳng chung bờ"]:::l3
    C --> C2["★ Góc phẳng xOy: Ox, Oy ⊥ a"]:::l3
    C --> C3["Số đo từ 0° đến 180°"]:::l3
    C --> C4["Kinh độ, vĩ độ; lưng ghế"]:::l3

    D --> D1["Lăng trụ đứng: mặt bên chữ nhật"]:::l4
    D --> D2["Lăng trụ đều, hộp đứng, hộp chữ nhật, lập phương"]:::l4
    D --> D3["★ Chóp đều: chân đường cao là tâm đáy"]:::l4
    D --> D4["Chóp cụt đều: cạnh bên bằng nhau"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai25_t11.html>

### Toán 11 – Bài 26. Khoảng cách *(Tiết 74–76)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI 26<br/>Khoảng cách"]:::root
    G --> A["① Điểm đến đường thẳng, mặt phẳng"]:::n1
    G --> B["② Song song"]:::n2
    G --> C["③ Hai đường thẳng chéo nhau"]:::n3
    G --> D["④ Vận dụng"]:::n4

    A --> A1["★ d(M, a) = MH, H hình chiếu trên a"]:::l1
    A --> A2["★ d(M, (P)) = MH, H hình chiếu trên (P)"]:::l1
    A --> A3["Nhỏ nhất: MK ≥ MH"]:::l1
    A --> A4["Chiều cao hình chóp"]:::l1

    B --> B1["d(a, (P)) = d(M, (P)), M ∈ a"]:::l2
    B --> B2["d((P), (Q)) = d(M, (Q)), M ∈ (P)"]:::l2
    B --> B3["d(m, n): điểm của m đến n"]:::l2
    B --> B4["Chiều cao hình lăng trụ"]:::l2

    C --> C1["★ Đường vuông góc chung Δ cắt a, b tại M, N"]:::l3
    C --> C2["d(a, b) = MN"]:::l3
    C --> C3["= d(a, (Q)), (Q) ⊃ b, (Q) ∥ a"]:::l3
    C --> C4["a ⊥ (P) tại O, b ⊂ (P): d(a, b) = d(O, b)"]:::l3

    D --> D1["Khung giới hạn chiều cao trên dốc"]:::l4
    D --> D2["Giá đỡ ba chân, quả dọi đo độ sâu"]:::l4
    D --> D3["Đầu phun chữa cháy"]:::l4
    D --> D4["GeoGebra 3D đo kiểm tra"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai26_t11.html>

### Toán 11 – Bài 27. Thể tích *(Tiết 77–78)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI 27<br/>Thể tích"]:::root
    G --> A["① Khối chóp"]:::n1
    G --> B["② Khối chóp cụt đều"]:::n2
    G --> C["③ Khối lăng trụ, khối hộp"]:::n3
    G --> D["④ Vận dụng – STEM"]:::n4

    A --> A1["★ V = (1/3)·S·h"]:::l1
    A --> A2["Tứ diện: (1/3)·S một mặt · chiều cao"]:::l1
    A --> A3["OABC vuông: V = abc/6"]:::l1
    A --> A4["h: khoảng cách từ đỉnh đến đáy"]:::l1

    B --> B1["★ V = (1/3)·(S + S′ + √(S·S′))·h"]:::l2
    B --> B2["S, S′: diện tích hai đáy"]:::l2
    B --> B3["h: khoảng cách hai đáy"]:::l2
    B --> B4["Sọt, thùng tôn 7.32"]:::l2

    C --> C1["★ V = S·h"]:::l3
    C --> C2["Lăng trụ xiên: h ≠ cạnh bên"]:::l3
    C --> C3["Hộp: S một mặt · chiều cao"]:::l3
    C --> C4["h = cạnh bên · sin(góc với đáy)"]:::l3

    D --> D1["Công suất điều hoà theo m³"]:::l4
    D --> D2["Thiết kế hộp chứa từ tấm bìa"]:::l4
    D --> D3["1 dm³ = 1 lít"]:::l4
    D --> D4["GeoGebra 3D đo kiểm tra"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai27_t11.html>

### Toán 11 – Bài tập cuối Chương VII. Quan hệ vuông góc trong không gian *(Tiết 79)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>CHƯƠNG VII<br/>Quan hệ vuông góc<br/>trong không gian"]:::root
    G --> A["① Hai đường thẳng vuông góc"]:::n1
    G --> B["② Đường thẳng ⊥ mặt phẳng"]:::n2
    G --> C["③ Hai mặt phẳng vuông góc"]:::n3
    G --> D["④ Khoảng cách, thể tích"]:::n4

    A --> A1["★ Góc giữa a, b: qua O kẻ a′ ∥ a, b′ ∥ b"]:::l1
    A --> A2["a ⊥ b ⇔ góc bằng 90°"]:::l1
    A --> A3["Dùng định lí Pythagore, cos"]:::l1
    A --> A4["Ứng dụng: góc trong hình hộp"]:::l1

    B --> B1["★ a ⊥ hai đường cắt nhau của (P) ⇒ a ⊥ (P)"]:::l2
    B --> B2["Định lí ba đường vuông góc"]:::l2
    B --> B3["Góc a với (P): góc a với hình chiếu"]:::l2
    B --> B4["Phép chiếu vuông góc"]:::l2

    C --> C1["★ (P) chứa a ⊥ (Q) ⇒ (P) ⊥ (Q)"]:::l3
    C --> C2["Góc nhị diện, góc phẳng nhị diện"]:::l3
    C --> C3["Lăng trụ đứng, chóp đều, chóp cụt đều"]:::l3
    C --> C4["b ⊂ (P), b ⊥ giao tuyến ⇒ b ⊥ (Q)"]:::l3

    D --> D1["★ d(M, (P)) = MH, H hình chiếu"]:::l4
    D --> D2["Đường vuông góc chung chéo nhau"]:::l4
    D --> D3["★ V chóp = (1/3)Sh; lăng trụ = Sh"]:::l4
    D --> D4["Chóp cụt đều: (1/3)(S + S′ + √SS′)h"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_chuong7_t11.html>

### Toán 11 – Bài 28. Biến cố hợp, biến cố giao, biến cố độc lập *(Tiết 83–85)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI 28<br/>Biến cố hợp, giao,<br/>độc lập"]:::root
    G --> A["① Biến cố hợp"]:::n1
    G --> B["② Biến cố giao"]:::n2
    G --> C["③ Biến cố độc lập"]:::n3
    G --> D["④ Vận dụng"]:::n4

    A --> A1["★ A ∪ B: “A hoặc B xảy ra”"]:::l1
    A --> A2["Tập con A ∪ B của Ω"]:::l1
    A --> A3["Ví dụ: số lẻ hoặc số nguyên tố"]:::l1
    A --> A4["Đếm: không đếm trùng phần chung"]:::l1

    B --> B1["★ AB: “Cả A và B đều xảy ra”"]:::l2
    B --> B2["Tập con A ∩ B của Ω"]:::l2
    B --> B3["Ví dụ: chia hết cho 4 và cho 6"]:::l2
    B --> B4["Biến cố đối: Ā = Ω \ A"]:::l2

    C --> C1["★ A xảy ra hay không không ảnh hưởng xác suất của B"]:::l3
    C --> C2["A, B độc lập ⇒ A và B̄; Ā và B; Ā và B̄ độc lập"]:::l3
    C --> C3["Có hoàn lại: độc lập"]:::l3
    C --> C4["Không hoàn lại: không độc lập"]:::l3

    D --> D1["Khảo sát: ti vi, máy vi tính"]:::l4
    D --> D2["G = MN̄ ∪ M̄N; H = M̄N̄"]:::l4
    D --> D3["Khảo sát luật giao thông trong lớp"]:::l4
    D --> D4["Hộ trồng cà phê, hồ tiêu"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai28_t11.html>

### Toán 11 – Bài 29. Công thức cộng xác suất *(Tiết 86–88)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI 29<br/>Công thức cộng<br/>xác suất"]:::root
    G --> A["① Biến cố xung khắc"]:::n1
    G --> B["② Cộng cho xung khắc"]:::n2
    G --> C["③ Công thức cộng"]:::n3
    G --> D["④ Vận dụng"]:::n4

    A --> A1["★ A, B không đồng thời xảy ra"]:::l1
    A --> A2["★ A ∩ B = ∅"]:::l1
    A --> A3["A và Ā luôn xung khắc"]:::l1
    A --> A4["Ví dụ: tổng ≥ 7 và tổng ≤ 4"]:::l1

    B --> B1["★ P(A ∪ B) = P(A) + P(B)"]:::l2
    B --> B2["Chia trường hợp không chồng lấn"]:::l2
    B --> B3["Kết hợp tổ hợp: C(n, k)"]:::l2
    B --> B4["Hai quả cầu cùng màu"]:::l2

    C --> C1["★ P(A ∪ B) = P(A) + P(B) − P(AB)"]:::l3
    C --> C2["Xung khắc: P(AB) = 0"]:::l3
    C --> C3["Tỉ lệ khá Văn hoặc khá Toán"]:::l3
    C --> C4["Không trừ P(AB) ⇒ có thể > 1"]:::l3

    D --> D1["P(không A, không B) = 1 − P(A ∪ B)"]:::l4
    D --> D2["Bệnh tim, huyết áp: 85%"]:::l4
    D --> D3["Hộ trồng cà phê, hồ tiêu"]:::l4
    D --> D4["Khảo sát câu lạc bộ trong lớp"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai29_t11.html>

### Toán 11 – Bài 30. Công thức nhân xác suất cho hai biến cố độc lập *(Tiết 89–90)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI 30<br/>Công thức nhân<br/>xác suất"]:::root
    G --> A["① Hai biến cố độc lập"]:::n1
    G --> B["② Công thức nhân"]:::n2
    G --> C["③ Sơ đồ hình cây"]:::n3
    G --> D["④ Vận dụng"]:::n4

    A --> A1["★ A xảy ra hay không không ảnh hưởng P(B)"]:::l1
    A --> A2["Hai môn thi đấu, hai hộp, hai túi"]:::l1
    A --> A3["Có hoàn lại: độc lập"]:::l1
    A --> A4["A, B độc lập ⇒ Ā, B̄ … độc lập"]:::l1

    B --> B1["★ A, B độc lập ⇒ P(AB) = P(A)·P(B)"]:::l2
    B --> B2["Chú ý: P(AB) ≠ P(A)P(B) ⇒ không độc lập"]:::l2
    B --> B3["Xung khắc (P > 0) ⇒ không độc lập"]:::l2
    B --> B4["Kết hợp công thức cộng, biến cố đối"]:::l2

    C --> C1["★ Nhân theo nhánh"]:::l3
    C --> C2["P(AB̄), P(ĀB), P(ĀB̄)"]:::l3
    C --> C3["“Ít nhất một” = 1 − P(ĀB̄)"]:::l3
    C --> C4["Hạt giống nảy mầm"]:::l3

    D --> D1["Dây an toàn và tử vong"]:::l4
    D --> D2["Thuốc lá và viêm phổi"]:::l4
    D --> D3["Mã OTP: 10⁻⁶ – không cung cấp mã"]:::l4
    D --> D4["Thắng liên tiếp: xác suất rất nhỏ"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai30_t11.html>

### Toán 11 – Bài tập cuối Chương VIII. Các quy tắc tính xác suất *(Tiết 91)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>CHƯƠNG VIII<br/>Các quy tắc<br/>tính xác suất"]:::root
    G --> A["① Biến cố hợp, giao"]:::n1
    G --> B["② Biến cố độc lập, xung khắc"]:::n2
    G --> C["③ Công thức cộng"]:::n3
    G --> D["④ Công thức nhân"]:::n4

    A --> A1["★ A ∪ B: A hoặc B; AB: cả A và B"]:::l1
    A --> A2["Ā: biến cố đối"]:::l1
    A --> A3["Biểu diễn: G = MN̄ ∪ M̄N"]:::l1
    A --> A4["Đếm hợp: trừ phần chung"]:::l1

    B --> B1["★ Xung khắc: A ∩ B = ∅"]:::l2
    B --> B2["★ Độc lập: không ảnh hưởng xác suất nhau"]:::l2
    B --> B3["Xung khắc (P > 0) ⇒ không độc lập"]:::l2
    B --> B4["P(AB) ≠ P(A)P(B) ⇒ không độc lập"]:::l2

    C --> C1["★ P(A ∪ B) = P(A) + P(B) − P(AB)"]:::l3
    C --> C2["Xung khắc: P(A) + P(B)"]:::l3
    C --> C3["P(Ā) = 1 − P(A)"]:::l3
    C --> C4["“Không … và không …” = 1 − P(A ∪ B)"]:::l3

    D --> D1["★ Độc lập: P(AB) = P(A)·P(B)"]:::l4
    D --> D2["Sơ đồ hình cây: nhân theo nhánh"]:::l4
    D --> D3["“Đúng một” = P(AB̄) + P(ĀB)"]:::l4
    D --> D4["“Ít nhất một” = 1 − P(ĀB̄)"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_chuong8_t11.html>

### Toán 11 – Bài 31. Định nghĩa và ý nghĩa của đạo hàm *(Tiết 92–93)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI 31<br/>Định nghĩa và ý nghĩa<br/>của đạo hàm"]:::root
    G --> A["① Bài toán dẫn đến đạo hàm"]:::n1
    G --> B["② Đạo hàm tại một điểm"]:::n2
    G --> C["③ Ý nghĩa hình học"]:::n3
    G --> D["④ Ý nghĩa vật lí"]:::n4

    A --> A1["Vận tốc tức thời"]:::l1
    A --> A2["Cường độ tức thời"]:::l1
    A --> A3["★ lim (f(x) − f(x₀))/(x − x₀)"]:::l1
    A --> A4["Tốc độ thay đổi tức thời"]:::l1

    B --> B1["★ f′(x₀) = lim (f(x) − f(x₀))/(x − x₀)"]:::l2
    B --> B2["3 bước: hiệu, tỉ số, giới hạn"]:::l2
    B --> B3["h = x − x₀: lim (f(x₀ + h) − f(x₀))/h"]:::l2
    B --> B4["(c)′ = 0; (x)′ = 1; (cx²)′ = 2cx"]:::l2

    C --> C1["★ Hệ số góc tiếp tuyến k = f′(x₀)"]:::l3
    C --> C2["★ y − y₀ = f′(x₀)(x − x₀)"]:::l3
    C --> C3["Cát tuyến → tiếp tuyến"]:::l3
    C --> C4["Cầu vượt, tàu lượn"]:::l3

    D --> D1["★ v(t) = s′(t)"]:::l4
    D --> D2["Rơi tự do: v = gt"]:::l4
    D --> D3["Landmark 81: ≈ 95,1 m/s"]:::l4
    D --> D4["Chi phí biên C′(x)"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai31_t11.html>

### Toán 11 – Bài 32. Các quy tắc tính đạo hàm *(Tiết 94–96)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI 32<br/>Các quy tắc<br/>tính đạo hàm"]:::root
    G --> A["① Hàm số thường gặp"]:::n1
    G --> B["② Tổng, hiệu, tích, thương"]:::n2
    G --> C["③ Hàm hợp, lượng giác"]:::n3
    G --> D["④ Mũ, lôgarit; vận dụng"]:::n4

    A --> A1["★ (xⁿ)′ = nxⁿ⁻¹"]:::l1
    A --> A2["★ (√x)′ = 1/(2√x)"]:::l1
    A --> A3["(1/x)′ = −1/x²"]:::l1
    A --> A4["(c)′ = 0; (x)′ = 1"]:::l1

    B --> B1["★ (u ± v)′ = u′ ± v′"]:::l2
    B --> B2["★ (uv)′ = u′v + uv′"]:::l2
    B --> B3["★ (u/v)′ = (u′v − uv′)/v²"]:::l2
    B --> B4["(ku)′ = ku′; (1/v)′ = −v′/v²"]:::l2

    C --> C1["★ y′ₓ = y′ᵤ · u′ₓ"]:::l3
    C --> C2["(sin u)′ = u′cos u; (cos u)′ = −u′sin u"]:::l3
    C --> C3["(tan u)′ = u′/cos²u"]:::l3
    C --> C4["(cot u)′ = −u′/sin²u"]:::l3

    D --> D1["★ (eᵘ)′ = eᵘu′; (aᵘ)′ = aᵘu′ln a"]:::l4
    D --> D2["★ (ln u)′ = u′/u; (logₐu)′ = u′/(u ln a)"]:::l4
    D --> D3["Phóng vật: v = v₀ − gt"]:::l4
    D --> D4["pH: tốc độ thay đổi"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai32_t11.html>

### Toán 11 – Bài 33. Đạo hàm cấp hai *(Tiết 97)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI 33<br/>Đạo hàm cấp hai"]:::root
    G --> A["① Khái niệm"]:::n1
    G --> B["② Kĩ năng tính"]:::n2
    G --> C["③ Ý nghĩa cơ học"]:::n3
    G --> D["④ Chuẩn bị lớp 12"]:::n4

    A --> A1["★ y″ = (y′)′"]:::l1
    A --> A2["Kí hiệu y″ hoặc f″(x)"]:::l1
    A --> A3["Tính đạo hàm hai lần liên tiếp"]:::l1
    A --> A4["f″(x₀): thay x₀ sau khi tính"]:::l1

    B --> B1["Đa thức: (xⁿ)″ = n(n − 1)xⁿ⁻²"]:::l2
    B --> B2["(sin ax)″ = −a²sin ax"]:::l2
    B --> B3["(e^(ax))″ = a²e^(ax)"]:::l2
    B --> B4["Tích, thương: dùng quy tắc hai lần"]:::l2

    C --> C1["★ a(t) = v′(t) = s″(t)"]:::l3
    C --> C2["Gia tốc trung bình Δv/Δt"]:::l3
    C --> C3["Con lắc lò xo: ≈ −79 cm/s²"]:::l3
    C --> C4["Dây rung 9.17"]:::l3

    D --> D1["Dấu của f″ – cực trị"]:::l4
    D --> D2["Không học đạo hàm cấp cao"]:::l4
    D --> D3["Bảng đạo hàm Bài 32"]:::l4
    D --> D4["Kiểm tra bằng máy tính"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai33_t11.html>

### Toán 11 – Bài tập cuối Chương IX. Đạo hàm *(Tiết 98)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>CHƯƠNG IX<br/>Đạo hàm"]:::root
    G --> A["① Định nghĩa, ý nghĩa"]:::n1
    G --> B["② Quy tắc tính"]:::n2
    G --> C["③ Hàm sơ cấp"]:::n3
    G --> D["④ Đạo hàm cấp hai"]:::n4

    A --> A1["★ f′(x₀) = lim (f(x) − f(x₀))/(x − x₀)"]:::l1
    A --> A2["Hệ số góc tiếp tuyến k = f′(x₀)"]:::l1
    A --> A3["★ y − y₀ = f′(x₀)(x − x₀)"]:::l1
    A --> A4["v(t) = s′(t)"]:::l1

    B --> B1["★ (u ± v)′, (uv)′, (u/v)′"]:::l2
    B --> B2["★ y′ₓ = y′ᵤ · u′ₓ"]:::l2
    B --> B3["(xⁿ)′, (√x)′, (1/x)′"]:::l2
    B --> B4["Bảng đạo hàm SGK tr.94"]:::l2

    C --> C1["(sin u)′ = u′cos u; (cos u)′ = −u′sin u"]:::l3
    C --> C2["(tan u)′, (cot u)′"]:::l3
    C --> C3["(eᵘ)′ = eᵘu′; (aᵘ)′ = aᵘu′ln a"]:::l3
    C --> C4["(ln u)′ = u′/u; (logₐu)′"]:::l3

    D --> D1["★ y″ = (y′)′"]:::l4
    D --> D2["★ a(t) = s″(t)"]:::l4
    D --> D3["Vận tốc 0: vật đổi chiều"]:::l4
    D --> D4["Tăng tốc khi v, a cùng dấu"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_chuong9_t11.html>

### Toán 11 – HĐTN. Một vài mô hình toán học sử dụng hàm số mũ và hàm số lôgarit *(Tiết 103)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>HĐTN<br/>Mô hình hàm số mũ,<br/>hàm số lôgarit"]:::root
    G --> A["① Tăng trưởng, suy thoái cấp mũ"]:::n1
    G --> B["② Thang đo pH"]:::n2
    G --> C["③ Thang độ Richter"]:::n3
    G --> D["④ Thang đo deciben"]:::n4

    A --> A1["★ A(t) = A₀eᵏᵗ"]:::l1
    A --> A2["k > 0 tăng, k < 0 giảm"]:::l1
    A --> A3["Dân số thế giới 2050"]:::l1
    A --> A4["Carbon-14: chu kì 5 730 năm"]:::l1

    B --> B1["★ pH = −log[H⁺]"]:::l2
    B --> B2["pH = 7 trung tính"]:::l2
    B --> B3["pH tăng 1 ⇒ [H⁺] giảm 10 lần"]:::l2
    B --> B4["Nước chanh pH ≈ 2,3"]:::l2

    C --> C1["★ M = log(I/S)"]:::l3
    C --> C2["Hơn 1 độ ⇒ mạnh gấp 10"]:::l3
    C --> C3["Gấp 4 lần ⇒ + log 4"]:::l3
    C --> C4["Colombia – Ecuador ≈ 8,9"]:::l3

    D --> D1["★ L = 10log(I/I₀)"]:::l4
    D --> D2["I₀ = 10⁻¹² W/m²"]:::l4
    D --> D3["Ngã tư đông: 73 dB"]:::l4
    D --> D4["Bảo vệ thính giác"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_mohinh_t11.html>

### Toán 11 – HĐTN. Hoạt động thực hành trải nghiệm hình học *(Tiết 104–105)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>HĐTN<br/>Thực hành trải nghiệm<br/>hình học"]:::root
    G --> A["① Gấp giấy tạo hình"]:::n1
    G --> B["② Đo góc"]:::n2
    G --> C["③ Đo, tính thể tích"]:::n3
    G --> D["④ Vẽ hình GeoGebra"]:::n4

    A --> A1["Hình trải trên bìa trước khi cắt"]:::l1
    A --> A2["Hộp, lập phương, lăng trụ lục giác"]:::l1
    A --> A3["Chóp đều, chóp cụt đều"]:::l1
    A --> A4["Tứ diện đều"]:::l1

    B --> B1["★ Tia nắng – mặt đất: tan = cọc/bóng"]:::l2
    B --> B2["★ Góc nhị diện: tan BHA = AB/AH"]:::l2
    B --> B3["AH đo trực tiếp hoặc qua Heron"]:::l2
    B --> B4["Dây dọi tạo phương thẳng đứng"]:::l2

    C --> C1["Đo cạnh bằng thước"]:::l3
    C --> C2["Suy ra chiều cao, diện tích đáy"]:::l3
    C --> C3["★ V chóp = (1/3)Sh; lăng trụ = Sh"]:::l3
    C --> C4["Chóp cụt: (1/3)(S + S′ + √SS′)h"]:::l3

    D --> D1["Đa giác đáy → Duplicate"]:::l4
    D --> D2["Nối đỉnh tương ứng"]:::l4
    D --> D3["Nét khuất: nét đứt"]:::l4
    D --> D4["Lăng trụ đứng: cạnh bên thẳng đứng"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_hinhhoc_t11.html>













### Toán 11 – Chuyên đề 1, Bài 5. Phép dời hình *(Tiết 9 (chuyên đề))*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>CĐ1<BR/>–<BR/>BÀI<BR/>5<BR/>PHÉP<BR/>DỜI<BR/>HÌNH"]:::root
    G --> A["① Khái niệm"]:::n1
    G --> B["② Tính chất"]:::n2
    G --> C["③ Hợp thành"]:::n3
    G --> D["④ Thiết kế đồ<br/>hoạ"]:::n4

    A --> A1["★ Bảo toàn khoảng<br/>cách giữa hai điểm"]:::l1
    A --> A2["Tịnh tiến, đối xứng<br/>trục, quay, đối xứng<br/>tâm"]:::l1
    A --> A3["Kiểm tra: M′N′ =<br/>MN"]:::l1
    A --> A4["Có phép dời hình<br/>không thuộc 4 loại<br/>trên"]:::l1

    B --> B1["Đoạn thẳng → đoạn<br/>thẳng bằng nó"]:::l2
    B --> B2["Tam giác → tam<br/>giác bằng nó"]:::l2
    B --> B3["Đường tròn → đường<br/>tròn cùng bán kính"]:::l2
    B --> B4["★ Thẳng hàng →<br/>thẳng hàng, giữ thứ<br/>tự"]:::l2

    C --> C1["★ h trước, g<br/>sau: vẫn là phép<br/>dời hình"]:::l3
    C --> C2["Đối xứng trục rồi<br/>tịnh tiến"]:::l3
    C --> C3["Hai hình bằng nhau:<br/>có phép dời hình"]:::l3
    C --> C4["Ví dụ: tứ giác<br/>AMND, CNMB"]:::l3

    D --> D1["Cầu Vàng, Đà Nẵng"]:::l4
    D --> D2["Tranh Kị binh của<br/>Escher"]:::l4
    D --> D3["Lát gạch: 17 loại<br/>“túi”"]:::l4
    D --> D4["Hoa văn thổ cẩm<br/>Gia Lai"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_cd1bai5_t11.html>

---

### Toán 11 – Chuyên đề 1, Bài 6. Phép vị tự *(Tiết 10–11 (chuyên đề))*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>CĐ1<BR/>–<BR/>BÀI<BR/>6<BR/>PHÉP<BR/>VỊ<BR/>TỰ"]:::root
    G --> A["① Định nghĩa"]:::n1
    G --> B["② Tính chất"]:::n2
    G --> C["③ Ảnh của hình"]:::n3
    G --> D["④ Ứng dụng"]:::n4

    A --> A1["★ OM′ = k·OM<br/>(vectơ), k ≠ 0"]:::l1
    A --> A2["O: tâm vị tự,<br/>k: tỉ số"]:::l1
    A --> A3["V(O, 1): đồng nhất"]:::l1
    A --> A4["V(O, –1): đối xứng<br/>tâm O"]:::l1

    B --> B1["★ M′N′ = k·MN<br/>(vectơ)"]:::l2
    B --> B2["Độ dài: M′N′ =<br/>|k|·MN"]:::l2
    B --> B3["Thẳng hàng → thẳng<br/>hàng, giữ thứ tự"]:::l2
    B --> B4["Đường thẳng → song<br/>song hoặc trùng"]:::l2

    C --> C1["Đoạn thẳng a →<br/>|k|a"]:::l3
    C --> C2["★ Đường tròn R<br/>→ |k|R, tâm là<br/>ảnh của tâm"]:::l3
    C --> C3["Tam giác → đồng<br/>dạng tỉ số |k|"]:::l3
    C --> C4["Diện tích nhân k²"]:::l3

    D --> D1["Tranh Đông Hồ phóng<br/>to"]:::l4
    D --> D2["Quỹ tích trọng tâm<br/>(Ví dụ 3)"]:::l4
    D --> D3["Phóng to, thu nhỏ<br/>ảnh"]:::l4
    D --> D4["Ruộng bậc thang (Vận<br/>dụng 2)"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_cd1bai6_t11.html>

---

### Toán 11 – Chuyên đề 1, Bài 7. Phép đồng dạng *(Tiết 12 (chuyên đề))*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>CĐ1<BR/>–<BR/>BÀI<BR/>7<BR/>PHÉP<BR/>ĐỒNG<BR/>DẠNG"]:::root
    G --> A["① Định nghĩa"]:::n1
    G --> B["② Hợp thành"]:::n2
    G --> C["③ Hai hình đồng<br/>dạng"]:::n3
    G --> D["④ Thực tiễn"]:::n4

    A --> A1["★ M′N′ = k·MN,<br/>k > 0"]:::l1
    A --> A2["k: tỉ số đồng<br/>dạng"]:::l1
    A --> A3["Phép dời hình: k<br/>= 1"]:::l1
    A --> A4["Phép vị tự tỉ<br/>số t: k =<br/>|t|"]:::l1

    B --> B1["★ Dời hình rồi<br/>vị tự V(O, k):<br/>tỉ số |k|"]:::l2
    B --> B2["Tỉ số k₁ rồi<br/>k₂: tỉ số k₁·k₂"]:::l2
    B --> B3["Ví dụ: đối xứng<br/>trục d rồi V(O;<br/>–2)"]:::l2
    B --> B4["Quỹ tích: P thuộc<br/>đường thẳng cố định"]:::l2

    C --> C1["Có phép đồng dạng<br/>biến H thành H′"]:::l3
    C --> C2["★ Đồng dạng là<br/>quan hệ hai chiều"]:::l3
    C --> C3["Tam giác: các cạnh<br/>tỉ lệ"]:::l3
    C --> C4["Góc được bảo toàn"]:::l3

    D --> D1["Ảnh Dinh Thống Nhất"]:::l4
    D --> D2["Thác Bản Giốc"]:::l4
    D --> D3["Bản đồ, bản vẽ<br/>tỉ lệ"]:::l4
    D --> D4["Bông tuyết Koch, fractal"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_cd1bai7_t11.html>

---

### Toán 11 – Bài tập cuối chuyên đề 1. Phép biến hình phẳng *(Tiết 13 (chuyên đề))*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>TẬP<BR/>CUỐI<BR/>CHUYÊN<BR/>ĐỀ<BR/>1<BR/>PHÉP<BR/>BIẾN<BR/>HÌNH<BR/>PHẲNG"]:::root
    G --> A["① Phép dời hình"]:::n1
    G --> B["② Phép vị tự"]:::n2
    G --> C["③ Phép đồng dạng"]:::n3
    G --> D["④ Vận dụng"]:::n4

    A --> A1["Tịnh tiến: M′ =<br/>M + u"]:::l1
    A --> A2["Đối xứng trục, đối<br/>xứng tâm"]:::l1
    A --> A3["Phép quay tâm O<br/>góc α"]:::l1
    A --> A4["★ Bảo toàn khoảng<br/>cách"]:::l1

    B --> B1["★ OM′ = k·OM"]:::l2
    B --> B2["Đường tròn: tâm ảnh,<br/>bán kính |k|R"]:::l2
    B --> B3["Đường thẳng → song<br/>song hoặc trùng"]:::l2
    B --> B4["Quỹ tích: ảnh của<br/>đường cố định"]:::l2

    C --> C1["★ M′N′ = k·MN,<br/>k > 0"]:::l3
    C --> C2["Dời hình rồi vị<br/>tự"]:::l3
    C --> C3["Hai hình đồng dạng"]:::l3
    C --> C4["Tỉ lệ bản đồ,<br/>ảnh chụp"]:::l3

    D --> D1["★ MA + MB<br/>nhỏ nhất: dùng đối<br/>xứng trục"]:::l4
    D --> D2["AE + BF nhỏ<br/>nhất: tịnh tiến, đối<br/>xứng"]:::l4
    D --> D3["Quỹ tích điểm (1.32,<br/>1.33)"]:::l4
    D --> D4["Nhận biết hình đồng<br/>dạng"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_btcccd1_t11.html>

---

### Toán 11 – Chuyên đề 2, Bài 8. Một vài khái niệm cơ bản *(Tiết 15–17 (chuyên đề))*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>CĐ2<BR/>–<BR/>BÀI<BR/>8<BR/>MỘT<BR/>VÀI<BR/>KHÁI<BR/>NIỆM<BR/>CƠ<BR/>BẢN<BR/>CỦA<BR/>ĐỒ<BR/>THỊ"]:::root
    G --> A["① Đồ thị"]:::n1
    G --> B["② Bậc của đỉnh"]:::n2
    G --> C["③ Đường đi, chu<br/>trình"]:::n3
    G --> D["④ Liên thông"]:::n4

    A --> A1["G = (V, E):<br/>đỉnh, cạnh"]:::l1
    A --> A2["Khuyên, hai đỉnh kề<br/>nhau"]:::l1
    A --> A3["★ Đơn đồ thị,<br/>đa đồ thị"]:::l1
    A --> A4["Đầy đủ Kₙ: n(n<br/>– 1) : 2<br/>cạnh"]:::l1

    B --> B1["Đỉnh bậc n: đầu<br/>mút của n cạnh"]:::l2
    B --> B2["Bậc 0: cô lập;<br/>bậc 1: treo"]:::l2
    B --> B3["★ Tổng các bậc<br/>= 2 × số<br/>cạnh"]:::l2
    B --> B4["Số đỉnh bậc lẻ<br/>là số chẵn"]:::l2

    C --> C1["Dãy cạnh nối tiếp"]:::l3
    C --> C2["Chu trình: đường đi<br/>khép kín"]:::l3
    C --> C3["Độ dài: số cạnh"]:::l3
    C --> C4["Sơ cấp, đơn giản"]:::l3

    D --> D1["★ Mọi cặp đỉnh<br/>có đường đi nối"]:::l4
    D --> D2["Cầu, thành phần liên<br/>thông"]:::l4
    D --> D3["2n đỉnh, bậc ≥<br/>n: liên thông"]:::l4
    D --> D4["Bắt tay, giải đấu,<br/>mạng đường"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_cd2bai8_t11.html>

---

### Toán 11 – Chuyên đề 2, Bài 9. Đường đi Euler và đường đi Hamilton *(Tiết 18–20 (chuyên đề))*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>CĐ2<BR/>–<BR/>BÀI<BR/>9<BR/>ĐƯỜNG<BR/>ĐI<BR/>EULER<BR/>VÀ<BR/>ĐƯỜNG<BR/>ĐI<BR/>HAMILTON"]:::root
    G --> A["① Đường đi Euler"]:::n1
    G --> B["② Đường đi Hamilton"]:::n2
    G --> C["③ Điều kiện đủ"]:::n3
    G --> D["④ Ứng dụng"]:::n4

    A --> A1["Qua mọi cạnh, mỗi<br/>cạnh một lần"]:::l1
    A --> A2["★ Chu trình Euler:<br/>liên thông, mọi bậc<br/>chẵn"]:::l1
    A --> A3["★ Đường đi Euler<br/>A → B: chỉ<br/>A, B bậc lẻ"]:::l1
    A --> A4["Vẽ hình bằng một<br/>nét liền"]:::l1

    B --> B1["Qua mọi đỉnh, mỗi<br/>đỉnh một lần"]:::l2
    B --> B2["Chu trình Hamilton: sơ<br/>cấp, chứa mọi đỉnh"]:::l2
    B --> B3["Đỉnh bậc 2: phải<br/>đi qua cả hai<br/>cạnh"]:::l2
    B --> B4["Không có tiêu chuẩn<br/>cần và đủ"]:::l2

    C --> C1["★ Ore: không kề<br/>nhau, tổng bậc ≥<br/>n"]:::l3
    C --> C2["Dirac: mọi bậc ≥<br/>n : 2"]:::l3
    C --> C3["Bậc ≥ (n –<br/>1) : 2: có<br/>đường đi Hamilton"]:::l3
    C --> C4["Kₙ (n ≥ 3)<br/>có chu trình Hamilton"]:::l3

    D --> D1["Bảy cây cầu Königsberg"]:::l4
    D --> D2["Đi qua mọi tuyến<br/>đường: thu gom rác"]:::l4
    D --> D3["Tham quan mọi điểm<br/>du lịch"]:::l4
    D --> D4["Euler – cha đẻ<br/>lí thuyết đồ thị"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_cd2bai9_t11.html>

### Toán 11 – Chuyên đề 2, Bài 10. Bài toán tìm đường đi tối ưu trong một vài trường hợp đơn giản *(Tiết 21–23 (chuyên đề))*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>CĐ2 – BÀI 10<br/>Đường đi tối ưu"]:::root
    G --> A["① Đồ thị có trọng số"]:::n1
    G --> B["② Đường đi ngắn nhất"]:::n2
    G --> C["③ Bài toán người đưa thư"]:::n3
    G --> D["④ Ứng dụng"]:::n4

    A --> A1["Liên thông, mỗi cạnh gắn số không âm"]:::l1
    A --> A2["Trọng số: độ dài, thời gian, chi phí"]:::l1
    A --> A3["Mọi trọng số bằng 1: đếm số cạnh"]:::l1

    B --> B1["★ l(A) = 0; gắn nhãn tạm thời cho đỉnh kề"]:::l2
    B --> B2["Chọn nhãn tạm thời nhỏ nhất → vĩnh viễn"]:::l2
    B --> B3["Lần ngược: l(V) − l(U) = trọng số UV"]:::l2
    B --> B4["Thuật toán Dijkstra"]:::l2

    C --> C1["Chu trình qua mọi cạnh, tổng nhỏ nhất"]:::l3
    C --> C2["★ Mọi bậc chẵn: chu trình Euler"]:::l3
    C --> C3["★ Hai đỉnh lẻ: Euler + đường ngắn nhất về"]:::l3
    C --> C4["Tổng quát: bài toán khó"]:::l3

    D --> D1["Bản đồ số, chỉ đường"]:::l4
    D --> D2["Giao hàng, thu gom rác"]:::l4
    D --> D3["Tiết kiệm nhiên liệu, thời gian"]:::l4
    D --> D4["Bảo vệ thông tin vị trí"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_cd2bai10_t11.html>

### Toán 11 – Bài tập cuối chuyên đề 2. Lí thuyết đồ thị *(Tiết 24 (chuyên đề))*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI TẬP CUỐI<br/>CHUYÊN ĐỀ 2<br/>Lí thuyết đồ thị"]:::root
    G --> A["① Khái niệm"]:::n1
    G --> B["② Bậc của đỉnh"]:::n2
    G --> C["③ Euler – Hamilton"]:::n3
    G --> D["④ Đường đi tối ưu"]:::n4

    A --> A1["Đỉnh, cạnh, khuyên"]:::l1
    A --> A2["Đơn đồ thị, đa đồ thị"]:::l1
    A --> A3["★ Kₙ có n(n − 1)/2 cạnh"]:::l1
    A --> A4["Liên thông, cầu"]:::l1

    B --> B1["★ Tổng các bậc = 2 × số cạnh"]:::l2
    B --> B2["Số đỉnh bậc lẻ là số chẵn"]:::l2
    B --> B3["Chứng minh không tồn tại"]:::l2
    B --> B4["Bài 2.21, 2.22"]:::l2

    C --> C1["★ Chu trình Euler ⇔ mọi bậc chẵn"]:::l3
    C --> C2["Đường đi Euler: đúng 2 đỉnh bậc lẻ"]:::l3
    C --> C3["Ore, Dirac: điều kiện đủ"]:::l3
    C --> C4["Bài 2.25, 2.26"]:::l3

    D --> D1["Đường đi ngắn nhất"]:::l4
    D --> D2["★ Người đưa thư: Euler + đường ngắn nhất"]:::l4
    D --> D3["Bài 2.27, 2.28"]:::l4
    D --> D4["Thu gom rác, tham quan"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_btcccd2_t11.html>

### Toán 11 – Chuyên đề 3, Bài 11. Hình chiếu vuông góc và hình chiếu trục đo *(Tiết 27–30 (chuyên đề))*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>CĐ3 – BÀI 11<br/>Hình chiếu vuông góc<br/>và hình chiếu trục đo"]:::root
    G --> A["① Hình biểu diễn"]:::n1
    G --> B["② Ba hình chiếu vuông góc"]:::n2
    G --> C["③ Mối liên hệ"]:::n3
    G --> D["④ Hình chiếu trục đo"]:::n4

    A --> A1["Hình chiếu của 𝓗 lên mặt phẳng"]:::l1
    A --> A2["Chiếu vuông góc → hình chiếu vuông góc"]:::l1
    A --> A3["Chiếu song song → hình chiếu trục đo"]:::l1
    A --> A4["Chiếu xuyên tâm → phối cảnh"]:::l1

    B --> B1["★ (P₁) đứng – (P₂) bằng – (P₃) cạnh"]:::l2
    B --> B2["Nhìn từ trước, từ trên, từ trái"]:::l2
    B --> B3["Phương pháp chiếu góc thứ nhất"]:::l2
    B --> B4["Trung điểm → trung điểm"]:::l2

    C --> C1["★ A₁A₂ ⊥ Ox, A₁A₃ ⊥ Oz"]:::l3
    C --> C2["d(A₃, Oz) = d(A₂, Ox)"]:::l3
    C --> C3["Biết 2 hình chiếu → hình chiếu thứ 3"]:::l3
    C --> C4["Vật thể đơn giản: vẽ 2 hình chiếu"]:::l3

    D --> D1["Phương chiếu không song song mặt nào"]:::l4
    D --> D2["Trục đo, góc trục đo"]:::l4
    D --> D3["★ Hệ số biến dạng p, q, r"]:::l4
    D --> D4["★ Vuông góc đều: góc 120°, p = q = r = 1"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_cd3bai11_t11.html>

### Toán 11 – Chuyên đề 3, Bài 12. Bản vẽ kĩ thuật *(Tiết 31–33 (chuyên đề))*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>CĐ3 – BÀI 12<br/>Bản vẽ kĩ thuật"]:::root
    G --> A["① Tiêu chuẩn bản vẽ"]:::n1
    G --> B["② Nét vẽ – kích thước"]:::n2
    G --> C["③ Nguyên tắc cơ bản"]:::n3
    G --> D["④ Đọc và lập bản vẽ"]:::n4

    A --> A1["Khổ giấy A0 – A4"]:::l1
    A --> A2["★ Khung bản vẽ: trái 20 mm, còn lại 10 mm"]:::l1
    A --> A3["Khung tên: góc dưới bên phải"]:::l1
    A --> A4["Tỉ lệ; kích thước ghi là kích thước thực"]:::l1

    B --> B1["Liền đậm: cạnh thấy"]:::l2
    B --> B2["Đứt mảnh: cạnh khuất"]:::l2
    B --> B3["Liền mảnh: kích thước, đường dóng"]:::l2
    B --> B4["Gạch dài chấm mảnh: đường tâm"]:::l2

    C --> C1["★ Phản chuyển: xác định duy nhất hình dạng"]:::l3
    C --> C2["★ Đầy đủ: đủ mọi kích thước"]:::l3
    C --> C3["2 – 3 hình chiếu là đủ với vật đơn giản"]:::l3

    D --> D1["Đọc: khung tên → hình biểu diễn → kích thước → yêu cầu kĩ thuật"]:::l4
    D --> D2["Lập: 6 bước"]:::l4
    D --> D3["Phân tích khối → chọn hướng chiếu → vẽ"]:::l4
    D --> D4["Vẽ trục đo → khung tên"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_cd3bai12_t11.html>

### Toán 11 – Bài tập cuối chuyên đề 3. Một số yếu tố vẽ kĩ thuật *(Tiết 34 (chuyên đề))*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI TẬP CUỐI<br/>CHUYÊN ĐỀ 3<br/>Vẽ kĩ thuật"]:::root
    G --> A["① Hình chiếu vuông góc"]:::n1
    G --> B["② Hình chiếu trục đo"]:::n2
    G --> C["③ Bản vẽ kĩ thuật"]:::n3

    A --> A1["Đứng – bằng – cạnh"]:::l1
    A --> A2["Ít tính lập thể, thường một mặt"]:::l1
    A --> A3["Biết 2 hình chiếu → hình chiếu thứ 3"]:::l1
    A --> A4["★ AB² = (A₁B₁² + A₂B₂² + A₃B₃²) : 2"]:::l1

    B --> B1["Phép chiếu song song, có tính lập thể"]:::l2
    B --> B2["Thể hiện nhiều mặt"]:::l2
    B --> B3["★ Vuông góc đều: 120°, hệ số 1"]:::l2
    B --> B4["Hệ số biến dạng có thể > 1"]:::l2

    C --> C1["Khổ giấy, khung tên, tỉ lệ, nét, chữ, kích thước"]:::l3
    C --> C2["★ Phản chuyển – đầy đủ"]:::l3
    C --> C3["Đọc: khung tên → hình → kích thước → yêu cầu"]:::l3
    C --> C4["Lập: 6 bước"]:::l3

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_btcccd3_t11.html>





---

## 📌 Sơ đồ tư duy từng bài – Toán 12

### Toán 12 – Bài 1. Tính đơn điệu và Cực trị *(Tiết 1–6)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>1<BR/>·<BR/>TOÁN<BR/>12<BR/>TÍNH<BR/>ĐƠN<BR/>ĐIỆU<BR/>&<BR/>CỰC<BR/>TRỊ"]:::root
    G --> A["① Tính đơn điệu<br/>hàm số"]:::n1
    G --> B["② Cực trị<br/>hàm số"]:::n2
    G --> C["③ Quy tắc<br/>tìm cực trị"]:::n3
    G --> D["④ Ứng dụng<br/>thực tiễn"]:::n4

    A --> A1["Đồng biến trên (a;b):<br/>y'>0"]:::l1
    A --> A2["Nghịch biến trên (a;b):<br/>y'<0"]:::l1
    A --> A3["Lập bảng biến thiên"]:::l1
    A --> A4["Tìm khoảng đơn điệu:<br/>giải y'=0"]:::l1

    B --> B1["Cực đại: y' đổi<br/>dấu + → −"]:::l2
    B --> B2["Cực tiểu: y' đổi<br/>dấu − → +"]:::l2
    B --> B3["y' không đổi dấu:<br/>không cực trị"]:::l2

    C --> C1["Quy tắc 1 (dấu<br/>y'): BBT"]:::l3
    C --> C2["Quy tắc 2 (y''):<br/>y'(x₀)=0, y''(x₀)>0 → Cực<br/>tiểu"]:::l3

    D --> D1["Bài toán tối ưu:<br/>hộp, bể chứa"]:::l4
    D --> D2["Tìm m để hàm<br/>số có/không có cực<br/>trị"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai1_t12.html>

---

### Toán 12 – Bài 2. GTLN – GTNN của hàm số *(Tiết 7–10)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>2<BR/>·<BR/>TOÁN<BR/>12<BR/>GTLN<BR/>–<BR/>GTNN<BR/>HÀM<BR/>SỐ"]:::root
    G --> A["① GTLN, GTNN<br/>trên [a;b]"]:::n1
    G --> B["② GTLN, GTNN<br/>trên ℝ"]:::n2
    G --> C["③ Bài toán<br/>tối ưu hóa"]:::n3
    G --> D["④ Ứng dụng<br/>thực tiễn"]:::n4

    A --> A1["Tìm x₀: y'(x₀)=0 trong<br/>(a;b)"]:::l1
    A --> A2["So sánh f(a), f(b)<br/>và f(x₀)"]:::l1
    A --> A3["Max = giá trị<br/>lớn nhất trong bảng"]:::l1

    B --> B1["Nếu có duy nhất<br/>cực đại → GTLN"]:::l2
    B --> B2["Nếu có duy nhất<br/>cực tiểu → GTNN"]:::l2
    B --> B3["Hàm bậc 3: không<br/>có GTLN/GTNN trên ℝ"]:::l2

    C --> C1["Đặt biến: x là<br/>ẩn điều chỉnh được"]:::l3
    C --> C2["Lập hàm mục tiêu<br/>f(x)"]:::l3
    C --> C3["Tìm GTLN/GTNN của f<br/>trên [a;b]"]:::l3

    D --> D1["Thiết kế hộp, bể<br/>chứa tối ưu"]:::l4
    D --> D2["Cấp nước, tưới cà<br/>phê địa phương"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai2_t12.html>

---

### Toán 12 – Bài 3. Đường tiệm cận *(Tiết 11–13)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>3<BR/>·<BR/>TOÁN<BR/>12<BR/>ĐƯỜNG<BR/>TIỆM<BR/>CẬN"]:::root
    G --> A["① Tiệm cận<br/>ngang"]:::n1
    G --> B["② Tiệm cận<br/>đứng"]:::n2
    G --> C["③ Tiệm cận<br/>xiên"]:::n3
    G --> D["④ Số tiệm cận<br/>& bài tập"]:::n4

    A --> A1["lim f(x) = b<br/>(x→±∞) → y=b"]:::l1
    A --> A2["Phân thức bậc bằng<br/>nhau: y = a/c"]:::l1
    A --> A3["Ví dụ: y=(2x+1)/(x−3) →<br/>y=2"]:::l1

    B --> B1["lim f(x) = ±∞<br/>(x→x₀) → x=x₀"]:::l2
    B --> B2["Điểm làm mẫu =<br/>0, tử ≠ 0"]:::l2
    B --> B3["Ví dụ: y=1/(x−2) →<br/>x=2"]:::l2

    C --> C1["f(x)/(x) → k ≠<br/>0 khi x→±∞"]:::l3
    C --> C2["b = lim[f(x)−kx]"]:::l3
    C --> C3["Chia đa thức tìm<br/>dạng xiên"]:::l3

    D --> D1["Đếm tiệm cận, vẽ<br/>đồ thị đủ TC"]:::l4
    D --> D2["Tìm m để đồ<br/>thị có TC đứng/ngang"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai3_t12.html>

---

### Toán 12 – Bài 4. Khảo sát hàm số *(Tiết 14–18)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>4<BR/>·<BR/>TOÁN<BR/>12<BR/>KHẢO<BR/>SÁT<BR/>HÀM<BR/>SỐ"]:::root
    G --> A["① Sơ đồ 5<br/>bước<br/>khảo sát"]:::n1
    G --> B["② Hàm bậc ba<br/>y = ax³+bx²+cx+d"]:::n2
    G --> C["③ Phân thức<br/>y = (ax+b)/(cx+d)"]:::n3
    G --> D["④ Phân thức<br/>y = (ax²+bx+c)/(px+q)"]:::n4

    A --> A1["① TXĐ"]:::l1
    A --> A2["② y': khoảng đơn<br/>điệu, cực trị"]:::l1
    A --> A3["③ Giới hạn &<br/>tiệm cận"]:::l1
    A --> A4["④ BBT · ⑤<br/>Vẽ đồ thị"]:::l1

    B --> B1["Δ' > 0 →<br/>2 cực trị"]:::l2
    B --> B2["Δ' ≤ 0 →<br/>không cực trị"]:::l2
    B --> B3["Tâm đối xứng I(x_I;<br/>y_I)"]:::l2

    C --> C1["TC đứng: x =<br/>−d/c"]:::l3
    C --> C2["TC ngang: y =<br/>a/c"]:::l3
    C --> C3["Không có cực trị"]:::l3

    D --> D1["TC đứng: x =<br/>−q/p"]:::l4
    D --> D2["TC xiên: chia đa<br/>thức"]:::l4
    D --> D3["Có thể có cực<br/>trị"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai4_t12.html>

---

### Toán 12 – Bài 6. Vectơ trong không gian *(Tiết 28–33)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>6<BR/>VECTƠ<BR/>TRONG<BR/>KHÔNG<BR/>GIAN"]:::root
    G --> A["① Khái niệm"]:::n1
    G --> B["② Tổng, hiệu"]:::n2
    G --> C["③ Tích với một<br/>số"]:::n3
    G --> D["④ Tích vô hướng"]:::n4

    A --> A1["Đoạn thẳng có hướng"]:::l1
    A --> A2["Cùng phương: giá song<br/>song hoặc trùng"]:::l1
    A --> A3["★ Bằng nhau: cùng<br/>độ dài, cùng hướng"]:::l1
    A --> A4["Vectơ-không"]:::l1

    B --> B1["Quy tắc ba điểm"]:::l2
    B --> B2["Quy tắc hình bình<br/>hành"]:::l2
    B --> B3["★ Quy tắc hình<br/>hộp"]:::l2
    B --> B4["OB – OA =<br/>AB"]:::l2

    C --> C1["k > 0 cùng<br/>hướng, k < 0<br/>ngược hướng"]:::l3
    C --> C2["Độ dài |k|·|a|"]:::l3
    C --> C3["★ a, b cùng<br/>phương ⇔ a =<br/>kb"]:::l3
    C --> C4["Trọng tâm tam giác,<br/>tứ diện"]:::l3

    D --> D1["Góc (a, b) từ<br/>0° đến 180°"]:::l4
    D --> D2["★ a·b = |a|·|b|·cos(a,<br/>b)"]:::l4
    D --> D3["a ⊥ b ⇔<br/>a·b = 0"]:::l4
    D --> D4["Công A = F·MN"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai6_t12.html>

---

### Toán 12 – Bài 7. Hệ trục toạ độ trong không gian *(Tiết 34–36)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>7<BR/>HỆ<BR/>TRỤC<BR/>TOẠ<BR/>ĐỘ<BR/>TRONG<BR/>KHÔNG<BR/>GIAN"]:::root
    G --> A["① Hệ toạ độ<br/>Oxyz"]:::n1
    G --> B["② Toạ độ điểm"]:::n2
    G --> C["③ Toạ độ vectơ"]:::n3
    G --> D["④ Thực tiễn"]:::n4

    A --> A1["Ox, Oy, Oz đôi<br/>một vuông góc"]:::l1
    A --> A2["Vectơ đơn vị i,<br/>j, k"]:::l1
    A --> A3["Mặt phẳng (Oxy), (Oyz),<br/>(Ozx)"]:::l1
    A --> A4["★ Gốc toạ độ<br/>O"]:::l1

    B --> B1["★ OM = xi<br/>+ yj + zk<br/>⇔ M(x; y; z)"]:::l2
    B --> B2["Hoành độ, tung độ,<br/>cao độ"]:::l2
    B --> B3["Chiếu lên Ox: (x;<br/>0; 0)"]:::l2
    B --> B4["Chiếu lên (Oxy): (x;<br/>y; 0)"]:::l2

    C --> C1["★ a = xi<br/>+ yj + zk<br/>⇔ a = (x;<br/>y; z)"]:::l3
    C --> C2["i(1;0;0), j(0;1;0), k(0;0;1)"]:::l3
    C --> C3["Bằng nhau ⇔ toạ<br/>độ bằng nhau"]:::l3
    C --> C4["★ MN = (xN<br/>– xM; yN –<br/>yM; zN – zM)"]:::l3

    D --> D1["Vị trí bóng đèn<br/>trong phòng"]:::l4
    D --> D2["Độ dịch chuyển máy<br/>bay"]:::l4
    D --> D3["Toạ độ cầu"]:::l4
    D --> D4["Đỉnh hình hộp, lăng<br/>trụ"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai7_t12.html>

---

### Toán 12 – Bài 8. Biểu thức toạ độ của các phép toán vectơ *(Tiết 37–39)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>8<BR/>BIỂU<BR/>THỨC<BR/>TOẠ<BR/>ĐỘ<BR/>CÁC<BR/>PHÉP<BR/>TOÁN<BR/>VECTƠ"]:::root
    G --> A["① Cộng, trừ, nhân<br/>số"]:::n1
    G --> B["② Trung điểm, trọng<br/>tâm"]:::n2
    G --> C["③ Tích vô hướng"]:::n3
    G --> D["④ Thực tiễn"]:::n4

    A --> A1["★ a ± b<br/>= (x ± x';<br/>y ± y'; z<br/>± z')"]:::l1
    A --> A2["ka = (kx; ky;<br/>kz)"]:::l1
    A --> A3["Cùng phương: a =<br/>kb"]:::l1
    A --> A4["Vectơ đối: (–x; –y;<br/>–z)"]:::l1

    B --> B1["★ Trung điểm: trung<br/>bình cộng toạ độ<br/>2 điểm"]:::l2
    B --> B2["★ Trọng tâm: trung<br/>bình cộng toạ độ<br/>3 đỉnh"]:::l2
    B --> B3["Tìm đỉnh còn lại"]:::l2
    B --> B4["Kiểm tra thẳng hàng"]:::l2

    C --> C1["★ a·b = xx'<br/>+ yy' + zz'"]:::l3
    C --> C2["a ⊥ b ⇔<br/>xx' + yy' +<br/>zz' = 0"]:::l3
    C --> C3["|a| = √(x² +<br/>y² + z²)"]:::l3
    C --> C4["cos(a, b) = a·b<br/>: (|a|·|b|)"]:::l3

    D --> D1["Độ dài AB, chu<br/>vi, góc"]:::l4
    D --> D2["Vị trí máy bay<br/>theo radar"]:::l4
    D --> D3["Khoảng cách khinh khí<br/>cầu"]:::l4
    D --> D4["Kích thước nhà gỗ"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai8_t12.html>

---

### Toán 12 – Bài tập cuối Chương II. Vectơ và hệ trục toạ độ trong không gian *(Tiết 40–41)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>CHƯƠNG<BR/>II<BR/>VECTƠ<BR/>VÀ<BR/>HỆ<BR/>TRỤC<BR/>TOẠ<BR/>ĐỘ<BR/>TRONG<BR/>KHÔNG<BR/>GIAN"]:::root
    G --> A["① Vectơ trong không<br/>gian"]:::n1
    G --> B["② Hệ trục toạ<br/>độ"]:::n2
    G --> C["③ Biểu thức toạ<br/>độ"]:::n3
    G --> D["④ Thực tiễn"]:::n4

    A --> A1["Bằng nhau, đối nhau"]:::l1
    A --> A2["★ Quy tắc ba<br/>điểm, hình hộp"]:::l1
    A --> A3["Trọng tâm tam giác,<br/>tứ diện"]:::l1
    A --> A4["★ a·b = |a|·|b|·cos(a,<br/>b)"]:::l1

    B --> B1["Oxyz, i, j, k"]:::l2
    B --> B2["★ M(x; y; z)<br/>⇔ OM = xi<br/>+ yj + zk"]:::l2
    B --> B3["Hình chiếu trên trục,<br/>mặt phẳng"]:::l2
    B --> B4["MN = (xN –<br/>xM; …)"]:::l2

    C --> C1["Cộng, trừ, nhân số<br/>theo từng toạ độ"]:::l3
    C --> C2["★ Trung điểm, trọng<br/>tâm"]:::l3
    C --> C3["★ a·b = xx'<br/>+ yy' + zz'"]:::l3
    C --> C4["Độ dài, góc, vuông<br/>góc"]:::l3

    D --> D1["Lực, vận tốc, công"]:::l4
    D --> D2["Vị trí đèn, camera,<br/>drone"]:::l4
    D --> D3["Máy bay, radar"]:::l4
    D --> D4["Nhà kho, phòng học"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_chuong2_t12.html>

---

### Toán 12 – Bài 9. Khoảng biến thiên và khoảng tứ phân vị *(Tiết 42)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>9<BR/>KHOẢNG<BR/>BIẾN<BR/>THIÊN<BR/>VÀ<BR/>KHOẢNG<BR/>TỨ<BR/>PHÂN<BR/>VỊ"]:::root
    G --> A["① Khoảng biến thiên"]:::n1
    G --> B["② Tứ phân vị"]:::n2
    G --> C["③ Khoảng tứ phân<br/>vị"]:::n3
    G --> D["④ Ứng dụng"]:::n4

    A --> A1["★ R = a(k+1)<br/>– a1"]:::l1
    A --> A2["Nhóm đầu, nhóm cuối<br/>có tần số ><br/>0"]:::l1
    A --> A3["Xấp xỉ R của<br/>mẫu gốc (lớn hơn)"]:::l1
    A --> A4["Bị ảnh hưởng bởi<br/>giá trị bất thường"]:::l1

    B --> B1["Xác định nhóm chứa<br/>Qr"]:::l2
    B --> B2["★ Qr = ap<br/>+ (rn/4 – cộng<br/>dồn trước) : mp<br/>· h"]:::l2
    B --> B3["Q1, Q2, Q3"]:::l2
    B --> B4["n = m1 +<br/>… + mk"]:::l2

    C --> C1["★ ΔQ = Q3<br/>– Q1"]:::l3
    C --> C2["Đo phân tán nửa<br/>giữa"]:::l3
    C --> C3["Không bị ảnh hưởng<br/>giá trị bất thường"]:::l3
    C --> C4["Càng lớn càng phân<br/>tán"]:::l3

    D --> D1["So sánh nhiệt độ<br/>hai tháng"]:::l4
    D --> D2["Thời gian chờ khám<br/>bệnh"]:::l4
    D --> D3["Thu nhập, chiều cao"]:::l4
    D --> D4["Năng suất cà phê"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai9_t12.html>

---

### Toán 12 – Bài 10. Phương sai và độ lệch chuẩn *(Tiết 43–44)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>10<BR/>PHƯƠNG<BR/>SAI<BR/>VÀ<BR/>ĐỘ<BR/>LỆCH<BR/>CHUẨN"]:::root
    G --> A["① Phương sai"]:::n1
    G --> B["② Độ lệch chuẩn"]:::n2
    G --> C["③ Độ rủi ro"]:::n3
    G --> D["④ Thực tiễn"]:::n4

    A --> A1["Giá trị đại diện<br/>xi = (ai +<br/>ai+1) : 2"]:::l1
    A --> A2["★ s² = [m1(x1<br/>– x̄)² + …<br/>+ mk(xk – x̄)²]<br/>: n"]:::l1
    A --> A3["s² = (m1x1² +<br/>… + mkxk²) :<br/>n – x̄²"]:::l1
    A --> A4["Ŝ²: chia cho n<br/>– 1"]:::l1

    B --> B1["★ s = √s²"]:::l2
    B --> B2["Cùng đơn vị với<br/>số liệu"]:::l2
    B --> B3["Càng lớn càng phân<br/>tán"]:::l2
    B --> B4["Xấp xỉ cho mẫu<br/>gốc"]:::l2

    C --> C1["Độ lệch chuẩn của<br/>lợi nhuận"]:::l3
    C --> C2["★ s càng lớn<br/>càng rủi ro"]:::l3
    C --> C3["Trung bình khác nhiều:<br/>không dùng s"]:::l3
    C --> C4["Hệ số biến thiên<br/>CV = s :<br/>x̄"]:::l3

    D --> D1["Máy đo độ ẩm"]:::l4
    D --> D2["Cân nặng khi ăn<br/>kiêng"]:::l4
    D --> D3["Đầu tư lĩnh vực<br/>A, B"]:::l4
    D --> D4["Cà phê hay hồ<br/>tiêu"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai10_t12.html>

---

### Toán 12 – Bài tập cuối Chương III. Các số đặc trưng đo mức độ phân tán *(Tiết 45)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>CHƯƠNG<BR/>III<BR/>CÁC<BR/>SỐ<BR/>ĐẶC<BR/>TRƯNG<BR/>ĐO<BR/>MỨC<BR/>ĐỘ<BR/>PHÂN<BR/>TÁN"]:::root
    G --> A["① Khoảng biến thiên"]:::n1
    G --> B["② Khoảng tứ phân<br/>vị"]:::n2
    G --> C["③ Phương sai, độ<br/>lệch chuẩn"]:::n3
    G --> D["④ Ứng dụng"]:::n4

    A --> A1["★ R = a(k+1)<br/>– a1"]:::l1
    A --> A2["Dễ tính"]:::l1
    A --> A3["Bị ảnh hưởng giá<br/>trị bất thường"]:::l1
    A --> A4["Xấp xỉ R mẫu<br/>gốc"]:::l1

    B --> B1["Nhóm chứa Qr, công<br/>thức Qr"]:::l2
    B --> B2["★ ΔQ = Q3<br/>– Q1"]:::l2
    B --> B3["Không bị ảnh hưởng<br/>giá trị bất thường"]:::l2
    B --> B4["Phát hiện giá trị<br/>bất thường"]:::l2

    C --> C1["Giá trị đại diện,<br/>x̄"]:::l3
    C --> C2["★ s² = Σmi<br/>xi² : n –<br/>x̄²"]:::l3
    C --> C3["★ s = √s²,<br/>cùng đơn vị"]:::l3
    C --> C4["Đo phân tán quanh<br/>x̄"]:::l3

    D --> D1["So sánh độ ổn<br/>định"]:::l4
    D --> D2["Đo độ rủi ro<br/>đầu tư"]:::l4
    D --> D3["Trung bình khác nhiều:<br/>dùng CV"]:::l4
    D --> D4["Số liệu sản xuất<br/>ở địa phương"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_chuong3_t12.html>

---

### Toán 12 – Ôn tập kiểm tra cuối kì I *(Tiết 46–47)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>ÔN TẬP<BR/>CUỐI KÌ I"]:::root
    G --> A["① Chương I –<br/>Hàm số"]:::n1
    G --> B["② Chương II –<br/>Vectơ"]:::n2
    G --> C["③ Chương III –<br/>Thống kê"]:::n3
    G --> D["④ Đề cuối kì<br/>90 phút"]:::n4

    A --> A1["★ Đơn điệu, cực<br/>trị: dấu f'"]:::l1
    A --> A2["GTLN – GTNN trên<br/>đoạn"]:::l1
    A --> A3["Tiệm cận đứng, ngang,<br/>xiên"]:::l1
    A --> A4["Khảo sát, bài toán<br/>tối ưu"]:::l1

    B --> B1["Quy tắc ba điểm,<br/>hình hộp"]:::l2
    B --> B2["★ Toạ độ điểm,<br/>vectơ trong Oxyz"]:::l2
    B --> B3["★ a·b = xx'<br/>+ yy' + zz'"]:::l2
    B --> B4["Trung điểm, trọng tâm,<br/>độ dài, góc"]:::l2

    C --> C1["Khoảng biến thiên R"]:::l3
    C --> C2["★ ΔQ = Q3<br/>– Q1"]:::l3
    C --> C3["★ s² = Σmi<br/>xi² : n –<br/>x̄², s = √s²"]:::l3
    C --> C4["So sánh phân tán,<br/>rủi ro"]:::l3

    D --> D1["Phần I: 12 câu<br/>(3 điểm)"]:::l4
    D --> D2["Phần II: 4 câu<br/>đúng – sai (4<br/>điểm)"]:::l4
    D --> D3["Phần III: 6 câu<br/>trả lời ngắn (3<br/>điểm)"]:::l4
    D --> D4["Phạm vi Bài 1<br/>– Bài 10"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_ontapck1_t12.html>

---

### Toán 12 – Thực hành: Khảo sát và vẽ đồ thị hàm số với GeoGebra *(Tiết 50–51)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>THỰC<BR/>HÀNH<BR/>KHẢO<BR/>SÁT<BR/>HÀM<BR/>SỐ<BR/>VỚI<BR/>GEOGEBRA"]:::root
    G --> A["① Đạo hàm"]:::n1
    G --> B["② Cực trị –<br/>GTLN, GTNN"]:::n2
    G --> C["③ Tiệm cận"]:::n3
    G --> D["④ Vẽ đồ thị"]:::n4

    A --> A1["★ Derivative(f) – DaoHam"]:::l1
    A --> A2["Derivative(f, n): cấp n"]:::l1
    A --> A3["f(a): đạo hàm tại<br/>điểm"]:::l1
    A --> A4["Kiểm tra lời giải<br/>tay"]:::l1

    B --> B1["★ Extremum(f) – CucTri"]:::l2
    B --> B2["Extremum(f, a, b)"]:::l2
    B --> B3["Max(f, a, b), Min(f,<br/>a, b)"]:::l2
    B --> B4["(?, ?): không có<br/>cực trị"]:::l2

    C --> C1["★ Asymptote(f) – TiemCan"]:::l3
    C --> C2["{ }: không có<br/>tiệm cận"]:::l3
    C --> C3["TCĐ, TCN, TCX"]:::l3
    C --> C4["Đối chiếu chia đa<br/>thức"]:::l3

    D --> D1["View → Graphics 2"]:::l4
    D --> D2["Nhập hàm vào ô<br/>lệnh"]:::l4
    D --> D3["Vẽ tiệm cận trước"]:::l4
    D --> D4["Phóng to, thu nhỏ<br/>quan sát"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_geogebra_hamso_t12.html>

---

### Toán 12 – Thực hành: Vẽ vectơ tổng của ba vectơ trong không gian bằng GeoGebra *(Tiết 52)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>THỰC<BR/>HÀNH<BR/>VECTƠ<BR/>TỔNG<BR/>CỦA<BR/>BA<BR/>VECTƠ<BR/>VỚI<BR/>GEOGEBRA<BR/>3D"]:::root
    G --> A["① Chuẩn bị"]:::n1
    G --> B["② Dựng AE"]:::n2
    G --> C["③ Dựng AF"]:::n3
    G --> D["④ Mở rộng"]:::n4

    A --> A1["Phối cảnh – Vẽ<br/>đồ hoạ 3D"]:::l1
    A --> A2["Ẩn/hiện hệ trục"]:::l1
    A --> A3["Điểm mới A, B,<br/>C, D"]:::l1
    A --> A4["Di chuyển điểm 4<br/>chiều, 2 chiều"]:::l1

    B --> B1["Vectơ qua 2 điểm:<br/>AB, AC"]:::l2
    B --> B2["Đường song song"]:::l2
    B --> B3["Giao điểm E"]:::l2
    B --> B4["★ AE = AB<br/>+ AC"]:::l2

    C --> C1["Song song với AD,<br/>AE"]:::l3
    C --> C2["Giao điểm F"]:::l3
    C --> C3["★ AF = AE<br/>+ AD"]:::l3
    C --> C4["★ u = AB<br/>+ AC + AD"]:::l3

    D --> D1["Quy tắc hình hộp"]:::l4
    D --> D2["Nhập toạ độ, kiểm<br/>chứng"]:::l4
    D --> D3["Hợp lực ba sợi<br/>dây"]:::l4
    D --> D4["Lưu file .ggb"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_geogebra_vecto_t12.html>

---

### Toán 12 – Thực hành trải nghiệm: Độ dài gang tay *(Tiết 53–54)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>TRẢI<BR/>NGHIỆM<BR/>ĐỘ<BR/>DÀI<BR/>GANG<BR/>TAY"]:::root
    G --> A["① Thu thập dữ<br/>liệu"]:::n1
    G --> B["② Tóm tắt dữ<br/>liệu"]:::n2
    G --> C["③ Phân tích"]:::n3
    G --> D["④ Công nghệ"]:::n4

    A --> A1["Thước có vạch cm"]:::l1
    A --> A2["Ngón cái ở vạch<br/>0"]:::l1
    A --> A3["Dãn ngón út tối<br/>đa"]:::l1
    A --> A4["Phiếu Google Forms"]:::l1

    B --> B1["Bảng tần số ghép<br/>nhóm"]:::l2
    B --> B2["Nhóm [16;17), …, [23;24)"]:::l2
    B --> B3["Biểu đồ tần số"]:::l2
    B --> B4["Tách nam, nữ"]:::l2

    C --> C1["★ x̄ = Σmi<br/>xi : n"]:::l3
    C --> C2["★ s², s; CV<br/>= s : x̄"]:::l3
    C --> C3["So sánh nam –<br/>nữ"]:::l3
    C --> C4["Q1, Q3, ΔQ"]:::l3

    D --> D1["Excel: AVERAGE, SUM"]:::l4
    D --> D2["SQRT tính s"]:::l4
    D --> D3["Bảng T.2: x̄ ≈<br/>18,71; s ≈ 1,05<br/>(nữ)"]:::l4
    D --> D4["Bàn phím piano DS5.5,<br/>DS6.0"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_gangtay_t12.html>

---

### Toán 12 – Bài 11. Nguyên hàm *(Tiết 55–59)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI 11<br/>Nguyên hàm"]:::root
    G --> A["① Khái niệm"]:::n1
    G --> B["② Tính chất"]:::n2
    G --> C["③ Bảng nguyên hàm"]:::n3
    G --> D["④ Thực tiễn"]:::n4

    A --> A1["F'(x) = f(x) với mọi x ∈ K"]:::l1
    A --> A2["★ ∫f(x)dx = F(x) + C"]:::l1
    A --> A3["Họ các nguyên hàm"]:::l1
    A --> A4["Đạo hàm ⇄ nguyên hàm"]:::l1

    B --> B1["★ ∫kf(x)dx = k∫f(x)dx (k ≠ 0)"]:::l2
    B --> B2["∫[f(x) ± g(x)]dx"]:::l2
    B --> B3["= ∫f(x)dx ± ∫g(x)dx"]:::l2
    B --> B4["Tìm C từ điều kiện"]:::l2

    C --> C1["★ ∫xᵅdx = xᵅ⁺¹ : (α + 1) + C"]:::l3
    C --> C2["∫(1/x)dx = ln|x| + C"]:::l3
    C --> C3["∫cos x dx = sin x + C"]:::l3
    C --> C4["∫aˣdx = aˣ : ln a + C"]:::l3

    D --> D1["Quãng đường từ vận tốc"]:::l4
    D --> D2["Doanh thu từ tốc độ biến động"]:::l4
    D --> D3["Độ cao viên đạn"]:::l4
    D --> D4["Lượng nước bơm, chiều cao cây"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai11_t12.html>

---

### Toán 12 – Chuyên đề 1, Bài 2. Biến ngẫu nhiên có phân bố nhị thức và áp dụng *(Tiết 6–10 (chuyên đề))*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>CĐ1<BR/>–<BR/>BÀI<BR/>2<BR/>PHÂN<BR/>BỐ<BR/>NHỊ<BR/>THỨC<BR/>VÀ<BR/>ÁP<BR/>DỤNG"]:::root
    G --> A["① Phép thử lặp"]:::n1
    G --> B["② Công thức Bernoulli"]:::n2
    G --> C["③ Phân bố nhị<br/>thức"]:::n3
    G --> D["④ Kì vọng, phương<br/>sai"]:::n4

    A --> A1["Lặp lại T n<br/>lần độc lập"]:::l1
    A --> A2["Mỗi lần P(E) =<br/>p, 0 < p<br/>< 1"]:::l1
    A --> A3["Gieo xúc xắc, tung<br/>đồng xu"]:::l1
    A --> A4["Kiểm tra sản phẩm,<br/>hạt giống"]:::l1

    B --> B1["★ P(Eₖ) = Cₙᵏpᵏ(1–p)ⁿ⁻ᵏ"]:::l2
    B --> B2["Eₖ: E xuất hiện<br/>đúng k lần"]:::l2
    B --> B3["“Ít nhất”: dùng biến<br/>cố đối"]:::l2
    B --> B4["Mở đầu: chọn phương<br/>án 2"]:::l2

    C --> C1["★ X ~ B(n,<br/>p)"]:::l3
    C --> C2["X: số lần E<br/>xuất hiện trong n<br/>lần"]:::l3
    C --> C3["P(X ≤ k), P(X<br/>≥ k): cộng các<br/>số hạng"]:::l3
    C --> C4["Ber(p): trường hợp n<br/>= 1"]:::l3

    D --> D1["★ E(X) = np"]:::l4
    D --> D2["V(X) = np(1 –<br/>p)"]:::l4
    D --> D3["σ(X) = √(np(1 –<br/>p))"]:::l4
    D --> D4["Thi trắc nghiệm: trung<br/>bình 2,5 điểm"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_cd1bai2_t12.html>

---

### Toán 12 – Bài tập cuối chuyên đề 1. Biến ngẫu nhiên rời rạc. Các số đặc trưng của biến ngẫu nhiên rời rạc *(Tiết 11 (chuyên đề))*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>TẬP<BR/>CUỐI<BR/>CHUYÊN<BR/>ĐỀ<BR/>1<BR/>BIẾN<BR/>NGẪU<BR/>NHIÊN<BR/>RỜI<BR/>RẠC"]:::root
    G --> A["① Bảng phân bố"]:::n1
    G --> B["② Số đặc trưng"]:::n2
    G --> C["③ Phân bố nhị<br/>thức"]:::n3
    G --> D["④ Ra quyết định"]:::n4

    A --> A1["★ Tổng các xác<br/>suất bằng 1"]:::l1
    A --> A2["Liệt kê giá trị<br/>của X"]:::l1
    A --> A3["Đếm kết quả thuận<br/>lợi"]:::l1
    A --> A4["Bài 1.13, 1.14"]:::l1

    B --> B1["★ E(X) = Σ<br/>xᵢpᵢ"]:::l2
    B --> B2["V(X) = Σ xᵢ²pᵢ<br/>– [E(X)]²"]:::l2
    B --> B3["σ(X) = √V(X)"]:::l2
    B --> B4["Bài 1.15, 1.18: so<br/>sánh kì vọng"]:::l2

    C --> C1["★ X ~ B(n,<br/>p): độc lập, cùng<br/>p"]:::l3
    C --> C2["P(X = k) =<br/>Cₙᵏpᵏ(1 – p)ⁿ⁻ᵏ"]:::l3
    C --> C3["E(X) = np, V(X)<br/>= np(1 – p)"]:::l3
    C --> C4["Bài 1.16, 1.17"]:::l3

    D --> D1["Chọn phương án có<br/>E lớn hơn"]:::l4
    D --> D2["Chọn câu hỏi nào<br/>trước (1.15)"]:::l4
    D --> D3["Mấy xe cho thuê<br/>(1.18)"]:::l4
    D --> D4["Hệ 5 hay 3<br/>thành phần (1.17)"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_btcccd1_t12.html>

---

### Toán 12 – Chuyên đề 2, Bài 3. Vận dụng hệ bất phương trình bậc nhất hai ẩn để giải quyết một số bài toán quy hoạch tuyến tính *(Tiết 13–17 (chuyên đề))*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>CĐ2<BR/>–<BR/>BÀI<BR/>3<BR/>QUY<BR/>HOẠCH<BR/>TUYẾN<BR/>TÍNH"]:::root
    G --> A["① Bài toán QHTT"]:::n1
    G --> B["② Miền đa giác"]:::n2
    G --> C["③ Miền không là<br/>đa giác"]:::n3
    G --> D["④ 5 bước giải"]:::n4

    A --> A1["★ F(x; y) =<br/>Ax + By →<br/>max (min)"]:::l1
    A --> A2["Ràng buộc: hệ BPT<br/>bậc nhất"]:::l1
    A --> A3["Phương án chấp nhận<br/>được"]:::l1
    A --> A4["Phương án tối ưu,<br/>giá trị tối ưu"]:::l1

    B --> B1["★ Tối ưu tại<br/>một điểm cực biên"]:::l2
    B --> B2["Tính F tại các<br/>đỉnh"]:::l2
    B --> B3["Có thể vô số<br/>phương án (VD4)"]:::l2
    B --> B4["Bài toán vitamin, sản<br/>xuất"]:::l2

    C --> C1["A, B > 0;<br/>x, y ≥ 0"]:::l3
    C --> C2["★ Có min, không<br/>có max"]:::l3
    C --> C3["Đường mức dₘ: Ax<br/>+ By = m"]:::l3
    C --> C4["Khẩu phần ăn, thuê<br/>xe"]:::l3

    D --> D1["1. Đặt biến"]:::l4
    D --> D2["2. Hàm mục tiêu"]:::l4
    D --> D3["3. Hệ ràng buộc"]:::l4
    D --> D4["4. Miền nghiệm, điểm<br/>cực biên → 5.<br/>Kết luận"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_cd2bai3_t12.html>

---

### Toán 12 – Chuyên đề 2, Bài 4. Vận dụng đạo hàm để giải quyết một số bài toán tối ưu *(Tiết 18–22 (chuyên đề))*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>CĐ2<BR/>–<BR/>BÀI<BR/>4<BR/>ĐẠO<BR/>HÀM<BR/>VÀ<BR/>BÀI<BR/>TOÁN<BR/>TỐI<BR/>ƯU"]:::root
    G --> A["① 5 bước giải"]:::n1
    G --> B["② Tối ưu thực<br/>tiễn"]:::n2
    G --> C["③ Hàm kinh tế"]:::n3
    G --> D["④ Đại lượng biên"]:::n4

    A --> A1["1. Hiểu vấn đề"]:::l1
    A --> A2["2. Giới thiệu kí<br/>hiệu"]:::l1
    A --> A3["3. Lập hàm số<br/>L = f(x), miền<br/>xác định"]:::l1
    A --> A4["★ 4. Phát biểu<br/>→ 5. Tìm GTLN,<br/>GTNN"]:::l1

    B --> B1["Thời gian ngắn nhất<br/>(đánh cá)"]:::l2
    B --> B2["Ném xiên: tầm xa<br/>lớn nhất α =<br/>45°"]:::l2
    B --> B3["Phản xạ: góc tới<br/>= góc phản xạ"]:::l2
    B --> B4["Khúc xạ: định luật<br/>Snell"]:::l2

    C --> C1["Chi phí C(x), cầu<br/>p(x)"]:::l3
    C --> C2["★ Doanh thu R(x)<br/>= x·p(x)"]:::l3
    C --> C3["★ Lợi nhuận P(x)<br/>= R(x) – C(x)"]:::l3
    C --> C4["Chi phí trung bình<br/>c(x) = C(x)/x"]:::l3

    D --> D1["Chi phí biên C′(x)"]:::l4
    D --> D2["Doanh thu biên R′(x)"]:::l4
    D --> D3["Lợi nhuận lớn nhất:<br/>R′(x) = C′(x)"]:::l4
    D --> D4["x nguyên: so sánh<br/>hai số lân cận"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_cd2bai4_t12.html>

---

### Toán 12 – Bài tập cuối chuyên đề 2. Ứng dụng toán học để giải quyết một số bài toán tối ưu *(Tiết 23 (chuyên đề))*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>TẬP<BR/>CUỐI<BR/>CHUYÊN<BR/>ĐỀ<BR/>2<BR/>BÀI<BR/>TOÁN<BR/>TỐI<BR/>ƯU"]:::root
    G --> A["① Quy hoạch tuyến<br/>tính"]:::n1
    G --> B["② Đạo hàm –<br/>thực tiễn"]:::n2
    G --> C["③ Đạo hàm –<br/>kinh tế"]:::n3
    G --> D["④ Lưu ý khi<br/>kết luận"]:::n4

    A --> A1["Đặt biến, hàm mục<br/>tiêu"]:::l1
    A --> A2["★ Hệ ràng buộc:<br/>“ít nhất” ≥, “không<br/>quá” ≤"]:::l1
    A --> A3["Điểm cực biên của<br/>miền"]:::l1
    A --> A4["Bài 2.11, 2.12, 2.13"]:::l1

    B --> B1["Lập hàm một biến,<br/>miền xác định"]:::l2
    B --> B2["★ So sánh giá<br/>trị tại đầu mút"]:::l2
    B --> B3["Góc nhìn, chiếu sáng,<br/>lực kéo"]:::l2
    B --> B4["Bài 2.14, 2.15, 2.16"]:::l2

    C --> C1["R(x) = x·p(x)"]:::l3
    C --> C2["★ P(x) = R(x)<br/>– C(x)"]:::l3
    C --> C3["R′(x) = C′(x) khi<br/>lợi nhuận lớn nhất"]:::l3
    C --> C4["Bài 2.17"]:::l3

    D --> D1["Biến nguyên: so sánh<br/>lân cận"]:::l4
    D --> D2["Miền không bị chặn:<br/>có min, không max"]:::l4
    D --> D3["Vô số phương án<br/>tối ưu"]:::l4
    D --> D4["Diễn giải theo thực<br/>tế"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_btcccd2_t12.html>

---

### Toán 12 – Chuyên đề 3, Bài 5. Tiền tệ. Lãi suất *(Tiết 25–27 (chuyên đề))*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>CĐ3<BR/>–<BR/>BÀI<BR/>5<BR/>TIỀN<BR/>TỆ.<BR/>LÃI<BR/>SUẤT"]:::root
    G --> A["① Tiền tệ"]:::n1
    G --> B["② Lãi đơn"]:::n2
    G --> C["③ Lãi kép"]:::n3
    G --> D["④ Lạm phát"]:::n4

    A --> A1["Phương tiện thanh toán<br/>chính quy"]:::l1
    A --> A2["3 chức năng: đo<br/>giá trị, trao đổi,<br/>tích luỹ"]:::l1
    A --> A3["Tính chất: đồng nhất,<br/>tin tưởng"]:::l1
    A --> A4["Nguyên tắc tổng tiền<br/>bằng 0"]:::l1

    B --> B1["★ I = Prt;<br/>A = P(1 +<br/>rt)"]:::l2
    B --> B2["Lãi mỗi kì bằng<br/>nhau"]:::l2
    B --> B3["Khoản ngắn hạn (<<br/>1 năm)"]:::l2
    B --> B4["Theo ngày: I =<br/>Prt/365"]:::l2

    C --> C1["★ A = P(1<br/>+ r/n)^(nt)"]:::l3
    C --> C2["Lãi nhập vốn sau<br/>mỗi kì"]:::l3
    C --> C3["n lớn → A<br/>lớn hơn"]:::l3
    C --> C4["Mở đầu: chọn phương<br/>án 2"]:::l3

    D --> D1["Sức mua: A =<br/>P(1 – g)ⁿ"]:::l4
    D --> D2["★ r thực =<br/>(r – g)/(1 +<br/>g)"]:::l4
    D --> D3["g nhỏ: r thực<br/>≈ r – g"]:::l4
    D --> D4["Lãi suất thực âm<br/>khi r < g"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_cd3bai5_t12.html>

---

### Toán 12 – Chuyên đề 3, Bài 6. Tín dụng. Vay nợ *(Tiết 28–30 (chuyên đề))*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>CĐ3<BR/>–<BR/>BÀI<BR/>6<BR/>TÍN<BR/>DỤNG.<BR/>VAY<BR/>NỢ"]:::root
    G --> A["① Thẻ tín dụng"]:::n1
    G --> B["② Tính lãi thẻ"]:::n2
    G --> C["③ Vay lãi đơn,<br/>lãi kép"]:::n3
    G --> D["④ Vay trả góp"]:::n4

    A --> A1["Thanh toán chậm, rút<br/>tiền, trả góp"]:::l1
    A --> A2["Phí: phát hành, thường<br/>niên, chậm trả"]:::l1
    A --> A3["★ Miễn lãi 45<br/>– 50 ngày nếu<br/>trả đủ"]:::l1
    A --> A4["Rút tiền mặt: phí<br/>3 – 5%"]:::l1

    B --> B1["★ Lãi = dư<br/>nợ · r/365 ·<br/>số ngày"]:::l2
    B --> B2["Chia dư nợ theo<br/>từng khoảng"]:::l2
    B --> B3["Trả tối thiểu vẫn<br/>bị tính lãi"]:::l2
    B --> B4["Chi tiêu trong khả<br/>năng trả nợ"]:::l2

    C --> C1["Ngắn hạn: A =<br/>P(1 + rt)"]:::l3
    C --> C2["Trung, dài hạn: A<br/>= P(1 + r/n)^(nt)"]:::l3
    C --> C3["So sánh để chọn<br/>khoản vay"]:::l3
    C --> C4["Bài 3.10, 3.11"]:::l3

    D --> D1["★ P = V·i/[1<br/>– (1 + i)^(–n)]"]:::l4
    D --> D2["Tổng trả = P·n"]:::l4
    D --> D3["Tiền lãi = P·n<br/>– V"]:::l4
    D --> D4["Mở đầu: anh Hùng<br/>mua ô tô"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_cd3bai6_t12.html>

---

### Toán 12 – Chuyên đề 3, Bài 7. Đầu tư tài chính. Lập kế hoạch tài chính cá nhân *(Tiết 31–33 (chuyên đề))*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>CĐ3<BR/>–<BR/>BÀI<BR/>7<BR/>ĐẦU<BR/>TƯ<BR/>TÀI<BR/>CHÍNH.<BR/>KẾ<BR/>HOẠCH<BR/>TÀI<BR/>CHÍNH"]:::root
    G --> A["① Đầu tư"]:::n1
    G --> B["② Giá trị hiện<br/>tại"]:::n2
    G --> C["③ Kế hoạch tài<br/>chính"]:::n3
    G --> D["④ Niên kim"]:::n4

    A --> A1["Tiết kiệm, vàng, bất<br/>động sản, chứng khoán"]:::l1
    A --> A2["Lợi nhuận đi cùng<br/>rủi ro"]:::l1
    A --> A3["★ r = n(ᴺ√(A/P)<br/>– 1)"]:::l1
    A --> A4["★ N = log₁₊ᵣ/ₙ<br/>(A/P)"]:::l1

    B --> B1["★ P = A(1<br/>+ r/n)^(–nt)"]:::l2
    B --> B2["Luôn nhỏ hơn A"]:::l2
    B --> B3["Trái phiếu, khoản tiền<br/>tương lai"]:::l2
    B --> B4["Mở đầu: xổ số<br/>trả dần"]:::l2

    C --> C1["B1: Mục tiêu, thời<br/>hạn"]:::l3
    C --> C2["B2: Theo dõi thu<br/>– chi"]:::l3
    C --> C3["B3: Quy tắc 80/10/10"]:::l3
    C --> C4["B4: Tuân thủ, điều<br/>chỉnh"]:::l3

    D --> D1["★ A = P[(1<br/>+ i)ⁿ – 1]/i"]:::l4
    D --> D2["★ V = P[1<br/>– (1 + i)^(–n)]/i"]:::l4
    D --> D3["Truy hồi Aₙ =<br/>(1 + i)Aₙ₋₁ +<br/>P"]:::l4
    D --> D4["Máy tính cầm tay,<br/>Excel"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_cd3bai7_t12.html>

---

### Toán 12 – Bài tập cuối chuyên đề 3. Ứng dụng toán học trong một số vấn đề liên quan đến tài chính *(Tiết 34 (chuyên đề))*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<BR/>BÀI<BR/>TẬP<BR/>CUỐI<BR/>CHUYÊN<BR/>ĐỀ<BR/>3<BR/>TOÁN<BR/>HỌC<BR/>VÀ<BR/>TÀI<BR/>CHÍNH"]:::root
    G --> A["① Lãi đơn –<br/>lãi kép"]:::n1
    G --> B["② Lạm phát"]:::n2
    G --> C["③ Đầu tư, niên<br/>kim"]:::n3
    G --> D["④ Vay trả góp"]:::n4

    A --> A1["I = Prt; A<br/>= P(1 + rt)"]:::l1
    A --> A2["★ A = P(1<br/>+ r/n)^(nt)"]:::l1
    A --> A3["So sánh: quy về<br/>cùng 1 năm"]:::l1
    A --> A4["Bài 3.19, 3.20"]:::l1

    B --> B1["Sức mua A =<br/>P(1 – g)ⁿ"]:::l2
    B --> B2["★ r thực =<br/>(r – g)/(1 +<br/>g)"]:::l2
    B --> B3["Học phí, CPI tăng<br/>(1 + g)ⁿ"]:::l2
    B --> B4["Bài 3.22"]:::l2

    C --> C1["★ N = log₁₊ᵣ/ₙ<br/>(A/P), làm tròn lên"]:::l3
    C --> C2["Giá trị hiện tại<br/>P = A(1 +<br/>r/n)^(–nt)"]:::l3
    C --> C3["A = P[(1 +<br/>i)ⁿ – 1]/i"]:::l3
    C --> C4["Bài 3.21, 3.23"]:::l3

    D --> D1["★ P = V·i/[1<br/>– (1 + i)^(–n)]"]:::l4
    D --> D2["Tổng trả, tổng lãi"]:::l4
    D --> D3["Vay hay tự tích<br/>luỹ?"]:::l4
    D --> D4["Bài 3.24"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_btcccd3_t12.html>

---

### Toán 12 – Bài 12. Tích phân *(Tiết 60–63)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI 12<br/>Tích phân"]:::root
    G --> A["① Khái niệm"]:::n1
    G --> B["② Ý nghĩa hình học"]:::n2
    G --> C["③ Tính chất"]:::n3
    G --> D["④ Thực tiễn"]:::n4

    A --> A1["Hình thang cong"]:::l1
    A --> A2["★ ∫ₐᵇ f(x)dx = F(b) − F(a)"]:::l1
    A --> A3["Cận dưới a, cận trên b"]:::l1
    A --> A4["∫ₐᵃ = 0; ∫ₐᵇ = −∫ᵦᵃ"]:::l1

    B --> B1["f ≥ 0: S = ∫ₐᵇ f(x)dx"]:::l2
    B --> B2["Diện tích hình thang"]:::l2
    B --> B3["Nửa hình tròn"]:::l2
    B --> B4["∫ √(r² − x²)dx"]:::l2

    C --> C1["★ ∫ kf = k∫ f"]:::l3
    C --> C2["∫ (f ± g) = ∫ f ± ∫ g"]:::l3
    C --> C3["Chèn cận c (a < c < b)"]:::l3
    C --> C4["Tách |f(x)| theo dấu"]:::l3

    D --> D1["Quãng đường từ vận tốc"]:::l4
    D --> D2["Giá trị trung bình"]:::l4
    D --> D3["Lợi nhuận, dòng máu"]:::l4
    D --> D4["Lượng nước tưới cà phê"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai12_t12.html>

---

### Toán 12 – Bài 13. Ứng dụng hình học của tích phân *(Tiết 64–67)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI 13<br/>Ứng dụng hình học<br/>của tích phân"]:::root
    G --> A["① Diện tích: một đồ thị"]:::n1
    G --> B["② Diện tích: hai đồ thị"]:::n2
    G --> C["③ Thể tích vật thể"]:::n3
    G --> D["④ Khối tròn xoay"]:::n4

    A --> A1["★ S = ∫ₐᵇ |f(x)| dx"]:::l1
    A --> A2["Tách cận tại nghiệm f(x) = 0"]:::l1
    A --> A3["VD: y = sin x trên [0; 2π]"]:::l1
    A --> A4["Thặng dư tiêu dùng, sản xuất"]:::l1

    B --> B1["★ S = ∫ₐᵇ |f(x) − g(x)| dx"]:::l2
    B --> B2["Tìm hoành độ giao điểm"]:::l2
    B --> B3["f − g không đổi dấu: |∫(f − g)|"]:::l2
    B --> B4["GeoGebra kiểm tra"]:::l2

    C --> C1["★ V = ∫ₐᵇ S(x) dx"]:::l3
    C --> C2["Lăng trụ: V = Sh"]:::l3
    C --> C3["Chóp: V = ⅓Sh"]:::l3
    C --> C4["Chóp cụt: ⅓h(S₀ + √(S₀S₁) + S₁)"]:::l3

    D --> D1["★ V = π∫ₐᵇ f²(x) dx"]:::l4
    D --> D2["Khối nón, nón cụt"]:::l4
    D --> D3["Khối cầu: ⁴⁄₃πR³"]:::l4
    D --> D4["Chậu ươm, bể nước"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai13_t12.html>

---

### Toán 12 – Bài tập cuối Chương IV. Nguyên hàm và tích phân *(Tiết 68–69)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>CHƯƠNG IV<br/>Nguyên hàm<br/>và tích phân"]:::root
    G --> A["① Nguyên hàm"]:::n1
    G --> B["② Tích phân"]:::n2
    G --> C["③ Ứng dụng hình học"]:::n3
    G --> D["④ Thực tiễn"]:::n4

    A --> A1["★ F'(x) = f(x); ∫f(x)dx = F(x) + C"]:::l1
    A --> A2["∫kf = k∫f; ∫(f ± g) = ∫f ± ∫g"]:::l1
    A --> A3["Bảng nguyên hàm"]:::l1
    A --> A4["Tìm C từ điều kiện"]:::l1

    B --> B1["★ ∫ₐᵇ f(x)dx = F(b) − F(a)"]:::l2
    B --> B2["Ý nghĩa hình học"]:::l2
    B --> B3["Tính chất: chèn cận c"]:::l2
    B --> B4["Tách cận khi có |f(x)|"]:::l2

    C --> C1["★ S = ∫ₐᵇ |f(x) − g(x)| dx"]:::l3
    C --> C2["V = ∫ₐᵇ S(x) dx"]:::l3
    C --> C3["★ V = π∫ₐᵇ f²(x) dx"]:::l3
    C --> C4["Khối nón, cầu, chỏm cầu"]:::l3

    D --> D1["Quãng đường, vận tốc"]:::l4
    D --> D2["Lợi nhuận, thặng dư"]:::l4
    D --> D3["Bình gốm, chậu ươm"]:::l4
    D --> D4["Lô đất, hồ tưới cà phê"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_chuong4_t12.html>

---

### Toán 12 – Bài 14. Phương trình mặt phẳng *(Tiết 70–75)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI 14<br/>Phương trình<br/>mặt phẳng"]:::root
    G --> A["① Vectơ pháp tuyến"]:::n1
    G --> B["② Phương trình tổng quát"]:::n2
    G --> C["③ Vị trí tương đối"]:::n3
    G --> D["④ Khoảng cách"]:::n4

    A --> A1["★ n ≠ 0, giá vuông góc (α)"]:::l1
    A --> A2["[u, v] = (bc' − b'c; ca' − c'a; ab' − a'b)"]:::l1
    A --> A3["Cặp VTCP u, v → n = [u, v]"]:::l1
    A --> A4["kn cũng là VTPT"]:::l1

    B --> B1["★ Ax + By + Cz + D = 0"]:::l2
    B --> B2["Qua M₀, VTPT n: A(x − x₀) + … = 0"]:::l2
    B --> B3["Qua 3 điểm: n = [AB, AC]"]:::l2
    B --> B4["Đoạn chắn: x/a + y/b + z/c = 1"]:::l2

    C --> C1["★ (α) ⊥ (β) ⇔ AA' + BB' + CC' = 0"]:::l3
    C --> C2["(α) // (β) ⇔ n' = kn, D' ≠ kD"]:::l3
    C --> C3["Trùng nhau: tỉ lệ cả D"]:::l3
    C --> C4["Tường, sàn, mái nhà"]:::l3

    D --> D1["★ d = |Ax₀ + By₀ + Cz₀ + D| : √(A² + B² + C²)"]:::l4
    D --> D2["Hai mặt phẳng song song"]:::l4
    D --> D3["Camera quan sát"]:::l4
    D --> D4["Mái che sân phơi cà phê"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai14_t12.html>

---

### Toán 12 – Bài 15. Phương trình đường thẳng trong không gian *(Tiết 76–78, 82–83)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI 15<br/>Phương trình<br/>đường thẳng"]:::root
    G --> A["① Vectơ chỉ phương"]:::n1
    G --> B["② Phương trình"]:::n2
    G --> C["③ Vuông góc"]:::n3
    G --> D["④ Vị trí tương đối"]:::n4

    A --> A1["★ u ≠ 0, giá song song hoặc trùng Δ"]:::l1
    A --> A2["ku cũng là VTCP"]:::l1
    A --> A3["Qua A, B: VTCP AB"]:::l1
    A --> A4["⊥ (P): VTCP = n_P"]:::l1

    B --> B1["★ Tham số: x = x₀ + at, …"]:::l2
    B --> B2["★ Chính tắc: (x − x₀)/a = …"]:::l2
    B --> B3["Chính tắc khi a, b, c ≠ 0"]:::l2
    B --> B4["Qua hai điểm A₁, A₂"]:::l2

    C --> C1["★ Δ₁ ⊥ Δ₂ ⇔ u₁·u₂ = 0"]:::l3
    C --> C2["a₁a₂ + b₁b₂ + c₁c₂ = 0"]:::l3
    C --> C3["Nút giao thông"]:::l3
    C --> C4["Đường thẳng ⊥ trục"]:::l3

    D --> D1["Song song, trùng: u₁ cùng phương u₂"]:::l4
    D --> D2["Cắt nhau: [u₁,u₂] ≠ 0, A₁A₂·[u₁,u₂] = 0"]:::l4
    D --> D3["★ Chéo nhau: A₁A₂·[u₁,u₂] ≠ 0"]:::l4
    D --> D4["Hai vật có va chạm?"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai15_t12.html>

### Toán 12 – Ôn tập kiểm tra giữa kì II *(Tiết 79)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>ÔN TẬP<br/>GIỮA KÌ II"]:::root
    G --> A["① Nguyên hàm"]:::n1
    G --> B["② Tích phân – ứng dụng"]:::n2
    G --> C["③ Phương trình mặt phẳng"]:::n3
    G --> D["④ Đường thẳng (đã học)"]:::n4

    A --> A1["★ F'(x) = f(x)"]:::l1
    A --> A2["Bảng nguyên hàm cơ bản"]:::l1
    A --> A3["∫kf = k∫f; ∫(f ± g)"]:::l1
    A --> A4["Tìm C từ F(x₀)"]:::l1

    B --> B1["★ ∫ f từ a đến b = F(b) – F(a)"]:::l2
    B --> B2["Tính chất, cộng cận"]:::l2
    B --> B3["★ S = ∫|f(x)|dx"]:::l2
    B --> B4["V = π∫f²(x)dx"]:::l2

    C --> C1["★ Ax + By + Cz + D = 0"]:::l3
    C --> C2["Qua điểm + VTPT; đoạn chắn"]:::l3
    C --> C3["Song song, vuông góc"]:::l3
    C --> C4["★ Khoảng cách điểm – mặt phẳng"]:::l3

    D --> D1["Vectơ chỉ phương"]:::l4
    D --> D2["PT tham số, chính tắc"]:::l4
    D --> D3["Qua hai điểm"]:::l4
    D --> D4["Vuông góc: u·u' = 0"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_ontapgk2_t12.html>


### Toán 12 – Bài 16. Công thức tính góc trong không gian *(Tiết 84–85)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI 16<br/>Công thức tính<br/>góc trong không gian"]:::root
    G --> A["① Hai đường thẳng"]:::n1
    G --> B["② Đường thẳng – mặt phẳng"]:::n2
    G --> C["③ Hai mặt phẳng"]:::n3
    G --> D["④ Vận dụng"]:::n4

    A --> A1["★ cos(Δ, Δ′) = |cos(u, u′)|"]:::l1
    A --> A2["u, u′: vectơ chỉ phương"]:::l1
    A --> A3["Góc từ 0° đến 90°"]:::l1
    A --> A4["Dùng trị tuyệt đối"]:::l1

    B --> B1["★ sin(Δ, (P)) = |cos(u, n)|"]:::l2
    B --> B2["u: VTCP, n: VTPT"]:::l2
    B --> B3["Dùng SIN, không dùng cos"]:::l2
    B --> B4["u cùng phương n: 90°"]:::l2

    C --> C1["★ cos((P), (Q)) = |cos(n, n′)|"]:::l3
    C --> C2["n, n′: vectơ pháp tuyến"]:::l3
    C --> C3["Mặt phẳng qua 3 điểm: n = [AB, AC]"]:::l3
    C --> C4["(Oxy) có VTPT k"]:::l3

    D --> D1["Độ nghiêng mái nhà 26,6°"]:::l4
    D --> D2["Kim tự tháp Kheops"]:::l4
    D --> D3["Bể nước đặt nghiêng"]:::l4
    D --> D4["Tấm pin mặt trời"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai16_t12.html>

### Toán 12 – Bài 17. Phương trình mặt cầu *(Tiết 86–88)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI 17<br/>Phương trình<br/>mặt cầu"]:::root
    G --> A["① Phương trình mặt cầu"]:::n1
    G --> B["② Dạng khai triển"]:::n2
    G --> C["③ Vị trí điểm – mặt cầu"]:::n3
    G --> D["④ Trái Đất – GPS"]:::n4

    A --> A1["★ (x − a)² + (y − b)² + (z − c)² = R²"]:::l1
    A --> A2["Tâm I(a; b; c), bán kính R"]:::l1
    A --> A3["Đường kính AB: tâm là trung điểm"]:::l1
    A --> A4["Tâm O: x² + y² + z² = R²"]:::l1

    B --> B1["★ x² + y² + z² − 2ax − 2by − 2cz + d = 0"]:::l2
    B --> B2["Là mặt cầu ⇔ a² + b² + c² − d > 0"]:::l2
    B --> B3["R = √(a² + b² + c² − d)"]:::l2
    B --> B4["Có xy, x³: không phải mặt cầu"]:::l2

    C --> C1["IM < R: nằm trong"]:::l3
    C --> C2["IM = R: thuộc mặt cầu"]:::l3
    C --> C3["IM > R: nằm ngoài"]:::l3
    C --> C4["Vùng phủ sóng"]:::l3

    D --> D1["★ x² + y² + z² = 1 (1 đơn vị = 6 371 km)"]:::l4
    D --> D2["P(cos α cos β; cos α sin β; sin α)"]:::l4
    D --> D3["cos POQ = OP · OQ"]:::l4
    D --> D4["Cung PQ = góc (rad) × 6 371"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai17_t12.html>

### Toán 12 – Bài tập cuối Chương V. Phương pháp toạ độ trong không gian *(Tiết 89–90)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>CHƯƠNG V<br/>Phương pháp toạ độ<br/>trong không gian"]:::root
    G --> A["① Mặt phẳng"]:::n1
    G --> B["② Đường thẳng"]:::n2
    G --> C["③ Góc"]:::n3
    G --> D["④ Mặt cầu"]:::n4

    A --> A1["★ A(x − x₀) + B(y − y₀) + C(z − z₀) = 0"]:::l1
    A --> A2["VTPT n = [u, v]"]:::l1
    A --> A3["Đoạn chắn x/a + y/b + z/c = 1"]:::l1
    A --> A4["★ d(M, (P)) = |Ax₀ + By₀ + Cz₀ + D| / √(A² + B² + C²)"]:::l1

    B --> B1["★ Tham số, chính tắc"]:::l2
    B --> B2["Qua 2 điểm; ⊥ mặt phẳng"]:::l2
    B --> B3["Vuông góc: u₁ · u₂ = 0"]:::l2
    B --> B4["Chéo nhau: A₁A₂ · [u₁, u₂] ≠ 0"]:::l2

    C --> C1["★ cos(Δ, Δ′) = |cos(u, u′)|"]:::l3
    C --> C2["★ sin(Δ, (P)) = |cos(u, n)|"]:::l3
    C --> C3["cos((P), (Q)) = |cos(n, n′)|"]:::l3
    C --> C4["Mái nhà, đáy bể nghiêng"]:::l3

    D --> D1["★ (x − a)² + (y − b)² + (z − c)² = R²"]:::l4
    D --> D2["a² + b² + c² − d > 0"]:::l4
    D --> D3["Trái Đất: x² + y² + z² = 1"]:::l4
    D --> D4["Chân trời, GPS"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_chuong5_t12.html>

---

## 📌 Sơ đồ tư duy từng bài – Vật lí 12

### Toán 12 – Bài 18. Xác suất có điều kiện *(Tiết 91–94)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI 18<br/>Xác suất<br/>có điều kiện"]:::root
    G --> A["① Xác suất có điều kiện"]:::n1
    G --> B["② Bảng dữ liệu 2 × 2"]:::n2
    G --> C["③ Công thức nhân xác suất"]:::n3
    G --> D["④ Ứng dụng"]:::n4

    A --> A1["P(A | B): xác suất của A khi B đã xảy ra"]:::l1
    A --> A2["★ P(A | B) = P(AB) : P(B)"]:::l1
    A --> A3["Định nghĩa: thu hẹp không gian mẫu"]:::l1
    A --> A4["A, B độc lập: P(A | B) = P(A)"]:::l1

    B --> B1["Hai dòng, hai cột"]:::l2
    B --> B2["P(A | B) = n(AB) : n(B)"]:::l2
    B --> B3["So sánh: có điều kiện B và không có B"]:::l2
    B --> B4["Thắt dây an toàn, thử thuốc"]:::l2

    C --> C1["★ P(AB) = P(B)·P(A | B)"]:::l3
    C --> C2["P(AB) = P(A)·P(B | A)"]:::l3
    C --> C3["Đúng với mọi A, B"]:::l3
    C --> C4["Sơ đồ hình cây"]:::l3

    D --> D1["Ô cửa bí mật: nên đổi cửa"]:::l4
    D --> D2["Giữ: 1/3 – Đổi: 2/3"]:::l4
    D --> D3["Bayesian updating"]:::l4
    D --> D4["Cà phê Vĩnh Thạnh"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai18_t12.html>

### Toán 12 – Bài 19. Công thức xác suất toàn phần và công thức Bayes *(Tiết 95–98)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>BÀI 19<br/>Xác suất toàn phần<br/>và công thức Bayes"]:::root
    G --> A["① Công thức xác suất toàn phần"]:::n1
    G --> B["② Sơ đồ hình cây"]:::n2
    G --> C["③ Công thức Bayes"]:::n3
    G --> D["④ Ứng dụng"]:::n4

    A --> A1["★ P(B) = P(A)·P(B|A) + P(Ā)·P(B|Ā)"]:::l1
    A --> A2["Hai khả năng A, Ā 'góp phần' vào B"]:::l1
    A --> A3["Bán hết vé, đi làm bằng xe máy"]:::l1
    A --> A4["Di truyền đậu Hà Lan"]:::l1

    B --> B1["Nhánh cấp 1: P(A), P(Ā)"]:::l2
    B --> B2["Nhánh cấp 2: xác suất có điều kiện"]:::l2
    B --> B3["Nhân theo nhánh"]:::l2
    B --> B4["Cộng các nhánh đi tới B"]:::l2

    C --> C1["★ P(A|B) = P(A)·P(B|A) : P(B)"]:::l3
    C --> C2["Phân biệt P(A | B) và P(B | A)"]:::l3
    C --> C3["Cập nhật xác suất khi biết B"]:::l3
    C --> C4["Thomas Bayes (1701 – 1761)"]:::l3

    D --> D1["Xét nghiệm y học: dương tính giả"]:::l4
    D --> D2["Lọc thư rác, kiểm tra OTK"]:::l4
    D --> D3["Thi tốt nghiệp, nếm rượu"]:::l4
    D --> D4["Cà phê Vĩnh Thạnh"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_bai19_t12.html>

### Toán 12 – Bài tập cuối chương VI. Xác suất có điều kiện *(Tiết 99)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>CHƯƠNG VI<br/>Xác suất<br/>có điều kiện"]:::root
    G --> A["① Xác suất có điều kiện"]:::n1
    G --> B["② Công thức nhân"]:::n2
    G --> C["③ Xác suất toàn phần"]:::n3
    G --> D["④ Công thức Bayes"]:::n4

    A --> A1["★ P(A|B) = P(AB) : P(B)"]:::l1
    A --> A2["Thu hẹp không gian mẫu"]:::l1
    A --> A3["Bảng dữ liệu 2 × 2"]:::l1
    A --> A4["A, B độc lập: P(A|B) = P(A)"]:::l1

    B --> B1["★ P(AB) = P(A)·P(B|A)"]:::l2
    B --> B2["Đúng với mọi A, B"]:::l2
    B --> B3["Lấy lần lượt, không trả lại"]:::l2
    B --> B4["Sơ đồ hình cây: nhân theo nhánh"]:::l2

    C --> C1["★ P(B) = P(A)·P(B|A) + P(Ā)·P(B|Ā)"]:::l3
    C --> C2["Cộng các nhánh đi tới B"]:::l3
    C --> C3["Hai giai đoạn: nguyên nhân → kết quả"]:::l3
    C --> C4["Chọn chuồng, chọn hộp rồi lấy"]:::l3

    D --> D1["★ P(A|B) = P(A)·P(B|A) : P(B)"]:::l4
    D --> D2["Cập nhật xác suất khi biết B"]:::l4
    D --> D3["Không nhầm P(A|B), P(B|A)"]:::l4
    D --> D4["Vaccine, xét nghiệm, lọc thư rác"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_chuong6_t12.html>

### Toán 12 – Ôn tập kiểm tra cuối kì II *(Tiết 100–101)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>ÔN TẬP<br/>CUỐI KÌ II"]:::root
    G --> A["① Chương IV – Tích phân"]:::n1
    G --> B["② Chương V – Toạ độ"]:::n2
    G --> C["③ Chương VI – Xác suất"]:::n3
    G --> D["④ Đề cuối kì 90 phút"]:::n4

    A --> A1["★ ∫f(x)dx = F(x) + C"]:::l1
    A --> A2["Bảng nguyên hàm cơ bản"]:::l1
    A --> A3["★ ∫ f từ a đến b = F(b) – F(a)"]:::l1
    A --> A4["Diện tích, thể tích"]:::l1

    B --> B1["Mặt phẳng: vectơ pháp tuyến"]:::l2
    B --> B2["Đường thẳng: vectơ chỉ phương"]:::l2
    B --> B3["Khoảng cách, góc"]:::l2
    B --> B4["★ Mặt cầu: tâm I, bán kính R"]:::l2

    C --> C1["★ P(A|B) = P(AB) : P(B)"]:::l3
    C --> C2["Công thức nhân"]:::l3
    C --> C3["Xác suất toàn phần"]:::l3
    C --> C4["Công thức Bayes"]:::l3

    D --> D1["Phần I: 12 câu (3 điểm)"]:::l4
    D --> D2["Phần II: 4 câu đúng – sai (4 điểm)"]:::l4
    D --> D3["Phần III: 6 câu trả lời ngắn (3 điểm)"]:::l4
    D --> D4["Phạm vi Bài 11 – Bài 19"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_ontapck2_t12.html>

### Toán 12 – Thực hành: Tính nguyên hàm và tích phân với GeoGebra. Tính gần đúng tích phân bằng phương pháp hình thang *(Tiết 104)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>THỰC HÀNH<br/>Tích phân với GeoGebra.<br/>Phương pháp hình thang"]:::root
    G --> A["① Nguyên hàm (CAS)"]:::n1
    G --> B["② Tích phân (CAS)"]:::n2
    G --> C["③ Phương pháp hình thang"]:::n3
    G --> D["④ Sai số, thuật toán"]:::n4

    A --> A1["★ IntegralSymbolic(f)"]:::l1
    A --> A2["Tiếng Việt: TíchPhân(f)"]:::l1
    A --> A3["Kết quả có hằng số c₁, c₂…"]:::l1
    A --> A4["Kiểm tra lời giải tay"]:::l1

    B --> B1["★ NIntegral(f, a, b)"]:::l2
    B --> B2["TíchPhânXácĐịnh(f, a, b)"]:::l2
    B --> B3["Kết quả gần đúng"]:::l2
    B --> B4["Hàm không có nguyên hàm sơ cấp"]:::l2

    C --> C1["★ (b − a)/(2n)·[f₀ + 2f₁ + … + fₙ]"]:::l3
    C --> C2["Δx = (b − a)/n"]:::l3
    C --> C3["Tổng diện tích hình thang"]:::l3
    C --> C4["Bảng số liệu, đồ thị"]:::l3

    D --> D1["★ |E| ≤ (b − a)³M/(12n²)"]:::l4
    D --> D2["M = max|f''(x)|"]:::l4
    D --> D3["Tìm n nhỏ nhất"]:::l4
    D --> D4["Thể tích thân cây, mương"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_geogebra_tichphan_t12.html>

### Toán 12 – Thực hành: Vẽ đồ hoạ 3D với phần mềm GeoGebra *(Tiết 105)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["🎯<br/>THỰC HÀNH<br/>Vẽ đồ hoạ 3D<br/>với GeoGebra"]:::root
    G --> A["① Tam giác Penrose"]:::n1
    G --> B["② Mặt Mobius"]:::n2
    G --> C["③ Mô hình bất khả"]:::n3
    G --> D["④ Nền tảng toán học"]:::n4

    A --> A1["★ DaGiac(…, 4, TrucTung)"]:::l1
    A --> A2["★ HìnhLăngTrụ(đa giác, 9)"]:::l1
    A --> A3["Ẩn đối tượng phụ, tô màu"]:::l1
    A --> A4["Nút: góc nhìn (−1; −1; −1)"]:::l1

    B --> B1["★ BeMat(x(u,v), y(u,v), z(u,v), …)"]:::l2
    B --> B2["0 ≤ u ≤ 2π; −1 ≤ v ≤ 1"]:::l2
    B --> B3["Chỉ có một phía"]:::l2
    B --> B4["Thiết lập – Màu sắc"]:::l2

    C --> C1["Cầu thang bất khả"]:::l3
    C --> C2["Oscar Reutersvärd"]:::l3
    C --> C3["Roger Penrose"]:::l3
    C --> C4["Hợp lí từng phần, tổng thể thì không"]:::l3

    D --> D1["Toạ độ trong không gian"]:::l4
    D --> D2["Đa giác, lăng trụ"]:::l4
    D --> D3["Phương trình tham số"]:::l4
    D --> D4["Thiết kế sản phẩm 3D"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/cc_geogebra_dohoa3d_t12.html>


### Vật lí 12 – Bài 1. Cấu trúc của chất. Sự chuyển thể *(Tiết 1–2)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["⚡<BR/>BÀI<BR/>1<BR/>·<BR/>VẬT<BR/>LÍ<BR/>12<BR/>CẤU<BR/>TRÚC<BR/>CHẤT<BR/>&<BR/>CHUYỂN<BR/>THỂ"]:::root
    G --> A["① Mô hình ĐH<br/>phân tử"]:::n1
    G --> B["② Cấu trúc<br/>3 thể"]:::n2
    G --> C["③ Sự chuyển thể<br/>& sơ đồ"]:::n3
    G --> D["④ Giải thích<br/>bằng MH ĐH"]:::n4

    A --> A1["Chất cấu tạo từ<br/>phân tử"]:::l1
    A --> A2["PT chuyển động không<br/>ngừng"]:::l1
    A --> A3["Giữa PT: lực hút<br/>và đẩy"]:::l1
    A --> A4["Chuyển động Brown (1827)"]:::l1

    B --> B1["Khí: PT cách xa,<br/>hỗn loạn"]:::l2
    B --> B2["Rắn: PT sắp xếp<br/>trật tự"]:::l2
    B --> B3["Lỏng: trung gian rắn–khí"]:::l2

    C --> C1["Rắn ↔ Lỏng ↔<br/>Khí"]:::l3
    C --> C2["Nóng chảy / Đông<br/>đặc"]:::l3
    C --> C3["Hoá hơi / Ngưng<br/>tụ"]:::l3
    C --> C4["Thăng hoa / Ngưng<br/>kết"]:::l3

    D --> D1["Bay hơi: PT thoát<br/>mặt thoáng"]:::l4
    D --> D2["Sôi: nhiệt độ không<br/>đổi"]:::l4
    D --> D3["PT nhận NL →<br/>phá liên kết"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/ly_cc_bai1_k12.html>

---

### Vật lí 12 – Bài 2. Nội năng. Định luật I NĐLH *(Tiết 3–4)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["⚡<BR/>BÀI<BR/>2<BR/>·<BR/>VẬT<BR/>LÍ<BR/>12<BR/>NỘI<BR/>NĂNG<BR/>–<BR/>ĐL<BR/>I<BR/>NHIỆT<BR/>ĐỘNG<BR/>LỰC<BR/>HỌC"]:::root
    G --> A["① Nội năng U"]:::n1
    G --> B["② Hai cách<br/>thay đổi U"]:::n2
    G --> C["③ ΔU = A<br/>+ Q<br/>ĐL I NĐLH"]:::n3
    G --> D["④ Ứng dụng<br/>thực tiễn"]:::n4

    A --> A1["U = ΣĐN +<br/>ΣTN phân tử"]:::l1
    A --> A2["U phụ thuộc T<br/>và V"]:::l1
    A --> A3["ΔU > 0: nhận<br/>NL; ΔU < 0:<br/>toả"]:::l1

    B --> B1["Thực hiện công A"]:::l2
    B --> B2["Truyền nhiệt Q"]:::l2
    B --> B3["Ví dụ: bơm khí,<br/>đun nóng"]:::l2

    C --> C1["A > 0: hệ<br/>nhận công; A <<br/>0: sinh công"]:::l3
    C --> C2["Q > 0: nhận<br/>nhiệt; Q < 0:<br/>toả nhiệt"]:::l3

    D --> D1["Động cơ nhiệt, bơm<br/>tay → nóng"]:::l4
    D --> D2["Máy lạnh: Q thoát<br/>ra ngoài"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/ly_cc_bai2_k12.html>

---

### Vật lí 12 – Bài 3. Nhiệt độ. Thang đo nhiệt độ *(Tiết 5–6)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["⚡<BR/>BÀI<BR/>3<BR/>·<BR/>VẬT<BR/>LÍ<BR/>12<BR/>NHIỆT<BR/>ĐỘ<BR/>–<BR/>THANG<BR/>ĐO"]:::root
    G --> A["① Nhiệt độ<br/>là gì"]:::n1
    G --> B["② Thang<br/>Celsius °C"]:::n2
    G --> C["③ Thang<br/>Kelvin K"]:::n3
    G --> D["④ Đo nhiệt độ<br/>thực tiễn"]:::n4

    A --> A1["Đặc trưng mức nóng<br/>lạnh"]:::l1
    A --> A2["Tỉ lệ với ĐN<br/>trung bình PT"]:::l1
    A --> A3["Cân bằng nhiệt: T₁<br/>= T₂"]:::l1

    B --> B1["0°C: đá tan (p<br/>= 1 atm)"]:::l2
    B --> B2["100°C: nước sôi"]:::l2
    B --> B3["Chia 100 khoảng đều"]:::l2

    C --> C1["T(K) = t(°C) +<br/>273"]:::l3
    C --> C2["0 K = −273°C<br/>(KTĐ)"]:::l3
    C --> C3["Không có nhiệt độ<br/>âm tuyệt đối"]:::l3

    D --> D1["Nhiệt kế hồng ngoại,<br/>cảm biến IC"]:::l4
    D --> D2["37°C = 310 K;<br/>−40°C = 233 K"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/ly_cc_bai3_k12.html>

---

### Vật lí 12 – Bài 4. Nhiệt dung riêng. Phương trình nhiệt lượng *(Tiết 7–8)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["⚡<BR/>BÀI<BR/>4<BR/>·<BR/>VẬT<BR/>LÍ<BR/>12<BR/>NHIỆT<BR/>DUNG<BR/>RIÊNG<BR/>–<BR/>PT<BR/>NHIỆT<BR/>LƯỢNG"]:::root
    G --> A["① Nhiệt dung riêng<br/>c<br/>(J/kg·K)"]:::n1
    G --> B["② Phương trình<br/>nhiệt lượng"]:::n2
    G --> C["③ Phương trình<br/>cân bằng nhiệt"]:::n3
    G --> D["④ Ứng dụng<br/>thực tiễn"]:::n4

    A --> A1["c = Q/(mΔT)"]:::l1
    A --> A2["Nước: c = 4<br/>200 J/kg·K (lớn nhất)"]:::l1
    A --> A3["Đồng: 380; Nhôm: 880;<br/>Sắt: 460"]:::l1

    B --> B1["Q = mcΔT =<br/>mc(t₂ − t₁)"]:::l2
    B --> B2["Δt > 0: thu<br/>nhiệt; Δt < 0:<br/>toả nhiệt"]:::l2

    C --> C1["Qthu + Qtoả =<br/>0"]:::l3
    C --> C2["ΣmᵢcᵢΔtᵢ = 0"]:::l3

    D --> D1["Bình thuỷ – giữ<br/>nước nóng"]:::l4
    D --> D2["Điều hoà không khí,<br/>nước làm mát ĐC"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/ly_cc_bai4_k12.html>

---

### Vật lí 12 – Bài 5. Nhiệt nóng chảy riêng *(Tiết 9–10)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["⚡<BR/>BÀI<BR/>5<BR/>·<BR/>VẬT<BR/>LÍ<BR/>12<BR/>NHIỆT<BR/>NÓNG<BR/>CHẢY<BR/>RIÊNG"]:::root
    G --> A["① Quá trình<br/>nóng chảy"]:::n1
    G --> B["② Nhiệt nóng chảy<br/>riêng λ (J/kg)"]:::n2
    G --> C["③ Quá trình<br/>đông đặc"]:::n3
    G --> D["④ Ứng dụng<br/>thực tiễn"]:::n4

    A --> A1["Chất rắn → lỏng<br/>khi nhận nhiệt"]:::l1
    A --> A2["Xảy ra ở nhiệt<br/>độ xác định (tnc)"]:::l1
    A --> A3["Trong quá trình nc:<br/>t không đổi"]:::l1

    B --> B1["Q = λm"]:::l2
    B --> B2["λ nước đá =<br/>3,4×10⁵ J/kg"]:::l2
    B --> B3["λ nhôm = 3,9×10⁵<br/>J/kg"]:::l2

    C --> C1["Lỏng → rắn khi<br/>toả nhiệt Q =<br/>λm"]:::l3
    C --> C2["Quá trình ngược nóng<br/>chảy"]:::l3
    C --> C3["tđặc = tnc"]:::l3

    D --> D1["Đúc kim loại, hàn<br/>điện"]:::l4
    D --> D2["Nước đá làm lạnh<br/>thực phẩm"]:::l4
    D --> D3["Luyện kim, tái chế<br/>vật liệu"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/ly_cc_bai5_k12.html>

---

### Vật lí 12 – Bài 6. Nhiệt hoá hơi riêng *(Tiết 11–12)*

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    G["⚡<BR/>BÀI<BR/>6<BR/>·<BR/>VẬT<BR/>LÍ<BR/>12<BR/>NHIỆT<BR/>HOÁ<BR/>HƠI<BR/>RIÊNG"]:::root
    G --> A["① Bay hơi<br/>& Sôi"]:::n1
    G --> B["② Nhiệt hoá hơi<br/>riêng L (J/kg)"]:::n2
    G --> C["③ Ngưng tụ<br/>& Ứng dụng"]:::n3
    G --> D["④ Thực tiễn<br/>địa phương"]:::n4

    A --> A1["Bay hơi: mọi nhiệt<br/>độ, ở mặt thoáng"]:::l1
    A --> A2["Sôi: ở tsôi xác<br/>định, khắp lòng chất"]:::l1
    A --> A3["tsôi phụ thuộc áp<br/>suất"]:::l1

    B --> B1["Q = Lm"]:::l2
    B --> B2["L nước = 2,3×10⁶<br/>J/kg"]:::l2
    B --> B3["L cồn = 9×10⁵<br/>J/kg"]:::l2

    C --> C1["Ngưng tụ: hơi →<br/>lỏng, toả Q =<br/>Lm"]:::l3
    C --> C2["Điều hoà nhiệt độ<br/>cơ thể"]:::l3
    C --> C3["Tua bin hơi nước<br/>điện lực"]:::l3

    D --> D1["Mồ hôi làm mát<br/>cơ thể người"]:::l4
    D --> D2["Lò hơi, turbine điện<br/>địa phương"]:::l4
    D --> D3["Nước điều hoà khí<br/>hậu Tây Nguyên"]:::l4

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

> **Bài củng cố:** <https://trangtu66.github.io/Taode_thi_online/ly_cc_bai6_k12.html>


## 🗺️ Sơ đồ tư duy – Lịch sử 12 Học kì I

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    A["🌍 LỊCH SỬ 12<br/>– HỌC KÌ I"]:::root
    A --> B["🌐 Chủ đề 1<br/>Thế giới sau CTTG<br/>II"]:::chu1
    A --> C["🤝 Chủ đề 2<br/>ASEAN"]:::chu2
    A --> D["🇻🇳 Chủ đề 3<br/>Cách mạng & Kháng<br/>chiến"]:::chu3
    A --> E["🔄 Chủ đề 4<br/>Đổi mới & Hội<br/>nhập"]:::chu4

    B --> B1["Bài 1. Liên hợp<br/>quốc<br/>1945 – 193 thành<br/>viên"]:::bai
    B --> B2["Bài 2. Trật tự<br/>Chiến tranh lạnh<br/>Hai cực Mỹ–Liên Xô"]:::bai
    B --> B3["Bài 3. Sau Chiến<br/>tranh lạnh<br/>Toàn cầu hóa đa<br/>cực"]:::bai
    B --> B4["TH1. Thế giới 2<br/>giai đoạn"]:::th

    C --> C1["Bài 4. Ra đời<br/>ASEAN 1967<br/>5→10 thành viên"]:::bai
    C --> C2["Bài 5. Cộng đồng<br/>ASEAN 2015<br/>3 trụ cột"]:::bai
    C --> C3["TH2. Niên biểu ASEAN"]:::th

    D --> D1["Bài 6. CMTT 1945<br/>2/9/1945 Độc lập"]:::bai
    D --> D2["Bài 7. KC chống<br/>Pháp<br/>ĐBP 7/5/1954"]:::bai
    D --> D3["Bài 8. KC chống<br/>Mỹ<br/>30/4/1975 Thống nhất"]:::bai
    D --> D4["Bài 9. Bảo vệ<br/>TQ sau 1975<br/>Biên giới TN &<br/>Bắc"]:::bai
    D --> D5["TH3. So sánh 3<br/>sự kiện"]:::th

    E --> E1["Bài 10. Đổi mới<br/>từ 1986<br/>Đại hội VI"]:::bai
    E --> E2["Bài 11. Thành tựu<br/>Đổi mới<br/>GDP, hội nhập"]:::bai
    E --> E3["TH4. Hành trình hội<br/>nhập"]:::th

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

## 🗺️ Sơ đồ tư duy – Địa lí 12 Học kì I

```mermaid
%%{init: {"theme": "base", "htmlLabels": true, "flowchart": {"htmlLabels": true, "padding": 10, "curve": "basis"}, "themeVariables": {"fontSize": "15px"}}}%%
graph TD
    Z["🌏 ĐỊA LÍ 12<br/>– HỌC KÌ I"]:::root
    Z --> ZA["🌡️ TN – Môi<br/>trường<br/>Bài 1–6"]:::nhom
    Z --> ZB["👥 Dân cư –<br/>Lao động<br/>Bài 7–10"]:::nhom
    Z --> ZC["🌾 Kinh tế tổng<br/>quan<br/>Bài 11"]:::nhom
    Z --> ZD["🌱 Nông–Lâm–Thủy sản<br/>Bài 12–15"]:::nhom
    Z --> ZE["🏭 Công nghiệp<br/>Bài 16–19"]:::nhom

    ZA --> ZA1["Bài 1. Vị trí<br/>địa lí<br/>Lãnh thổ 331 212<br/>km²"]:::bai
    ZA --> ZA2["Bài 2. Nhiệt đới<br/>ẩm<br/>Gió mùa 4 mùa"]:::bai
    ZA --> ZA3["Bài 3. Phân hoá<br/>thiên nhiên<br/>3 miền địa lí"]:::bai
    ZA --> ZA4["TH. Báo cáo phân<br/>hoá"]:::th
    ZA --> ZA5["Bài 5. Sử dụng<br/>TN & BVMT"]:::bai
    ZA --> ZA6["TH. Tuyên truyền BVMT"]:::th

    ZB --> ZB1["Bài 7. Dân số<br/>~100 triệu<br/>Cơ cấu vàng"]:::bai
    ZB --> ZB2["Bài 8. Lao động<br/>& việc làm<br/>52 triệu LĐ"]:::bai
    ZB --> ZB3["Bài 9. Đô thị<br/>hoá 40%"]:::bai
    ZB --> ZB4["TH. Phân tích dân<br/>cư"]:::th

    ZC --> ZC1["GDP: NN12%–CN36%–DV42%"]:::bai
    ZC --> ZC2["4 vùng KTTĐ"]:::bai

    ZD --> ZD1["Bài 12. Nông nghiệp<br/>CNC<br/>Gạo top 3 TG"]:::bai
    ZD --> ZD2["Bài 13. Lâm–Thủy sản<br/>Che phủ 42%, 9.3<br/>triệu tấn"]:::bai
    ZD --> ZD3["Bài 14. Tổ chức<br/>lãnh thổ NN<br/>7 vùng"]:::bai
    ZD --> ZD4["TH. Vẽ biểu đồ<br/>NN"]:::th

    ZE --> ZE1["Bài 16. Cơ cấu<br/>CN<br/>Điện tử top 1<br/>XK"]:::bai
    ZE --> ZE2["Bài 17. Các ngành<br/>CN<br/>Dầu khí, điện, dệt<br/>may"]:::bai
    ZE --> ZE3["Bài 18. Tổ chức<br/>lãnh thổ CN<br/>400 KCN, KKT Nhơn<br/>Hội"]:::bai
    ZE --> ZE4["TH. Vẽ biểu đồ<br/>CN"]:::th

    classDef root fill:#002060,color:#FFFFFF,stroke:#000B1E,stroke-width:2px,font-weight:bold
    classDef n1 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n2 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n3 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef n4 fill:#FFF2CC,color:#000000,stroke:#BF8F00,stroke-width:3px,font-weight:bold
    classDef n5 fill:#E2EFDA,color:#000000,stroke:#375623,stroke-width:3px,font-weight:bold
    classDef l1 fill:#EDF5E8,color:#000000,stroke:#548235
    classDef l2 fill:#FFF8E1,color:#000000,stroke:#BF8F00
    classDef l3 fill:#E3EEF9,color:#000000,stroke:#2F5597
    classDef l4 fill:#F3E8F7,color:#000000,stroke:#7030A0
    classDef l5 fill:#FDE9E1,color:#000000,stroke:#C55A11
```

