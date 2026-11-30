import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
// ===================================================================
//  Catálogo de equipos para home lab con medidas exteriores reales.
//  w = ancho (frente), d = fondo, h = alto, en mm, con el equipo tumbado
//  como iría en una bandeja. Cada medida sale de la ficha que enlaza `src`.
//  hEst: el fabricante no publica el alto (placas sueltas); es una estimación
//  con disipador/caja y conviene medirlo.
// ===================================================================
const DEVICE_CATS = {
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

const DEVICES = [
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

const deviceById = (id) => DEVICES.find(d => d.id === id) || null;

// Holguras del diseño (mismas cuentas que geo.js): bandeja de 10″ con topes laterales
const U_MM = 44.45;
const MAX_W_STOPS = { 10: 203, 19: 431 };   // ancho máx. del equipo con topes de 5 mm a cada lado
const MAX_W_TRAY = { 10: 215, 19: 444 };    // entre los labios de la bandeja
function uFor(h) { return Math.max(1, Math.ceil((h + 4 + 9) / U_MM)); }
// ¿Cómo entra en un rack de `std` pulgadas? 'si' | 'girado' | 'justo' | 'no'
function fitIn(dev, std = 10) {
  if (dev.w <= MAX_W_STOPS[std]) return 'si';
  if (dev.d <= MAX_W_STOPS[std]) return 'girado';
  if (Math.min(dev.w, dev.d) <= MAX_W_TRAY[std]) return 'justo';
  return 'no';
}

// ===================================================================
//  Geometría paramétrica del mini-rack v2
//  Raíles de esquina + tapas independientes (diseño 2D) + baldas libres
//  Ejes: X ancho (0 = lateral izq.), Y fondo (0 = frente), Z alto. mm.
// ===================================================================
const U = 44.45;

const SIDES = { front: 'Frontal', rear: 'Trasera', left: 'Lateral izquierdo', right: 'Lateral derecho', top: 'Tapa superior' };
const SIDE_SHORT = { front: 'Frontal', rear: 'Trasera', left: 'Lat. izq.', right: 'Lat. der.', top: 'Superior' };

const TEMPLATES = {
  lisa: 'Lisa',
  ranuras: 'Ranuras',
  panal: 'Panal hexagonal',
  agujeros: 'Rejilla de agujeros',
  ventilador: 'Ventilador centrado',
  vent_ranuras: 'Ventilador + ranuras',
  ventana: 'Ventana / paso de cables',
  patch: 'Patch panel (keystone)',
  patch2: 'Patch panel doble fila (2U o más)',
  patch_cepillo: 'Patch panel + pasacables',
  cepillo: 'Pasacables de cepillo',
  vent_doble: 'Dos ventiladores',
};
// Plantillas que solo tienen sentido en frontal y trasera
const FRONT_ONLY = new Set(['patch', 'patch2', 'patch_cepillo', 'cepillo']);

const SHAPE_TYPES = {
  fan: 'Ventilador', circle: 'Agujero redondo', rect: 'Rectángulo', slot: 'Ranura',
  slots: 'Zona de ranuras', hex: 'Zona de panal', holes: 'Rejilla de agujeros', keystone: 'Keystones', cad: 'Diseño CAD importado',
};

const SHELF_TYPES = {
  bandeja: { name: 'Bandeja genérica', short: 'Bandeja' },
  mini: { name: 'Mini PC con topes', short: 'Mini PC' },
  router: { name: 'Router / firewall', short: 'Router' },
  switch: { name: 'Switch de red', short: 'Switch' },
  discos: { name: 'Discos 3,5″ y 2,5″', short: 'Discos' },
  placa: { name: 'Placa base vertical + fuente SFX', short: 'Placa base' },
};

const FAN_SIZES = { 40: 32, 60: 50, 80: 71.5, 92: 82.5, 120: 105, 140: 124.5 };

let _n = 0;
const uid = () => Math.random().toString(36).slice(2, 6) + (_n++).toString(36);
const r05 = (v) => Math.round(v * 2) / 2;

function defaultShelf(type, u) {
  const s = { id: uid(), u, type };
  if (type === 'bandeja') Object.assign(s, { dev: [150, 150, 40], label: 'Equipo' });
  if (type === 'mini') Object.assign(s, { dev: [177, 175, 34], label: 'Mini PC' });
  if (type === 'router') Object.assign(s, { dev: [220, 160, 40], label: 'Router' });
  if (type === 'switch') Object.assign(s, { dev: [158, 101, 25], label: 'TP-Link TL-SG108E', preset: 'tp-link-tl-sg108e' });
  if (type === 'discos') Object.assign(s, { hdd: 3, ssd: 2 });
  if (type === 'placa') Object.assign(s, { ssd: 4 });
  return s;
}

function defaultConfig() {
  const cfg = {
    v: 2, std: '10', depth: 250, NU: 14, wall: 3, faceT: 4, rails: 'metal',
    bed: [250, 220, 256], bedPreset: 'mine', bedMargin: 2,
    showDevices: true, showRails: true,
    shelves: [
      defaultShelf('discos', 1), defaultShelf('placa', 4),
      { ...defaultShelf('mini', 10), label: 'HP EliteDesk 800 G4 Mini', preset: 'hp-elitedesk-800-g4-mini' },
      { ...defaultShelf('router', 12), label: 'Router de la operadora' },
    ],
    panels: [],
  };
  cfg.panels = defaultPanels(cfg);
  return cfg;
}

function makePanel(cfg, side, u0, nu, tpl) {
  const p = { id: uid(), side, u0, nu, tpl, auto: true, shapes: [] };
  p.shapes = templateShapes(tpl, p, derive(cfg));
  return p;
}

function defaultPanels(cfg) {
  const g = derive(cfg);
  const P = [];
  const ranges = g.NU === 14
    ? [[1, 3, 'vent_ranuras'], [4, 3, 'ranuras'], [7, 3, 'ranuras'], [10, 2, 'ventana'], [12, 2, 'ventana'], [14, 1, 'patch']]
    : chunks(g.NU, 3).map(([u0, n]) => [u0, n, 'ranuras']);
  for (const [u0, n, t] of ranges) P.push(makePanel(cfg, 'front', u0, n, t));
  for (const [u0, n] of ranges) P.push(makePanel(cfg, 'rear', u0, n, 'ventana'));
  const ecfg = { ...cfg, bed: [cfg.bed[0] - 2 * (cfg.bedMargin || 0), cfg.bed[1] - 2 * (cfg.bedMargin || 0), cfg.bed[2]] };
  let u = 1;
  for (const n of wallSegments(ecfg, g)) {
    P.push(makePanel(cfg, 'left', u, n, 'ranuras'));
    P.push(makePanel(cfg, 'right', u, n, 'ranuras'));
    u += n;
  }
  P.push(makePanel(cfg, 'top', 1, 1, 'ranuras'));
  return P;
}
function chunks(N, k) { const out = []; let u = 1; while (u <= N) { const n = Math.min(k, N - u + 1); out.push([u, n]); u += n; } return out; }

function derive(cfg) {
  const is19 = cfg.std === '19';
  const W = is19 ? 482.6 : 254;
  const OPEN = is19 ? 450.85 : 222.25;
  const HOLE_X = (W - (is19 ? 465.1 : 236.525)) / 2;
  const D = cfg.depth;
  const NU = Math.max(1, Math.round(cfg.NU || 1));
  const printed = cfg.rails === 'print';
  const RF = 15.8, RS = 20, RT = printed ? 5 : 2, SQ = 9.5, WALL = cfg.wall || 3, PLATE_T = 8, POCKET = 3, TOL = 0.3;
  const FL_W = (W - OPEN) / 2;
  const CB_X0 = RT + WALL + 0.3, CB_Y0 = 9;
  const CB = [RF - CB_X0, 26, 30];
  const Z0 = PLATE_T - POCKET;
  return { is19, W, OPEN, HOLE_X, D, NU, RF, RS, RT, SQ, WALL, PLATE_T, POCKET, TOL, FL_W, CB_X0, CB_Y0, CB, Z0, printed,
    BOLT_Y: 15, M6_D: 6.6, HOLE_Z: [6.35, 22.225, 38.1], FT: cfg.faceT || 4, TRAY_Z: 4,
    uz: (u) => Z0 + (u - 1) * U, H: Z0 + NU * U - POCKET + PLATE_T, TOPZ: Z0 + NU * U - POCKET };
}

const MB = [244, 244];
const MB_HOLES = [[35,10],[79,10],[236.5,27],[12,165],[79,165],[236.5,165],[79,230],[238,228]];
const SFX = [125, 100, 63.5];
const HDD_MOD = [112, 165, 34], SSD_MOD = [80, 110, 15];
const STANDOFF = 8, MB_Z0 = 10;

// ------------------------------------------------------------------
//  Tapas: medidas, zona útil y plantillas (coordenadas 2D a,b vistas desde fuera)
// ------------------------------------------------------------------
function panelDims(p, g) {
  if (p.side === 'front' || p.side === 'rear') return { Lw: g.W, Lh: p.nu * U - 0.8 };
  if (p.side === 'left' || p.side === 'right') return { Lw: g.D, Lh: p.nu * U };
  return { Lw: g.W, Lh: g.D };
}
function safeArea(p, g) {
  const { Lw, Lh } = panelDims(p, g);
  if (p.side === 'front' || p.side === 'rear') return { a0: g.FL_W + 4, a1: Lw - g.FL_W - 4, b0: 5, b1: Lh - 5 };
  if (p.side === 'left' || p.side === 'right') return { a0: g.RS + g.RT + 6, a1: Lw - g.RS - g.RT - 6, b0: 8, b1: Lh - 8 };
  const m = g.RT + g.WALL + 20;
  return { a0: m, a1: Lw - m, b0: 45, b1: Lh - 45 };
}

function templateShapes(tpl, p, g) {
  const { a0, a1, b0, b1 } = safeArea(p, g);
  const w = a1 - a0, h = b1 - b0, cx = r05((a0 + a1) / 2), cy = r05((b0 + b1) / 2);
  if (w < 12 || h < 8) return [];
  const fitFan = (maxd) => [140, 120, 92, 80, 60, 40].find(s => s + 2 <= maxd);
  switch (tpl) {
    case 'ranuras': return [{ t: 'slots', x: cx, y: cy, w: r05(w - 8), h: r05(h - 2), sw: 6, pitch: 13, dir: 'h' }];
    case 'panal': return [{ t: 'hex', x: cx, y: cy, w: r05(w - 4), h: r05(h - 2), cell: 10, web: 2.4 }];
    case 'agujeros': return [{ t: 'holes', x: cx, y: cy, w: r05(w - 4), h: r05(h - 2), d: 5, pitch: 8 }];
    case 'ventilador': { const s = fitFan(Math.min(w, h)); return s ? [{ t: 'fan', x: cx, y: cy, s }] : []; }
    case 'vent_ranuras': {
      const s = fitFan(Math.min(w * 0.55, h));
      if (!s) return templateShapes('ranuras', p, g);
      const fx = r05(a1 - s / 2 - 6);
      const out = [{ t: 'fan', x: fx, y: cy, s }];
      const sw = fx - s / 2 - 10 - a0;
      if (sw > 20) out.push({ t: 'slots', x: r05(a0 + 2 + sw / 2), y: cy, w: r05(sw), h: r05(h - 2), sw: 6, pitch: 13, dir: 'h' });
      return out;
    }
    case 'ventana': return [{ t: 'rect', x: cx, y: cy, w: r05(w - 10), h: r05(Math.max(6, h - 6)), r: 4 }];
    case 'patch': { const n = Math.max(1, Math.min(16, Math.floor((w - 10) / 25))); return h >= 18 ? [{ t: 'keystone', x: cx, y: cy, n }] : []; }
    case 'patch2': {
      const n = Math.max(1, Math.min(16, Math.floor((w - 10) / 25)));
      if (h < 46) return templateShapes('patch', p, g);
      return [{ t: 'keystone', x: cx, y: r05(cy + 13), n }, { t: 'keystone', x: cx, y: r05(cy - 13), n }];
    }
    case 'cepillo': return h >= 14 ? [{ t: 'slot', x: cx, y: cy, w: r05(w - 16), h: Math.min(14, r05(h - 4)) }] : [];
    case 'patch_cepillo': {
      if (h < 18) return templateShapes('cepillo', p, g);
      const n = Math.max(1, Math.min(8, Math.floor((w * 0.55 - 6) / 25)));
      const kw = (n - 1) * 25 + 15, kx = r05(a0 + 4 + kw / 2);
      const sw = a1 - (kx + kw / 2 + 12) - 4;
      const out = [{ t: 'keystone', x: kx, y: cy, n }];
      if (sw > 20) out.push({ t: 'slot', x: r05(a1 - 4 - sw / 2), y: cy, w: r05(sw), h: Math.min(14, r05(h - 4)) });
      return out;
    }
    case 'vent_doble': {
      const s = fitFan(Math.min(w / 2 - 4, h));
      if (!s) return templateShapes('ventilador', p, g);
      const dx = r05(Math.min(w / 4, s / 2 + 6));
      return [{ t: 'fan', x: r05(cx - dx), y: cy, s }, { t: 'fan', x: r05(cx + dx), y: cy, s }];
    }
    default: return [];
  }
}

// Primitivas 2D de una forma (se usan para dibujar el SVG y para el CSG)
//  {k:'c',x,y,d} círculo · {k:'r',x,y,w,h,r} rectángulo redondeado centrado · {k:'p',pts} polígono · {k:'f',x,y,s} ventilador
function prims(s) {
  switch (s.t) {
    case 'circle': return [{ k: 'c', x: s.x, y: s.y, d: s.d }];
    case 'rect': return [{ k: 'r', x: s.x, y: s.y, w: s.w, h: s.h, r: Math.max(0, Math.min(s.r || 0, s.w / 2, s.h / 2)) }];
    case 'slot': return [{ k: 'r', x: s.x, y: s.y, w: s.w, h: s.h, r: Math.min(s.w, s.h) / 2 }];
    case 'slots': {
      const out = [], vert = s.dir === 'v', L = vert ? s.w : s.h, pitch = Math.max(s.sw + 1.2, s.pitch);
      const n = Math.max(0, Math.floor((L - s.sw) / pitch) + 1), off = (n - 1) * pitch / 2;
      for (let i = 0; i < n; i++) {
        const o = -off + i * pitch;
        out.push(vert ? { k: 'r', x: s.x + o, y: s.y, w: s.sw, h: s.h, r: s.sw / 2 } : { k: 'r', x: s.x, y: s.y + o, w: s.w, h: s.sw, r: s.sw / 2 });
      }
      return out;
    }
    case 'holes': {
      const out = [], pitch = Math.max(s.d + 1.2, s.pitch);
      const nx = Math.max(0, Math.floor((s.w - s.d) / pitch) + 1), ny = Math.max(0, Math.floor((s.h - s.d) / pitch) + 1);
      for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++)
        out.push({ k: 'c', x: s.x + (i - (nx - 1) / 2) * pitch, y: s.y + (j - (ny - 1) / 2) * pitch, d: s.d });
      return out;
    }
    case 'hex': {
      const out = [], cell = Math.max(3, s.cell), R = cell / Math.sqrt(3), p = cell + Math.max(1, s.web), dy = p * Math.sqrt(3) / 2;
      const nj = Math.ceil(s.h / dy) + 1, ni = Math.ceil(s.w / p) + 1;
      for (let j = -nj; j <= nj; j++) {
        const y = s.y + j * dy, off = (Math.abs(j) % 2) ? p / 2 : 0;
        if (Math.abs(y - s.y) + R > s.h / 2) continue;
        for (let i = -ni; i <= ni; i++) {
          const x = s.x + i * p + off;
          if (Math.abs(x - s.x) + cell / 2 > s.w / 2) continue;
          const pts = []; for (let k = 0; k < 6; k++) { const a = Math.PI / 2 + k * Math.PI / 3; pts.push([x + R * Math.cos(a), y + R * Math.sin(a)]); }
          out.push({ k: 'p', pts });
        }
      }
      return out;
    }
    case 'fan': return [{ k: 'f', x: s.x, y: s.y, s: s.s }];
    case 'cad': return [{ k: 'g', polys: cadPolys(s) }];
    case 'keystone': {
      const out = []; for (let i = 0; i < s.n; i++) out.push({ k: 'r', x: s.x + (i - (s.n - 1) / 2) * 25, y: s.y, w: 14.9, h: 16.5, r: 0 });
      return out;
    }
  }
  return [];
}
function shapeSize(s) {
  if (s.t === 'fan') return [s.s, s.s];
  if (s.t === 'circle') return [s.d, s.d];
  if (s.t === 'keystone') return [(s.n - 1) * 25 + 14.9, 16.5];
  if (s.t === 'cad') { const k = s.k || 1, sw = ((s.rot || 0) / 90) % 2 === 1; return sw ? [s.h0 * k, s.w0 * k] : [s.w0 * k, s.h0 * k]; }
  return [s.w, s.h];
}
function defaultShape(t, p, g) {
  const sa = safeArea(p, g), cx = r05((sa.a0 + sa.a1) / 2), cy = r05((sa.b0 + sa.b1) / 2);
  const w = sa.a1 - sa.a0, h = sa.b1 - sa.b0, mw = Math.min(w, 120), mh = Math.min(h, 80);
  switch (t) {
    case 'fan': { const s = [120, 92, 80, 60, 40].find(z => z + 2 <= Math.min(w, h)) || 40; return { t, x: cx, y: cy, s }; }
    case 'circle': return { t, x: cx, y: cy, d: Math.min(20, h - 2) };
    case 'rect': return { t, x: cx, y: cy, w: r05(mw * 0.6), h: r05(mh * 0.6), r: 3 };
    case 'slot': return { t, x: cx, y: cy, w: r05(mw * 0.6), h: 8 };
    case 'slots': return { t, x: cx, y: cy, w: r05(mw), h: r05(mh), sw: 6, pitch: 13, dir: 'h' };
    case 'hex': return { t, x: cx, y: cy, w: r05(mw), h: r05(mh), cell: 10, web: 2.4 };
    case 'holes': return { t, x: cx, y: cy, w: r05(mw), h: r05(mh), d: 5, pitch: 8 };
    case 'keystone': return { t, x: cx, y: cy, n: Math.max(1, Math.min(4, Math.floor((w - 10) / 25))) };
  }
}

// Ajusta el centro de un ventilador a la zona útil; null si no cabe
function fitFan(p, g, S, a, b) {
  const sa = safeArea(p, g), m = S / 2 + 1;
  if (sa.a1 - sa.a0 < 2 * m || sa.b1 - sa.b0 < 2 * m) return null;
  return { t: 'fan', s: S, x: r05(Math.min(sa.a1 - m, Math.max(sa.a0 + m, a))), y: r05(Math.min(sa.b1 - m, Math.max(sa.b0 + m, b))) };
}

// Paso entre coordenadas de tapa (a,b) y de montaje. o = distancia hacia dentro.
function panelToWorld(p, a, b, g, o = 0) {
  const zb = g.uz(p.u0);
  switch (p.side) {
    case 'front': return { c: [a, -g.FT + o, zb + b], n: 'y' };
    case 'rear': return { c: [g.W - a, g.D + g.FT - o, zb + b], n: 'y' };
    case 'left': return { c: [g.RT + o, g.D - a, zb + b], n: 'x' };
    case 'right': return { c: [g.W - g.RT - o, a, zb + b], n: 'x' };
    case 'top': return { c: [a, b, g.TOPZ + g.PLATE_T - o], n: 'z' };
  }
}
function worldToPanel(p, pt, g) {
  const zb = g.uz(p.u0);
  switch (p.side) {
    case 'front': return [pt.x, pt.z - zb];
    case 'rear': return [g.W - pt.x, pt.z - zb];
    case 'left': return [g.D - pt.y, pt.z - zb];
    case 'right': return [pt.y, pt.z - zb];
    case 'top': return [pt.x, pt.y];
  }
}
function fanPoses(cfg, g) {
  const out = [];
  for (const p of cfg.panels || []) for (const s of p.shapes) if (s.t === 'fan') out.push({ ...panelToWorld(p, s.x, s.y, g, 12.5 + (p.side === 'top' ? g.PLATE_T : p.side === 'left' || p.side === 'right' ? g.WALL : g.FT)), s: s.s, panelId: p.id, side: p.side });
  return out;
}

// Ajusta tapas y baldas tras cambiar medidas (recorta rangos, regenera plantillas no editadas)
function syncConfig(cfg) {
  const g = derive(cfg);
  cfg.panels = (cfg.panels || []).filter(p => SIDES[p.side] && (p.side === 'top' || p.u0 <= g.NU));
  for (const p of cfg.panels) {
    if (p.side === 'top') { p.u0 = 1; p.nu = 1; }
    else { p.u0 = Math.max(1, Math.min(g.NU, Math.round(p.u0))); p.nu = Math.max(1, Math.min(g.NU - p.u0 + 1, Math.round(p.nu))); }
    if (p.auto) p.shapes = templateShapes(p.tpl, p, g);
  }
  cfg.shelves = (cfg.shelves || []).filter(s => SHELF_TYPES[s.type]);
  for (const s of cfg.shelves) s.u = Math.max(1, Math.min(g.NU, Math.round(s.u)));
  return cfg;
}
// Tapas que se pisan en el mismo lado
function panelClashes(cfg) {
  const bad = new Set();
  const ps = cfg.panels || [];
  for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) {
    const a = ps[i], b = ps[j];
    if (a.side !== b.side) continue;
    if (a.side === 'top' || (a.u0 < b.u0 + b.nu && b.u0 < a.u0 + a.nu)) { bad.add(a.id); bad.add(b.id); }
  }
  return bad;
}
function firstFree(cfg, side) {
  const g = derive(cfg);
  if (side === 'top') return (cfg.panels || []).some(p => p.side === 'top') ? null : { u0: 1, nu: 1 };
  const used = new Array(g.NU + 2).fill(false);
  for (const p of cfg.panels || []) if (p.side === side) for (let u = p.u0; u < p.u0 + p.nu; u++) used[u] = true;
  for (let u = 1; u <= g.NU; u++) if (!used[u]) { let n = 0; while (u + n <= g.NU && !used[u + n] && n < 3) n++; return { u0: u, nu: n }; }
  return null;
}
// Primera U libre donde cabe una balda de `span` U (o null si no hay hueco)
function freeShelfU(cfg, span, g = derive(cfg)) {
  const used = new Array(g.NU + 2).fill(false);
  for (const s of cfg.shelves || []) for (let u = s.u; u < s.u + shelfSpan(s, g); u++) used[u] = true;
  for (let u = 1; u + span - 1 <= g.NU; u++) { let ok = true; for (let k = 0; k < span; k++) if (used[u + k]) ok = false; if (ok) return u; }
  return null;
}
function shelfSpan(s, g) {
  if (s.type === 'placa') return 6;
  if (s.type === 'discos') return Math.max(1, Math.ceil(((s.hdd || 0) * HDD_MOD[2] + 14) / U));
  return Math.max(1, Math.ceil(((s.dev ? s.dev[2] : 30) + g.TRAY_Z + 9) / U));
}

