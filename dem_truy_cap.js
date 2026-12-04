/* ĐẾM LƯỢT TRUY CẬP – gắn vào các trang chính (trang chủ, làm bài, luyện tập, học liệu, trò chơi…).
   Mỗi phiên trình duyệt tính 1 lượt cho mỗi trang (tải lại trang không tính thêm); mỗi thiết bị tính 1 "người truy cập" mỗi ngày.
   Chỉ gửi tên trang và cờ "lần đầu trong ngày" – không gửi họ tên, địa chỉ hay thông tin cá nhân nào.
   Số liệu ghi vào trang tính LuotTruyCap của Google Sheet nhận kết quả (Code.gs: action=dem, action=thongKe). */
(function () {
  try {
    var api = window.KQ_API || "https://script.google.com/macros/s/AKfycbz-yf2unZA961vY5ACGaedBrZh7BkROcrI489Vz209eOfyIQufdPtwGRtQZkpuvDVFklw/exec";
    if (!/^https:\/\/script\.google(usercontent)?\.com\//.test(api) || /^(localhost|127\.)/.test(location.hostname)) return;
    var trang = (location.pathname.split("/").pop() || "index").replace(/\.html?$/i, "") || "index";
    var khoa = "dtc_" + trang;
    try { if (sessionStorage.getItem(khoa)) return; sessionStorage.setItem(khoa, "1"); } catch (e) {}
    var homNay = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Ho_Chi_Minh" }), moi = "0";
    try { if (localStorage.getItem("dtc_ngay") !== homNay) { localStorage.setItem("dtc_ngay", homNay); moi = "1"; } } catch (e) {}
    var url = api + "?action=dem&trang=" + encodeURIComponent(trang) + "&moi=" + moi;
    if (window.fetch) fetch(url, { mode: "no-cors", keepalive: true }).catch(function () {});
    else (new Image()).src = url;
  } catch (e) {}
})();
