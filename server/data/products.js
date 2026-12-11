const asset = (p) => `/Images/${p}`;
const iphoneImg = (file) => asset(`Products/iphone transparent/${file}`);
const macImg = (file) => asset(`Products/mac/${file}`);
const ipadImg = (file) => asset(`Products/ipad/${file}`);
const watchImg = (file) => asset(`Products/iwatch/${file}`);

const specs = (label1, value1, value2) => [
  { label: label1, value: value1 },
  { label: 'Rom', value: value2 }
];

const iphoneCategory = [
  { sku: 'IPH-01', name: 'Apple iPhone 16 Pro Max', price: 172900, image: iphoneImg('iPhone 16 Pro Max 1 TB.png'), specs: specs('OS', 'ios17', '1TB') },
  { sku: 'IPH-02', name: 'Apple iPhone 16 Pro', price: 162900, image: iphoneImg('iPhone 16 Pro 128 GB.png'), specs: specs('OS', 'ios17', '1TB') },
  { sku: 'IPH-03', name: 'Apple iPhone 16 Plus', price: 112900, image: iphoneImg('iPhone 16 128 Plus GB.png'), specs: specs('OS', 'ios17', '512GB') },
  { sku: 'IPH-04', name: 'Apple iPhone 16e', price: 83999, image: iphoneImg('iPhone 16e 128 GB.png'), specs: specs('OS', 'ios', '512GB') },
  { sku: 'IPH-05', name: 'Apple iPhone 16', price: 102900, image: iphoneImg('iPhone 16 128 GB.png'), specs: specs('OS', 'ios17', '512GB') },
  { sku: 'IPH-06', name: 'Apple iPhone 15 Pro Max', price: 154900, image: iphoneImg('Apple iPhone 15 Pro Max (512 GB) - Natural Titanium.png'), specs: specs('OS', 'ios', '512GB') },
  { sku: 'IPH-07', name: 'Apple iPhone 15 Pro', price: 154900, image: iphoneImg('Apple iPhone 15 Pro (1 TB) - Natural Titanium.png'), specs: specs('OS', 'ios', '512GB') },
  { sku: 'IPH-08', name: 'Apple iPhone 15 Plus', price: 154900, image: iphoneImg('Apple iPhone 15 Plus (256 GB).png'), specs: specs('OS', 'ios', '512GB') },
  { sku: 'IPH-09', name: 'Apple iPhone 15', price: 81900, image: iphoneImg('Apple iPhone 15 (128 GB) - Black.png'), specs: specs('OS', 'ios', '512GB') },
  { sku: 'IPH-10', name: 'Apple iPhone 14 Pro Max', price: 154900, image: iphoneImg('Apple iPhone 14 Pro Max (128 GB) - Deep Purple.png'), specs: specs('OS', 'ios', '512GB') },
  { sku: 'IPH-11', name: 'Apple iPhone 14 Pro', price: 154900, image: iphoneImg('Apple iPhone 14 Pro (128 GB) - Deep Purple.png'), specs: specs('OS', 'ios', '512GB') },
  { sku: 'IPH-12', name: 'Apple iPhone 14 Plus', price: 154900, image: iphoneImg('Apple iPhone 14 Plus (128 GB) - Blue.png'), specs: specs('OS', 'ios', '512GB') },
  { sku: 'IPH-13', name: 'Apple iPhone 14', price: 154900, image: iphoneImg('Apple iPhone 14 (256 GB) - Midnight.png'), specs: specs('OS', 'ios', '512GB') },
  { sku: 'IPH-14', name: 'Apple iPhone 13 Pro Max', price: 154900, image: iphoneImg('Apple iPhone 13 Pro Max (128GB) - Sierra Blue.png'), specs: specs('OS', 'ios', '512GB') },
  { sku: 'IPH-15', name: 'Apple iPhone 13 Pro', price: 154900, image: iphoneImg('Apple iPhone 13 Pro (128GB) - Sierra Blue.png'), specs: specs('OS', 'ios', '512GB') },
  { sku: 'IPH-16', name: 'Apple iPhone 13 Mini', price: 154900, image: iphoneImg('Apple iPhone 13 Mini (256 GB) - Green.png'), specs: specs('OS', 'ios', '512GB') },
  { sku: 'IPH-17', name: 'Apple iPhone 13', price: 154900, image: iphoneImg('Apple iPhone 13 (128GB) - Starlight.png'), specs: specs('OS', 'ios', '512GB') },
  { sku: 'IPH-18', name: 'Apple iPhone 12 Pro Max', price: 154900, image: iphoneImg('Apple iPhone 12 Pro Max (128GB) - Silver.png'), specs: specs('OS', 'ios', '512GB') },
  { sku: 'IPH-19', name: 'Apple iPhone 12 Pro', price: 154900, image: iphoneImg('Apple iPhone 12 Pro (128GB) - Graphite.png'), specs: specs('OS', 'ios', '512GB') },
  { sku: 'IPH-20', name: 'Apple iPhone 12 Mini', price: 154900, image: iphoneImg('Apple iPhone 12 Mini, 64GB, Black.png'), specs: specs('OS', 'ios', '512GB') },
  { sku: 'IPH-21', name: 'Apple iPhone 11 Pro Max', price: 154900, image: iphoneImg('iPhone 11 Pro Max, US Version, 64GB, Gold.png'), specs: specs('OS', 'ios', '512GB') },
  { sku: 'IPH-22', name: 'Apple iPhone 11 Pro', price: 154900, image: iphoneImg('Apple iPhone 11 Pro, 64GB, Space Gray.png'), specs: specs('OS', 'ios', '512GB') },
  { sku: 'IPH-23', name: 'Apple iPhone 11', price: 154900, image: iphoneImg('Apple iPhone 11 (128GB) - Green.png'), specs: specs('OS', 'ios', '512GB') },
  { sku: 'IPH-24', name: 'Apple iPhone X', price: 154900, image: iphoneImg('Apple iPhone X 256GB Space Gray.png'), specs: specs('OS', 'ios', '512GB') },
  { sku: 'IPH-25', name: 'Apple iPhone XS Max', price: 154900, image: iphoneImg('Apple iPhone XS Max, US Version, 64GB, Space Gray.png'), specs: specs('OS', 'ios', '64GB') },
  { sku: 'IPH-26', name: 'Apple iPhone XR', price: 154900, image: iphoneImg('Apple iPhone XR, 64GB, Black.png'), specs: specs('OS', 'ios', '64GB') },
  { sku: 'IPH-27', name: 'Apple iPhone XS', price: 154900, image: iphoneImg('Apple iPhone XS, 64GB, Silver.png'), specs: specs('OS', 'ios', '64GB') },
  { sku: 'IPH-28', name: 'Apple iPhone SE', price: 154900, image: iphoneImg('Apple iPhone SE (64 GB) - Midnight (3rd Generation).png'), specs: specs('OS', 'ios', '64GB') },
  { sku: 'IPH-29', name: 'Apple iPhone 8 Plus', price: 154900, image: iphoneImg('Apple iPhone 8 Plus  .png'), specs: specs('OS', 'ios', '64GB') },
  { sku: 'IPH-30', name: 'Apple iPhone 8', price: 154900, image: iphoneImg('Apple iPhone 8 (Red, 2GB RAM, 64GB Storage).png'), specs: specs('OS', 'ios', '64GB') },
  { sku: 'IPH-31', name: 'Apple iPhone 7 Plus', price: 154900, image: iphoneImg('Apple iPhone 7 Plus (Gold, 128GB).png'), specs: specs('OS', 'ios', '64GB') },
  { sku: 'IPH-32', name: 'Apple iPhone 7', price: 154900, image: iphoneImg('Apple iPhone 7 (Rose Gold, 256 gb).png'), specs: specs('OS', 'ios', '64GB') },
  { sku: 'IPH-33', name: 'Apple iPhone 6 Plus', price: 154900, image: iphoneImg('Apple iPhone 6 Plus (Space Grey, 16GB).png'), specs: specs('OS', 'ios', '16GB') },
  { sku: 'IPH-34', name: 'Apple iPhone 6s Plus', price: 154900, image: iphoneImg('Apple iPhone 6s Plus (128GB) - Space Grey.png'), specs: specs('OS', 'ios', '64GB') },
  { sku: 'IPH-35', name: 'Apple iPhone 6', price: 154900, image: iphoneImg('Apple iPhone 6 (Gold, 32GB, 1GB).png'), specs: specs('OS', 'ios', '32GB') },
  { sku: 'IPH-36', name: 'Apple iPhone 5s', price: 154900, image: iphoneImg('Apple iPhone 5s (Space Grey, 32GB).png'), specs: specs('OS', 'ios', '32GB') },
  { sku: 'IPH-37', name: 'Apple iPhone 5c', price: 154900, image: iphoneImg('Apple iPhone 5c (Yellow, 8GB).png'), specs: specs('OS', 'ios', '64GB') },
  { sku: 'IPH-38', name: 'Apple iPhone 5', price: 154900, image: iphoneImg('Apple iPhone 5 (White-Silver, 64GB).png'), specs: specs('OS', 'ios', '64GB') },
  { sku: 'IPH-39', name: 'Apple iPhone 4s', price: 154900, image: iphoneImg('Apple iPhone 4S (Black, 16GB).png'), specs: specs('OS', 'ios', '16GB') },
  { sku: 'IPH-40', name: 'Apple iPhone 4', price: 154900, image: iphoneImg('Apple iPhone 4 (8GB).png'), specs: specs('OS', 'ios', '8GB') },
  { sku: 'IPH-41', name: 'Apple iPhone 3 GS', price: 154900, image: iphoneImg('Apple iPhone 3GS (Black, 8GB) 2.png'), specs: specs('OS', 'ios', '8GB') }
];