// ------------------------------------------------------------------
//  Ayudas sobre el kernel K
// ------------------------------------------------------------------
function H(K) {
  const box = (x, y, z, sx, sy, sz) => K.tr(K.cube([sx, sy, sz]), [x, y, z]);
  const cylZ = (x, y, z, d, h, d2) => K.tr(K.cyl(h, d, d2 ?? d), [x, y, z]);
  const cylX = (x, y, z, d, h) => K.tr(K.rot(K.cyl(h, d, d), [0, 90, 0]), [x, y, z]);   // de x hacia +X
  const cylY = (x, y, z, d, h) => K.tr(K.rot(K.cyl(h, d, d), [-90, 0, 0]), [x, y, z]);  // de y hacia +Y
  const U_ = (arr) => K.union(arr.filter(Boolean));
  const diff = (a, arr) => { const c = arr.filter(Boolean); return c.length ? K.diff(a, c) : a; };
  const atCorners = (s, W, D) => U_([s, K.tr(K.mir(s, [1, 0, 0]), [W, 0, 0]), K.tr(K.mir(s, [0, 1, 0]), [0, D, 0]),
    K.tr(K.mir(K.mir(s, [1, 0, 0]), [0, 1, 0]), [W, D, 0])]);
  return { box, cylZ, cylX, cylY, U: U_, diff, atCorners };
}

// Sólido de recorte de un diseño en coordenadas de tapa (a→X, b→Y, grosor Z de -30 a 30)
function designSolid(K, shapes, sa, flipW) {
  const { cylZ, box } = H(K);
  const fx = (x) => flipW ? flipW - x : x;
  const parts = [], fans = [], keep = [];
  for (const s of shapes || []) for (const q of prims(s)) {
    if (q.k === 'c') parts.push(cylZ(fx(q.x), q.y, -30, q.d, 60));
    else if (q.k === 'r') {
      if (q.r < 0.3) parts.push(box(fx(q.x) - q.w / 2, q.y - q.h / 2, -30, q.w, q.h, 60));
      else {
        const dx = Math.max(0, q.w / 2 - q.r), dy = Math.max(0, q.h / 2 - q.r);
        const pts = dx < 0.01 && dy < 0.01 ? [[0, 0]] : dx < 0.01 ? [[0, -dy], [0, dy]] : dy < 0.01 ? [[-dx, 0], [dx, 0]] : [[-dx, -dy], [dx, -dy], [-dx, dy], [dx, dy]];
        const cs = pts.map(([ox, oy]) => cylZ(fx(q.x) + ox, q.y + oy, -30, 2 * q.r, 60));
        parts.push(cs.length === 1 ? cs[0] : K.hull(cs));
      }
    } else if (q.k === 'p') parts.push(K.tr(K.prism(q.pts.map(([x, y]) => [fx(x), y]), 60), [0, 0, -30]));
    else if (q.k === 'g') {
      // contornos importados: par = se recorta, impar (dentro de otro) = isla que se queda
      const polys = q.polys.filter(P => P.length >= 3).map(P => P.map(([x, y]) => [fx(x), y]));
      const depth = polys.map((P, i) => polys.reduce((d, Q, j) => d + (j !== i && pointInPoly(P[0], Q) ? 1 : 0), 0));
      const ev = [], od = [];
      polys.forEach((P, i) => { try { (depth[i] % 2 ? od : ev).push(K.tr(K.prism(P, depth[i] % 2 ? 62 : 60), [0, 0, depth[i] % 2 ? -31 : -30])); } catch (e) {} });
      if (ev.length) parts.push(od.length ? K.diff(K.union(ev), [K.union(od)]) : K.union(ev));
    }
    else if (q.k === 'f') { fans.push(K.tr(fanCut(K, q.s, 60), [fx(q.x), q.y, -31])); keep.push(box(fx(q.x) - q.s / 2 - 2, q.y - q.s / 2 - 2, -35, q.s + 4, q.s + 4, 70)); }
  }
  if (!parts.length && !fans.length) return null;
  // bajo un ventilador no se recorta nada más: queda su marco macizo para los tornillos
  let all = parts.length ? K.union(parts) : null;
  if (all && keep.length) all = K.diff(all, keep);
  if (fans.length) all = all ? K.union([all, ...fans]) : K.union(fans);
  return K.inter(all, box(sa.a0, sa.b0, -40, sa.a1 - sa.a0, sa.b1 - sa.b0, 80));
}

// Rejilla de ventilador en el plano XY, centrada en el origen, z de -1 a th+1
function fanCut(K, S, th) {
  const { cylZ, box } = H(K);
  const hs = FAN_SIZES[S] || S * 0.85;
  const rings = [];
  const rMax = S / 2 - 2.5;
  rings.push(cylZ(0, 0, -1, Math.min(14, S * 0.22), th + 2));
  for (let r = Math.min(7, S * 0.11) + 3; r + 3 <= rMax; r += 7) rings.push(K.diff(cylZ(0, 0, -1, 2 * (r + 4), th + 2), [cylZ(0, 0, -2, 2 * r, th + 4)]));
  const spokes = [box(-1.6, -S, -3, 3.2, 2 * S, th + 6), box(-S, -1.6, -3, 2 * S, 3.2, th + 6)];
  const grill = K.diff(K.union(rings), spokes);
  const holes = [];
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) holes.push(cylZ(sx * hs / 2, sy * hs / 2, -1, S <= 40 ? 3.4 : 4.4, th + 2));
  return K.union([grill, ...holes]);
}

// ------------------------------------------------------------------
//  Piezas (en coordenadas de montaje)
// ------------------------------------------------------------------
function sideBoltZ(nu) { const z = []; for (let k = 0; k < nu; k++) if (k % 2 === 0 || k === nu - 1) z.push((k + 0.5) * U); return z; }

function sidePanel(K, g, p, flip) {
  const { box, cylX, cylZ, U: un, diff } = H(K);
  const { RT, WALL, D, BOLT_Y } = g;
  const h = p.nu * U;
  const base = un([box(RT, 4, 0, WALL, D - 8, h), box(RT, 38, 0, 8, D - 76, 6), box(RT, 38, h - 6, 8, D - 76, 6)]);
  const cuts = [];
  for (const y of [BOLT_Y, D - BOLT_Y]) for (const z of sideBoltZ(p.nu)) cuts.push(cylX(RT - 1, y, z, 4.4, WALL + 2));
  for (const y of [D / 3, 2 * D / 3]) for (const z of [-1, h - 10]) cuts.push(cylZ(RT + 4, y, z, 6.3, 11));
  const d = designSolid(K, p.shapes, safeArea(p, g), flip ? D : 0);
  if (d) cuts.push(K.tr(K.rot(d, [90, 0, 90]), [RT + WALL / 2, 0, 0]));
  return diff(base, cuts);
}

function cornerBlock(K, g) {
  const { box, cylX, cylZ, diff } = H(K);
  const { CB_X0, CB_Y0, CB, BOLT_Y } = g;
  const hz = g.Z0 + U / 2 - g.PLATE_T;   // coincide con el agujero de la primera U de la pared
  return diff(box(CB_X0, CB_Y0, 0, ...CB), [cylX(CB_X0 - 1, BOLT_Y, hz, 5.6, 9), cylZ(CB_X0 + CB[0] / 2, CB_Y0 + 19, -1, 5.6, 9)]);
}

function plateFull(K, g, top, design) {
  const { box, cylZ, U: un, diff, atCorners } = H(K);
  const { W, D, RF, RT, RS, WALL, TOL, POCKET, PLATE_T, CB_X0, CB_Y0, CB } = g;
  const zc = top ? -1 : PLATE_T - POCKET;
  const cuts = [];
  cuts.push(atCorners(un([box(-0.01, -0.01, zc, RF + TOL, RT + TOL, POCKET + 1), box(-0.01, -0.01, zc, RT + TOL, RS + TOL, POCKET + 1)]), W, D));
  for (const x of [0, W - RT - WALL - TOL]) cuts.push(box(x, 3.5, zc, RT + WALL + TOL, D - 7, POCKET + 1));
  const cx = CB_X0 + CB[0] / 2, cy = CB_Y0 + 19;
  cuts.push(atCorners(un([cylZ(cx, cy, -1, 4.5, PLATE_T + 2),
    top ? cylZ(cx, cy, PLATE_T - 1.4, 4.5, 2.5, 9) : cylZ(cx, cy, -0.01, 9, 2.5, 4.5)]), W, D));
  if (!top) {
    for (const x of [28, W - 28]) for (const y of [40, D - 40]) cuts.push(cylZ(x, y, -1, 5.6, 7));
    const rows = Math.max(0, Math.floor((D - 85) / 20) + 1);
    const len = W / 2 - 60;
    for (const x0 of [35, W / 2 + 25]) for (let i = 0; i < rows; i++)
      cuts.push(K.hull([cylZ(x0, 35 + i * 20, -1, 8, PLATE_T + 2), cylZ(x0 + len, 35 + i * 20, -1, 8, PLATE_T + 2)]));
    cuts.push(box(W / 2 - 40, D - 40, -1, 80, 25, PLATE_T + 2));
  }
  if (design) cuts.push(K.tr(design, [0, 0, PLATE_T / 2]));
  return diff(box(0, 0, 0, W, D, PLATE_T), cuts);
}

function foot(K) {
  const { cylZ, diff } = H(K);
  return diff(cylZ(0, 0, 0, 30, 12, 24), [cylZ(0, 0, -1, 4.5, 20), cylZ(0, 0, -1, 9, 8)]);
}

// Tapa frontal/trasera con orejas (cara exterior en y = -t)
function facePlate(K, g, nu, opts = {}) {
  const { box, cylY, U: un, diff } = H(K);
  const { W, OPEN, FL_W, TOL, HOLE_X, HOLE_Z, M6_D } = g;
  const t = g.FT;
  const h = nu * U - 0.8;
  const body = un([box(0, -t, 0, W, t, h), box(FL_W + TOL, 0, 0, OPEN - 2 * TOL, 6, 4), box(FL_W + TOL, 0, h - 4, OPEN - 2 * TOL, 6, 4)]);
  const cuts = [];
  for (let u = 0; u < nu; u++) for (const hz of HOLE_Z) for (const x of [HOLE_X, W - HOLE_X])
    cuts.push(K.hull([cylY(x - 1.5, -t - 1, u * U + hz, M6_D, t + 2), cylY(x + 1.5, -t - 1, u * U + hz, M6_D, t + 2)]));
  for (const z of opts.trayZ || []) for (const x of trayTabX(g)) cuts.push(cylY(x, -t - 1, z, 3.4, t + 8));
  if (opts.extra) cuts.push(...opts.extra);
  return diff(body, cuts);
}

function trayTabX(g) { return g.is19 ? [60, g.W / 2, g.W - 60] : [60, g.W - 60]; }

function tray(K, g, lip = 15) {
  const { box, cylY, U: un, diff } = H(K);
  const { FL_W, TOL, OPEN, W, D } = g;
  const parts = [box(FL_W + TOL, 0, 0, OPEN - 2 * TOL, D, 3)];
  for (const x of [FL_W + TOL, W - FL_W - TOL - 3]) parts.push(box(x, 0, 0, 3, D, lip));
  const tx = trayTabX(g);
  for (const y of [0, D - 6]) for (const x of tx) parts.push(box(x - 8, y, 0, 16, 6, 14));
  const cuts = [];
  for (const y of [-1, D - 7]) for (const x of tx) cuts.push(cylY(x, y, 8, 3.2, 9));
  const rows = Math.max(0, Math.floor((D - 50) / 21) + 1);
  for (let i = 0; i < rows; i++)
    cuts.push(K.hull([box(FL_W + 30 - 3.5, 25 + i * 21 - 3.5, -1, 7, 7, 5), box(FL_W + OPEN - 30 - 3.5, 25 + i * 21 - 3.5, -1, 7, 7, 5)]));
  return diff(un(parts), cuts);
}

function stops(K, g, sz, y0 = 30) {
  const { box, U: un } = H(K);
  const x0 = (g.W - sz[0]) / 2;
  const L = Math.min(30, sz[1] / 2 - 2);
  return un([[x0 - 6, y0], [x0 + sz[0] + 1, y0], [x0 - 6, y0 + sz[1] - L], [x0 + sz[0] + 1, y0 + sz[1] - L]]
    .map(p => box(p[0], p[1], 0, 5, L, 12)));
}

function mbPlate(K, g) {
  const { box, cylX, cylZ, U: un, diff } = H(K);
  const { D } = g;
  const ph = MB[0] + 8;
  const my = (p) => D - 2 - 3 - p[1], mz = (p) => MB_Z0 + p[0];
  const parts = [box(0, 0, 0, 4, D - 2, ph), box(0, 0, 0, 30, D - 2, 4)];
  for (const p of MB_HOLES) parts.push(cylX(0, my(p), mz(p), 9, 4 + STANDOFF));
  for (const y of [40, D / 2, D - 45]) parts.push(K.tr(K.rot(K.prism([[0, 0], [11, 0], [0, 9]], 4), [90, 0, 0]), [0, y, 0]));
  const cuts = [];
  for (const p of MB_HOLES) cuts.push(cylX(-1, my(p), mz(p), 4.2, 20));
  cuts.push(box(-1, D - 145, 150, 6, 90, 85));
  for (const y of [45, D / 2 + 25, D - 50]) cuts.push(cylZ(18, y, -1, 3.4, 6));
  return diff(un(parts), cuts);
}

function sfxCradle(K, g) {
  const { box, U: un, diff } = H(K);
  const x0 = g.W - g.FL_W - 8 - SFX[2];
  const body = un([box(x0 - 4, 8, 0, SFX[2] + 8, SFX[1] + 8, 20), box(x0 - 4, 8, 0, 4, SFX[1] + 8, 60)]);
  const cuts = [box(x0, 12, 3, SFX[2] + 0.6, SFX[1] + 0.6, 30)];
  for (const z of [30, 45]) { cuts.push(box(x0 - 6, 20, z, 8, 20, 4)); cuts.push(box(x0 - 6, SFX[1] - 20, z, 8, 20, 4)); }
  return diff(body, cuts);
}

// Raíl impreso en L (tramo de nu U). Ala frontal (x) con insertos M5, ala lateral (y) con insertos M4, espigas de 3 mm en los extremos.
function railSeg(K, g, nu) {
  const { box, cylX, cylY, cylZ, U: un, diff } = H(K);
  const { RF, RT, RS, HOLE_X, HOLE_Z, BOLT_Y } = g;
  const L = nu * U;
  const cuts = [];
  for (let u = 0; u < nu; u++) {
    for (const hz of HOLE_Z) cuts.push(cylY(HOLE_X, -1, u * U + hz, 6.4, RT + 2));
    cuts.push(cylX(-1, BOLT_Y, (u + 0.5) * U, 5.6, RT + 2));
  }
  for (const z of [-1, L - 7]) { cuts.push(cylZ(RF - 2.3, RT / 2, z, 3.2, 8)); cuts.push(cylZ(RT / 2, RS - 4, z, 3.2, 8)); }
  return diff(un([box(0, 0, 0, RF, RT, L), box(0, 0, 0, RT, RS, L)]), cuts);
}
function railSegments(cfg, g) {
  const maxU = Math.max(1, Math.floor((Math.max(cfg.bed[0], cfg.bed[1]) - 2) / U));
  const k = Math.ceil(g.NU / maxU);
  const base = Math.floor(g.NU / k), rem = g.NU % k;
  const segs = []; for (let i = 0; i < k; i++) segs.push(base + (i < rem ? 1 : 0));
  return segs;
}

// ------------------------------------------------------------------
//  Corte con colas de milano (puzzle) para piezas que no caben en la cama
// ------------------------------------------------------------------
const AX = { x: 0, y: 1, z: 2 };
const TAB_ROT = { 'x,y': [0, 0, 0], 'x,z': [90, 0, 0], 'y,x': [0, 0, 90], 'y,z': [90, 0, 90], 'z,y': [0, -90, 0], 'z,x': [90, -90, 0] };

