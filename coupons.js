/*
  CHỈNH SỬA MÃ GIẢM GIÁ TẠI FILE NÀY.
  - Thay code bằng mã voucher thật bạn được phép quảng bá.
  - Thay affiliateUrl bằng link tiếp thị liên kết của bạn.
  - expires dùng định dạng YYYY-MM-DD. Đây là ngày hết hạn hiển thị, không xác minh mã còn dùng được trên sàn.
  - Không đăng mã giả hoặc tự tạo mã chưa được sàn xác nhận.
*/
const coupons = [
  {id:1,platform:'shopee',discount:'Giảm đến 50K',title:'Voucher Shopee dành cho đơn hàng đủ điều kiện',description:'Kiểm tra giá trị đơn tối thiểu và ngành hàng áp dụng tại Shopee.',code:'THAY-MA-SHOPEE',expires:'2027-12-31',affiliateUrl:'https://shopee.vn/'},
  {id:2,platform:'lazada',discount:'Giảm đến 100K',title:'Ưu đãi Lazada chọn lọc',description:'Ưu đãi có thể giới hạn lượt sử dụng hoặc tài khoản.',code:'THAY-MA-LAZADA',expires:'2027-12-31',affiliateUrl:'https://www.lazada.vn/'},
  {id:3,platform:'tiktok',discount:'Ưu đãi hôm nay',title:'Voucher TikTok Shop',description:'Mở TikTok Shop để kiểm tra điều kiện và sản phẩm áp dụng.',code:'THAY-MA-TIKTOK',expires:'2027-12-31',affiliateUrl:'https://www.tiktok.com/shop'},
  {id:4,platform:'shopee',discount:'Freeship',title:'Mã hỗ trợ phí vận chuyển Shopee',description:'Kiểm tra khu vực giao hàng, mức phí và điều kiện sử dụng.',code:'THAY-MA-FREESHIP',expires:'2027-12-31',affiliateUrl:'https://shopee.vn/'},
  {id:5,platform:'lazada',discount:'Giảm đến 15%',title:'Ưu đãi Lazada theo ngành hàng',description:'Mức giảm và ngành hàng phụ thuộc chương trình đang chạy.',code:'THAY-MA-15',expires:'2027-12-31',affiliateUrl:'https://www.lazada.vn/'},
  {id:6,platform:'tiktok',discount:'Deal hot',title:'Săn deal TikTok Shop',description:'Xem giá cuối cùng và voucher có thể áp dụng trong ứng dụng.',code:'THAY-DEAL-TIKTOK',expires:'2027-12-31',affiliateUrl:'https://www.tiktok.com/shop'}
];