const macCategory = [
  { sku: 'MAC-01', name: 'Apple MacBook Pro M4 Pro Max', price: 154900, image: macImg('macbook pro all versions.png'), specs: specs('Ram', '12GB', '128GB') },
  { sku: 'MAC-02', name: 'Apple MacBook Pro M4 Pro', price: 154900, image: macImg('macbook pro all versions.png'), specs: specs('Ram', '12GB', '128GB') },
  { sku: 'MAC-03', name: 'Apple MacBook Air with M2 Chip', price: 154900, image: macImg('Apple_2023_MacBook_Air_Laptop_with_M2_chip-removebg-preview.png'), specs: specs('Ram', '12GB', '128GB') },
  { sku: 'MAC-04', name: 'Apple MacBook Air 13 inch with M4 Chip', price: 154900, image: macImg('Apple_2025_MacBook_Air_13-inch_Laptop_with_M4_chip-removebg-preview.png'), specs: specs('Ram', '12GB', '128GB') },
  { sku: 'MAC-05', name: 'Apple MacBook Air', price: 154900, image: macImg('macbook air all versions.png'), specs: specs('Ram', '12GB', '128GB') },
  { sku: 'MAC-06', name: 'Apple MacBook Pro 2021 with M1 Pro Chip', price: 154900, image: macImg('Apple_MacBook_Pro_2021_with_Apple_M1_Pro_chip__14-inch__16GB_RAM__512GB_SSD__-_Space_Gray__Renewed_-removebg-preview.png'), specs: specs('Ram', '12GB', '128GB') }
];