function tabSolid(K, cut, inn, c, v, tab, grow) {
  const { neck, head, depth } = tab;
  const pts = [[-2, -neck / 2 - grow], [depth + grow, -head / 2 - grow], [depth + grow, head / 2 + grow], [-2, neck / 2 + grow]];
  let s = K.tr(K.prism(pts, 4000), [0, 0, -2000]);
  s = K.rot(s, TAB_ROT[cut + ',' + inn]);
  const t = [0, 0, 0]; t[AX[cut]] = c; t[AX[inn]] = v;
  return K.tr(s, t);
}

function puzzleSplit(K, solid, cut, cuts, inn, tabPos, tab = { neck: 9, head: 15, depth: 9 }, tol = 0.25) {
  const pieces = [];
  const BIG = 1e4;
  for (let i = 0; i <= cuts.length; i++) {
    const lo = i === 0 ? -BIG : cuts[i - 1], hi = i === cuts.length ? BIG : cuts[i];
    const sz = [2 * BIG, 2 * BIG, 2 * BIG], o = [-BIG, -BIG, -BIG];
    sz[AX[cut]] = hi - lo; o[AX[cut]] = lo;
    let region = K.tr(K.cube(sz), o);
    if (i < cuts.length) region = K.union([region, ...tabPos.map(v => tabSolid(K, cut, inn, hi, v, tab, 0))]);
    let p = K.inter(solid, region);
    if (i > 0) p = K.diff(p, tabPos.map(v => tabSolid(K, cut, inn, lo, v, tab, tol)));
    pieces.push(p);
  }
  return pieces;
}

function fitsRect(a, b, bed) { return (a <= bed[0] && b <= bed[1]) || (a <= bed[1] && b <= bed[0]); }

function planSplit(eA, eB, bed, tabDepth = 9) {
  let best = null;
  for (let na = 1; na <= 6; na++) for (let nb = 1; nb <= 6; nb++) {
    const sa = eA / na + (na > 1 ? tabDepth : 0), sb = eB / nb + (nb > 1 ? tabDepth : 0);
    if (fitsRect(sa, sb, bed) && (!best || na * nb < best.na * best.nb)) best = { na, nb };
  }
  return best || { na: 6, nb: 6, fail: true };
}

// Tramos de pared lateral que caben en la cama (para las tapas laterales por defecto)
function wallSegments(cfg, g) {
  const bed = cfg.bed;
  let maxU = 1;
  for (let n = 1; n <= 30; n++) {
    let ok = false;
    for (let na = 1; na <= 4 && !ok; na++) ok = fitsRect((g.D - 8) / na + (na > 1 ? 9 : 0), n * U, bed);
    if (ok) maxU = n; else break;
  }
  const k = Math.ceil(g.NU / maxU);
  const base = Math.floor(g.NU / k), rem = g.NU % k;
  const segs = []; for (let i = 0; i < k; i++) segs.push(base + (i < rem ? 1 : 0));
  return segs;
}

// ------------------------------------------------------------------
//  Lista de piezas
// ------------------------------------------------------------------
//  Cada pieza: { id, name, group, color, sig, build(K) -> solid, print, plane, inst: [{t, s}], panelId?, explode }
const COLORS = { frame: '#178f80', panel: '#8fe3d3', side: '#3dbfac', tray: '#3dbfac', acc: '#0e6f64', rail: '#25a593' };

function panelLabel(p) {
  if (p.side === 'top') return SIDES.top;
  return `${SIDE_SHORT[p.side]} U${p.u0}${p.nu > 1 ? '–' + (p.u0 + p.nu - 1) : ''}`;
}
function designName(p) {
  if (!p.shapes.length) return 'lisa';
  if (p.auto) return TEMPLATES[p.tpl].toLowerCase();
  const fans = p.shapes.filter(s => s.t === 'fan').map(s => s.s);
  return 'diseño propio' + (fans.length ? ` · vent. ${fans.join('+')} mm` : '');
}

function buildPartList(cfg) {
  const g = derive(cfg);
  const P = [];
  const gsig = [cfg.std, g.D, g.WALL, g.FT, g.RT].join('|');
  const { W, D, Z0, NU, PLATE_T } = g;
  const shelves = (cfg.shelves || []).filter(s => s.u <= NU);

  // --- Estructura -------------------------------------------------
  const cornerInst = [];
  for (const [mx, my] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {
    const tx = mx < 0 ? W : 0, ty = my < 0 ? D : 0;
    cornerInst.push({ t: [tx, ty, PLATE_T], s: [mx, my, 1] });
    cornerInst.push({ t: [tx, ty, g.TOPZ], s: [mx, my, -1] });
  }
  P.push({ id: 'bloque_esquina', name: 'Bloque de esquina', group: 'Estructura', color: COLORS.acc, sig: `cb|${gsig}`,
    build: K => cornerBlock(K, g), print: [0, 0, 0], plane: null, inst: cornerInst });
  P.push({ id: 'base', name: 'Base', group: 'Estructura', color: COLORS.acc, sig: `pb|${gsig}`,
    build: K => plateFull(K, g, false), print: [0, 0, 0], plane: ['x', 'y'], inst: [{ t: [0, 0, 0] }], explode: [0, 0, -1] });
  P.push({ id: 'pata', name: 'Pata', group: 'Estructura', color: '#3a3a3a', sig: 'foot', build: K => foot(K), print: [0, 0, 0], plane: null,
    inst: [[28, 40], [W - 28, 40], [28, D - 40], [W - 28, D - 40]].map(([x, y]) => ({ t: [x, y, -12] })), explode: [0, 0, -1.5] });
  if (!cfg.panels.some(p => p.side === 'top'))
    P.push({ id: 'tapa_superior_lisa', name: 'Tapa superior (estructura)', group: 'Estructura', color: COLORS.acc, sig: `pt|${gsig}`,
      build: K => plateFull(K, g, true), print: [0, 0, 0], plane: ['x', 'y'], inst: [{ t: [0, 0, g.TOPZ] }], explode: [0, 0, 1] });

  if (g.printed) {
    const segs = railSegments(cfg, g);
    let z = Z0; const at = new Map();
    for (const n of segs) { if (!at.has(n)) at.set(n, []); at.get(n).push(z); z += n * U; }
    for (const [n, zs] of at) {
      const inst = [];
      for (const z0 of zs) for (const [mx, my] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) inst.push({ t: [mx < 0 ? W : 0, my < 0 ? D : 0, z0], s: [mx, my, 1] });
      P.push({ id: `rail_${n}u`, name: `Raíl en L impreso, tramo ${n}U`, group: 'Raíles impresos', color: COLORS.rail, sig: `rail|${gsig}|${n}`,
        build: K => railSeg(K, g, n), print: [0, 90, 0], plane: null, inst, explode: [0, 0, 0], rail: true });
    }
  }

  // --- Tapas -------------------------------------------------------
  const GROUP = { front: 'Tapas frontales', rear: 'Tapas traseras', left: 'Laterales', right: 'Laterales', top: 'Tapa superior' };
  for (const p of cfg.panels) {
    const sa = safeArea(p, g), dsig = JSON.stringify(p.shapes);
    const base = { group: GROUP[p.side], panelId: p.id, side: p.side, name: `${panelLabel(p)} · ${designName(p)}` };
    if (p.side === 'front' || p.side === 'rear') {
      const trayZ = shelves.filter(s => s.u >= p.u0 && s.u < p.u0 + p.nu).map(s => (s.u - p.u0) * U + g.TRAY_Z + 8);
      const flip = p.side === 'rear' ? W : 0;
      P.push({ ...base, id: `${p.side === 'front' ? 'frontal' : 'trasera'}_${p.id}`, color: COLORS.panel,
        sig: `face|${gsig}|${p.nu}|${trayZ.join(',')}|${flip}|${dsig}`,
        build: K => { const d = designSolid(K, p.shapes, sa, flip); return facePlate(K, g, p.nu, { trayZ, extra: d ? [K.tr(K.rot(d, [90, 0, 0]), [0, -g.FT / 2, 0])] : [] }); },
        print: [90, 0, 0], plane: ['x', 'z'],
        inst: [p.side === 'front' ? { t: [0, 0, g.uz(p.u0)] } : { t: [0, D, g.uz(p.u0)], s: [1, -1, 1] }],
        explode: [0, p.side === 'front' ? -1 : 1, 0] });
    } else if (p.side === 'left' || p.side === 'right') {
      const L = p.side === 'left';
      P.push({ ...base, id: `lateral_${L ? 'izq' : 'der'}_${p.id}`, color: COLORS.side,
        sig: `side|${gsig}|${p.nu}|${L}|${dsig}`,
        build: K => L ? sidePanel(K, g, p, true) : K.mir(sidePanel(K, g, p, false), [1, 0, 0]),
        print: L ? [0, -90, 0] : [0, 90, 0], plane: ['y', 'z'],
        inst: [{ t: [L ? 0 : W, 0, g.uz(p.u0)] }], explode: [L ? -1 : 1, 0, 0] });
    } else {
      P.push({ ...base, id: `superior_${p.id}`, color: COLORS.acc, sig: `top|${gsig}|${dsig}`,
        build: K => plateFull(K, g, true, designSolid(K, p.shapes, sa, 0)),
        print: [0, 0, 0], plane: ['x', 'y'], inst: [{ t: [0, 0, g.TOPZ] }], explode: [0, 0, 1] });
    }
  }

  // --- Baldas ------------------------------------------------------
  for (const s of shelves) {
    const z = g.uz(s.u) + g.TRAY_Z;
    const grp = `Balda U${s.u} · ${s.label && s.dev ? s.label : SHELF_TYPES[s.type].short}`;
    const key = `balda_${s.id}`;
    const lip = s.type === 'placa' ? 10 : 15;
    P.push({ id: `${key}_bandeja`, name: 'Bandeja', group: grp, color: COLORS.tray, sig: `tray|${gsig}|${lip}`,
      build: K => tray(K, g, lip), print: [0, 0, 0], plane: ['x', 'y'], inst: [{ t: [0, 0, z] }], shelfId: s.id });
    if ((s.type === 'mini' || s.type === 'bandeja' || s.type === 'switch') && s.dev) {
      const y0 = Math.max(10, Math.min(30, D - s.dev[1] - 12));
      P.push({ id: `${key}_topes`, name: `Topes para ${s.label || 'equipo'}`, group: grp, color: COLORS.acc,
        sig: `stops|${gsig}|${s.dev.join('x')}|${y0}`, build: K => stops(K, g, s.dev, y0), print: [0, 0, 0], plane: null,
        inst: [{ t: [0, 0, z + 3] }], shelfId: s.id });
    }
    if (s.type === 'placa') {
      P.push({ id: `${key}_placa_montaje`, name: 'Placa de montaje de la placa base', group: grp, color: COLORS.acc,
        sig: `mb|${gsig}`, build: K => mbPlate(K, g), print: [0, -90, 0], plane: ['y', 'z'],
        inst: [{ t: [g.FL_W + g.TOL + 3, 0, z + 3] }], shelfId: s.id });
      P.push({ id: `${key}_cuna_sfx`, name: 'Cuna fuente SFX', group: grp, color: COLORS.acc, sig: `sfx|${gsig}`,
        build: K => sfxCradle(K, g), print: [0, 0, 0], plane: null, inst: [{ t: [0, 0, z + 3] }], shelfId: s.id });
    }
  }
  return { parts: P, g };
}

// Maquetas para la vista (no se imprimen): cajas [x,y,z,sx,sy,sz,color,etiqueta]
function mockups(cfg, g) {
  const out = [];
  for (const s of cfg.shelves || []) {
    if (s.u > g.NU) continue;
    const n0 = out.length;
    const z = g.uz(s.u) + g.TRAY_Z + 3;
    if (s.dev) {
      const y0 = (s.type === 'router' || s.type === 'switch') ? Math.max(10, Math.min(50, g.D - s.dev[1] - 12)) : Math.max(10, Math.min(30, g.D - s.dev[1] - 12));
      const col = s.type === 'router' ? '#eeeeec' : s.type === 'switch' ? '#2c3e50' : s.type === 'mini' ? '#3b3e44' : '#6c7a89';
      out.push([(g.W - s.dev[0]) / 2, y0, z, ...s.dev, col, s.label]);
    }
    if (s.type === 'discos') {
      for (let i = 0; i < (s.hdd || 0); i++) out.push([30, 40, z + i * HDD_MOD[2], HDD_MOD[0], HDD_MOD[1], HDD_MOD[2] - 1, '#3a7fc4', 'HDD 3,5"']);
      for (let i = 0; i < (s.ssd || 0); i++) out.push([g.W - g.FL_W - 95, 120, z + i * SSD_MOD[2], SSD_MOD[0], SSD_MOD[1], SSD_MOD[2] - 0.8, '#8a63c9', 'SSD 2,5"']);
    }
    if (s.type === 'placa') {
      const bx = g.FL_W + g.TOL + 3 + 4 + STANDOFF;
      out.push([bx, g.D - 3 - MB[1], z + MB_Z0, 1.6, MB[1], MB[0], '#2f6b3a', 'Placa base']);
      out.push([bx + 1.6, g.D - 3 - 48 - 96, z + MB_Z0 + 132, 52, 96, 96, '#555555', 'Disipador']);
      out.push([g.W - g.FL_W - 8 - SFX[2], 12, z, SFX[2], SFX[1], SFX[0], '#5a5f66', 'Fuente SFX']);
      for (let i = 0; i < (s.ssd || 0); i++) out.push([g.W - g.FL_W - 8 - SSD_MOD[0], 130, z + i * SSD_MOD[2], SSD_MOD[0], SSD_MOD[1], SSD_MOD[2] - 0.8, '#8a63c9', 'SSD 2,5"']);
    }
    for (let i = n0; i < out.length; i++) out[i][8] = s.id;
  }
  return out;
}

const RAIL_SHOPS = [
  { name: 'Penn Elcom R0883-2mm (raíl doble 14U, agujero cuadrado, 2 mm)', url: 'https://penn-elcom.com/mx/14u-full-hole-double-rack-rail-with-square-holes-2mm-thick-r0883-2mm-14' },
  { name: 'Hammond CLSR (raíl de montaje con agujero cuadrado, varias alturas)', url: 'https://www.hammfg.com/product/clsr' },
  { name: 'DeskPi RackMate T1 / T2 (rack metálico de 10″ completo)', url: 'https://deskpi.com/products/deskpi-rackmate-t1-2' },
];

function hardware(cfg, g, parts) {
  const fr = cfg.panels.filter(p => p.side === 'front' || p.side === 'rear');
  const ears = fr.length * 4;
  const sideBolts = cfg.panels.filter(p => p.side === 'left' || p.side === 'right').reduce((s, p) => s + 2 * sideBoltZ(p.nu).length, 0);
  const shelves = (cfg.shelves || []).filter(s => s.u <= g.NU);
  const tabs = trayTabX(g).length;
  const fans = {};
  for (const p of cfg.panels) for (const s of p.shapes) if (s.t === 'fan') fans[s.s] = (fans[s.s] || 0) + 1;
  const ks = cfg.panels.reduce((n, p) => n + p.shapes.filter(s => s.t === 'keystone').reduce((m, s) => m + s.n, 0), 0);
  const out = [];
  if (g.printed) {
    const segs = railSegments(cfg, g);
    out.push([`Insertos roscados M5 (Ø6,4) en los raíles impresos, uno por tornillo de tapa`, ears]);
    out.push(['Tornillos M5×12 para las tapas frontales y traseras', ears]);
    out.push(['Insertos roscados M4 (Ø5,6) en el ala lateral de los raíles', sideBolts]);
    if (segs.length > 1) out.push(['Espigas de acero de 3×16 mm entre tramos de raíl', (segs.length - 1) * 4 * 2]);
  } else {
    out.push([`Raíles metálicos de ${g.NU}U (${String((g.NU * U).toFixed(1)).replace('.', ',')} mm), perfil en L, agujero cuadrado`, 4]);
    out.push(['Tuercas enjauladas M6 + tornillos M6×12 para las tapas frontales y traseras', ears]);
    out.push(['Taladros de 4,5 mm en el ala lateral del raíl para los laterales', sideBolts]);
  }
  out.push(['Tornillos M4×10 + tuerca, lateral–raíl', sideBolts]);
  out.push(['Insertos roscados M4 (bloques de esquina y patas)', 8 * 2 + 4]);
  out.push(['Tornillos M4×16 avellanados tapa–bloque', 8]);
  out.push(['Tornillos M4×20 para patas', 4]);
  if (shelves.length) out.push(['Tornillos M3×10 + tuerca, bandeja–tapa', shelves.length * tabs * 2]);
  for (const [sz, n] of Object.entries(fans)) out.push([`Ventilador de ${sz} mm (+4 tornillos de ventilador)`, n]);
  if (ks) out.push(['Conectores keystone RJ45', ks]);
  const placas = shelves.filter(s => s.type === 'placa').length;
  if (placas) { out.push(['Insertos M3 + tornillos M3×8 para la placa base', 8 * placas]); out.push(['Tornillos M3×10 placa de montaje–bandeja', 3 * placas]); }
  return out;
}


// ------------------------------------------------------------------
//  Diseños CAD 2D: forma 'cad' = { t:'cad', name, x, y, k (escala), rot (0/90/180/270), w0, h0, polys: [[[x,y],…]] centrados }
// ------------------------------------------------------------------
function cadPolys(s) {
  const k = s.k || 1, r = ((s.rot || 0) % 360 + 360) % 360 * Math.PI / 180, c = Math.cos(r), sn = Math.sin(r);
  return (s.polys || []).map(P => P.map(([x, y]) => { const X = x * k, Y = y * k; return [s.x + X * c - Y * sn, s.y + X * sn + Y * c]; }));
}
function pointInPoly(pt, P) {
  let inside = false;
  for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
    const [xi, yi] = P[i], [xj, yj] = P[j];
    if ((yi > pt[1]) !== (yj > pt[1]) && pt[0] < (xj - xi) * (pt[1] - yi) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
function polysBBox(polys) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const P of polys) for (const [x, y] of P) { if (x < x0) x0 = x; if (y < y0) y0 = y; if (x > x1) x1 = x; if (y > y1) y1 = y; }
  return { x0, y0, x1, y1, w: x1 - x0, h: y1 - y0 };
}
// Quita puntos casi repetidos y limita el total de puntos
function simplifyPolys(polys, maxPts = 20000) {
  let tol = 0.12, out;
  for (let it = 0; it < 8; it++) {
    out = [];
    for (const P of polys) {
      const Q = [];
      for (const p of P) { const l = Q[Q.length - 1]; if (!l || Math.hypot(p[0] - l[0], p[1] - l[1]) >= tol) Q.push(p); }
      while (Q.length > 3 && Math.hypot(Q[0][0] - Q[Q.length - 1][0], Q[0][1] - Q[Q.length - 1][1]) < tol) Q.pop();
      if (Q.length >= 3 && Math.abs(polyArea(Q)) > 0.05) out.push(Q);
    }
    if (out.reduce((n, P) => n + P.length, 0) <= maxPts) break;
    tol *= 1.8;
  }
  return out;
}
function polyArea(P) { let a = 0; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length]; a += p[0] * q[1] - q[0] * p[1]; } return a / 2; }

