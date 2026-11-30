// ===================================================================
//  Catálogo de equipos para home lab con medidas exteriores reales.
//  w = ancho (frente), d = fondo, h = alto, en mm, con el equipo tumbado
//  como iría en una bandeja. Cada medida sale de la ficha que enlaza `src`.
//  hEst: el fabricante no publica el alto (placas sueltas); es una estimación
//  con disipador/caja y conviene medirlo.
// ===================================================================
export const DEVICE_CATS = {
  tiny: { name: 'Mini PC de empresa (1 litro)', short: 'Mini PC 1L', shelf: 'mini' },
  mini: { name: 'Mini PC y NUC', short: 'Mini PC', shelf: 'mini' },
  apple: { name: 'Apple Mac mini', short: 'Mac mini', shelf: 'mini' },
  thin: { name: 'Thin client', short: 'Thin client', shelf: 'mini' },
  sbc: { name: 'Placa SBC (Raspberry Pi y similares)', short: 'SBC', shelf: 'bandeja' },
  nas: { name: 'NAS compacto', short: 'NAS', shelf: 'bandeja' },
  firewall: { name: 'Cortafuegos / router x86', short: 'Firewall', shelf: 'router' },
  switch: { name: 'Switch', short: 'Switch', shelf: 'switch' },
  router: { name: 'Router y gateway', short: 'Router', shelf: 'router' },
};

const PSREF = 'https://psref.lenovo.com/syspool/Sys/PDF/ThinkCentre/';
const SH = 'https://www.starryhope.com/minipcs/models/';