const ipadCategory = [
  { sku: 'IPD-01', name: 'Apple iPad Pro 13', price: 154900, image: ipadImg('Apple_iPad_Pro_13___M4__Ultra_Retina_XDR_Display__256GB__Landscape_12MP_Front_Camera__12MP_Back_Camera__LiDAR_Scanner__Wi-Fi_6E__Face_ID__All-Day_Battery_Life__Standard_GlassSpace_Black-removebg-previ.png'), specs: specs('Ram', '12GB', '128GB') },
  { sku: 'IPD-02', name: 'Apple iPad Pro 11', price: 154900, image: ipadImg('Apple_iPad_Pro_11___M4__Ultra_Retina_XDR_Display__512GB__Landscape_12MP_Front_Camera__12MP_Back_Camera__LiDAR_Scanner__Wi-Fi_6E__Face_ID__All-Day_Battery_Life__Standard_Glass___Silver-removebg-preview.png'), specs: specs('Ram', '12GB', '128GB') },
  { sku: 'IPD-03', name: 'Apple iPad Mini A17 Pro', price: 154900, image: ipadImg('Apple_iPad_Mini__A17_Pro_-removebg-preview.png'), specs: specs('Ram', '12GB', '128GB') },
  { sku: 'IPD-04', name: 'Apple iPad 11 with A16 Chip', price: 154900, image: ipadImg('Apple_iPad_11_A16_Chip-removebg-preview.png'), specs: specs('Ram', '12GB', '128GB') },
  { sku: 'IPD-05', name: 'Apple iPad 10', price: 154900, image: ipadImg('Apple_10.2-inch__25.91_cm__iPad_with_A13_Bionic_chip__Wi-Fi_+_Cellular__256GB__-_Space_Grey__9th_Generation_-removebg-preview.png'), specs: specs('Ram', '12GB', '128GB') }
];