function arcPts(p, q, b) {
  const th = 4 * Math.atan(b), dx = q[0] - p[0], dy = q[1] - p[1], d = Math.hypot(dx, dy);
  if (d < 1e-9 || Math.abs(b) < 1e-9) return [];
  const r = d / (2 * Math.sin(th / 2)), h = r * Math.cos(th / 2);
  const cx = (p[0] + q[0]) / 2 - dy / d * h, cy = (p[1] + q[1]) / 2 + dx / d * h;
  const a0 = Math.atan2(p[1] - cy, p[0] - cx), n = Math.max(4, Math.ceil(Math.abs(th) / (Math.PI / 24))), R = Math.abs(r), out = [];
  for (let k = 1; k < n; k++) { const a = a0 + th * k / n; out.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]); }
  return out;
}
function bulgeExpand(pts, closed) {
  const out = [];
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i]; out.push([p[0], p[1]]);
    const q = pts[i + 1] || (closed ? pts[0] : null);
    if (q && p[2]) out.push(...arcPts(p, q, p[2]));
  }
  return out;
}
function arcSample(cx, cy, rx, ry, rotA, a0, a1) {
  const n = Math.max(8, Math.min(180, Math.ceil(Math.abs(a1 - a0) / (Math.PI / 48)))), out = [];
  const c = Math.cos(rotA), s = Math.sin(rotA);
  for (let k = 0; k <= n; k++) { const a = a0 + (a1 - a0) * k / n, x = rx * Math.cos(a), y = ry * Math.sin(a); out.push([cx + x * c - y * s, cy + x * s + y * c]); }
  return out;
}
// Une segmentos abiertos (LINE/ARC…) en contornos cerrados
function chainSegments(segs, tol = 0.05) {
  const loops = []; let open = 0;
  const rest = segs.map(s => s.slice());
  while (rest.length) {
    let cur = rest.pop();
    for (let grow = true; grow;) {
      grow = false;
      const end = cur[cur.length - 1];
      if (cur.length > 2 && Math.hypot(end[0] - cur[0][0], end[1] - cur[0][1]) < tol) break;
      for (let i = 0; i < rest.length; i++) {
        const s = rest[i], a = s[0], b = s[s.length - 1];
        if (Math.hypot(a[0] - end[0], a[1] - end[1]) < tol) { cur = cur.concat(s.slice(1)); rest.splice(i, 1); grow = true; break; }
        if (Math.hypot(b[0] - end[0], b[1] - end[1]) < tol) { cur = cur.concat(s.slice(0, -1).reverse()); rest.splice(i, 1); grow = true; break; }
      }
    }
    const e = cur[cur.length - 1];
    if (cur.length > 2 && Math.hypot(e[0] - cur[0][0], e[1] - cur[0][1]) < tol) loops.push(cur.slice(0, -1)); else open++;
  }
  return { loops, open };
}
const REF_LAYER = /^(CONTORNO|ZONA_UTIL|REFERENCIA|VENTILADOR|NO_CORTAR)$/i;

// Lee un DXF (texto). Devuelve { polys (mm, Y hacia arriba), contour: bbox de la capa CONTORNO o null, open }
function parseDXF(txt) {
  const L = txt.split(/\r?\n/), pairs = [];
  for (let i = 0; i + 1 < L.length; i += 2) pairs.push([+L[i].trim(), L[i + 1].trim()]);
  let scale = 1;
  for (let i = 0; i < pairs.length - 1; i++) if (pairs[i][0] === 9 && pairs[i][1] === '$INSUNITS') {
    const u = +pairs[i + 1][1]; scale = { 1: 25.4, 2: 304.8, 5: 10, 6: 1000 }[u] || 1;
  }
  let i0 = pairs.findIndex(p => p[0] === 2 && p[1] === 'ENTITIES');
  const ents = []; let cur = null;
  for (let i = i0 < 0 ? 0 : i0 + 1; i < pairs.length; i++) {
    const [c, v] = pairs[i];
    if (c === 0) { if (cur) ents.push(cur); if (v === 'ENDSEC' || v === 'EOF') { cur = null; break; } cur = { type: v, g: [] }; }
    else if (cur) cur.g.push([c, v]);
  }
  if (cur) ents.push(cur);
  const loops = [], segs = []; let contour = null, poly = null;
  const take = (pts, closed, layer) => {
    if (!pts || pts.length < 2) return;
    pts = pts.map(([x, y]) => [x * scale, y * scale]);
    if (/^CONTORNO$/i.test(layer)) { const b = polysBBox([pts]); if (!contour || b.w * b.h > contour.w * contour.h) contour = b; return; }
    if (REF_LAYER.test(layer)) return;
    (closed ? loops : segs).push(pts);
  };
  for (const e of ents) {
    const get = (c) => { const r = e.g.find(x => x[0] === c); return r ? +r[1] : undefined; };
    const layer = (e.g.find(x => x[0] === 8) || [])[1] || '';
    const T = e.type;
    if (T === 'POLYLINE') { poly = { pts: [], closed: ((get(70) || 0) & 1) === 1, layer }; continue; }
    if (T === 'VERTEX' && poly) { poly.pts.push([get(10) || 0, get(20) || 0, get(42) || 0]); continue; }
    if (T === 'SEQEND' && poly) { take(bulgeExpand(poly.pts, poly.closed), poly.closed, poly.layer); poly = null; continue; }
    if (T === 'LWPOLYLINE') {
      const pts = []; let last = null;
      for (const [c, v] of e.g) { if (c === 10) { last = [+v, 0, 0]; pts.push(last); } else if (c === 20 && last) last[1] = +v; else if (c === 42 && last) last[2] = +v; }
      const closed = ((get(70) || 0) & 1) === 1;
      take(bulgeExpand(pts, closed), closed, layer);
    } else if (T === 'CIRCLE') {
      const r = get(40); take(arcSample(get(10), get(20), r, r, 0, 0, 2 * Math.PI).slice(0, -1), true, layer);
    } else if (T === 'ARC') {
      const r = get(40), a0 = get(50) * Math.PI / 180; let a1 = get(51) * Math.PI / 180; if (a1 <= a0) a1 += 2 * Math.PI;
      take(arcSample(get(10), get(20), r, r, 0, a0, a1), false, layer);
    } else if (T === 'ELLIPSE') {
      const mx = get(11), my = get(21), rx = Math.hypot(mx, my), a0 = get(41) ?? 0, a1 = get(42) ?? 2 * Math.PI;
      const full = Math.abs(a1 - a0 - 2 * Math.PI) < 1e-3;
      const pts = arcSample(get(10), get(20), rx, rx * get(40), Math.atan2(my, mx), a0, a1 < a0 ? a1 + 2 * Math.PI : a1);
      take(full ? pts.slice(0, -1) : pts, full, layer);
    } else if (T === 'LINE') {
      take([[get(10), get(20)], [get(11), get(21)]], false, layer);
    } else if (T === 'SPLINE') {
      const fit = [], ctl = []; let last = null, lastF = null;
      for (const [c, v] of e.g) {
        if (c === 10) { last = [+v, 0]; ctl.push(last); } else if (c === 20 && last) last[1] = +v;
        else if (c === 11) { lastF = [+v, 0]; fit.push(lastF); } else if (c === 21 && lastF) lastF[1] = +v;
      }
      const closed = ((get(70) || 0) & 1) === 1;
      take(fit.length >= 2 ? fit : ctl, closed, layer);
    }
  }
  const ch = chainSegments(segs);
  return { polys: [...loops, ...ch.loops], contour, open: ch.open };
}

// Plantilla de una tapa para dibujar en CAD: contorno, zona útil y referencias + el diseño actual
function panelTemplate(p, g) {
  const { Lw, Lh } = panelDims(p, g), sa = safeArea(p, g);
  const ref = [];   // círculos de referencia [x,y,d]
  if (p.side === 'front' || p.side === 'rear') { for (let u = 0; u < p.nu; u++) for (const hz of g.HOLE_Z) for (const x of [g.HOLE_X, Lw - g.HOLE_X]) ref.push([x, u * U + hz, g.M6_D]); }
  else if (p.side === 'left' || p.side === 'right') { for (const z of sideBoltZ(p.nu)) for (const a of [g.BOLT_Y, Lw - g.BOLT_Y]) ref.push([a, z, 4.4]); }
  const fans = p.shapes.filter(s => s.t === 'fan');
  const cuts = [];   // polígonos del diseño actual (sin ventiladores)
  for (const s of p.shapes) if (s.t !== 'fan') for (const q of prims(s)) {
    if (q.k === 'c') cuts.push(arcSample(q.x, q.y, q.d / 2, q.d / 2, 0, 0, 2 * Math.PI).slice(0, -1));
    else if (q.k === 'r') cuts.push(rrectPts(q));
    else if (q.k === 'p') cuts.push(q.pts);
    else if (q.k === 'g') cuts.push(...q.polys);
  }
  return { Lw, Lh, sa, ref, fans, cuts };
}
function rrectPts(q) {
  const r = Math.max(0, Math.min(q.r || 0, q.w / 2, q.h / 2)), x0 = q.x - q.w / 2, x1 = q.x + q.w / 2, y0 = q.y - q.h / 2, y1 = q.y + q.h / 2;
  if (r < 0.05) return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  const out = [];
  for (const [cx, cy, a] of [[x1 - r, y0 + r, -Math.PI / 2], [x1 - r, y1 - r, 0], [x0 + r, y1 - r, Math.PI / 2], [x0 + r, y0 + r, Math.PI]])
    out.push(...arcSample(cx, cy, r, r, 0, a, a + Math.PI / 2));
  return out;
}
function templateDXF(t, name) {
  const o = ['0', 'SECTION', '2', 'HEADER', '9', '$ACADVER', '1', 'AC1009', '9', '$INSUNITS', '70', '4', '0', 'ENDSEC', '0', 'SECTION', '2', 'ENTITIES'];
  const f = (v) => (Math.round(v * 1000) / 1000).toString();
  const pl = (pts, layer) => { o.push('0', 'POLYLINE', '8', layer, '66', '1', '70', '1'); for (const [x, y] of pts) o.push('0', 'VERTEX', '8', layer, '10', f(x), '20', f(y)); o.push('0', 'SEQEND', '8', layer); };
  const ci = (x, y, d, layer) => o.push('0', 'CIRCLE', '8', layer, '10', f(x), '20', f(y), '40', f(d / 2));
  pl([[0, 0], [t.Lw, 0], [t.Lw, t.Lh], [0, t.Lh]], 'CONTORNO');
  pl([[t.sa.a0, t.sa.b0], [t.sa.a1, t.sa.b0], [t.sa.a1, t.sa.b1], [t.sa.a0, t.sa.b1]], 'ZONA_UTIL');
  for (const [x, y, d] of t.ref) ci(x, y, d, 'REFERENCIA');
  for (const s of t.fans) { ci(s.x, s.y, s.s, 'VENTILADOR'); pl([[s.x - s.s / 2, s.y - s.s / 2], [s.x + s.s / 2, s.y - s.s / 2], [s.x + s.s / 2, s.y + s.s / 2], [s.x - s.s / 2, s.y + s.s / 2]], 'VENTILADOR'); }
  for (const P of t.cuts) pl(P, 'CORTE');
  o.push('0', 'ENDSEC', '0', 'EOF');
  return o.join('\n') + '\n';
}
function templateSVG(t, name) {
  const Y = (y) => (Math.round((t.Lh - y) * 1000) / 1000);
  const X = (x) => Math.round(x * 1000) / 1000;
  const path = (P) => 'M' + P.map(([x, y]) => `${X(x)},${Y(y)}`).join('L') + 'Z';
  const sa = t.sa;
  return `<?xml version="1.0" encoding="UTF-8"?>
<!-- ${name}: medidas en mm. Dibuja tus recortes en el grupo "corte" (rellenos, contornos cerrados). Lo que esté en "no-cortar" es solo referencia. -->
<svg xmlns="http://www.w3.org/2000/svg" width="${X(t.Lw)}mm" height="${X(t.Lh)}mm" viewBox="0 0 ${X(t.Lw)} ${X(t.Lh)}">
  <g id="no-cortar" fill="none" stroke-width="0.3">
    <rect id="contorno" x="0" y="0" width="${X(t.Lw)}" height="${X(t.Lh)}" stroke="#000"/>
    <rect id="zona-util" x="${X(sa.a0)}" y="${Y(sa.b1)}" width="${X(sa.a1 - sa.a0)}" height="${X(sa.b1 - sa.b0)}" stroke="#d2601a" stroke-dasharray="2 1.5"/>
${t.ref.map(([x, y, d]) => `    <circle cx="${X(x)}" cy="${Y(y)}" r="${X(d / 2)}" stroke="#888"/>`).join('\n')}
${t.fans.map(s => `    <circle cx="${X(s.x)}" cy="${Y(s.y)}" r="${X(s.s / 2)}" stroke="#1f7ae0"/>`).join('\n')}
  </g>
  <g id="corte" fill="#222" fill-rule="evenodd">
${t.cuts.map(P => `    <path d="${path(P)}"/>`).join('\n')}
  </g>
</svg>
`;
}

// ===================================================================
//  Kernels CSG: Manifold (WASM, rápido) y JSCAD (JS puro, respaldo)
// ===================================================================
const FN = 28;

function manifoldKernel(wasm) {
  const { Manifold } = wasm;
  let pool = [];
  const T = (o) => { pool.push(o); return o; };
  return {
    name: 'manifold',
    cube: (s) => T(Manifold.cube(s, false)),
    cyl: (h, d1, d2 = d1, fn = FN) => T(Manifold.cylinder(h, d1 / 2, d2 / 2, d1 < 7 ? Math.max(16, fn - 8) : fn, false)),
    prism: (pts, h) => T(Manifold.extrude([ccw(pts)], h)),
    hull: (arr) => T(Manifold.hull(arr)),
    union: (arr) => arr.length === 1 ? arr[0] : T(Manifold.union(arr)),
    diff: (a, arr) => T(Manifold.difference([a, ...arr])),
    inter: (a, b) => T(a.intersect(b)),
    tr: (s, v) => T(s.translate(v)),
    rot: (s, v) => T(s.rotate(v)),
    mir: (s, n) => T(s.mirror(n)),
    bbox: (s) => { const b = s.boundingBox(); return { min: [...b.min], max: [...b.max] }; },
    isEmpty: (s) => s.isEmpty(),
    mesh: (s) => {
      const m = s.getMesh();
      const np = m.numProp, vp = m.vertProperties, nv = vp.length / np;
      const pos = new Float32Array(nv * 3);
      for (let i = 0; i < nv; i++) { pos[3 * i] = vp[np * i]; pos[3 * i + 1] = vp[np * i + 1]; pos[3 * i + 2] = vp[np * i + 2]; }
      return { pos, idx: new Uint32Array(m.triVerts) };
    },
    clear: () => { for (const o of pool) { try { o.delete(); } catch (e) {} } pool = []; },
  };
}

function jscadKernel(J) {
  const { primitives: Pr, booleans: B, transforms: Tr, hulls: Hu, extrusions: Ex, measurements: Me, geometries: Ge } = J;
  const d2r = Math.PI / 180;
  return {
    name: 'jscad',
    cube: (s) => Pr.cuboid({ size: s, center: [s[0] / 2, s[1] / 2, s[2] / 2] }),
    cyl: (h, d1, d2 = d1, fn = FN) => Pr.cylinderElliptic({ height: h, startRadius: [d1 / 2, d1 / 2], endRadius: [Math.max(d2, 0.01) / 2, Math.max(d2, 0.01) / 2], segments: d1 < 7 ? 16 : 24, center: [0, 0, h / 2] }),
    prism: (pts, h) => Ex.extrudeLinear({ height: h }, Pr.polygon({ points: ccw(pts) })),
    hull: (arr) => Hu.hull(...arr),
    union: (arr) => arr.length === 1 ? arr[0] : B.union(...arr),
    diff: (a, arr) => B.subtract(a, ...arr),
    inter: (a, b) => B.intersect(a, b),
    tr: (s, v) => Tr.translate(v, s),
    rot: (s, v) => Tr.rotateZ(v[2] * d2r, Tr.rotateY(v[1] * d2r, Tr.rotateX(v[0] * d2r, s))),
    mir: (s, n) => Tr.mirror({ normal: n }, s),
    bbox: (s) => { const b = Me.measureBoundingBox(s); return { min: [...b[0]], max: [...b[1]] }; },
    isEmpty: (s) => Ge.geom3.toPolygons(s).length === 0,
    mesh: (s) => {
      const polys = Ge.geom3.toPolygons(s);
      const out = [];
      for (const p of polys) { const v = p.vertices; for (let i = 1; i < v.length - 1; i++) out.push(...v[0], ...v[i], ...v[i + 1]); }
      const pos = new Float32Array(out);
      const idx = new Uint32Array(pos.length / 3); for (let i = 0; i < idx.length; i++) idx[i] = i;
      return { pos, idx };
    },
    clear: () => {},
  };
}

function ccw(pts) {
  let a = 0; for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; a += p[0] * q[1] - q[0] * p[1]; }
  return a < 0 ? [...pts].reverse() : pts;
}

// ---- utilidades de malla ---------------------------------------------------
function eulerMatrix(r) { // OpenSCAD: X, luego Y, luego Z  => R = Rz*Ry*Rx
  const [a, b, c] = r.map(x => x * Math.PI / 180);
  const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), cc = Math.cos(c), sc = Math.sin(c);
  const Rx = [1, 0, 0, 0, ca, -sa, 0, sa, ca], Ry = [cb, 0, sb, 0, 1, 0, -sb, 0, cb], Rz = [cc, -sc, 0, sc, cc, 0, 0, 0, 1];
  const mul = (A, B) => { const C = new Array(9).fill(0); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) for (let k = 0; k < 3; k++) C[3 * i + j] += A[3 * i + k] * B[3 * k + j]; return C; };
  return mul(Rz, mul(Ry, Rx)).map(v => Math.abs(v) < 1e-12 ? 0 : v);
}

function transformPos(pos, R) {
  const out = new Float32Array(pos.length);
  for (let i = 0; i < pos.length; i += 3) {
    const x = pos[i], y = pos[i + 1], z = pos[i + 2];
    out[i] = R[0] * x + R[1] * y + R[2] * z; out[i + 1] = R[3] * x + R[4] * y + R[5] * z; out[i + 2] = R[6] * x + R[7] * y + R[8] * z;
  }
  return out;
}

function boundsOf(pos) {
  const mn = [Infinity, Infinity, Infinity], mx = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < pos.length; i += 3) for (let k = 0; k < 3; k++) { const v = pos[i + k]; if (v < mn[k]) mn[k] = v; if (v > mx[k]) mx[k] = v; }
  return { min: mn, max: mx, size: [mx[0] - mn[0], mx[1] - mn[1], mx[2] - mn[2]] };
}

function volumeOf(pos, idx) {
  let v = 0;
  for (let t = 0; t < idx.length; t += 3) {
    const a = 3 * idx[t], b = 3 * idx[t + 1], c = 3 * idx[t + 2];
    v += pos[a] * (pos[b + 1] * pos[c + 2] - pos[b + 2] * pos[c + 1]) - pos[a + 1] * (pos[b] * pos[c + 2] - pos[b + 2] * pos[c]) + pos[a + 2] * (pos[b] * pos[c + 1] - pos[b + 1] * pos[c]);
  }
  return Math.abs(v / 6);
}