export const DEVICES = [
  // --- HP
  { id: 'hp-elitedesk-800-g4-mini', name: 'HP EliteDesk 800 G4 Mini', brand: 'HP', cat: 'tiny', w: 177, d: 175, h: 34,
    src: 'https://www.barcodesinc.com/media/pdf/HP/elitedesk-800-g4-dm.pdf', alias: 'Mismo formato Desktop Mini de 1 litro que otras generaciones G3–G6.' },
  { id: 'hp-prodesk-600-g6-mini', name: 'HP ProDesk 600 G6 Mini', brand: 'HP', cat: 'tiny', w: 177, d: 175, h: 34,
    src: 'https://www.barcodesinc.com/media/pdf/HP/prodesk-600-g6-dm.pdf' },
  { id: 'hp-elite-mini-800-g9', name: 'HP Elite Mini 800 G9', brand: 'HP', cat: 'tiny', w: 177, d: 175, h: 34,
    src: 'https://hp.com/ie-en/products/desktops/product-details/product-specifications/2102327476' },
  { id: 'hp-z2-mini-g9', name: 'HP Z2 Mini G9', brand: 'HP', cat: 'tiny', w: 211, d: 218, h: 69,
    src: 'https://inquirecontent2.ingrammicro.com/Manufacturer-Brochure/1080525732.pdf' },
  // --- Lenovo
  { id: 'lenovo-m720q', name: 'Lenovo ThinkCentre M720q Tiny', brand: 'Lenovo', cat: 'tiny', w: 179, d: 183, h: 34.5,
    src: PSREF + 'ThinkCentre_M720_Tiny/ThinkCentre_M720_Tiny_Spec.html', note: '37 mm con las patas de goma.' },
  { id: 'lenovo-m920q', name: 'Lenovo ThinkCentre M920q Tiny', brand: 'Lenovo', cat: 'tiny', w: 179, d: 183, h: 34.5,
    src: PSREF + 'ThinkCentre_M920_Tiny/ThinkCentre_M920_Tiny_Spec.PDF', note: '37 mm con las patas de goma.' },
  { id: 'lenovo-m920x', name: 'Lenovo ThinkCentre M920x Tiny', brand: 'Lenovo', cat: 'tiny', w: 179, d: 183, h: 34.5,
    src: PSREF + 'ThinkCentre_M920x_Tiny/ThinkCentre_M920x_Tiny_Spec.PDF', note: '37 mm con las patas de goma. Tiene ranura PCIe.' },
  { id: 'lenovo-m910q', name: 'Lenovo ThinkCentre M910q Tiny', brand: 'Lenovo', cat: 'tiny', w: 179, d: 182.9, h: 34.5,
    src: PSREF + 'ThinkCentre_M910_Tiny/ThinkCentre_M910_Tiny_Spec.pdf' },
  { id: 'lenovo-m75q', name: 'Lenovo ThinkCentre M75q Tiny', brand: 'Lenovo', cat: 'tiny', w: 179, d: 183, h: 34.5,
    src: PSREF + 'ThinkCentre_M75q_Tiny/ThinkCentre_M75q_Tiny_Spec.html', note: '37 mm con las patas de goma.' },
  { id: 'lenovo-m90q', name: 'Lenovo ThinkCentre M90q', brand: 'Lenovo', cat: 'tiny', w: 179, d: 182.9, h: 36.5,
    src: 'https://psref.lenovo.com/syspool/Sys/PDF/datasheet/ThinkCentre_M90q_datasheet_EN.pdf' },
  { id: 'lenovo-m90q-gen3', name: 'Lenovo ThinkCentre M90q Gen 3', brand: 'Lenovo', cat: 'tiny', w: 179, d: 182.9, h: 36.5,
    src: PSREF + 'ThinkCentre_M90q_Gen_3/ThinkCentre_M90q_Gen_3_Spec.html', note: 'Medida con patas de goma.' },
  { id: 'lenovo-m70q-gen5', name: 'Lenovo ThinkCentre M70q Gen 5', brand: 'Lenovo', cat: 'tiny', w: 179, d: 182.9, h: 36.5,
    src: PSREF + 'ThinkCentre_M70q_Gen_5/ThinkCentre_M70q_Gen_5_Spec.pdf', note: 'Medida con patas de goma.' },
  { id: 'lenovo-m90q-gen5', name: 'Lenovo ThinkCentre M90q Gen 5', brand: 'Lenovo', cat: 'tiny', w: 179, d: 182.9, h: 36.5,
    src: PSREF + 'ThinkCentre_M90q_Gen_5/ThinkCentre_M90q_Gen_5_Spec.pdf', note: 'Medida con patas de goma.' },
  { id: 'lenovo-m80q-gen3', name: 'Lenovo ThinkCentre M80q Gen 3', brand: 'Lenovo', cat: 'tiny', w: 179, d: 182.9, h: 36.5,
    src: 'https://psrefstuff.lenovo.com/syspool/Sys/PDF/ThinkCentre/ThinkCentre_M80q_Gen_3/ThinkCentre_M80q_Gen_3_Spec.PDF', note: 'Medida con patas de goma.' },
  { id: 'lenovo-m75q-gen6', name: 'Lenovo ThinkCentre M75q Gen 6', brand: 'Lenovo', cat: 'tiny', w: 179, d: 182.9, h: 36.5,
    src: PSREF + 'ThinkCentre_M75q_Gen_6/ThinkCentre_M75q_Gen_6_Spec.pdf' },
  { id: 'lenovo-m70q', name: 'Lenovo ThinkCentre M70q', brand: 'Lenovo', cat: 'tiny', w: 179, d: 183, h: 34.5,
    src: 'https://psrefstuff.lenovo.com/syspool/Sys/PDF/ThinkCentre/ThinkCentre_M70q/ThinkCentre_M70q_Spec.PDF', note: '37 mm con las patas de goma.' },
  // --- Dell
  { id: 'dell-optiplex-7070-micro', name: 'Dell OptiPlex 7070 Micro', brand: 'Dell', cat: 'tiny', w: 183, d: 178, h: 36,
    src: 'https://www.racksolutions.com/news/blog/dell-optiplex-7070-micro-specs-and-rack-compatibility-2/' },
  { id: 'dell-optiplex-7010-micro', name: 'Dell OptiPlex 7010 Micro', brand: 'Dell', cat: 'tiny', w: 182.1, d: 178.1, h: 36.1,
    src: 'https://www.bhphotovideo.com/c/product/1764497-REG/dell_2htd6_optiplex_7010_micro_desktop.html' },
  // --- Thin clients
  { id: 'dell-wyse-5070', name: 'Dell Wyse 5070', brand: 'Dell', cat: 'thin', w: 184, d: 184, h: 35.6,
    src: 'https://www.delltechnologies.com/asset/el-gr/products/thin-clients/technical-support/Wyse_5070_executive_summary_and_data_sheet.pdf', note: 'La versión Extended mide 66 mm de grueso.' },
  { id: 'dell-wyse-3040', name: 'Dell Wyse 3040', brand: 'Dell', cat: 'thin', w: 102, d: 102, h: 28,
    src: 'https://parkytowers.me.uk/thin/wyse/3040' },
  { id: 'hp-t630', name: 'HP t630 Thin Client', brand: 'HP', cat: 'thin', w: 220, d: 240, h: 42,
    src: 'https://parkytowers.me.uk/thin/hp/t630', note: 'Es una torre fina: tumbada ocupa 220 × 240 mm.' },
  { id: 'hp-t640', name: 'HP t640 Thin Client', brand: 'HP', cat: 'thin', w: 196, d: 196, h: 35,
    src: 'https://www.amd.com/content/dam/amd/en/documents/where-to-buy/partner-tech-docs/data-sheets/hp-t640-thin-client.pdf' },
  { id: 'fujitsu-futro-s740', name: 'Fujitsu Futro S740', brand: 'Fujitsu', cat: 'thin', w: 147, d: 165, h: 36,
    src: 'https://parkytowers.me.uk/thin/Futro/s740' },
  // --- NUC
  { id: 'intel-nuc-8-beh', name: 'Intel NUC 8 (NUC8i5BEH, alto)', brand: 'Intel', cat: 'mini', w: 117, d: 112, h: 51,
    src: 'https://intel.com/content/dam/www/public/us/en/documents/product-briefs/nuc8i7behga-nuc8i5behfa-brief.pdf' },
  { id: 'intel-nuc-12-pro-alto', name: 'Intel NUC 12 Pro (chasis alto)', brand: 'Intel', cat: 'mini', w: 117, d: 112, h: 54,
    src: 'https://www.intel.com/content/dam/support/us/en/documents/intel-nuc/NUC12WS_TechProdSpec.pdf' },
  { id: 'intel-nuc-12-pro-slim', name: 'Intel NUC 12 Pro (chasis slim)', brand: 'Intel', cat: 'mini', w: 117, d: 112, h: 37,
    src: 'https://www.intel.com/content/dam/support/us/en/documents/intel-nuc/NUC12WS_TechProdSpec.pdf' },
  { id: 'asus-nuc-14-pro-alto', name: 'ASUS NUC 14 Pro (chasis alto)', brand: 'ASUS', cat: 'mini', w: 117, d: 112, h: 54,
    src: 'https://asus.com/displays-desktops/nucs/nuc-mini-pcs/asus-nuc-14-pro/techspec' },
  { id: 'asus-nuc-14-pro-slim', name: 'ASUS NUC 14 Pro (chasis slim)', brand: 'ASUS', cat: 'mini', w: 117, d: 112, h: 37,
    src: 'https://asus.com/displays-desktops/nucs/nuc-mini-pcs/asus-nuc-14-pro/techspec' },
  // --- Minisforum / Beelink / GMKtec
  { id: 'minisforum-ms-01', name: 'Minisforum MS-01', brand: 'Minisforum', cat: 'mini', w: 196, d: 189, h: 48,
    src: SH + 'minisforum-ms-01/' },
  { id: 'minisforum-ms-a2', name: 'Minisforum MS-A2', brand: 'Minisforum', cat: 'mini', w: 189, d: 196, h: 48,
    src: 'https://www.notebookcheck.net/Minisforum-MS-A2-review-Compact-AMD-mini-PC-with-workstation-ambitions-and-GPU-upgrade-option.1062179.0.html' },
  { id: 'minisforum-um790-pro', name: 'Minisforum UM790 Pro', brand: 'Minisforum', cat: 'mini', w: 130, d: 126, h: 52.3,
    src: SH + 'minisforum-venus-series-um790-pro' },
  { id: 'minisforum-um890-pro', name: 'Minisforum UM890 Pro', brand: 'Minisforum', cat: 'mini', w: 130, d: 127, h: 66.6,
    src: SH + 'minisforum-um-890-pro/' },
  { id: 'beelink-ser5-pro', name: 'Beelink SER5 Pro', brand: 'Beelink', cat: 'mini', w: 126, d: 112.8, h: 41.9,
    src: SH + 'beelink-ser5-pro-mini-pc/' },
  { id: 'beelink-mini-s12-pro', name: 'Beelink Mini S12 Pro', brand: 'Beelink', cat: 'mini', w: 114.8, d: 101.9, h: 39.1,
    src: SH + 'beelink-mini-s12-pro/' },
  { id: 'beelink-eq12', name: 'Beelink EQ12', brand: 'Beelink', cat: 'mini', w: 124, d: 112.8, h: 38.9,
    src: SH + 'beelink-eq12-mini-pc/' },
  { id: 'beelink-eq14', name: 'Beelink EQ14', brand: 'Beelink', cat: 'mini', w: 126, d: 126, h: 39,
    src: 'https://www.notebookcheck.net/Beelink-EQ14-mini-PC-review-Ready-to-go-HTPC-for-under-200.939127.0.html' },
  { id: 'beelink-ser8', name: 'Beelink SER8', brand: 'Beelink', cat: 'mini', w: 135, d: 135, h: 44.7,
    src: SH + 'beelink-ser8/' },
  { id: 'gmktec-nucbox-g3', name: 'GMKtec NucBox G3', brand: 'GMKtec', cat: 'mini', w: 113.8, d: 105.9, h: 42.4,
    src: SH + 'gmktec-nucbox-g3/' },
  { id: 'gmktec-nucbox-k8-plus', name: 'GMKtec NucBox K8 Plus', brand: 'GMKtec', cat: 'mini', w: 132.1, d: 124.5, h: 58.4,
    src: SH + 'gm-ktec-nucbox-k8-plus/' },
  // --- Apple
  { id: 'mac-mini-m1', name: 'Mac mini M1 (2020)', brand: 'Apple', cat: 'apple', w: 197, d: 197, h: 36,
    src: 'https://support.apple.com/111894', alias: 'El Mac mini M2 (2023) usa la misma caja.' },
  { id: 'mac-mini-m4', name: 'Mac mini M4 (2024)', brand: 'Apple', cat: 'apple', w: 127, d: 127, h: 50,
    src: 'https://support.apple.com/121555' },
  // --- SBC
  { id: 'raspberry-pi-3b-plus', name: 'Raspberry Pi 3 Model B+', brand: 'Raspberry Pi', cat: 'sbc', w: 85, d: 56, h: 20,
    src: 'https://www.pololu.com/product/2797/specs', note: 'Medida de la placa; algunos conectores sobresalen del borde.' },
  { id: 'raspberry-pi-4', name: 'Raspberry Pi 4 Model B', brand: 'Raspberry Pi', cat: 'sbc', w: 85, d: 56, h: 20, hEst: true,
    src: 'https://pip-assets.raspberrypi.com/categories/545-raspberry-pi-4-model-b/documents/RP-008344-DS-2-raspberry-pi-4-product-brief.pdf', note: 'Misma huella de placa que la 3B+ (85 × 56 mm); los puertos sobresalen y el alto depende del disipador.' },
  { id: 'raspberry-pi-5', name: 'Raspberry Pi 5', brand: 'Raspberry Pi', cat: 'sbc', w: 85, d: 56, h: 25, hEst: true,
    src: 'https://cdn.sparkfun.com/assets/9/9/0/d/e/raspberry-pi-5-product-brief.pdf', note: 'Misma huella de placa que la Pi 4; con el Active Cooler gana altura. Mide la tuya con caja y ventilador.' },
  { id: 'zimaboard', name: 'ZimaBoard 832', brand: 'IceWhale', cat: 'sbc', w: 120, d: 74.5, h: 25,
    src: 'https://www.cnx-software.com/2021/01/13/zimaboard-intel-apollo-lake-sbc-and-micro-server/' },
  { id: 'zimablade', name: 'ZimaBlade', brand: 'IceWhale', cat: 'sbc', w: 107, d: 80, h: 23,
    src: 'https://www.notebookcheck.net/Zimablade-the-Raspberry-Pi-competitor-reviewed-a-home-server-for-everyone-thats-now-even-lighter-and-smaller.760760.0.html' },
  { id: 'odroid-h4', name: 'ODROID-H4', brand: 'Hardkernel', cat: 'sbc', w: 120, d: 120, h: 45, hEst: true,
    src: 'https://www.hardkernel.com/shop/odroid-h4', note: 'Hardkernel publica 120 × 120 mm; el alto depende del disipador y la caja.' },
  { id: 'jetson-orin-nano', name: 'NVIDIA Jetson Orin Nano Dev Kit', brand: 'NVIDIA', cat: 'sbc', w: 100, d: 79, h: 21,
    src: 'https://www.sparkfun.com/nvidia-jetson-orin-nano-developer-kit.html', note: 'El alto incluye patas, placa base, módulo y disipador.' },
  { id: 'orange-pi-5', name: 'Orange Pi 5', brand: 'Xunlong', cat: 'sbc', w: 100, d: 62, h: 25, hEst: true,
    src: 'https://hackerboards.com/compare/xunlong-software-orange-pi-5/nvidia-jetson-nano-developer-kit', note: 'Se publica la placa (100 × 62 mm); el alto depende del disipador.' },
  // --- NAS
  { id: 'synology-ds224-plus', name: 'Synology DS224+', brand: 'Synology', cat: 'nas', w: 108, d: 232.2, h: 165,
    src: 'https://global.download.synology.com/download/Document/Hardware/ProductSpec/DiskStation/24-year/DS224+/enu/Product_Spec_DS224+_enu.pdf', note: 'Va de pie, con los discos en vertical.' },
  { id: 'synology-ds923-plus', name: 'Synology DS923+', brand: 'Synology', cat: 'nas', w: 199, d: 223, h: 166,
    src: 'https://download.axilogi.com/Synology/Datasheet/DS923plus.pdf', note: 'Va de pie, con los discos en vertical.' },
  { id: 'ugreen-dxp2800', name: 'UGREEN NASync DXP2800', brand: 'UGREEN', cat: 'nas', w: 109.2, d: 231.1, h: 177.8,
    src: 'https://www.starryhope.com/nas/models/ugreen-nasync-dxp2800/', note: 'Va de pie, con los discos en vertical.' },
  // --- Firewall
  { id: 'protectli-vp2420', name: 'Protectli Vault VP2420', brand: 'Protectli', cat: 'firewall', w: 146, d: 127, h: 50,
    src: 'https://eu.protectli.com/wp-content/uploads/2025/01/VP2420-Datasheet-20250115.pdf' },
  // --- Switches
  { id: 'tp-link-tl-sg108e', name: 'TP-Link TL-SG108E', brand: 'TP-Link', cat: 'switch', w: 158, d: 101, h: 25, ports: '8× 1G',
    src: 'https://www.tp-link.com/en/business-networking/easy-smart-switch/tl-sg108e/v5/' },
  { id: 'netgear-gs308', name: 'Netgear GS308', brand: 'Netgear', cat: 'switch', w: 158, d: 101, h: 26, ports: '8× 1G',
    src: 'https://netxl.com/netgear/docs/gs308-300uks-data-sheet.pdf' },
  { id: 'netgear-gs305', name: 'Netgear GS305', brand: 'Netgear', cat: 'switch', w: 101, d: 94, h: 29, ports: '5× 1G',
    src: 'https://www.netxl.com/netgear/docs/gs305-300uks-datasheet.pdf' },
  { id: 'unifi-usw-flex-mini', name: 'UniFi Switch Flex Mini', brand: 'Ubiquiti', cat: 'switch', w: 107, d: 70, h: 21, ports: '5× 1G',
    src: 'https://techspecs.ui.com/unifi/switching/usw-flex-mini' },
  { id: 'unifi-flex-mini-2-5g', name: 'UniFi Flex Mini 2.5G', brand: 'Ubiquiti', cat: 'switch', w: 117.1, d: 90, h: 21.2, ports: '5× 2,5G',
    src: 'https://techspecs.ui.com/unifi/switching/usw-flex-2-5g-5' },
  { id: 'unifi-usw-flex-2-5g-8', name: 'UniFi Flex 2.5G 8', brand: 'Ubiquiti', cat: 'switch', w: 212.9, d: 76, h: 33.5, ports: '8× 2,5G + 10G',
    src: 'https://techspecs.ui.com/unifi/switching/usw-flex-2-5g-8' },
  { id: 'unifi-usw-lite-8-poe', name: 'UniFi Switch Lite 8 PoE', brand: 'Ubiquiti', cat: 'switch', w: 99.6, d: 163.7, h: 31.7, ports: '8× 1G (4 PoE+)',
    src: 'https://techspecs.ui.com/unifi/switching/usw-lite-8-poe' },
  { id: 'unifi-usw-lite-16-poe', name: 'UniFi Switch Lite 16 PoE', brand: 'Ubiquiti', cat: 'switch', w: 192, d: 185, h: 44, ports: '16× 1G (8 PoE+)',
    src: 'https://techspecs.ui.com/unifi/switching/usw-lite-16-poe' },
  { id: 'mikrotik-crs305', name: 'MikroTik CRS305-1G-4S+IN', brand: 'MikroTik', cat: 'switch', w: 141, d: 115, h: 28, ports: '4× SFP+ 10G + 1G',
    src: 'https://mikrotik.com/product/crs305_1g_4s_in' },
  { id: 'mikrotik-crs309', name: 'MikroTik CRS309-1G-8S+IN', brand: 'MikroTik', cat: 'switch', w: 272, d: 191, h: 44, ports: '8× SFP+ 10G + 1G',
    src: 'https://mikrotik.com/products/compare/CRS317-1G-16SplusRM+CRS305-1G-4SplusIN+CRS309-1G-8SplusIN' },
  // --- Routers
  { id: 'mikrotik-hex', name: 'MikroTik hEX (RB750Gr3)', brand: 'MikroTik', cat: 'router', w: 113, d: 89, h: 28, ports: '5× 1G',
    src: 'https://mikrotik.com/product/RB750Gr3' },
  { id: 'unifi-cloud-gateway-ultra', name: 'UniFi Cloud Gateway Ultra', brand: 'Ubiquiti', cat: 'router', w: 141.8, d: 127.6, h: 30, ports: '4× 1G + 2,5G WAN',
    src: 'https://techspecs.ui.com/unifi/cloud-gateways/ucg-ultra' },
];

export const deviceById = (id) => DEVICES.find(d => d.id === id) || null;

// Holguras del diseño (mismas cuentas que geo.js): bandeja de 10″ con topes laterales
export const U_MM = 44.45;
export const MAX_W_STOPS = { 10: 203, 19: 431 };   // ancho máx. del equipo con topes de 5 mm a cada lado
export const MAX_W_TRAY = { 10: 215, 19: 444 };    // entre los labios de la bandeja
export function uFor(h) { return Math.max(1, Math.ceil((h + 4 + 9) / U_MM)); }
// ¿Cómo entra en un rack de `std` pulgadas? 'si' | 'girado' | 'justo' | 'no'
export function fitIn(dev, std = 10) {
  if (dev.w <= MAX_W_STOPS[std]) return 'si';
  if (dev.d <= MAX_W_STOPS[std]) return 'girado';
  if (Math.min(dev.w, dev.d) <= MAX_W_TRAY[std]) return 'justo';
  return 'no';
}