const watchCategory = [
  { sku: 'WCH-01', name: 'Apple Watch Ultra 2', price: 40000, image: watchImg('Apple_Watch_Ultra_2__GPS_+_Cellular_49_mm_-removebg-preview.png'), specs: specs('Ram', '2GB', '16GB') },
  { sku: 'WCH-02', name: 'Apple Watch Ultra 2', price: 40000, image: watchImg('Apple_Watch_Ultra_2__GPS_+_Cellular_49_mm__2-removebg-preview.png'), specs: specs('Ram', '2GB', '16GB') },
  { sku: 'WCH-03', name: 'Apple Watch Series 10', price: 40000, image: watchImg('Apple_Watch_Series_10__GPS_+_Cellular_42_mm_-removebg-preview.png'), specs: specs('Ram', '2GB', '16GB') },
  { sku: 'WCH-04', name: 'Apple Watch Series 9', price: 40000, image: watchImg('Apple_Watch_Series_9__GPS_+_Cellular_41mm_-removebg-preview.png'), specs: specs('Ram', '2GB', '16GB') },
  { sku: 'WCH-05', name: 'Apple Watch SE 2nd Gen', price: 40000, image: watchImg('Apple_Watch_SE__2nd_Gen__2023___GPS_40mm_-removebg-preview.png'), specs: specs('Ram', '2GB', '16GB') }
];

const featuredMobile = [
  { sku: 'FM-01', name: 'iPhone 16 Pro Max', price: 99999, image: iphoneImg('iPhone 16 Pro Max 1 TB.png') },
  { sku: 'FM-02', name: 'iPhone 16 Pro', price: 99999, image: iphoneImg('iPhone 16 Pro 128 GB.png') },
  { sku: 'FM-03', name: 'iPhone 16 Plus', price: 82900, image: iphoneImg('iPhone 16 128 Plus GB.png') },
  { sku: 'FM-04', name: 'iPhone 16e', price: 56790, image: iphoneImg('iPhone 16e 128 GB.png') },
  { sku: 'FM-05', name: 'iPhone 16', price: 69999, image: iphoneImg('iPhone 16 128 GB.png') },
  { sku: 'FM-06', name: 'iPhone 15 Pro Max', price: 119900, image: iphoneImg('Apple iPhone 15 Pro Max (512 GB) - Natural Titanium.png') },
  { sku: 'FM-07', name: 'iPhone 15 Pro', price: 103999, image: iphoneImg('Apple iPhone 15 Pro (1 TB) - Natural Titanium.png') },
  { sku: 'FM-08', name: 'iPhone 15 Plus', price: 62999, image: iphoneImg('Apple iPhone 15 Plus (256 GB).png') },
  { sku: 'FM-09', name: 'iPhone 15', price: 54999, image: iphoneImg('Apple iPhone 15 (128 GB) - Black.png') },
  { sku: 'FM-10', name: 'iPhone 14 Pro Max', price: 127999, image: iphoneImg('Apple iPhone 14 Pro Max (128 GB) - Deep Purple.png') },
  { sku: 'FM-11', name: 'iPhone 14 Pro', price: 114900, image: iphoneImg('Apple iPhone 14 Pro (128 GB) - Deep Purple.png') },
  { sku: 'FM-12', name: 'iPhone 14 Plus', price: 56999, image: iphoneImg('Apple iPhone 14 Plus (128 GB) - Blue.png') },
  { sku: 'FM-13', name: 'iPhone 14', price: 54900, image: iphoneImg('Apple iPhone 14 (256 GB) - Midnight.png') },
  { sku: 'FM-14', name: 'iPhone 13 Pro Max', price: 117899, image: iphoneImg('Apple iPhone 13 Pro Max (128GB) - Sierra Blue.png') },
  { sku: 'FM-15', name: 'iPhone 13 Pro', price: 54999, image: iphoneImg('Apple iPhone 13 Pro (128GB) - Sierra Blue.png') },
  { sku: 'FM-16', name: 'iPhone 13 Mini', price: 61999, image: iphoneImg('Apple iPhone 13 Mini (256 GB) - Green.png') },
  { sku: 'FM-17', name: 'iPhone 13', price: 40999, image: iphoneImg('Apple iPhone 13 (128GB) - Starlight.png') }
];