// Malla en orientación de impresión, apoyada en z=0 y centrada en la cama
function printMesh(mesh, rot, bed) {
  const p = transformPos(mesh.pos, eulerMatrix(rot));
  const b = boundsOf(p);
  let swap = false;
  if (bed && !(b.size[0] <= bed[0] && b.size[1] <= bed[1]) && (b.size[1] <= bed[0] && b.size[0] <= bed[1])) swap = true;
  const cx = (b.min[0] + b.max[0]) / 2, cy = (b.min[1] + b.max[1]) / 2;
  const ox = bed ? bed[0] / 2 : 0, oy = bed ? bed[1] / 2 : 0;
  for (let i = 0; i < p.length; i += 3) {
    let x = p[i] - cx, y = p[i + 1] - cy;
    if (swap) { const t = x; x = -y; y = t; }
    p[i] = x + ox; p[i + 1] = y + oy; p[i + 2] -= b.min[2];
  }
  return { pos: p, idx: mesh.idx, size: swap ? [b.size[1], b.size[0], b.size[2]] : b.size };
}

function stlBinary(mesh, name = 'pieza') {
  const n = mesh.idx.length / 3;
  const buf = new ArrayBuffer(84 + 50 * n);
  const dv = new DataView(buf);
  const head = `Configurador home lab - ${name}`.slice(0, 79);
  for (let i = 0; i < head.length; i++) dv.setUint8(i, head.charCodeAt(i) & 0x7f);
  dv.setUint32(80, n, true);
  const P = mesh.pos, I = mesh.idx;
  let o = 84;
  for (let t = 0; t < n; t++) {
    const a = 3 * I[3 * t], b = 3 * I[3 * t + 1], c = 3 * I[3 * t + 2];
    const ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2];
    const vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    dv.setFloat32(o, nx, true); dv.setFloat32(o + 4, ny, true); dv.setFloat32(o + 8, nz, true); o += 12;
    for (const q of [a, b, c]) { dv.setFloat32(o, P[q], true); dv.setFloat32(o + 4, P[q + 1], true); dv.setFloat32(o + 8, P[q + 2], true); o += 12; }
    dv.setUint16(o, 0, true); o += 2;
  }
  return buf;
}

// ===================================================================
//  Genera las piezas (con corte automático) y sus mallas
// ===================================================================



const AXI = { x: 0, y: 1, z: 2 };
function evenCuts(a0, a1, n) { const c = []; for (let k = 1; k < n; k++) c.push(a0 + (a1 - a0) * k / n); return c; }
function tabPositions(b0, b1) {
  const L = b1 - b0;
  if (L < 40) return [(b0 + b1) / 2];
  const n = Math.max(2, Math.round(L / 55));
  const m = Math.min(14, L / 6);
  const out = []; for (let k = 0; k < n; k++) out.push(b0 + m + (L - 2 * m) * k / (n - 1));
  return out;
}

function generatePart(K, part, bed) {
  try {
    const solid = part.build(K);
    let pieces = [solid];
    let plan = { na: 1, nb: 1 };
    if (part.plane) {
      const bb = K.bbox(solid);
      const [a, b] = part.plane;
      const eA = bb.max[AXI[a]] - bb.min[AXI[a]], eB = bb.max[AXI[b]] - bb.min[AXI[b]];
      plan = planSplit(eA, eB, bed);
      if (plan.na > 1) pieces = puzzleSplit(K, solid, a, evenCuts(bb.min[AXI[a]], bb.max[AXI[a]], plan.na), b, tabPositions(bb.min[AXI[b]], bb.max[AXI[b]]));
      if (plan.nb > 1) {
        const next = [];
        for (const p of pieces) {
          const pb = K.bbox(p);
          next.push(...puzzleSplit(K, p, b, evenCuts(bb.min[AXI[b]], bb.max[AXI[b]], plan.nb), a, tabPositions(pb.min[AXI[a]] + 10, pb.max[AXI[a]] - 10)));
        }
        pieces = next;
      }
    }
    const out = [];
    pieces.forEach((p, i) => {
      if (K.isEmpty(p)) return;
      const mesh = K.mesh(p);
      const pm = printMesh(mesh, part.print, bed);
      const s = pm.size;
      out.push({
        id: pieces.length > 1 ? `${part.id}_${i + 1}de${pieces.length}` : part.id,
        label: pieces.length > 1 ? `trozo ${i + 1}/${pieces.length}` : '',
        mesh, size: s, fits: fitsRect(s[0], s[1], bed) && s[2] <= bed[2], volume: volumeOf(mesh.pos, mesh.idx),
      });
    });
    return { pieces: out, split: plan.na * plan.nb > 1, plan };
  } finally {
    K.clear();
  }
}

// ===================================================================
//  Interfaz v2: raíles, tapas con diseño 2D, baldas, visor 3D y descargas
// ===================================================================



const PRESETS = {
  mine: { name: 'Mis impresoras: X1C + Core One (cabe en las dos)', bed: [250, 220, 256] },
  x1c: { name: 'Bambu Lab X1C / P1S / P2S', bed: [256, 256, 256] },
  a1: { name: 'Bambu Lab A1', bed: [256, 256, 256] },
  a1mini: { name: 'Bambu Lab A1 mini', bed: [180, 180, 180] },
  core1: { name: 'Prusa Core One', bed: [250, 220, 270] },
  mk4: { name: 'Prusa MK4S', bed: [250, 210, 220] },
  ender3: { name: 'Creality Ender-3 V3', bed: [220, 220, 250] },
  k1max: { name: 'Creality K1 Max', bed: [300, 300, 300] },
  custom: { name: 'Personalizada', bed: null },
};
const STORE = 'rack-config-v2';
const SIDE_ORDER = ['front', 'rear', 'left', 'right', 'top'];
const $ = (id) => document.getElementById(id);
const fmt = (n, d = 0) => n.toLocaleString('es-ES', { minimumFractionDigits: d, maximumFractionDigits: d });
const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

let hadSaved = false;
let cfg = load();
let K = null;
const cache = new Map();
let current = { parts: [], g: null, results: new Map() };
let selected = null;
let viewMode = 'asm';
let runToken = 0;

function load() {
  try {
    const s = JSON.parse(localStorage.getItem(STORE));
    if (s && s.v === 2 && Array.isArray(s.panels)) hadSaved = true;
    if (hadSaved) return syncConfig({ ...defaultConfig(), ...s });
  } catch (e) {}
  return defaultConfig();
}
function save() { try { localStorage.setItem(STORE, JSON.stringify(cfg)); } catch (e) {} }
function effBed() { const m = +(cfg.bedMargin ?? 0) || 0; return [cfg.bed[0] - 2 * m, cfg.bed[1] - 2 * m, cfg.bed[2]]; }

// ------------------------------------------------------------------ UI lateral
function initControls() {
  const ps = $('preset');
  for (const [k, p] of Object.entries(PRESETS)) ps.add(new Option(p.name, k));
  for (const s of SIDE_ORDER) $('addSide').add(new Option(SIDES[s], s));
  for (const [k, t] of Object.entries(SHELF_TYPES)) $('addShelfType').add(new Option(t.name, k));

  $('std').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; cfg.std = b.dataset.v; changed(true); });
  $('rails').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; cfg.rails = b.dataset.v; changed(true); });
  $('view').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; setView(b.dataset.v); });
  const num = (id, key, lo, hi, round) => $(id).addEventListener('change', e => { let v = +e.target.value; if (isNaN(v)) return; v = clamp(round ? Math.round(v) : v, lo, hi); cfg[key] = v; changed(true); });
  num('bedM', 'bedMargin', 0, 20); num('depth', 'depth', 180, 450); num('NU', 'NU', 1, 42, true); num('wall', 'wall', 2.4, 5); num('faceT', 'faceT', 3, 6);
  $('depthR').addEventListener('input', e => { $('depth').value = e.target.value; });
  $('depthR').addEventListener('change', e => { cfg.depth = +e.target.value; changed(true); });
  ps.addEventListener('change', e => { cfg.bedPreset = e.target.value; const p = PRESETS[cfg.bedPreset]; if (p.bed) cfg.bed = [...p.bed]; changed(); });
  ['bedX', 'bedY', 'bedZ'].forEach((id, i) => $(id).addEventListener('change', e => { const v = clamp(+e.target.value, 100, 600); if (!isNaN(v)) { cfg.bed[i] = v; cfg.bedPreset = 'custom'; changed(); } }));
  $('showDevices').addEventListener('change', e => { cfg.showDevices = e.target.checked; save(); rebuildScene(); });
  $('showRails').addEventListener('change', e => { cfg.showRails = e.target.checked; save(); rebuildScene(); });
  $('reset').addEventListener('click', () => { cfg = defaultConfig(); selected = null; changed(); });
  $('dlAll').addEventListener('click', downloadAll);
  $('dlSel').addEventListener('click', downloadSelected);

  $('addPanel').addEventListener('click', () => {
    const side = $('addSide').value, fr = firstFree(cfg, side);
    if (!fr) { toast(side === 'top' ? 'Ya hay una tapa superior.' : `El ${SIDES[side].toLowerCase()} ya está cubierto. Acorta una tapa para hacer hueco.`); return; }
    cfg.panels.push(makePanel(cfg, side, fr.u0, fr.nu, side === 'top' || side === 'left' || side === 'right' ? 'ranuras' : 'lisa'));
    changed();
  });
  $('addShelf').addEventListener('click', () => {
    const g = derive(cfg), s = defaultShelf($('addShelfType').value, 1);
    const u = freeShelfU(cfg, shelfSpan(s, g), g);
    if (u === null) { toast('No queda hueco para esta balda. Sube el alto del rack o quita otra balda.'); return; }
    s.u = u; cfg.shelves.push(s);
    changed();
  });

  const pl = $('panelList');
  pl.addEventListener('click', e => {
    const h = e.target.closest('button[data-fold]');
    if (h) { const s = h.dataset.fold; panelFolds.has(s) ? panelFolds.delete(s) : panelFolds.add(s); saveFolds(); renderControls(); return; }
    const ja = e.target.closest('button[data-joinall]');
    if (ja) { joinAll(ja.dataset.joinall); return; }
    const b = e.target.closest('button[data-act]'); if (!b) return;
    const id = b.closest('[data-pid]').dataset.pid, i = cfg.panels.findIndex(p => p.id === id), p = cfg.panels[i];
    if (b.dataset.act === 'del') { cfg.panels.splice(i, 1); changed(); }
    if (b.dataset.act === 'edit') openEditor(id);
    if (b.dataset.act === 'join') { joinUp(p); changed(true); }
    if (b.dataset.act === 'split') { splitPanel(p); changed(true); }
  });
  pl.addEventListener('change', e => {
    const el = e.target, row = el.closest('[data-pid]'); if (!row) return;
    const p = cfg.panels.find(x => x.id === row.dataset.pid), f = el.dataset.f;
    if (f === 'tpl') { p.tpl = el.value; p.auto = true; }
    else { const v = Math.round(+el.value); if (!isNaN(v)) p[f] = v; }
    changed(true);
  });
  const sl = $('shelfList');
  sl.addEventListener('click', e => {
    const b = e.target.closest('button[data-act]'); if (!b) return;
    const i = cfg.shelves.findIndex(s => s.id === b.closest('[data-sid]').dataset.sid);
    if (b.dataset.act === 'del') { cfg.shelves.splice(i, 1); changed(); }
  });
  sl.addEventListener('change', e => {
    const el = e.target, row = el.closest('[data-sid]'); if (!row) return;
    const s = cfg.shelves.find(x => x.id === row.dataset.sid), f = el.dataset.f;
    if (f === 'preset') applyPreset(s, el.value);
    else if (f === 'label') { s.label = el.value.slice(0, 40); s.preset = ''; }
    else if (f.startsWith('dev')) { const v = clamp(+el.value, 10, 600); if (!isNaN(v)) { s.dev[+f[3]] = v; s.preset = ''; } }
    else { const v = Math.round(+el.value); if (!isNaN(v)) s[f] = clamp(v, +el.min, +el.max); }
    changed(true);
  });
}

// ---- agrupar tapas: plegar por lado, unir contiguas, partir
const FOLD_KEY = 'rack-panel-folds';
let panelFolds = new Set(['front', 'rear', 'left', 'right', 'top']);
try { const f = JSON.parse(localStorage.getItem(FOLD_KEY)); if (Array.isArray(f)) panelFolds = new Set(f); } catch (e) {}
function saveFolds() { try { localStorage.setItem(FOLD_KEY, JSON.stringify([...panelFolds])); } catch (e) {} }
function upperOf(p) { return p.side === 'top' ? null : cfg.panels.find(x => x.side === p.side && x.u0 === p.u0 + p.nu) || null; }
// Une la tapa con la que tiene justo encima (mismo lado). Si las dos usan la misma plantilla, sigue siendo plantilla;
// si no, se juntan sus formas tal cual (la de arriba sube su altura).
function joinUp(p) {
  const q = upperOf(p); if (!q) return;
  if (!(p.auto && q.auto && p.tpl === q.tpl)) {
    p.shapes = [...p.shapes, ...q.shapes.map(s => ({ ...s, y: s.y + p.nu * U }))];
    p.auto = false;
  }
  p.nu += q.nu;
  cfg.panels.splice(cfg.panels.indexOf(q), 1);
  toast(`Unidas en ${panelLabel(p)}`);
}
function joinAll(side) {
  const list = () => cfg.panels.filter(p => p.side === side).sort((a, b) => a.u0 - b.u0);
  let n = 0;
  for (let again = true; again;) { again = false; for (const p of list()) if (upperOf(p)) { joinUp(p); n++; again = true; break; } }
  if (!n) { toast('No hay tapas contiguas que unir en este lado.'); return; }
  syncConfig(cfg);
  const big = list().find(p => p.nu * U > Math.max(...effBed().slice(0, 2)));
  toast(big ? `${SIDES[side]} unido. Las tapas que no caben en la cama se imprimen en trozos con colas de milano.` : `${SIDES[side]} unido en ${list().length} tapa${list().length > 1 ? 's' : ''}.`);
  changed(true);
}
function splitPanel(p) {
  if (p.side === 'top' || p.nu < 2) return;
  const n1 = Math.floor(p.nu / 2), cut = n1 * U;
  const q = { id: uid(), side: p.side, u0: p.u0 + n1, nu: p.nu - n1, tpl: p.tpl, auto: p.auto,
    shapes: p.auto ? [] : p.shapes.filter(s => s.y >= cut).map(s => ({ ...s, y: s.y - cut })) };
  if (!p.auto) p.shapes = p.shapes.filter(s => s.y < cut);
  p.nu = n1;
  cfg.panels.push(q);
  toast(`Partida en ${panelLabel(p)} y ${panelLabel(q)}`);
}

// ---- visibilidad en el 3D (ojo): lados de tapas, tapas sueltas, baldas
const HIDE_KEY = 'rack-hidden';
let hiddenSet = new Set();
try { const h = JSON.parse(localStorage.getItem(HIDE_KEY)); if (Array.isArray(h)) hiddenSet = new Set(h); } catch (e) {}
function partHidden(p) {
  return (p.side && hiddenSet.has('side:' + p.side)) || (p.panelId && hiddenSet.has(p.panelId)) || (p.shelfId && (hiddenSet.has(p.shelfId) || hiddenSet.has('shelves')));
}
const EYE = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
const EYE_OFF = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M3 3l18 18M10.6 5.1A10.6 10.6 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6C3.9 8.4 2 12 2 12s3.6 7 10 7c1.7 0 3.2-.5 4.5-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
function eyeBtn(key, label, inherited) {
  const off = hiddenSet.has(key);
  return `<button type="button" class="icon eye${off ? ' off' : ''}${inherited ? ' dim' : ''}" data-eye="${key}" aria-pressed="${off}" aria-label="${off ? 'Mostrar' : 'Ocultar'} ${esc(label)}" title="${off ? 'Mostrar' : 'Ocultar'} en el 3D">${off ? EYE_OFF : EYE}</button>`;
}
document.addEventListener('click', e => {
  const b = e.target.closest('button[data-eye]'); if (!b) return;
  e.stopPropagation();
  const k = b.dataset.eye;
  hiddenSet.has(k) ? hiddenSet.delete(k) : hiddenSet.add(k);
  try { localStorage.setItem(HIDE_KEY, JSON.stringify([...hiddenSet])); } catch (err) {}
  if (selected) { const sp = current.parts.find(x => x.id === selected.partId); if (sp && partHidden(sp)) selected = null; }
  renderControls(); rebuildScene(); renderParts();
}, true);

