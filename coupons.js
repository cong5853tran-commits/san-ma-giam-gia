/*
  CHỈNH SỬA MÃ GIẢM GIÁ TẠI FILE NÀY.
  - Thay code bằng mã voucher thật bạn được phép quảng bá.
  - Thay affiliateUrl bằng link tiếp thị liên kết của bạn.
  - expires dùng định dạng YYYY-MM-DD. Đây là ngày hết hạn hiển thị, không xác minh mã còn dùng được trên sàn.
  - Không đăng mã giả hoặc tự tạo mã chưa được sàn xác nhận.
*/
const coupons = [
  {id:1,platform:'shopee',discount:'Sản phẩm Shopee',title:'Khám phá sản phẩm trên Shopee',description:'Nhấn Xem ưu đãi để kiểm tra giá và voucher hiện có trên Shopee.',code:'',expires:'',affiliateUrlaffiliateUrl:'https://s.shopee.vn/8AYjsrR6KO'},
  {id:2,platform:'lazada',discount:'Giảm đến 100K',title:'Ưu đãi Lazada chọn lọc',description:'Ưu đãi có thể giới hạn lượt sử dụng hoặc tài khoản.',code:'THAY-MA-LAZADA',expires:'2027-12-31',affiliateUrl:'https://www.lazada.vn/'},
  {id:3,platform:'tiktok',discount:'Ưu đãi hôm nay',title:'Voucher TikTok Shop',description:'Mở TikTok Shop để kiểm tra điều kiện và sản phẩm áp dụng.',code:'THAY-MA-TIKTOK',expires:'2027-12-31',affiliateUrl:'https://www.tiktok.com/shop'},
  
  {id:5,platform:'lazada',discount:'Giảm đến 15%',title:'Ưu đãi Lazada theo ngành hàng',description:'Mức giảm và ngành hàng phụ thuộc chương trình đang chạy.',code:'THAY-MA-15',expires:'2027-12-31',affiliateUrl:'https://www.lazada.vn/'},
  {id:6,platform:'tiktok',discount:'Deal hot',title:'Săn deal TikTok Shop',description:'Xem giá cuối cùng và voucher có thể áp dụng trong ứng dụng.',code:'THAY-DEAL-TIKTOK',expires:'2027-12-31',affiliateUrl:'https://www.tiktok.com/shop'}
];