const featuredLaptop = [
  { sku: 'FL-01', name: 'MacBook Air 15-inch (M4)', price: 119399, image: macImg('Apple_2023_MacBook_Air_Laptop_with_M2_chip-removebg-preview.png') },
  { sku: 'FL-02', name: 'MacBook Air M1', price: 59990, image: macImg('Apple_MacBook_Pro_2021_with_Apple_M1_Pro_chip__14-inch__16GB_RAM__512GB_SSD__-_Space_Gray__Renewed_-removebg-preview.png') },
  { sku: 'FL-03', name: 'MacBook Pro 16-inch M4 Max', price: 334399, image: macImg('macbook pro all versions.png') },
  { sku: 'FL-04', name: 'MacBook Pro 14-inch M4 Pro', price: 191990, image: macImg('macbook pro all versions.png') },
  { sku: 'FL-05', name: 'MacBook Pro 14-inch M4 max', price: 309990, image: macImg('macbook pro all versions.png') },
  { sku: 'FL-06', name: 'MacBook Pro 16-inch M4 Pro', price: 239990, image: macImg('macbook pro all versions.png') },
  { sku: 'FL-07', name: 'MacBook Pro 14-inch M4', price: 162990, image: macImg('macbook pro all versions.png') },
  { sku: 'FL-08', name: 'MacBook Air 15-inch M3', price: 139990, image: macImg('macbook air all versions.png') },
  { sku: 'FL-09', name: 'MacBook Air 13-inch M3', price: 89999, image: macImg('macbook air all versions.png') },
  { sku: 'FL-10', name: 'MacBook Pro 16-inch', price: 219900, image: macImg('Apple_2023_MacBook_Pro_Laptop_with_Apple_M2_Pro_chip_with_10_core_CPU_and_16_core_GPU-removebg-preview.png') },
  { sku: 'FL-11', name: 'MacBook Pro 14-inch', price: 187990, image: macImg('Apple_2023_MacBook_Pro_Laptop_with_Apple_M2_Pro_chip_with_10_core_CPU_and_16_core_GPU-removebg-preview.png') }
];

let order = 0;

const withMeta = (list, meta) =>
  list.map((item) => ({
    ...item,
    specs: item.specs || [],
    ...meta,
    order: order++
  }));

const products = [
  ...withMeta(iphoneCategory, { category: 'iphone', inCategory: true, featuredType: null }),
  ...withMeta(macCategory, { category: 'mac', inCategory: true, featuredType: null }),
  ...withMeta(ipadCategory, { category: 'ipad', inCategory: true, featuredType: null }),
  ...withMeta(watchCategory, { category: 'watch', inCategory: true, featuredType: null }),
  ...withMeta(featuredMobile, { category: 'iphone', inCategory: false, featuredType: 'mobile' }),
  ...withMeta(featuredLaptop, { category: 'mac', inCategory: false, featuredType: 'laptop' })
];

module.exports = products;