function renderControls() {
  const g = derive(cfg);
  const pressed = (id, v) => $(id).querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === v)));
  pressed('std', cfg.std); pressed('view', viewMode); pressed('rails', cfg.rails);
  $('depth').value = cfg.depth; $('depthR').value = cfg.depth; $('NU').value = cfg.NU; $('wall').value = cfg.wall; $('faceT').value = cfg.faceT;
  $('preset').value = cfg.bedPreset in PRESETS ? cfg.bedPreset : 'custom';
  $('bedM').value = cfg.bedMargin ?? 0;
  const eb = effBed(); $('bedEff').textContent = `Zona útil para las piezas: ${fmt(eb[0])} × ${fmt(eb[1])} × ${fmt(eb[2])} mm`;
  $('bedX').value = cfg.bed[0]; $('bedY').value = cfg.bed[1]; $('bedZ').value = cfg.bed[2];
  $('showDevices').checked = cfg.showDevices !== false; $('showRails').checked = cfg.showRails !== false;
  $('dims').innerHTML = `<span><b>${g.NU}U</b></span><span>ancho <b>${fmt(g.W, 1)}</b></span><span>fondo <b>${fmt(g.D + 2 * g.FT)}</b></span><span>alto <b>${fmt(g.H + 12)}</b> mm</span>`;

  // raíles: solo el selector (la info de compra está en el README del repo)
  if (cfg.rails === 'metal') $('railInfo').innerHTML = '';
  else {
    const segs = railSegments({ ...cfg, bed: effBed() }, g);
    $('railInfo').innerHTML = `<p class="sub">${segs.length} tramo${segs.length > 1 ? 's' : ''} por raíl (${segs.map(n => n + 'U').join(' + ')}), con insertos M5/M4 y espigas de 3 mm.</p>`;
  }

  // tapas
  const clash = panelClashes(cfg);
  const cover = {};
  for (const s of SIDE_ORDER) cover[s] = 0;
  for (const p of cfg.panels) cover[p.side] += p.side === 'top' ? 1 : p.nu;
  let html = '';
  for (const side of SIDE_ORDER) {
    const list = cfg.panels.filter(p => p.side === side).sort((a, b) => b.u0 - a.u0);
    const need = side === 'top' ? 1 : g.NU;
    const folded = panelFolds.has(side), bad = list.some(p => clash.has(p.id));
    const info = side === 'top' ? (list.length ? '' : 'sin tapa') : `${list.length} tapa${list.length === 1 ? '' : 's'} · ${Math.min(cover[side], need)}/${need}U`;
    const strip = folded && side !== 'top' ? `<button type="button" class="pstrip" data-fold="${side}" aria-label="Ver las tapas del ${SIDES[side].toLowerCase()}">${list.map(p => `<span class="${clash.has(p.id) ? 'bad' : ''}" title="${esc(panelLabel(p))}">${miniSvg(p, g)}</span>`).join('')}</button>` : '';
    html += `<div class="pgroup${folded ? ' folded' : ''}"><div class="pghead"><button type="button" class="pgbtn" data-fold="${side}" aria-expanded="${!folded}"><span class="chev" aria-hidden="true">▾</span>${SIDES[side]}${bad ? ' <span class="badtxt">· se pisan</span>' : ''}</button><span>${info}</span>${eyeBtn('side:' + side, SIDES[side])}
      ${!folded && list.length > 1 && side !== 'top' ? `<button type="button" class="btn sm" data-joinall="${side}">Unir todas</button>` : ''}</div>${strip}`;
    if (folded) { html += '</div>'; continue; }
    for (const p of list) {
      const tplOpts = Object.entries(TEMPLATES).filter(([k]) => !FRONT_ONLY.has(k) || side === 'front' || side === 'rear')
        .map(([k, n]) => `<option value="${k}"${p.auto && p.tpl === k ? ' selected' : ''}>${n}</option>`).join('') + (p.auto ? '' : '<option value="" selected>Diseño propio</option>');
      const range = side === 'top' ? '' : `<label>U <input type="number" data-f="u0" min="1" max="${g.NU}" value="${p.u0}" aria-label="Primera U"></label><label>alto <input type="number" data-f="nu" min="1" max="${g.NU}" value="${p.nu}" aria-label="Alto en U"></label>`;
      html += `<div class="prow${clash.has(p.id) ? ' clash' : ''}" data-pid="${p.id}">
        <div class="prev" aria-hidden="true">${miniSvg(p, g)}</div>
        <div class="pbody"><div class="top"><strong>${esc(panelLabel(p))}</strong>
          ${eyeBtn(p.id, panelLabel(p), hiddenSet.has('side:' + side))}<button type="button" class="btn sm" data-act="edit">Diseñar</button>
          <button type="button" class="icon" data-act="del" aria-label="Quitar tapa">✕</button></div>
          <div class="row">${range}<select data-f="tpl" aria-label="Plantilla">${tplOpts}</select></div>
          ${side !== 'top' && (upperOf(p) || p.nu > 1) ? `<div class="row">${upperOf(p) ? `<button type="button" class="btn sm" data-act="join">Unir con la de arriba</button>` : ''}${p.nu > 1 ? `<button type="button" class="btn sm" data-act="split">Partir en dos</button>` : ''}</div>` : ''}
          ${clash.has(p.id) ? '<div class="row bad">Se pisa con otra tapa del mismo lado</div>' : ''}</div></div>`;
    }
    html += '</div>';
  }
  $('panelList').innerHTML = html;

  // baldas
  let sh = '';
  const shelves = [...cfg.shelves].sort((a, b) => b.u - a.u);
  for (const s of shelves) {
    const span = shelfSpan(s, g), T = SHELF_TYPES[s.type];
    let rows = `<label>en U <input type="number" data-f="u" min="1" max="${g.NU}" value="${s.u}"></label><span class="sub">ocupa ${span}U</span>`;
    if (s.type === 'discos') rows += `<label>HDD <input type="number" data-f="hdd" min="0" max="4" value="${s.hdd}"></label><label>SSD <input type="number" data-f="ssd" min="0" max="8" value="${s.ssd}"></label>`;
    if (s.type === 'placa') rows += `<label>SSD <input type="number" data-f="ssd" min="0" max="8" value="${s.ssd}"></label>`;
    let extra = '';
    if (s.dev) extra = `<div class="row">${presetSelect(s, g)}</div><div class="row"><input type="text" data-f="label" value="${esc(s.label || '')}" aria-label="Nombre del equipo" placeholder="Nombre del equipo"></div>
      <div class="row"><span>Equipo (mm)</span><label>an <input type="number" data-f="dev0" min="10" max="600" value="${s.dev[0]}"></label><label>fo <input type="number" data-f="dev1" min="10" max="600" value="${s.dev[1]}"></label><label>al <input type="number" data-f="dev2" min="5" max="400" value="${s.dev[2]}"></label></div>`;
    const covered = cfg.panels.some(p => p.side === 'front' && s.u >= p.u0 && s.u < p.u0 + p.nu) && cfg.panels.some(p => p.side === 'rear' && s.u >= p.u0 && s.u < p.u0 + p.nu);
    sh += `<div class="mod" data-sid="${s.id}"><div class="u">U${s.u}<span>${span}U</span></div><div class="body">
      <div class="top"><strong>${esc(s.dev && s.label ? s.label : T.name)}</strong>${eyeBtn(s.id, s.label || T.name, hiddenSet.has('shelves'))}<button type="button" class="icon" data-act="del" aria-label="Quitar balda">✕</button></div>
      <div class="row">${rows}</div>${extra}
      ${covered ? '' : '<div class="row bad">Falta tapa frontal o trasera en esta U para atornillar la bandeja</div>'}</div></div>`;
  }
  if (!shelves.length) sh = '<div class="free-u">Sin baldas. Añade una abajo.</div>';
  $('shelfList').innerHTML = sh;
  $('shelvesEye').innerHTML = eyeBtn('shelves', 'todas las baldas');
}

// Selector de equipo del catálogo (medidas reales con fuente)
function presetSelect(s) {
  const cats = s.type === 'switch' ? ['switch'] : s.type === 'router' ? ['router', 'firewall', 'switch'] : s.type === 'mini' ? ['tiny', 'mini', 'apple', 'thin', 'firewall'] : Object.keys(DEVICE_CATS);
  let o = `<option value="">Medidas a mano</option>`;
  for (const c of cats) {
    const list = DEVICES.filter(d => d.cat === c);
    if (!list.length) continue;
    o += `<optgroup label="${esc(DEVICE_CATS[c].name)}">` + list.map(d => `<option value="${d.id}"${s.preset === d.id ? ' selected' : ''}>${esc(d.name)}</option>`).join('') + '</optgroup>';
  }
  const d = s.preset && deviceById(s.preset);
  const src = d ? ` <a class="srclink" href="${d.src}" target="_blank" rel="noopener" title="Ficha con las medidas">fuente</a>` : '';
  return `<select data-f="preset" aria-label="Equipo del catálogo" class="presetsel">${o}</select>${src}`;
}
function applyPreset(s, id) {
  const d = deviceById(id);
  if (!d) { s.preset = ''; return; }
  const std = cfg.std === '19' ? 19 : 10;
  const rot = fitIn(d, std) === 'girado';
  s.preset = d.id; s.label = d.name;
  s.dev = rot ? [d.d, d.w, d.h] : [d.w, d.d, d.h];
  const need = Math.ceil(s.dev[1] + 40);
  if (need > cfg.depth) toast(`${d.name} mide ${fmt(s.dev[1], s.dev[1] % 1 ? 1 : 0)} mm de fondo: sube el fondo del rack a ${need} mm o más.`);
  else if (rot) toast(`${d.name} va girado 90° para que quepa a lo ancho.`);
  else if (fitIn(d, std) !== 'si') toast(`${d.name} no cabe a lo ancho en un rack de ${std}″ con topes.`);
}
// ?equipo=<id> en la URL: añade una balda con ese equipo
function presetFromUrl() {
  let id = '';
  try { id = new URLSearchParams(location.search).get('equipo') || ''; } catch (e) {}
  const d = deviceById(id); if (!d) return;
  try { history.replaceState(null, '', location.pathname); } catch (e) {}
  const type = DEVICE_CATS[d.cat].shelf;
  const s = defaultShelf(type, 1);
  if (!s.dev) s.dev = [d.w, d.d, d.h];
  applyPreset(s, d.id);
  const g = derive(cfg), span = shelfSpan(s, g);
  // Si hay una balda del mismo tipo con medidas genéricas, se sustituye; si no, se busca hueco o se crece el rack
  const same = cfg.shelves.find(x => x.type === type && (!x.preset || !hadSaved));
  let u = freeShelfU(cfg, span, g);
  if (same && (u === null || !hadSaved)) { cfg.shelves.splice(cfg.shelves.indexOf(same), 1); u = freeShelfU(cfg, span, g); }
  if (u === null) { u = g.NU + 1; cfg.NU = g.NU + span; syncConfig(cfg); }
  s.u = u; cfg.shelves.push(s);
  toast(`Añadido ${d.name} en la U${u}.`);
}

// Miniatura del diseño de una tapa
function miniSvg(p, g) {
  const { Lw, Lh } = panelDims(p, g);
  const s = 46 / Math.max(Lw, Lh);
  const w = Lw * s, h = Lh * s;
  let body = '';
  for (const sh of p.shapes) for (const q of prims(sh)) body += primSvg(q, Lh);
  return `<svg viewBox="0 0 ${Lw} ${Lh}" width="${w.toFixed(1)}" height="${h.toFixed(1)}"><rect width="${Lw}" height="${Lh}" class="pf"/><g class="pc">${body}</g></svg>`;
}
function primSvg(q, Lh, cls = '') {
  const Y = (y) => (Lh - y).toFixed(2);
  if (q.k === 'c') return `<circle cx="${q.x}" cy="${Y(q.y)}" r="${q.d / 2}"${cls}/>`;
  if (q.k === 'r') return `<rect x="${(q.x - q.w / 2).toFixed(2)}" y="${Y(q.y + q.h / 2)}" width="${q.w}" height="${q.h}" rx="${q.r}"${cls}/>`;
  if (q.k === 'p') return `<polygon points="${q.pts.map(([x, y]) => x.toFixed(2) + ',' + Y(y)).join(' ')}"${cls}/>`;
  if (q.k === 'g') return `<path fill-rule="evenodd" d="${q.polys.map(P => 'M' + P.map(([x, y]) => x.toFixed(2) + ',' + Y(y)).join('L') + 'Z').join('')}"${cls}/>`;
  if (q.k === 'f') {
    const hs = (FAN_SIZES[q.s] || q.s * 0.85) / 2, r = q.s / 2 - 1;
    let o = `<rect x="${q.x - q.s / 2 - 2}" y="${Y(q.y + q.s / 2 + 2)}" width="${q.s + 4}" height="${q.s + 4}" class="fanbg"/><circle cx="${q.x}" cy="${Y(q.y)}" r="${r}"${cls} class="fanring"/>`;
    for (let k = Math.min(7, q.s * 0.11) + 3; k + 3 <= q.s / 2 - 2.5; k += 7) o += `<circle cx="${q.x}" cy="${Y(q.y)}" r="${k + 2}" class="fanline"/>`;
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) o += `<circle cx="${q.x + sx * hs}" cy="${Y(q.y + sy * hs)}" r="2.2"${cls}/>`;
    return o;
  }
  return '';
}

let debounce = 0;
function changed(sync) {
  if (sync) syncConfig(cfg);
  save(); renderControls();
  if (ed) renderEditor();
  clearTimeout(debounce); debounce = setTimeout(regenerate, 220);
}

// ------------------------------------------------------------------ motor
async function initKernel() {
  try {
    const mod = await import('https://cdn.jsdelivr.net/npm/manifold-3d@3.3.2/manifold.js');
    const res = await fetch(new URL('manifold.wasm', document.baseURI));
    if (!res.ok) throw new Error('wasm ' + res.status);
    const wasm = await mod.default({ wasmBinary: new Uint8Array(await res.arrayBuffer()) });
    wasm.setup();
    return manifoldKernel(wasm);
  } catch (e) {
    console.warn('Manifold no disponible, uso JSCAD', e);
    await new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/@jscad/modeling@2.12.5/dist/jscad-modeling.min.js'; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
    return jscadKernel(window.jscadModeling);
  }
}

async function regenerate() {
  if (!K) return;
  const token = ++runToken;
  const ecfg = { ...cfg, bed: effBed() };
  const { parts, g } = buildPartList(ecfg);
  current = { parts, g, results: new Map() };
  const bedKey = ecfg.bed.join('x');
  const todo = parts.filter(p => !cache.has(p.sig + '|' + bedKey));
  for (const p of parts) { const r = cache.get(p.sig + '|' + bedKey); if (r) current.results.set(p.id, r); }
  if (selected && !parts.some(p => p.id === selected.partId)) selected = null;
  rebuildScene(); renderParts();
  let done = 0;
  for (const p of todo) {
    await new Promise(r => setTimeout(r, 0));
    if (token !== runToken) return;
    let r;
    try { r = generatePart(K, p, ecfg.bed); } catch (e) { console.error(p.id, e); r = { pieces: [], error: String(e) }; }
    cache.set(p.sig + '|' + bedKey, r);
    current.results.set(p.id, r);
    addPartToScene(p);
    if (++done % 4 === 0) renderParts();
  }
  if (token !== runToken) return;
  if (cache.size > 400) { const keep = new Set(parts.map(p => p.sig + '|' + bedKey)); for (const k of cache.keys()) if (!keep.has(k)) cache.delete(k); }
  renderParts();
  if (viewMode === 'bed') showBed();
}

// ------------------------------------------------------------------ lista de piezas
function pieceRows() {
  const rows = [];
  for (const p of current.parts) {
    const r = current.results.get(p.id);
    if (!r) { rows.push({ p, pending: true }); continue; }
    r.pieces.forEach((pc, idx) => rows.push({ p, pc, idx }));
  }
  return rows;
}
function renderParts() {
  const rows = pieceRows();
  let html = '', grp = null, prints = 0, grams = 0, models = 0, bad = 0;
  for (const row of rows) {
    const { p, pc, idx } = row;
    if (p.group !== grp) { grp = p.group; html += `<tr class="grp"><td colspan="5">${esc(grp)}</td></tr>`; }
    if (row.pending) { html += `<tr><td><span class="sw" style="background:${p.color}"></span>${esc(p.name)}</td><td class="num">${p.inst.length}</td><td class="num sub">…</td><td></td><td></td></tr>`; continue; }
    const q = p.inst.length, g = pc.volume / 1000 * 1.24 * 0.45;
    prints += q; grams += g * q; models++; if (!pc.fits) bad++;
    const on = selected && selected.partId === p.id && selected.pieceIdx === idx;
    const st = !pc.fits ? '<span class="pill bad">no cabe</span>' : pc.label ? `<span class="pill cut">${pc.label}</span>` : '<span class="pill ok">cabe</span>';
    html += `<tr class="piece${on ? ' on' : ''}" data-p="${p.id}" data-k="${idx}"><td><span class="sw" style="background:${p.color}"></span>${esc(p.name)}</td>
      <td class="num">${q}</td><td class="num">${pc.size.map(v => fmt(v)).join(' × ')}</td><td>${st}</td><td class="num">${fmt(g * q)}</td></tr>`;
  }
  $('tbody').innerHTML = html;
  const pending = rows.some(r => r.pending);
  $('sum').innerHTML = pending ? `Generando piezas… <b>${rows.filter(r => !r.pending).length}</b>` : `<b>${prints}</b> impresiones de <b>${models}</b> modelos · <b>≈ ${fmt(grams / 1000, 2)} kg</b> de filamento${bad ? ` · <b style="color:var(--bad)">${bad} no caben</b>` : ''}`;
  $('dlAll').disabled = pending || !models;
  $('dlSel').disabled = pending || !selected;
  $('hwul').innerHTML = hardware(cfg, current.g, current.parts).map(([t, n]) => `<li><b>${n}×</b> ${esc(t)}</li>`).join('');
}
$('tbody').addEventListener('click', e => {
  const tr = e.target.closest('tr.piece'); if (!tr) return;
  select(tr.dataset.p, +tr.dataset.k);
});
function select(partId, pieceIdx) {
  selected = partId ? { partId, pieceIdx } : null;
  renderParts(); highlight();
  if (viewMode === 'bed') showBed();
}

// ------------------------------------------------------------------ 3D
const viewer = $('viewer');
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
viewer.prepend(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(35, 1, 5, 20000);
camera.up.set(0, 0, 1);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
scene.add(new THREE.HemisphereLight(0xffffff, 0x8a8f99, 1.7));
const sun = new THREE.DirectionalLight(0xffffff, 1.6); sun.position.set(-400, -700, 900); scene.add(sun);
const fill = new THREE.DirectionalLight(0xffffff, 0.5); fill.position.set(600, 500, 300); scene.add(fill);
const root = new THREE.Group(); scene.add(root);
const partGroup = new THREE.Group(), mockGroup = new THREE.Group(), railGroup = new THREE.Group(), floorGroup = new THREE.Group();
const fanGroup = new THREE.Group(), ghostGroup = new THREE.Group();
root.add(partGroup, mockGroup, railGroup, floorGroup, fanGroup, ghostGroup);
const bedGroup = new THREE.Group(); scene.add(bedGroup);
const geomCache = new WeakMap();
let framedFor = '';

function themeColors() {
  const cs = getComputedStyle(document.documentElement);
  return { view: cs.getPropertyValue('--view').trim() || '#e4e7ea', line: cs.getPropertyValue('--line').trim() || '#ccc', accent: cs.getPropertyValue('--accent').trim() };
}
function applyTheme() { const c = themeColors(); scene.background = new THREE.Color(c.view); rebuildFloor(); }
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme);
new MutationObserver(applyTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

function geomFor(pc) {
  let geo = geomCache.get(pc);
  if (!geo) {
    const g0 = new THREE.BufferGeometry();
    g0.setAttribute('position', new THREE.BufferAttribute(pc.mesh.pos, 3));
    g0.setIndex(new THREE.BufferAttribute(pc.mesh.idx, 1));
    geo = g0.toNonIndexed(); geo.computeVertexNormals(); g0.dispose();
    geomCache.set(pc, geo);
  }
  return geo;
}
const matCache = new Map();
function mat(color, opts = {}) {
  const k = color + JSON.stringify(opts);
  if (!matCache.has(k)) matCache.set(k, new THREE.MeshStandardMaterial({ color, roughness: 0.62, metalness: 0.02, ...opts }));
  return matCache.get(k);
}
function zSpread(z) { const g = current.g; return (z - g.Z0) / (g.NU * U) * 160; }
function explodeOffset(p, inst) {
  if (viewMode !== 'exp') return [0, 0, 0];
  const zf = zSpread(inst.t[2]);
  if (p.rail) return [(inst.s[0] < 0 ? 1 : -1) * 40, (inst.s[1] < 0 ? 1 : -1) * 40, zf + 20 * (inst.t[2] > current.g.Z0 + 1)];
  switch (p.side) {
    case 'front': return [0, -140, zf];
    case 'rear': return [0, 140, zf];
    case 'left': return [-110, 0, zf];
    case 'right': return [110, 0, zf];
    case 'top': return [0, 0, 250];
  }
  if (p.id === 'bloque_esquina') return [(inst.s && inst.s[0] < 0) ? 50 : -50, 0, inst.s && inst.s[2] < 0 ? 200 : 0];
  if (p.shelfId) return [0, 0, zf];
  if (p.id === 'base') return [0, 0, -90];
  if (p.id === 'pata') return [0, 0, -135];
  if (p.id.startsWith('tapa_superior')) return [0, 0, 250];
  return [0, 0, 0];
}
function addPartToScene(p) {
  const r = current.results.get(p.id); if (!r) return;
  for (const old of partGroup.children.filter(o => o.userData.partId === p.id)) partGroup.remove(old);
  if (partHidden(p)) return;
  r.pieces.forEach((pc, k) => {
    const geo = geomFor(pc);
    for (const inst of p.inst) {
      const m = new THREE.Mesh(geo, mat(p.color));
      const o = explodeOffset(p, inst);
      const cut = r.pieces.length > 1 && viewMode === 'exp' ? k * 6 : 0;
      m.position.set(inst.t[0] + o[0] + cut, inst.t[1] + o[1] + cut * 0.3, inst.t[2] + o[2] + cut * 0.3);
      if (inst.s) m.scale.set(...inst.s);
      m.userData = { partId: p.id, pieceIdx: k, inst, panelId: p.panelId };
      partGroup.add(m);
    }
  });
  highlight();
}
function rebuildScene() {
  partGroup.clear(); mockGroup.clear(); railGroup.clear(); fanGroup.clear();
  const g = current.g; if (!g) return;
  for (const p of current.parts) addPartToScene(p);
  if (cfg.showDevices !== false) for (const [x, y, z, sx, sy, sz, col, , sid] of mockups(cfg, g)) {
    if (hiddenSet.has('shelves') || hiddenSet.has(sid)) continue;
    const m = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), mat(col, { transparent: true, opacity: 0.88, roughness: 0.5 }));
    m.position.set(x + sx / 2, y + sy / 2, z + sz / 2 + (viewMode === 'exp' ? zSpread(z) : 0)); mockGroup.add(m);
  }
  if (viewMode !== 'exp') for (const f of fanPoses(cfg, g)) if (!hiddenSet.has(f.panelId) && !hiddenSet.has('side:' + f.side)) fanGroup.add(fanMock(f));
  if (cfg.showRails !== false && !g.printed) {
    const L = g.NU * U, mm = mat('#a7adb4', { metalness: 0.55, roughness: 0.35 });
    for (const [mx, my] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {
      const grp = new THREE.Group();
      const a = new THREE.Mesh(new THREE.BoxGeometry(g.RF, g.RT, L), mm); a.position.set(g.RF / 2, g.RT / 2, L / 2);
      const b = new THREE.Mesh(new THREE.BoxGeometry(g.RT, g.RS, L), mm); b.position.set(g.RT / 2, g.RS / 2, L / 2);
      grp.add(a, b); grp.scale.set(mx, my, 1); grp.position.set(mx < 0 ? g.W : 0, my < 0 ? g.D : 0, g.Z0);
      if (viewMode === 'exp') grp.position.x += (mx < 0 ? 1 : -1) * 40, grp.position.y += (my < 0 ? 1 : -1) * 40;
      railGroup.add(grp);
    }
  }
  rebuildFloor();
  const key = `${cfg.std}|${g.D}|${g.NU}|${viewMode}`;
  if (framedFor !== key && viewMode !== 'bed') { frameAssembly(); framedFor = key; }
}
function rebuildFloor() {
  floorGroup.clear();
  const g = current.g; if (!g) return;
  const c = themeColors();
  const size = Math.ceil(Math.max(g.W, g.D) * 3 / 100) * 100;
  const grid = new THREE.GridHelper(size, size / 50, new THREE.Color(c.line), new THREE.Color(c.line));
  grid.rotation.x = Math.PI / 2; grid.position.set(g.W / 2, g.D / 2, -12.5);
  floorGroup.add(grid);
}
function frameAssembly() {
  const g = current.g; if (!g) return;
  const h = g.H, cx = g.W / 2, cy = g.D / 2, cz = h / 2;
  const dist = (Math.max(h, g.W) * 1.5 + 120) * (viewMode === 'exp' ? 1.45 : 1);
  camera.position.set(cx - dist * 0.55, cy - dist * 0.85, cz + dist * 0.35);
  controls.target.set(cx, cy, cz * 0.95); controls.update();
}
function highlight() {
  const has = !!selected;
  for (const m of partGroup.children) {
    const on = has && m.userData.partId === selected.partId && m.userData.pieceIdx === selected.pieceIdx;
    const p = current.parts.find(x => x.id === m.userData.partId);
    if (!p) continue;
    m.material = on ? mat(themeColors().accent || '#d2601a', { emissive: '#5a2000', emissiveIntensity: 0.35 }) : has ? mat(p.color, { transparent: true, opacity: 0.28, depthWrite: false }) : mat(p.color);
  }
}
function showBed() {
  bedGroup.clear();
  root.visible = viewMode !== 'bed';
  if (viewMode !== 'bed') return;
  const [bx, by] = cfg.bed;
  const plate = new THREE.Mesh(new THREE.BoxGeometry(bx, by, 2), mat('#2b2f35', { roughness: 0.8 }));
  plate.position.set(bx / 2, by / 2, -1); bedGroup.add(plate);
  const grid = new THREE.GridHelper(Math.max(bx, by), Math.round(Math.max(bx, by) / 20), 0x555b63, 0x3d4249);
  grid.rotation.x = Math.PI / 2; grid.position.set(bx / 2, by / 2, 0.05); grid.scale.set(bx / Math.max(bx, by), by / Math.max(bx, by), 1); bedGroup.add(grid);
  const m = +(cfg.bedMargin ?? 0) || 0;
  if (m > 0) {
    const pts = [[m, m], [bx - m, m], [bx - m, by - m], [m, by - m], [m, m]].map(([x, y]) => new THREE.Vector3(x, y, 0.3));
    bedGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0xf0b04a })));
  }
  const sel = selected || firstPiece();
  if (sel) {
    const p = current.parts.find(x => x.id === sel.partId);
    const pc = p && current.results.get(p.id)?.pieces[sel.pieceIdx];
    if (pc) {
      const pm = printMesh(pc.mesh, p.print, cfg.bed);
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pm.pos, 3)); geo.setIndex(new THREE.BufferAttribute(pm.idx, 1));
      const ng = geo.toNonIndexed(); ng.computeVertexNormals();
      bedGroup.add(new THREE.Mesh(ng, mat(pc.fits ? p.color : '#d0453a')));
      if (!selected) { selected = sel; renderParts(); }
    }
  }
  const d = Math.max(bx, by) * 1.6;
  camera.position.set(bx / 2 - d * 0.45, by / 2 - d * 0.75, d * 0.75);
  controls.target.set(bx / 2, by / 2, 10); controls.update();
}
function firstPiece() { for (const p of current.parts) { const r = current.results.get(p.id); if (r && r.pieces.length) return { partId: p.id, pieceIdx: 0 }; } return null; }
function setView(v) {
  viewMode = v; renderControls();
  if (v === 'bed') { showBed(); return; }
  bedGroup.clear(); root.visible = true; framedFor = ''; rebuildScene();
}
// clic: seleccionar · doble clic en una tapa: abrir su diseño · modo ventilador: poner/quitar
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
let downAt = null;
renderer.domElement.addEventListener('pointerdown', e => { downAt = [e.clientX, e.clientY]; });
function pick(e) {
  const r = renderer.domElement.getBoundingClientRect();
  ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
  ray.setFromCamera(ndc, camera);
  return ray.intersectObjects(partGroup.children, false)[0] || null;
}
renderer.domElement.addEventListener('pointerup', e => {
  if (!downAt || Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 5 || viewMode === 'bed') return;
  const hit = pick(e);
  if (fanMode) { placeFan(hit); return; }
  if (hit) select(hit.object.userData.partId, hit.object.userData.pieceIdx); else select(null);
});
renderer.domElement.addEventListener('dblclick', e => {
  if (fanMode || viewMode === 'bed') return;
  const hit = pick(e);
  if (hit && hit.object.userData.panelId) openEditor(hit.object.userData.panelId);
});
let moveQueued = null;
renderer.domElement.addEventListener('pointermove', e => {
  if (!fanMode || e.buttons) return;
  if (!moveQueued) requestAnimationFrame(() => { const ev = moveQueued; moveQueued = null; showGhost(pick(ev)); });
  moveQueued = e;
});
renderer.domElement.addEventListener('pointerleave', () => ghostGroup.clear());

// ------------------------------------------------------------------ ventiladores en 3D
let fanMode = false, fanSize = 80;
function fanFromHit(hit) {
  if (!hit) return {};
  const pid = hit.object.userData.panelId;
  const p = pid && cfg.panels.find(x => x.id === pid);
  if (!p) return { err: 'Los ventiladores van en las tapas: frontales, traseras, laterales o superior.' };
  const [a, b] = worldToPanel(p, hit.point, current.g);
  const near = p.shapes.findIndex(s => s.t === 'fan' && Math.hypot(s.x - a, s.y - b) < s.s / 2);
  if (near >= 0) return { p, remove: near, f: p.shapes[near] };
  const f = fitFan(p, current.g, fanSize, a, b);
  if (!f) return { err: `Un ventilador de ${fanSize} mm no cabe en esta tapa. Prueba uno más pequeño.` };
  const clash = p.shapes.some(s => s.t === 'fan' && Math.hypot(s.x - f.x, s.y - f.y) < (s.s + f.s) / 2 + 4);
  return { p, f, clash };
}
function placeFan(hit) {
  const r = fanFromHit(hit);
  if (r.err) { toast(r.err); return; }
  if (!r.f) return;
  if (r.remove !== undefined) { r.p.shapes.splice(r.remove, 1); toast(`Ventilador de ${r.f.s} mm quitado`); }
  else if (r.clash) { toast('Se solapa con otro ventilador. Haz clic sobre él para quitarlo.'); return; }
  else {
    // el ventilador sustituye a lo que hubiera debajo de él en la plantilla
    r.p.shapes.push(r.f); toast(`Ventilador de ${r.f.s} mm en ${panelLabel(r.p)}`);
  }
  r.p.auto = false;
  ghostGroup.clear(); changed();
}
function orient(obj, n) { if (n === 'y') obj.rotation.set(0, 0, 0); else if (n === 'x') obj.rotation.set(0, 0, Math.PI / 2); else obj.rotation.set(Math.PI / 2, 0, 0); }
function fanMock(f) {
  const grp = new THREE.Group();
  const frame = new THREE.Mesh(new THREE.BoxGeometry(f.s, 25, f.s), mat('#26292d', { roughness: 0.7 }));
  const blades = new THREE.Mesh(new THREE.CylinderGeometry(f.s / 2 - 2, f.s / 2 - 2, 26, 32), mat('#3a3f45', { roughness: 0.6 }));
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(f.s * 0.2, f.s * 0.2, 27, 24), mat('#4a6fa5', { roughness: 0.5 }));
  grp.add(frame, blades, hub);
  orient(grp, f.n); grp.position.set(...f.c);
  return grp;
}
function showGhost(hit) {
  ghostGroup.clear();
  const r = fanFromHit(hit);
  const f = r.f; if (!f) { renderer.domElement.style.cursor = hit ? 'not-allowed' : 'crosshair'; return; }
  renderer.domElement.style.cursor = r.clash ? 'not-allowed' : 'crosshair';
  const col = r.remove !== undefined || r.clash ? '#e5383b' : '#1f7ae0';
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(f.s / 2, f.s / 2, 3, 40, 1, true), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.95, side: THREE.DoubleSide, depthTest: false }));
  const disc = new THREE.Mesh(new THREE.BoxGeometry(f.s + 6, 1.2, f.s + 6), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.45, depthTest: false }));
  const grp = new THREE.Group(); grp.add(ring, disc); grp.renderOrder = 5; ring.renderOrder = 5; disc.renderOrder = 5;
  const p = panelToWorld(r.p, f.x, f.y, current.g, -1.5); orient(grp, p.n); grp.position.set(...p.c);
  ghostGroup.add(grp);
}
const HINT = 'Arrastra para girar · rueda o pellizco para zoom · doble clic en una tapa para diseñarla';
function setFanMode(on) {
  fanMode = on;
  $('fanBtn').setAttribute('aria-pressed', String(on));
  viewer.classList.toggle('placing', on);
  $('hint').textContent = on ? `Clic en una tapa para poner un ventilador de ${fanSize} mm · clic sobre uno para quitarlo · Esc para terminar` : HINT;
  ghostGroup.clear(); renderer.domElement.style.cursor = on ? 'crosshair' : '';
  if (on && viewMode !== 'asm') setView('asm');
  if (on) select(null);
}
$('fanBtn').addEventListener('click', () => setFanMode(!fanMode));
$('fanSize').addEventListener('change', e => { fanSize = +e.target.value; if (fanMode) setFanMode(true); });
window.addEventListener('keydown', e => { if (e.key === 'Escape' && fanMode) setFanMode(false); });
function resize() {
  const w = viewer.clientWidth, h = viewer.clientHeight;
  if (!w || !h) return;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(viewer);
renderer.setAnimationLoop(() => { controls.update(); renderer.render(scene, camera); });

// ------------------------------------------------------------------ editor 2D de tapas
let ed = null;   // { pid, sel }
const FIELDS = {
  fan: [['s', 'Tamaño', 'fan']], circle: [['d', 'Diámetro']], rect: [['w', 'Ancho'], ['h', 'Alto'], ['r', 'Radio esquina']],
  slot: [['w', 'Largo'], ['h', 'Ancho']], slots: [['w', 'Ancho zona'], ['h', 'Alto zona'], ['sw', 'Ancho ranura'], ['pitch', 'Paso'], ['dir', 'Dirección', 'dir']],
  hex: [['w', 'Ancho zona'], ['h', 'Alto zona'], ['cell', 'Hexágono'], ['web', 'Nervio']],
  holes: [['w', 'Ancho zona'], ['h', 'Alto zona'], ['d', 'Diámetro'], ['pitch', 'Paso']], keystone: [['n', 'Cantidad', 'int']],
  cad: [['pct', 'Escala %', 'pct'], ['rot', 'Giro', 'rot']],
};
function edPanel() { return ed && cfg.panels.find(p => p.id === ed.pid); }
function openEditor(pid) {
  if (fanMode) setFanMode(false);
  ed = { pid, sel: -1 };
  $('editor').hidden = false; document.body.classList.add('modal');
  renderEditor();
  $('edDone').focus();
}
function closeEditor() { ed = null; $('editor').hidden = true; document.body.classList.remove('modal'); }
function edChanged() { const p = edPanel(); p.auto = false; save(); renderEditor(); renderControls(); clearTimeout(debounce); debounce = setTimeout(regenerate, 500); }
function renderEditor() {
  const p = edPanel(); if (!p) { closeEditor(); return; }
  const g = derive(cfg), { Lw, Lh } = panelDims(p, g), sa = safeArea(p, g);
  $('edTitle').textContent = panelLabel(p);
  $('edSize').textContent = `${fmt(Lw, 1)} × ${fmt(Lh, 1)} mm · vista desde fuera`;
  const tsel = $('edTpl');
  tsel.innerHTML = '<option value="">Elegir plantilla…</option>' + Object.entries(TEMPLATES).filter(([k]) => !FRONT_ONLY.has(k) || p.side === 'front' || p.side === 'rear').map(([k, n]) => `<option value="${k}">${n}</option>`).join('');
  const Y = (y) => Lh - y;
  let ctx = `<rect x="0" y="0" width="${Lw}" height="${Lh}" class="pf"/>`;
  if (p.side === 'front' || p.side === 'rear') {
    ctx += `<rect x="0" y="0" width="${g.FL_W}" height="${Lh}" class="zone"/><rect x="${Lw - g.FL_W}" y="0" width="${g.FL_W}" height="${Lh}" class="zone"/>`;
    for (let u = 0; u < p.nu; u++) for (const hz of g.HOLE_Z) for (const x of [g.HOLE_X, Lw - g.HOLE_X]) ctx += `<rect x="${x - 4.8}" y="${Y(u * U + hz) - 3.3}" width="9.6" height="6.6" rx="3.3" class="hole"/>`;
    for (const s of cfg.shelves) if (s.u >= p.u0 && s.u < p.u0 + p.nu) for (const x of (g.is19 ? [60, g.W / 2, g.W - 60] : [60, g.W - 60])) ctx += `<circle cx="${x}" cy="${Y((s.u - p.u0) * U + g.TRAY_Z + 8)}" r="1.7" class="hole"/>`;
  } else if (p.side === 'left' || p.side === 'right') {
    const z = g.RS + g.RT;
    ctx += `<rect x="0" y="0" width="${z}" height="${Lh}" class="zone"/><rect x="${Lw - z}" y="0" width="${z}" height="${Lh}" class="zone"/>`;
    for (let k = 0; k < p.nu; k++) if (k % 2 === 0 || k === p.nu - 1) for (const a of [g.BOLT_Y, Lw - g.BOLT_Y]) ctx += `<circle cx="${a}" cy="${Y((k + 0.5) * U)}" r="2.2" class="hole"/>`;
  } else {
    const m = g.RT + g.WALL;
    ctx += `<rect x="0" y="0" width="${m}" height="${Lh}" class="zone"/><rect x="${Lw - m}" y="0" width="${m}" height="${Lh}" class="zone"/>`;
    for (const x of [g.CB_X0 + g.CB[0] / 2, Lw - g.CB_X0 - g.CB[0] / 2]) for (const y of [g.CB_Y0 + 19, Lh - g.CB_Y0 - 19]) ctx += `<circle cx="${x}" cy="${Y(y)}" r="2.25" class="hole"/>`;
    ctx += `<text x="${Lw / 2}" y="${Lh + 14}" class="lbl">frente</text>`;
  }
  ctx += `<rect x="${sa.a0}" y="${Y(sa.b1)}" width="${sa.a1 - sa.a0}" height="${sa.b1 - sa.b0}" class="safe"/>`;
  let shapes = '';
  p.shapes.forEach((s, i) => {
    const [w, h] = shapeSize(s);
    let inner = ''; for (const q of prims(s)) inner += primSvg(q, Lh);
    shapes += `<g class="shp${i === ed.sel ? ' on' : ''}" data-i="${i}">${inner}<rect class="hit" x="${s.x - w / 2 - 1}" y="${Y(s.y + h / 2) - 1}" width="${w + 2}" height="${h + 2}"/></g>`;
  });
  const pad = 18;
  $('edSvg').setAttribute('viewBox', `${-pad} ${-pad} ${Lw + 2 * pad} ${Lh + 2 * pad + (p.side === 'top' ? 6 : 0)}`);
  $('edSvg').innerHTML = `<g class="ctx">${ctx}</g><g class="pc">${shapes}</g>`;
  // propiedades
  const s = p.shapes[ed.sel];
  let ph = '';
  if (s) {
    ph += `<div class="edhead">${SHAPE_TYPES[s.t]}</div>`;
    const field = ([k, label, kind]) => {
      if (kind === 'fan') return `<label>${label}<select data-k="${k}">${Object.keys(FAN_SIZES).map(z => `<option value="${z}"${+z === s.s ? ' selected' : ''}>${z} mm</option>`).join('')}</select></label>`;
      if (kind === 'pct') return `<label>${label}<input type="number" data-k="pct" step="1" min="1" value="${Math.round((s.k || 1) * 1000) / 10}"></label><div class="sub">${fmt(shapeSize(s)[0], 1)} × ${fmt(shapeSize(s)[1], 1)} mm · ${esc(s.name || '')}</div>`;
      if (kind === 'rot') return `<label>${label}<select data-k="rot">${[0, 90, 180, 270].map(a => `<option value="${a}"${(s.rot || 0) === a ? ' selected' : ''}>${a}°</option>`).join('')}</select></label>`;
      if (kind === 'dir') return `<label>${label}<select data-k="${k}"><option value="h"${s.dir !== 'v' ? ' selected' : ''}>Horizontales</option><option value="v"${s.dir === 'v' ? ' selected' : ''}>Verticales</option></select></label>`;
      return `<label>${label}<input type="number" data-k="${k}" step="${kind === 'int' ? 1 : 0.5}" min="${kind === 'int' ? 1 : 0}" value="${s[k]}"></label>`;
    };
    ph += [['x', 'Centro a'], ['y', 'Centro b']].map(f => field(f)).join('') + FIELDS[s.t].map(field).join('');
    ph += `<div class="edbtns"><button type="button" class="btn" data-ed="dup">Duplicar</button><button type="button" class="btn" data-ed="del">Borrar</button></div>`;
  } else {
    ph = `<div class="edhead">Diseño</div><p class="sub">${p.shapes.length ? `${p.shapes.length} forma${p.shapes.length > 1 ? 's' : ''}. ` : 'Tapa lisa. '}Añade formas arriba, elige una plantilla o importa un DXF/SVG (también puedes soltarlo encima). Arrastra para mover, haz clic para editar medidas.</p><p class="sub">«Plantilla CAD» descarga esta tapa con sus medidas en DXF y SVG para dibujarla en tu programa de CAD.</p><p class="sub">La línea discontinua marca la zona útil: lo que salga de ella se recorta para no tocar orejas, raíles ni tornillos.</p>`;
  }
  $('edProps').innerHTML = ph;
}
$('edAdd').addEventListener('click', e => {
  const b = e.target.closest('button[data-t]'); if (!b) return;
  const p = edPanel(), s = defaultShape(b.dataset.t, p, derive(cfg));
  p.shapes.push(s); ed.sel = p.shapes.length - 1; edChanged();
});
$('edTpl').addEventListener('change', e => {
  const v = e.target.value; if (!v) return;
  const p = edPanel(); p.tpl = v; p.shapes = templateShapes(v, p, derive(cfg)); ed.sel = -1;
  edChanged(); p.auto = true; save(); renderControls();
});
$('edClear').addEventListener('click', () => { const p = edPanel(); p.shapes = []; ed.sel = -1; edChanged(); });
$('edDone').addEventListener('click', () => { closeEditor(); changed(); });
$('editor').addEventListener('click', e => { if (e.target === $('editor')) { closeEditor(); changed(); } });
$('edProps').addEventListener('change', e => {
  const el = e.target, k = el.dataset.k; if (!k) return;
  const p = edPanel(), s = p.shapes[ed.sel]; if (!s) return;
  if (k === 'dir') s.dir = el.value;
  else if (k === 'rot') s.rot = +el.value;
  else if (k === 'pct') { const v = +el.value; if (isNaN(v) || v <= 0) return; s.k = clamp(v, 1, 2000) / 100; }
  else { let v = +el.value; if (isNaN(v)) return; if (k === 'n') v = clamp(Math.round(v), 1, 24); if (k === 's') { const f = fitFan(p, derive(cfg), v, s.x, s.y); if (!f) { toast(`Un ventilador de ${v} mm no cabe en esta tapa.`); renderEditor(); return; } Object.assign(s, f); } else s[k] = Math.max(k === 'x' || k === 'y' || k === 'r' ? -1e4 : 1, v); }
  edChanged();
});
$('edProps').addEventListener('click', e => {
  const b = e.target.closest('button[data-ed]'); if (!b) return;
  const p = edPanel(), s = p.shapes[ed.sel]; if (!s) return;
  if (b.dataset.ed === 'del') { p.shapes.splice(ed.sel, 1); ed.sel = -1; }
  if (b.dataset.ed === 'dup') { const c = { ...s, x: s.x + 10, y: s.y }; p.shapes.push(c); ed.sel = p.shapes.length - 1; }
  edChanged();
});
let drag = null;
function svgPoint(e) {
  const svg = $('edSvg'), pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
  return pt.matrixTransform(svg.getScreenCTM().inverse());
}
$('edSvg').addEventListener('pointerdown', e => {
  const gEl = e.target.closest('g.shp');
  if (!gEl) { if (ed.sel !== -1) { ed.sel = -1; renderEditor(); } return; }
  const i = +gEl.dataset.i, p = edPanel(), s = p.shapes[i];
  ed.sel = i; renderEditor();
  const el = $('edSvg').querySelector(`g.shp[data-i="${i}"]`);
  drag = { i, start: svgPoint(e), x0: s.x, y0: s.y, el, moved: false };
  $('edSvg').setPointerCapture(e.pointerId);
});
$('edSvg').addEventListener('pointermove', e => {
  if (!drag) return;
  const q = svgPoint(e), dx = q.x - drag.start.x, dy = q.y - drag.start.y;
  if (Math.hypot(dx, dy) > 0.5) drag.moved = true;
  drag.el.setAttribute('transform', `translate(${Math.round(dx * 2) / 2} ${Math.round(dy * 2) / 2})`);
  drag.dx = Math.round(dx * 2) / 2; drag.dy = Math.round(dy * 2) / 2;
});
$('edSvg').addEventListener('pointerup', () => {
  if (!drag) return;
  const d = drag; drag = null;
  if (!d.moved) return;
  const p = edPanel(), s = p.shapes[d.i];
  s.x = d.x0 + (d.dx || 0); s.y = d.y0 - (d.dy || 0);
  if (s.t === 'fan') { const f = fitFan(p, derive(cfg), s.s, s.x, s.y); if (f) Object.assign(s, f); }
  edChanged();
});
window.addEventListener('keydown', e => {
  if (!ed) return;
  if (e.key === 'Escape') { closeEditor(); changed(); return; }
  if (/INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName)) return;
  const p = edPanel(), s = p && p.shapes[ed.sel]; if (!s) return;
  const st = e.shiftKey ? 10 : 1;
  const mv = { ArrowLeft: [-st, 0], ArrowRight: [st, 0], ArrowUp: [0, st], ArrowDown: [0, -st] }[e.key];
  if (mv) { s.x += mv[0]; s.y += mv[1]; e.preventDefault(); edChanged(); }
  if (e.key === 'Delete' || e.key === 'Backspace') { p.shapes.splice(ed.sel, 1); ed.sel = -1; e.preventDefault(); edChanged(); }
});

// ------------------------------------------------------------------ importar / exportar CAD 2D
const SVGNS = 'http://www.w3.org/2000/svg';
// Lee un SVG: contornos cerrados en mm (Y hacia arriba). Se salta lo que esté dentro de #no-cortar / #referencia; #contorno marca el origen.
function parseSVGText(text) {
  const doc = new DOMParser().parseFromString(text, 'image/svg+xml');
  const src = doc.documentElement;
  if (!src || src.nodeName.toLowerCase() !== 'svg' || doc.querySelector('parsererror')) throw new Error('El archivo no es un SVG válido.');
  for (const bad of src.querySelectorAll('script, foreignObject, image, use[href^="http"]')) bad.remove();
  const host = document.createElement('div');
  host.style.cssText = 'position:fixed;left:-10000px;top:0;width:400px;height:400px;overflow:hidden;visibility:hidden';
  const svg = document.importNode(src, true);
  host.appendChild(svg); document.body.appendChild(host);
  try {
    const vb = svg.viewBox && svg.viewBox.baseVal;
    const wa = (src.getAttribute('width') || '').trim(), m = /^([\d.]+)\s*(mm|cm|in|pt|px)?$/i.exec(wa);
    let mmPerUnit = 25.4 / 96;
    if (m) {
      const v = +m[1], u = (m[2] || 'px').toLowerCase();
      const mm = u === 'mm' ? v : u === 'cm' ? v * 10 : u === 'in' ? v * 25.4 : u === 'pt' ? v * 25.4 / 72 : v * 25.4 / 96;
      mmPerUnit = vb && vb.width ? mm / vb.width : mm / v;
    }
    const rootInv = svg.getScreenCTM().inverse();
    const polys = []; let contour = null, open = 0;
    const els = svg.querySelectorAll('path, rect, circle, ellipse, polygon, polyline');
    for (const el of els) {
      if (el.closest('[id^="no-cortar"], [id^="referencia"], defs, clipPath, mask, symbol, marker') && el.id !== 'contorno') continue;
      const M = rootInv.multiply(el.getScreenCTM());
      const tp = (x, y) => { const X = M.a * x + M.c * y + M.e, Yv = M.b * x + M.d * y + M.f; return [X * mmPerUnit, -Yv * mmPerUnit]; };
      let subs = [];
      const tag = el.nodeName.toLowerCase();
      if (tag === 'polygon' || tag === 'polyline') { const pts = [...el.points].map(p => tp(p.x, p.y)); subs.push({ pts, closed: tag === 'polygon' }); }
      else if (tag === 'rect' && !(+el.getAttribute('rx') || +el.getAttribute('ry'))) {
        const x = el.x.baseVal.value, y = el.y.baseVal.value, w = el.width.baseVal.value, h = el.height.baseVal.value;
        subs.push({ pts: [tp(x, y), tp(x + w, y), tp(x + w, y + h), tp(x, y + h)], closed: true });
      } else {
        const len = el.getTotalLength(); if (!len) continue;
        const step = Math.max(0.25 / mmPerUnit, len / 6000), n = Math.ceil(len / step);
        let cur = [], prev = null;
        for (let i = 0; i <= n; i++) {
          const q = el.getPointAtLength(Math.min(len, i * step));
          if (prev && Math.hypot(q.x - prev.x, q.y - prev.y) > step * 2.5) { subs.push({ pts: cur }); cur = []; }
          cur.push(tp(q.x, q.y)); prev = q;
        }
        subs.push({ pts: cur });
        for (const sp of subs) if (sp.closed === undefined) { const a = sp.pts[0], b = sp.pts[sp.pts.length - 1]; sp.closed = sp.pts.length > 2 && Math.hypot(a[0] - b[0], a[1] - b[1]) < Math.max(0.3, step * mmPerUnit * 2); }
        if (tag === 'circle' || tag === 'ellipse' || tag === 'rect') for (const sp of subs) sp.closed = true;
      }
      if (el.id === 'contorno') { const b = polysBBox(subs.map(x => x.pts)); contour = b; continue; }
      for (const sp of subs) if (sp.closed && sp.pts.length > 2) polys.push(sp.pts); else open++;
    }
    return { polys, contour, open };
  } finally { host.remove(); }
}
async function importCAD(file) {
  const p = edPanel(); if (!p || !file) return;
  if (file.size > 8e6) { toast('El archivo es demasiado grande (máx. 8 MB).'); return; }
  let res;
  try {
    const txt = await file.text();
    res = /\.dxf$/i.test(file.name) || /^\s*0\s*\r?\n\s*SECTION/.test(txt) ? parseDXF(txt) : parseSVGText(txt);
  } catch (e) { console.error(e); toast('No he podido leer el archivo. Usa DXF o SVG con contornos cerrados.'); return; }
  let polys = simplifyPolys(res.polys);
  if (!polys.length) { toast(`No hay contornos cerrados en ${file.name}${res.open ? ` (${res.open} líneas abiertas ignoradas)` : ''}.`); return; }
  const g = derive(cfg), sa = safeArea(p, g);
  let b = polysBBox(polys), k = 1, cx, cy;
  if (res.contour) {
    // viene de una plantilla: coordenadas absolutas de la tapa
    polys = polys.map(P => P.map(([x, y]) => [x - res.contour.x0, y - res.contour.y0]));
    b = polysBBox(polys); cx = b.x0 + b.w / 2; cy = b.y0 + b.h / 2;
  } else {
    const aw = sa.a1 - sa.a0 - 2, ah = sa.b1 - sa.b0 - 2;
    k = Math.min(1, aw / b.w, ah / b.h);
    cx = (sa.a0 + sa.a1) / 2; cy = (sa.b0 + sa.b1) / 2;
  }
  const ox = b.x0 + b.w / 2, oy = b.y0 + b.h / 2;
  const shape = { t: 'cad', name: file.name.slice(0, 60), x: Math.round(cx * 2) / 2, y: Math.round(cy * 2) / 2, k: Math.round(k * 1000) / 1000, rot: 0,
    w0: Math.round(b.w * 100) / 100, h0: Math.round(b.h * 100) / 100,
    polys: polys.map(P => P.map(([x, y]) => [Math.round((x - ox) * 100) / 100, Math.round((y - oy) * 100) / 100])) };
  if (res.contour) { p.shapes = [...p.shapes.filter(s => s.t === 'fan'), shape]; }
  else p.shapes.push(shape);
  ed.sel = p.shapes.indexOf(shape);
  edChanged();
  const pts = polys.reduce((n, P) => n + P.length, 0);
  toast(`${file.name}: ${polys.length} contornos${res.contour ? ', colocados en su sitio' : k < 1 ? `, reducido al ${Math.round(k * 100)} % para que quepa` : ''}${res.open ? ` · ${res.open} líneas abiertas ignoradas` : ''}${pts > 15000 ? ' · simplificado' : ''}`);
}
async function exportTemplate() {
  const p = edPanel(); if (!p) return;
  const t = panelTemplate(p, derive(cfg));
  const base = 'tapa-' + panelLabel(p).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const zip = new JSZip();
  zip.file(base + '.dxf', templateDXF(t, base));
  zip.file(base + '.svg', templateSVG(t, base));
  zip.file('LEEME.txt', [
    `Plantilla de ${panelLabel(p)} (${fmt(t.Lw, 1)} × ${fmt(t.Lh, 1)} mm, vista desde fuera, origen abajo a la izquierda).`,
    '',
    'DXF: capas CONTORNO (borde de la tapa), ZONA_UTIL (donde se puede recortar), REFERENCIA (tornillos), VENTILADOR (ventiladores puestos) y CORTE.',
    'SVG: grupo "no-cortar" con las referencias y grupo "corte" con los recortes.',
    '',
    'Dibuja tus recortes como contornos cerrados en la capa CORTE (o fuera de "no-cortar" en el SVG) y vuelve a importar el archivo.',
    'Si mantienes el CONTORNO, el diseño se coloca exactamente en su sitio y sustituye al actual (los ventiladores se conservan).',
    'Un contorno dentro de otro se queda como isla (por ejemplo, el centro de una "O").',
  ].join('\n'));
  await offer(base + '-cad.zip', await zip.generateAsync({ type: 'blob', compression: 'DEFLATE' }));
}
$('edImport').addEventListener('click', () => $('edFile').click());
$('edFile').addEventListener('change', async e => { const f = e.target.files[0]; e.target.value = ''; if (f) await importCAD(f); });
$('edExport').addEventListener('click', exportTemplate);
const edc = document.querySelector('.edcanvas');
edc.addEventListener('dragover', e => { if (ed) { e.preventDefault(); edc.classList.add('drop'); } });
edc.addEventListener('dragleave', () => edc.classList.remove('drop'));
edc.addEventListener('drop', async e => { edc.classList.remove('drop'); if (!ed) return; e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) await importCAD(f); });

// ------------------------------------------------------------------ descargas
function fileBase(p, pc) { return `${pc.id}__x${p.inst.length}`; }
async function offer(filename, blob) {
  let dl = null;
  try { dl = window.claude?.use ? await window.claude.use('downloads') : null; } catch (e) { dl = null; }
  if (dl) {
    try { await dl.save({ filename, data: blob }); toast('Descarga lista'); }
    catch (e) { toast(e && e.code === 'declined' ? 'Descarga cancelada' : 'No se pudo descargar aquí. Abre la página en el navegador.'); }
    return;
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = filename;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
}
function readme() {
  const g = current.g, lines = [];
  lines.push('PRINTMYHOMELAB · RACK', '='.repeat(40), '');
  lines.push(`Rack ${cfg.std}" · ${g.NU}U · ancho ${fmt(g.W, 1)} mm · fondo ${g.D} mm · alto total ≈ ${fmt(g.H + 12)} mm`);
  lines.push(`Raíles: ${cfg.rails === 'metal' ? `metálicos comprados, 4 × ${g.NU}U (${fmt(g.NU * U, 1)} mm)` : 'impresos en L (ver piezas «Raíl»)'}`);
  lines.push(`Cama de impresión: ${cfg.bed.join(' × ')} mm (zona útil ${effBed().join(' × ')} mm, margen ${cfg.bedMargin ?? 0} mm)`, '');
  lines.push('TAPAS');
  for (const side of SIDE_ORDER) for (const p of cfg.panels.filter(x => x.side === side).sort((a, b) => a.u0 - b.u0))
    lines.push(`  ${panelLabel(p)} · ${p.auto ? TEMPLATES[p.tpl] : 'diseño propio'} · ${p.shapes.length} formas`);
  lines.push('', 'BALDAS (de abajo arriba)');
  for (const s of [...cfg.shelves].sort((a, b) => a.u - b.u)) lines.push(`  U${s.u}  ${SHELF_TYPES[s.type].name}${s.dev ? ' · ' + (s.label || '') + ' ' + s.dev.join('×') + ' mm' : ''}`);
  lines.push('', 'PIEZAS (el nombre de archivo termina en __xN = imprimir N copias)');
  for (const row of pieceRows()) if (row.pc) lines.push(`  ${row.p.inst.length} × ${row.pc.id}.stl  (${row.pc.size.map(v => fmt(v)).join(' × ')} mm)${row.pc.fits ? '' : '  ¡NO CABE EN LA CAMA!'}`);
  lines.push('', 'TORNILLERÍA');
  for (const [t, n] of hardware(cfg, g, current.parts)) lines.push(`  ${n} × ${t}`);
  lines.push('', 'NOTAS',
    '  - Los STL ya vienen orientados para imprimir (cara exterior abajo en las tapas).',
    '  - Las piezas partidas encajan con colas de milano: limpia, prueba en seco y pega con CA o epoxi.',
    '  - PETG o ASA si el rack va a estar caliente; PLA vale para un armario ventilado.',
    '  - Las bandejas se atornillan con M3 a la tapa frontal y a la trasera de su U.',
    '  - Medidas de equipos aproximadas: mide router, mini PC y agujeros de la placa antes de imprimir.');
  return lines.join('\n');
}
async function downloadAll() {
  const btn = $('dlAll'); btn.disabled = true; const old = btn.textContent; btn.textContent = 'Empaquetando…';
  try {
    const zip = new JSZip();
    const dir = zip.folder('stl');
    for (const row of pieceRows()) if (row.pc) dir.file(fileBase(row.p, row.pc) + '.stl', stlBinary(printMesh(row.pc.mesh, row.p.print, cfg.bed), row.pc.id));
    zip.file('LEEME.txt', readme());
    zip.file('configuracion.json', JSON.stringify(cfg, null, 2));
    const blob = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 6 } });
    await offer(`rack-homelab-${current.g.NU}U-${cfg.std}in.zip`, blob);
  } finally { btn.textContent = old; btn.disabled = false; }
}
async function downloadSelected() {
  if (!selected) return;
  const p = current.parts.find(x => x.id === selected.partId);
  const pc = p && current.results.get(p.id)?.pieces[selected.pieceIdx];
  if (!pc) return;
  const stl = stlBinary(printMesh(pc.mesh, p.print, cfg.bed), pc.id);
  if (window.claude?.use) {
    const zip = new JSZip(); zip.file(fileBase(p, pc) + '.stl', stl);
    await offer(fileBase(p, pc) + '.zip', await zip.generateAsync({ type: 'blob', compression: 'DEFLATE' }));
  } else await offer(fileBase(p, pc) + '.stl', new Blob([stl], { type: 'model/stl' }));
}
let toastT = 0;
function toast(t) { const el = $('toast'); el.textContent = t; el.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { el.hidden = true; }, 3200); }

// ------------------------------------------------------------------ arranque
function setFold(folded) {
  document.querySelector('.main').classList.toggle('folded', folded);
  $('fold').setAttribute('aria-expanded', String(!folded));
  try { localStorage.setItem('rack-parts-folded', folded ? '1' : '0'); } catch (e) {}
}
$('fold').addEventListener('click', () => setFold($('fold').getAttribute('aria-expanded') === 'true'));
try { if (localStorage.getItem('rack-parts-folded') === '1') setFold(true); } catch (e) {}
$('hint').textContent = HINT;
initControls();
presetFromUrl(); save();
renderControls();
applyTheme();
resize();
current = { ...buildPartList({ ...cfg, bed: effBed() }), results: new Map() };
rebuildScene(); renderParts();
initKernel().then(k => { K = k; regenerate(); }).catch(e => {
  console.error(e);
  $('sum').innerHTML = '<span class="err">No se pudo cargar el motor de geometría. Recarga la página o ábrela en Chrome, Edge o Firefox.</span>';
});
