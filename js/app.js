const THEME_KEY = 'evea_theme_pref_v60';
const SHEET_ID = '1C4vqotZtILTHRSFhQB8ledDFvYXwirq5uM9Y0QstVKc';
const VISITAS_SHEET_NAME = 'visitas';
const VISITAS_START_VALUE = 1350;
const VISITAS_GVIZ_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent(VISITAS_SHEET_NAME)}`;
const VISITAS_CSV_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(VISITAS_SHEET_NAME)}`;
const VISITAS_CACHE_KEY = 'evea_visitas_cache_v9016';
const VEHICLES_SHEET_NAME = 'Untitled';
const SHEET_GID = '2079314614';
const GVIZ_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent(VEHICLES_SHEET_NAME)}`;
const SHEET_CSV_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(VEHICLES_SHEET_NAME)}`;
const CACHE_KEY = 'evea_vehicles_cache_v9011';
const DRIVE_COUNTER_API_URL = 'https://script.google.com/macros/s/AKfycbxbTEUnkR_wLzDGz3ST3KUcoWkaw9rmK14N9eZzPNJ2ORbz5LtbkAjOK51yQsjyIUjcjA/exec';
const COUNTER_KEY = 'evea-control-carga';

const FALLBACK_VEHICLES = [
  {
    "id": "byd-dolphin-mini",
    "marca": "BYD",
    "cicloBase": "NEDC",
    "autonomyWltp": "NO POSEE DATOS oficiales",
    "garantiaBateria": "8 años / 150.000 km (SOH >= 70%)",
    "name": "BYD Dolphin Mini",
    "type": "BEV",
    "cap": 30.08,
    "autonomy": 280,
    "maxAcKw": 7.0,
    "maxBattKw": 6.6,
    "plugIn": true,
    "chargeCycles": 3500,
    "kwhPer100": 10.74,
    "refNafta": "Citycar / hatch compacto naftero similar",
    "refL100Km": 6.5,
    "seccion": "Vehículos Eléctricos (BEV)",
    "imageUrl": "https://drive.google.com/file/d/1JwqA3vdw_8CmFbZ5BaCfhMEAJvVECh7p",
    "notes": "Líder BEV en Argentina (versión GS 43,2 kWh; AC doméstico monofásico habitual hasta ~6,6-7 kW)"
  },
  {
    "id": "byd-yuan-pro",
    "marca": "BYD",
    "cicloBase": "NEDC",
    "autonomyWltp": "312",
    "garantiaBateria": "8 años / 150.000 km (SOH >= 70%)",
    "name": "BYD Yuan Pro",
    "type": "BEV",
    "cap": 45.12,
    "autonomy": 380,
    "maxAcKw": 7.0,
    "maxBattKw": 6.6,
    "plugIn": true,
    "chargeCycles": 3500,
    "kwhPer100": 11.87,
    "refNafta": "SUV compacto naftero similar",
    "refL100Km": 7.8,
    "seccion": "Vehículos Eléctricos (BEV)",
    "imageUrl": "https://drive.google.com/file/d/1hQtB_vje_mNE2pvbjrxWOq85F8cuATcr",
    "notes": "Top BEV Argentina; admitiría hasta ~7 kW en AC"
  },
  {
    "id": "chevrolet-spark-euv",
    "marca": "Chevrolet",
    "cicloBase": "NEDC",
    "autonomyWltp": "298",
    "garantiaBateria": "8 años / 160.000 km",
    "name": "Chevrolet Spark EUV",
    "type": "BEV",
    "cap": 42.0,
    "autonomy": 360,
    "maxAcKw": 6.6,
    "maxBattKw": 6.6,
    "plugIn": true,
    "chargeCycles": 3000,
    "kwhPer100": 11.67,
    "refNafta": "Hatch / SUV urbano naftero similar",
    "refL100Km": 7.2,
    "seccion": "Vehículos Eléctricos (BEV)",
    "imageUrl": "https://drive.google.com/file/d/1_LpNCPvlw-ta_KPHbWj7FPm4Jdj8VayC",
    "notes": "Top BEV Argentina; cargador AC de referencia ~6,6 kW"
  },
  {
    "id": "jmev-easy3",
    "marca": "JMEV",
    "cicloBase": "CLTC",
    "autonomyWltp": "NO POSEE DATOS oficiales",
    "garantiaBateria": "8 años / 120.000 km",
    "name": "JMEV Easy 3",
    "type": "BEV",
    "cap": 30.24,
    "autonomy": 330,
    "maxAcKw": 3.2,
    "maxBattKw": 3.0,
    "plugIn": true,
    "chargeCycles": 2500,
    "kwhPer100": 9.16,
    "refNafta": "Hatch / SUV urbano naftero similar",
    "refL100Km": 7.2,
    "seccion": "Vehículos Eléctricos (BEV)",
    "imageUrl": "https://drive.google.com/file/d/1_U0Mi_esjEqI5TmPnke0R7UMvv31v78t",
    "notes": "Tope real en batería ~3,0 kW"
  },
  {
    "id": "arcfox-t1",
    "marca": "Arcfox",
    "cicloBase": "CLTC / NEDC",
    "autonomyWltp": "NO POSEE DATOS oficiales",
    "garantiaBateria": "8 años / 150.000 km",
    "name": "Arcfox T1",
    "type": "BEV",
    "cap": 33.4,
    "autonomy": 320,
    "maxAcKw": 6.6,
    "maxBattKw": 6.6,
    "plugIn": true,
    "chargeCycles": 3000,
    "kwhPer100": 10.44,
    "refNafta": "SUV naftero similar",
    "refL100Km": 8.0,
    "seccion": "Vehículos Eléctricos (BEV)",
    "imageUrl": "https://drive.google.com/file/d/1c9Db7rqv74QjMMGxyPwF8eMDDWd0T499",
    "notes": "Top BEV Argentina; verificar ficha AC exacta según versión"
  },
  {
    "id": "arcfox-s5",
    "marca": "Arcfox",
    "cicloBase": "CLTC",
    "autonomyWltp": "NO POSEE DATOS oficiales",
    "garantiaBateria": "8 años / 150.000 km",
    "name": "Arcfox S5",
    "type": "BEV",
    "cap": 65.0,
    "autonomy": 520,
    "maxAcKw": 7.4,
    "maxBattKw": 7.0,
    "plugIn": true,
    "chargeCycles": 2500,
    "kwhPer100": 12.5,
    "refNafta": "Sedán mediano naftero similar",
    "refL100Km": 7.5,
    "seccion": "Vehículos Eléctricos (BEV)",
    "imageUrl": "https://drive.google.com/file/d/1SAUeRiF1bmUQ1v5j3AQvvQ4x1PtlFIx6",
    "notes": "Top BEV Argentina; valor AC estimado de referencia, ajustar a ficha"
  },
  {
    "id": "arcfox-t5",
    "marca": "Arcfox",
    "cicloBase": "CLTC",
    "autonomyWltp": "NO POSEE DATOS oficiales",
    "garantiaBateria": "8 años / 150.000 km",
    "name": "Arcfox T5",
    "type": "BEV",
    "cap": 65.0,
    "autonomy": 520,
    "maxAcKw": 7.4,
    "maxBattKw": 7.0,
    "plugIn": true,
    "chargeCycles": 2500,
    "kwhPer100": 12.5,
    "refNafta": "SUV grande / familiar naftero similar",
    "refL100Km": 9.5,
    "seccion": "Vehículos Eléctricos (BEV)",
    "imageUrl": "https://drive.google.com/file/d/1c6WBaP39RfbNwJbwkh6SC61vTgvzi6AY",
    "notes": "Top BEV Argentina; valor AC estimado de referencia, ajustar a ficha"
  },
  {
    "id": "gac-aion-ut",
    "marca": "GAC",
    "cicloBase": "NEDC",
    "autonomyWltp": "NO POSEE DATOS oficiales",
    "garantiaBateria": "8 años / 200.000 km",
    "name": "GAC Aion UT Premium",
    "type": "BEV",
    "cap": 60.0,
    "autonomy": 500,
    "maxAcKw": 7.4,
    "maxBattKw": 7.0,
    "plugIn": true,
    "chargeCycles": 3500,
    "kwhPer100": 12.0,
    "refNafta": "SUV mediano (C-SUV) naftero similar",
    "refL100Km": 8.5,
    "seccion": "Vehículos Eléctricos (BEV)",
    "imageUrl": "https://drive.google.com/file/d/1FisKvUMv1ji2V1AnK9WI-xdmFTINPtZ3",
    "notes": "Batería 60 kWh; aprovecha carga monofásica hasta ~7,0 kW (32 A)"
  },
  {
    "id": "dongfeng-box",
    "name": "Dongfeng Box",
    "type": "BEV",
    "cap": 42.3,
    "autonomy": 340,
    "maxAcKw": 6.6,
    "maxBattKw": 6.6,
    "plugIn": true,
    "chargeCycles": 3000,
    "kwhPer100": 12.44,
    "refNafta": "Hatch / SUV urbano naftero similar",
    "refL100Km": 7.2,
    "seccion": "Vehículos Eléctricos (BEV)",
    "imageUrl": "https://drive.google.com/file/d/1VE-Wnz9dnaYxnyC1KdX-z1Yx-BdPl4EC",
    "notes": "Top BEV Argentina; valor AC estimado de referencia, ajustar a ficha"
  },
  {
    "id": "geely-ex5",
    "name": "Geely EX5",
    "type": "BEV",
    "cap": 60.22,
    "autonomy": 430,
    "maxAcKw": 7.4,
    "maxBattKw": 7.0,
    "plugIn": true,
    "chargeCycles": 3500,
    "kwhPer100": 14.0,
    "refNafta": "SUV mediano (C-SUV) naftero similar",
    "refL100Km": 8.5,
    "seccion": "Vehículos Eléctricos (BEV)",
    "imageUrl": "https://drive.google.com/file/d/1Nt5BoyziHOGLuoTvPL5Y-yG98UwAWhjr",
    "notes": "Top BEV Argentina; valor AC estimado de referencia, ajustar a ficha"
  },
  {
    "id": "byd-atto-2",
    "name": "BYD Atto 2 PHEV",
    "type": "PHEV",
    "cap": 18.3,
    "autonomy": 90,
    "maxAcKw": 6.6,
    "maxBattKw": 6.6,
    "plugIn": true,
    "chargeCycles": 3000,
    "kwhPer100": 20.33,
    "refNafta": "SUV compacto naftero similar",
    "refL100Km": 7.8,
    "seccion": "Vehículos Híbridos Enchufables (PHEV)",
    "imageUrl": "https://drive.google.com/file/d/12WFztpMVtUdfc2x9dx7jgqI9m2oNrJH7",
    "notes": "Líder PHEV Argentina; batería chica de híbrido enchufable, ajustar kWh y kW exactos"
  },
  {
    "id": "byd-song-pro",
    "name": "BYD Song Pro DM-i",
    "type": "PHEV",
    "cap": 18.3,
    "autonomy": 100,
    "maxAcKw": 6.6,
    "maxBattKw": 6.6,
    "plugIn": true,
    "chargeCycles": 3000,
    "kwhPer100": 18.3,
    "refNafta": "SUV mediano (C-SUV) naftero similar",
    "refL100Km": 8.5,
    "seccion": "Vehículos Híbridos Enchufables (PHEV)",
    "imageUrl": "https://drive.google.com/file/d/1LhIe_SO2J9V0SVsbk-z9CUR-SHMDn2be",
    "notes": "Top PHEV Argentina; ajustar capacidad y tope AC de la versión comercializada"
  },
  {
    "id": "chevrolet-captiva-phev",
    "name": "Chevrolet Captiva PHEV",
    "type": "PHEV",
    "cap": 20.5,
    "autonomy": 95,
    "maxAcKw": 6.6,
    "maxBattKw": 6.6,
    "plugIn": true,
    "chargeCycles": 3000,
    "kwhPer100": 21.58,
    "refNafta": "SUV mediano (C-SUV) naftero similar",
    "refL100Km": 8.5,
    "seccion": "Vehículos Híbridos Enchufables (PHEV)",
    "imageUrl": "https://drive.google.com/file/d/1NqrlmogF1EgIlKHphSG8xq0oErII5jh6",
    "notes": "Top PHEV Argentina; ajustar capacidad y tope AC según ficha técnica local"
  },
  {
    "id": "changan-cs55-plus-phev",
    "name": "Changan CS55 Plus PHEV",
    "type": "PHEV",
    "cap": 18.4,
    "autonomy": 100,
    "maxAcKw": 6.6,
    "maxBattKw": 6.6,
    "plugIn": true,
    "chargeCycles": 3000,
    "kwhPer100": 18.4,
    "refNafta": "SUV mediano (C-SUV) naftero similar",
    "refL100Km": 8.5,
    "seccion": "Vehículos Híbridos Enchufables (PHEV)",
    "imageUrl": "https://drive.google.com/file/d/1c-q4tdLQ5IGbxpxdUDVP9sHw4edoTUSG",
    "notes": "Top PHEV Argentina; ajustar capacidad y tope AC según ficha técnica local"
  },
  {
    "id": "jetour-t1-phev",
    "name": "Jetour T1 PHEV",
    "type": "PHEV",
    "cap": 26.7,
    "autonomy": 130,
    "maxAcKw": 6.6,
    "maxBattKw": 6.6,
    "plugIn": true,
    "chargeCycles": 3000,
    "kwhPer100": 20.54,
    "refNafta": "SUV grande / familiar naftero similar",
    "refL100Km": 9.5,
    "seccion": "Vehículos Híbridos Enchufables (PHEV)",
    "imageUrl": "https://drive.google.com/file/d/1mWcTyRO6SpFuDuaz4LX2TeeRgVCSR1Wj",
    "notes": "Top PHEV Argentina; ajustar capacidad y tope AC según ficha técnica local"
  },
  {
    "id": "byd-shark",
    "name": "BYD Shark",
    "type": "PHEV",
    "cap": 29.58,
    "autonomy": 100,
    "maxAcKw": 6.6,
    "maxBattKw": 6.6,
    "plugIn": true,
    "chargeCycles": 3000,
    "kwhPer100": 29.58,
    "refNafta": "Pickup mediana naftera similar",
    "refL100Km": 11.0,
    "seccion": "Vehículos Híbridos Enchufables (PHEV)",
    "imageUrl": "https://drive.google.com/file/d/1NRXGPXDAPYAWLCA54pAkInGKEECnOCVS",
    "notes": "Pickup PHEV top en Argentina; ajustar tope AC según ficha oficial"
  },
  {
    "id": "byd-seal-u-dmi",
    "name": "BYD Seal U DM-i",
    "type": "PHEV",
    "cap": 18.3,
    "autonomy": 80,
    "maxAcKw": 6.6,
    "maxBattKw": 6.6,
    "plugIn": true,
    "chargeCycles": 3000,
    "kwhPer100": 22.88,
    "refNafta": "SUV naftero similar",
    "refL100Km": 8.0,
    "seccion": "Vehículos Híbridos Enchufables (PHEV)",
    "imageUrl": "https://drive.google.com/file/d/1E0U49vHz636Pp-N7cTYH-50T2SG6OZ6A",
    "notes": "Top PHEV Argentina; ajustar capacidad y tope AC según versión"
  },
  {
    "id": "chery-tiggo-7-phev",
    "name": "Chery Tiggo 7 PHEV",
    "type": "PHEV",
    "cap": 19.27,
    "autonomy": 90,
    "maxAcKw": 6.6,
    "maxBattKw": 6.6,
    "plugIn": true,
    "chargeCycles": 2000,
    "kwhPer100": 21.41,
    "refNafta": "SUV mediano (C-SUV) naftero similar",
    "refL100Km": 8.5,
    "seccion": "Vehículos Híbridos Enchufables (PHEV)",
    "imageUrl": "https://drive.google.com/file/d/1FTL3l7qQxO6di9SVcbcpEsFv0UXYnKGn",
    "notes": "Top PHEV Argentina; ajustar capacidad y tope AC según ficha técnica"
  },
  {
    "id": "chery-arrizo-8-phev",
    "name": "Chery Arrizo 8 PHEV",
    "type": "PHEV",
    "cap": 18.7,
    "autonomy": 105,
    "maxAcKw": 6.6,
    "maxBattKw": 6.6,
    "plugIn": true,
    "chargeCycles": 2000,
    "kwhPer100": 17.81,
    "refNafta": "Sedán mediano naftero similar",
    "refL100Km": 7.5,
    "seccion": "Vehículos Híbridos Enchufables (PHEV)",
    "imageUrl": "https://drive.google.com/file/d/1Hkc38JihuS6U73XPpPJx-nrrEH-ZYtmy",
    "notes": "Top PHEV Argentina; ajustar capacidad y tope AC según ficha técnica"
  },
  {
    "id": "jac-js6-phev",
    "name": "JAC JS6 PHEV",
    "type": "PHEV",
    "cap": 21.6,
    "autonomy": 100,
    "maxAcKw": 6.6,
    "maxBattKw": 6.6,
    "plugIn": true,
    "chargeCycles": 3000,
    "kwhPer100": 21.6,
    "refNafta": "SUV mediano (C-SUV) naftero similar",
    "refL100Km": 8.5,
    "seccion": "Vehículos Híbridos Enchufables (PHEV)",
    "imageUrl": "https://drive.google.com/file/d/1Sv81irbLB1iV_8dagYfBhY1u9WoE_lc4",
    "notes": "Top PHEV Argentina; ajustar capacidad y tope AC según ficha técnica"
  },
  {
    "id": "leapmotor-b10-phev",
    "name": "Leapmotor B10 REEV (PHEV)",
    "type": "PHEV",
    "cap": 18.8,
    "autonomy": 105,
    "maxAcKw": 6.6,
    "maxBattKw": 6.6,
    "plugIn": true,
    "chargeCycles": 3000,
    "kwhPer100": 17.9,
    "refNafta": "SUV mediano (C-SUV) naftero similar",
    "refL100Km": 8.5,
    "seccion": "Vehículos Híbridos Enchufables (PHEV)",
    "imageUrl": "https://drive.google.com/file/d/15fTwvCe5MbYPmcfq1B-673n9UjxTxRJD",
    "notes": "Híbrido enchufable de autonomía extendida (EREV/REEV); batería LFP 18,8 kWh y carga AC hasta ~6,6 kW"
  },
  {
    "id": "forthing-friday-reev",
    "name": "Forthing Friday REEV",
    "type": "PHEV",
    "cap": 31.94,
    "autonomy": 200,
    "maxAcKw": 6.6,
    "maxBattKw": 6.6,
    "plugIn": true,
    "chargeCycles": 3000,
    "kwhPer100": 15.97,
    "refNafta": "SUV mediano (C-SUV) naftero similar",
    "refL100Km": 8.5,
    "seccion": "Vehículos Híbridos Enchufables (PHEV)",
    "imageUrl": "https://drive.google.com/file/d/1RlN9ySL3isZdm0nwckJaIUsUL6YmC-7O",
    "notes": "SUV híbrido enchufable de rango extendido (REEV): motor eléctrico 163 CV + generador naftero 1.5L 101 CV; batería LFP 31,94 kWh, hasta 200 km eléctricos y hasta 1.050 km combinados"
  },
  {
    "id": "leapmotor-c10-phev",
    "name": "Leapmotor C10 REEV (PHEV)",
    "type": "PHEV",
    "cap": 28.4,
    "autonomy": 145,
    "maxAcKw": 6.6,
    "maxBattKw": 6.6,
    "plugIn": true,
    "chargeCycles": 3000,
    "kwhPer100": 19.59,
    "refNafta": "SUV grande / familiar naftero similar",
    "refL100Km": 9.5,
    "seccion": "Vehículos Híbridos Enchufables (PHEV)",
    "imageUrl": "https://drive.google.com/file/d/1IwiMSYCNuBR_-4zaia-oKCo_rl_fUZmD",
    "notes": "Híbrido enchufable de autonomía extendida (REEV); batería LFP 28,4 kWh y carga AC OBC hasta 6,6 kW"
  },
  {
    "id": "baic-bj30-phev",
    "name": "BAIC BJ30 Híbrido / Enchufable",
    "type": "PHEV",
    "cap": 18.0,
    "autonomy": 90,
    "maxAcKw": 6.6,
    "maxBattKw": 6.6,
    "plugIn": true,
    "chargeCycles": 1800,
    "kwhPer100": 20.0,
    "refNafta": "SUV compacto naftero similar",
    "refL100Km": 7.8,
    "seccion": "Vehículos Híbridos Enchufables (PHEV)",
    "imageUrl": "https://drive.google.com/file/d/1zijUWo4kKnKOvOLGBeuek3JaxlKRZ3HU",
    "notes": "SUV enchufable/híbrido de referencia; ajustar capacidad kWh y tope AC según ficha técnica local"
  },
  {
    "id": "baic-bj40-phev",
    "name": "BAIC BJ40 Enchufable",
    "type": "PHEV",
    "cap": 20.5,
    "autonomy": 95,
    "maxAcKw": 6.6,
    "maxBattKw": 6.6,
    "plugIn": true,
    "chargeCycles": 1800,
    "kwhPer100": 21.58,
    "refNafta": "SUV grande / familiar naftero similar",
    "refL100Km": 9.5,
    "seccion": "Vehículos Híbridos Enchufables (PHEV)",
    "imageUrl": "https://drive.google.com/file/d/1uKeTD7Qwnh6pIQ_j7EvFlPUIcts-EJxP",
    "notes": "Todoterreno enchufable de referencia; ajustar capacidad kWh y tope AC según ficha técnica local"
  },
  {
    "id": "smart-1-bev",
    "name": "Smart #1 Eléctrico (BEV)",
    "type": "BEV",
    "cap": 66.0,
    "autonomy": 440,
    "maxAcKw": 7.4,
    "maxBattKw": 7.0,
    "plugIn": true,
    "chargeCycles": 2000,
    "kwhPer100": 15.0,
    "refNafta": "Hatch / SUV urbano naftero similar",
    "refL100Km": 7.2,
    "seccion": "Vehículos Eléctricos (BEV)",
    "imageUrl": "https://drive.google.com/file/d/1UiZ9u-Ch-404wFv-OiXEQZmmI8HFqx7r",
    "notes": "SUV compacto 100% eléctrico de referencia (batería ~66 kWh; carga AC monofásica hasta ~7,4 kW según versión)"
  },
  {
    "id": "dfsk-e5-plus-phev",
    "name": "DFSK E5 Plus (PHEV)",
    "type": "PHEV",
    "cap": 18.0,
    "autonomy": 97,
    "maxAcKw": 6.6,
    "maxBattKw": 6.6,
    "plugIn": true,
    "chargeCycles": 3000,
    "kwhPer100": 18.56,
    "refNafta": "SUV mediano (C-SUV) naftero similar",
    "refL100Km": 8.5,
    "seccion": "Vehículos Híbridos Enchufables (PHEV)",
    "imageUrl": "https://drive.google.com/file/d/1PldFf8OmnAGc2eQdNG5rVh2g7v17uN3p",
    "notes": "SUV PHEV 7 plazas; batería LiFePO4 ~18 kWh, hasta 97 km WLTC eléctrico y carga AC hasta 6,6 kW"
  },
  {
    "id": "ds7-e-tense-phev",
    "name": "DS 7 E-Tense (PHEV)",
    "type": "PHEV",
    "cap": 14.2,
    "autonomy": 63,
    "maxAcKw": 7.4,
    "maxBattKw": 7.4,
    "plugIn": true,
    "chargeCycles": 1500,
    "kwhPer100": 22.54,
    "refNafta": "SUV naftero similar",
    "refL100Km": 8.0,
    "seccion": "Vehículos Híbridos Enchufables (PHEV)",
    "imageUrl": "https://drive.google.com/file/d/1YRafpdbkUNl72ptVV7BHM_rVd3lT13p1/",
    "notes": "SUV PHEV 4x4 300 CV; batería 14,2 kWh, hasta 63 km WLTP eléctrico y cargador AC hasta 7,4 kW (32 A)"
  },
  {
    "id": "renault-megane-e-tech-bev",
    "name": "Renault Megane E-Tech (BEV)",
    "type": "BEV",
    "cap": 60.0,
    "autonomy": 450,
    "maxAcKw": 7.4,
    "maxBattKw": 7.0,
    "plugIn": true,
    "chargeCycles": 1800,
    "kwhPer100": 13.33,
    "refNafta": "Hatch / SUV urbano naftero similar",
    "refL100Km": 7.2,
    "seccion": "Vehículos Eléctricos (BEV)",
    "imageUrl": "https://drive.google.com/file/d/1AA1nIjBBu8nGTtXowPU8RXdPNPbK3y_7",
    "notes": "100% eléctrico (220 CV, 450 km WLTP); batería 60 kWh, carga AC hasta 7,4 kW y rápida DC hasta 130 kW"
  },
  {
    "id": "tesla-model-3-performance",
    "name": "Tesla Model 3 Performance",
    "type": "BEV",
    "cap": 79.0,
    "autonomy": 571,
    "maxAcKw": 7.4,
    "maxBattKw": 7.4,
    "plugIn": true,
    "chargeCycles": 2500,
    "kwhPer100": 13.84,
    "refNafta": "Sedán mediano naftero similar",
    "refL100Km": 7.5,
    "seccion": "Vehículos Eléctricos (BEV)",
    "imageUrl": "https://drive.google.com/file/d/1JzlVxJqZoMEprdFpyHo_Ukliam1lWN57",
    "notes": "Tope de gama AWD (~618 CV, 0-100 en 3,1 s, 571 km WLTP); batería útil 79 kWh (82 kWh bruta), carga AC monofásica hasta 7,4 kW (11 kW trifásica) y DC hasta 250 kW"
  },
  {
    "id": "tesla-model-y-performance",
    "name": "Tesla Model Y Performance",
    "type": "BEV",
    "cap": 79.0,
    "autonomy": 580,
    "maxAcKw": 7.4,
    "maxBattKw": 7.4,
    "plugIn": true,
    "chargeCycles": 2500,
    "kwhPer100": 13.62,
    "refNafta": "SUV grande / familiar naftero similar",
    "refL100Km": 9.5,
    "seccion": "Vehículos Eléctricos (BEV)",
    "imageUrl": "https://drive.google.com/file/d/17hSxTqvCTEhJiaIQJjxvcwvqotwNriO7/",
    "notes": "SUV tope de gama AWD (0-100 en 3,5 s, 580 km WLTP); batería útil 79 kWh (82 kWh bruta), carga AC monofásica hasta 7,4 kW (11 kW trifásica) y DC hasta 250 kW"
  },
  {
    "id": "jac-e30x",
    "name": "JAC E30X (EV30X)",
    "type": "BEV",
    "cap": 41.0,
    "autonomy": 330,
    "maxAcKw": 6.6,
    "maxBattKw": 6.6,
    "plugIn": true,
    "chargeCycles": 3500,
    "kwhPer100": 12.42,
    "refNafta": "Hatch / SUV urbano naftero similar",
    "refL100Km": 7.2,
    "seccion": "Vehículos Eléctricos (BEV)",
    "imageUrl": "https://drive.google.com/file/d/1efwALHsK5kc1t0SZl-l9prZtRfksWe-4",
    "notes": "Hatchback 100% eléctrico (BEV); batería LFP 41 kWh (hasta 405 km CLTC / 330 km WLTP) y carga AC monofásica hasta 6,6 kW"
  },
  {
    "id": "audi-etron-gt",
    "name": "Audi RS e-tron GT",
    "type": "BEV",
    "cap": 85.0,
    "autonomy": 472,
    "maxAcKw": 11.0,
    "maxBattKw": 11.0,
    "plugIn": true,
    "chargeCycles": 3000,
    "kwhPer100": 18.01,
    "refNafta": "SUV naftero similar",
    "refL100Km": 8.0,
    "seccion": "Vehículos Eléctricos (BEV)",
    "imageUrl": "https://drive.google.com/file/d/1yBUsNDyoZsZeTAU28TZNuwrQPndi7qcJ",
    "notes": "Sedán deportivo 800V. Batería 93,4 kWh bruta (85 kWh neta). Carga AC hasta 11 kW (22 kW opcional) y DC hasta 270 kW."
  },
  {
    "id": "maxus-edeliver-9",
    "name": "Maxus eDeliver 9",
    "type": "BEV",
    "cap": 88.5,
    "autonomy": 315,
    "maxAcKw": 11.0,
    "maxBattKw": 11.0,
    "plugIn": true,
    "chargeCycles": 3500,
    "kwhPer100": 28.1,
    "refNafta": "Utilitario / furgón naftero similar",
    "refL100Km": 11.5,
    "seccion": "Vehículos Eléctricos (BEV)",
    "imageUrl": "https://drive.google.com/file/d/1_3tBdFMqaOm_Yic6euE60qg6R44hdbzs",
    "notes": "Furgón 100% eléctrico. Batería LFP 88,5 kWh. Carga AC trifásica hasta 11 kW y DC hasta 78-80 kW."
  },
  {
    "id": "geely-icon",
    "name": "Geely Icon",
    "type": "PHEV",
    "cap": 18.0,
    "autonomy": 100,
    "maxAcKw": 7.0,
    "maxBattKw": 7.0,
    "plugIn": true,
    "chargeCycles": 3000,
    "kwhPer100": 18.0,
    "refNafta": "SUV compacto naftero similar",
    "refL100Km": 7.8,
    "seccion": "Vehículos Híbridos Enchufables (PHEV)",
    "imageUrl": "https://drive.google.com/file/d/1dGJmDfYVyi_aQctn9PYhmKtDucDAoTHd",
    "notes": "B-SUV (1.5 Turbo 177-181 CV / 7DCT, tanque 51 L, 6,3 L/100 km)"
  },
  {
    "id": "gac-s7",
    "name": "GAC S7",
    "type": "PHEV",
    "cap": 36.3,
    "autonomy": 150,
    "maxAcKw": 6.6,
    "maxBattKw": 6.6,
    "plugIn": true,
    "chargeCycles": 3000,
    "kwhPer100": 24.2,
    "refNafta": "SUV grande / familiar naftero similar",
    "refL100Km": 9.5,
    "seccion": "Vehículos Híbridos Enchufables (PHEV)",
    "imageUrl": "https://drive.google.com/file/d/1kwi_PHNK53b7Scr_8YanDt7ub-mHH-bx",
    "notes": "SUV híbrido enchufable AWD 492 CV (1.5T + doble motor eléctrico); batería Magazine 36,3 kWh, 150 km NEDC eléctrico, carga AC 6,6 kW"
  },
  {
    "id": "gac-aion-v",
    "name": "GAC Aion V",
    "type": "BEV",
    "cap": 75.26,
    "autonomy": 602,
    "maxAcKw": 6.6,
    "maxBattKw": 6.6,
    "plugIn": true,
    "chargeCycles": 3500,
    "kwhPer100": 12.5,
    "refNafta": "SUV mediano (C-SUV) naftero similar",
    "refL100Km": 8.5,
    "seccion": "Vehículos Eléctricos (BEV)",
    "imageUrl": "https://drive.google.com/file/d/1-4mUTddE_ntmfs2XRJ8BZfTM_1fr_fXV",
    "notes": "SUV 100% eléctrico (versión Luxury 75,26 kWh LFP / 602 km NEDC; versión Premium 64,5 kWh / 505 km NEDC); carga AC 6,6 kW"
  },
  {
    "id": "gac-aion-es",
    "name": "GAC Aion ES",
    "type": "BEV",
    "cap": 55.2,
    "autonomy": 442,
    "maxAcKw": 6.6,
    "maxBattKw": 6.6,
    "plugIn": true,
    "chargeCycles": 3500,
    "kwhPer100": 12.49,
    "refNafta": "Sedán mediano naftero similar",
    "refL100Km": 7.5,
    "seccion": "Vehículos Eléctricos (BEV)",
    "imageUrl": "https://drive.google.com/file/d/1hzIoIHYaLpsD38-l6Gjjr2JbFuEZ-Fuh/",
    "notes": "Sedán 100% eléctrico (136 CV / 100 kW, batería LFP 55,2 kWh, 442 km NEDC); carga AC estimada 6,6 kW"
  },
  {
    "id": "ora-03",
    "name": "ORA 03",
    "type": "BEV",
    "cap": 48.0,
    "autonomy": 310,
    "maxAcKw": 11.0,
    "maxBattKw": 11.0,
    "plugIn": true,
    "chargeCycles": 3500,
    "kwhPer100": 15.48,
    "refNafta": "Hatch compacto / segmento B naftero similar",
    "refL100Km": 6.8,
    "seccion": "Vehículos Eléctricos (BEV)",
    "imageUrl": "https://drive.google.com/file/d/1n7FkyNG0neG7jPFZEpdMi8dHpMmIRnNQ",
    "notes": "Hatch compacto 100% eléctrico (GWM ORA 03 en Argentina; batería LFP 48 kWh y carga AC trifásica hasta 11 kW / ~7 kW monofásica)"
  }
]

let vehicles = [...FALLBACK_VEHICLES,
  {
      "id": "arcfox-kaola-s",
      "name": "Arcfox Kaola S",
      "type": "BEV",
      "cap": 58.8,
      "autonomy": 500,
      "maxAcKw": 7.0,
      "maxBattKw": 50.0,
      "plugIn": true,
      "chargeCycles": 3500,
      "kwhPer100": 11.76,
      "refNafta": "Minivan / SUV familiar compacto naftero similar",
      "refL100Km": 7.8,
      "seccion": "Vehículos Eléctricos (BEV)",
      "imageUrl": "images/citycar.png",
      "notes": "Eléctrico familiar 5 plazas con batería LFP CATL 58,8 kWh, hasta 500 km CLTC (470 km NEDC / 370 km WLTC), 120 kW (163 CV) / 240 Nm, carga rápida DC 30-80% en ~26 min y V2L/V2V"
  }];;
vehicles.sort(compareVehiclesCatalogOrder);
let selectedAmps = 32;
let catalogFilter = 'ALL';
let catalogSearch = '';

function compareVehiclesCatalogOrder(a, b) {
  const nameA = String((a && a.name) || '').trim();
  const nameB = String((b && b.name) || '').trim();
  const isAionA = nameA.toLowerCase().includes('aion ut');
  const isAionB = nameB.toLowerCase().includes('aion ut');
  if (isAionA && !isAionB) return -1;
  if (!isAionA && isAionB) return 1;
  return nameA.localeCompare(nameB, 'es', { sensitivity: 'base' });
}

function isFileOrNullOrigin() {
  try {
    return (window.location && (window.location.protocol === 'file:' || window.location.origin === 'null' || !window.location.origin));
  } catch (_) {
    return true;
  }
}

function fetchSheetGvizJsonp(url, timeoutMs) {
  const waitMs = timeoutMs || 6000;
  return new Promise(function(resolve) {
    if (typeof document === 'undefined' || !document.body) {
      resolve(null);
      return;
    }
    const cbName = '__eveaGvizCb_' + Date.now() + '_' + Math.random().toString(36).slice(2);
    const script = document.createElement('script');
    let settled = false;

    const cleanup = function() {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      try { delete window[cbName]; } catch (_) { window[cbName] = undefined; }
      if (script && script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };

    const timer = setTimeout(function() {
      cleanup();
      resolve(null);
    }, waitMs);

    window[cbName] = function(payload) {
      cleanup();
      try {
        resolve(typeof payload === 'string' ? payload : JSON.stringify(payload));
      } catch (_) {
        resolve(null);
      }
    };

    const sep = url.indexOf('?') === -1 ? '?' : '&';
    const cleanUrl = url
      .replace(/([?&])tqx=[^&]*/g, '$1tqx=out:json;responseHandler:' + cbName)
      .replace(/\?&/, '?');
    const finalUrl = cleanUrl.indexOf('tqx=') === -1
      ? (cleanUrl + sep + 'tqx=out:json;responseHandler:' + cbName)
      : cleanUrl;

    script.src = finalUrl;
    script.async = true;
    script.onerror = function() {
      cleanup();
      resolve(null);
    };
    document.body.appendChild(script);
  });
}

async function fetchSheetTextSmart(url, timeoutMs) {
  if (!isFileOrNullOrigin()) {
    try {
      const res = await fetch(url, { cache: 'no-store' });
      if (res && res.ok) {
        return await res.text();
      }
    } catch (_) {}
  }
  if (/tqx=out:(json|csv)/i.test(url) || /gviz\/tq/i.test(url)) {
    const jsonpTxt = await fetchSheetGvizJsonp(url, timeoutMs || 6000);
    if (jsonpTxt) return jsonpTxt;
  }
  if (isFileOrNullOrigin()) {
    try {
      const res = await fetch(url, { cache: 'no-store' });
      if (res && res.ok) return await res.text();
    } catch (_) {}
  }
  return '';
}



const elThemeToggle = document.getElementById('themeToggle');
const elThemeLabel = document.getElementById('themeLabel');
const elThemeIcon = document.getElementById('themeIcon');

const elVehicleSelect = document.getElementById('calcVehicleSelect');
const elQuickChips = document.getElementById('quickModelChips');
const elModelCountHint = document.getElementById('calcModelCountHint');
const elHeroModelCount = document.getElementById('heroModelCount');
const elCatalogGrid = document.getElementById('catalogGrid');
const elCatalogSearch = document.getElementById('catalogSearchInput');
const elCatalogSummary = document.getElementById('catalogSummaryText');

const elSocStartRange = document.getElementById('socStartRange');
const elSocStartNum = document.getElementById('socStartNum');
const elSocEndRange = document.getElementById('socEndRange');
const elSocEndNum = document.getElementById('socEndNum');
const PRICES_SHEET_NAME = 'precios';
const PRICES_GVIZ_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&sheet=${PRICES_SHEET_NAME}`;
const PRICES_CSV_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${PRICES_SHEET_NAME}`;
const PRICES_CACHE_KEY = 'evea_prices_cache_v9010';
const elTariffInput = document.getElementById('tariffInput');
const elPetrolPriceInput = document.getElementById('petrolPriceInput');
const elPetrolConsInput = document.getElementById('petrolConsInput');

function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  if (elThemeLabel) elThemeLabel.textContent = isDark ? 'Tema claro' : 'Tema oscuro';
  if (elThemeIcon) {
    elThemeIcon.className = isDark ? 'bi bi-sun' : 'bi bi-moon';
  }
  try { localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light'); } catch (_) {}
}

if (elThemeToggle) {
  elThemeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });
}

function fmtMoney(n) {
  return '$ ' + Math.round(Number(n) || 0).toLocaleString('es-AR');
}

function fmtNum(n, dec = 1) {
  return (Number(n) || 0).toLocaleString('es-AR', { minimumFractionDigits: dec, maximumFractionDigits: dec });
}


const MARCAS_SHEET_NAME = 'marcas';
const MARCAS_GVIZ_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent(MARCAS_SHEET_NAME)}`;
const MARCAS_CSV_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(MARCAS_SHEET_NAME)}`;
let brandImageMap = {};
let pickerSelectedBrand = '';

const KNOWN_BRAND_PREFIXES = [
  'GAC Aion', 'Leapmotor', 'Chevrolet', 'Volkswagen', 'Mercedes-Benz',
  'Arcfox', 'Changan', 'Dongfeng', 'Forthing', 'Jetour', 'Maxus',
  'Renault', 'Peugeot', 'Citroen', 'Citroën', 'Toyota', 'Hyundai',
  'Nissan', 'Volvo', 'Porsche', 'Ferrari', 'Maserati', 'Lamborghini',
  'Geely', 'Chery', 'BAIC', 'DFSK', 'Smart', 'Tesla', 'JMEV', 'Audi',
  'JAC', 'GAC', 'BYD', 'BMW', 'Ford', 'Fiat', 'Jeep', 'RAM', 'MG', 'ORA', 'DS'
];

function inferBrandFromName(name) {
  const clean = String(name || '').trim();
  if (!clean) return 'Otros';
  const lower = clean.toLowerCase();
  for (const prefix of KNOWN_BRAND_PREFIXES) {
    const pLower = prefix.toLowerCase();
    if (lower === pLower || lower.startsWith(pLower + ' ') || lower.startsWith(pLower + '-')) {
      return prefix;
    }
  }
  return clean.split(/\s+/)[0];
}

function resolvePickerImgUrl(rawUrl, fallbackUrl) {
  const u = String(rawUrl || '').trim();
  if (!u) return fallbackUrl ? resolveDriveImageUrl(fallbackUrl) : '';
  return resolveDriveImageUrl(u);
}

async function loadBrandsUrlsFromGoogleSheet() {
  try {
    const urls = [
      `${MARCAS_GVIZ_URL}&_cb=${Date.now()}`,
      `${MARCAS_CSV_URL}&_cb=${Date.now()}`
    ];
    for (const url of urls) {
      try {
        const text = await fetchSheetTextSmart(url, 5000);
        if (!text) continue;
        if (text.trim().startsWith('{') || text.includes('google.visualization.Query.setResponse')) {
          const s = text.indexOf('{');
          const e = text.lastIndexOf('}');
          if (s !== -1 && e !== -1) {
            const data = JSON.parse(text.substring(s, e + 1));
            const rows = (data.table && data.table.rows) || [];
            rows.forEach((r) => {
              const c0 = r.c && r.c[0] ? String(r.c[0].v ?? r.c[0].f ?? '').trim() : '';
              const c1 = r.c && r.c[1] ? String(r.c[1].v ?? r.c[1].f ?? '').trim() : '';
              if (c0 && !/^marca$/i.test(c0)) {
                brandImageMap[c0.toLowerCase()] = c1;
              }
            });
            if (Object.keys(brandImageMap).length > 0) return;
          }
        } else {
          const matrix = parseSheetCsvRows(text);
          if (matrix.length > 1) {
            matrix.slice(1).forEach((cells) => {
              const mName = String(cells[0] || '').trim();
              const mUrl = String(cells[1] || '').trim();
              if (mName && !/^marca$/i.test(mName)) {
                brandImageMap[mName.toLowerCase()] = mUrl;
              }
            });
            if (Object.keys(brandImageMap).length > 0) return;
          }
        }
      } catch (_) {}
    }
  } catch (_) {}
}

function syncCalcVehicleReadonlyInput() {
  const dispInp = document.getElementById('calcVehicleDisplayInput');
  const degVehInp = document.getElementById('bmsDegVehicleDisplayInput');
  const v = getSelectedVehicle();
  if (dispInp && v) {
    dispInp.value = `${v.name} (${fmtNum(v.cap, 1)} kWh • ~${v.autonomy} km)`;
  }
  if (degVehInp && v) {
    degVehInp.value = `${v.name} (${fmtNum(v.cap, 1)} kWh)`;
  }
  syncEcoVehicleReadonlyInput();
}

function closeBrandPickerModal() {
  const brandModal = document.getElementById('brandPickerModal');
  if (brandModal) brandModal.classList.remove('is-open');
}

function closeModelPickerModal() {
  const modelModal = document.getElementById('modelPickerModal');
  if (modelModal) modelModal.classList.remove('is-open');
}

function openBrandPickerModal() {
  const modal = document.getElementById('brandPickerModal');
  const listEl = document.getElementById('brandPickerList');
  if (!modal || !listEl) return;

  const grouped = new Map();
  vehicles.forEach((v) => {
    const brand = String(v.brand || inferBrandFromName(v.name)).trim() || 'Otros';
    if (!grouped.has(brand)) {
      grouped.set(brand, { brand, count: 0, sampleImg: v.imageUrl || 'images/asistente.jfif' });
    }
    grouped.get(brand).count += 1;
  });

  const brandsArr = Array.from(grouped.values()).sort((a, b) => a.brand.localeCompare(b.brand, 'es', { sensitivity: 'base' }));
  const currentVeh = getSelectedVehicle();
  const currentBrand = currentVeh ? String(currentVeh.brand || inferBrandFromName(currentVeh.name)) : '';

  listEl.innerHTML = '';
  brandsArr.forEach((item) => {
    const sheetBrandUrl = brandImageMap[item.brand.toLowerCase()] || '';
    const imgSrc = resolvePickerImgUrl(sheetBrandUrl, item.sampleImg);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'evea-picker-item' + (item.brand === currentBrand ? ' is-selected' : '');
    btn.setAttribute('role', 'listitem');
    btn.innerHTML = `
      <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(item.brand)}" class="evea-picker-thumb" onerror="this.onerror=null;this.src='images/asistente.jfif';">
      <span class="evea-picker-info">
        <span class="evea-picker-name">${escapeHtml(item.brand)}</span>
        <span class="evea-picker-meta">${item.count} ${item.count === 1 ? 'modelo disponible' : 'modelos disponibles'}</span>
      </span>
      <span class="evea-picker-badge"><i class="bi bi-chevron-right" aria-hidden="true"></i></span>
    `;
    btn.addEventListener('click', () => {
      closeBrandPickerModal();
      openModelPickerModal(item.brand);
    });
    listEl.appendChild(btn);
  });

  modal.classList.add('is-open');
}

function openModelPickerModal(brandName) {
  const modal = document.getElementById('modelPickerModal');
  const listEl = document.getElementById('modelPickerList');
  const titleEl = document.getElementById('modelPickerModalTitle');
  const subEl = document.getElementById('modelPickerSubtitle');
  if (!modal || !listEl) return;

  pickerSelectedBrand = brandName;
  if (titleEl) titleEl.textContent = brandName;
  const matching = [];
  vehicles.forEach((v, idx) => {
    const vBrand = String(v.brand || inferBrandFromName(v.name)).trim() || 'Otros';
    if (vBrand === brandName) {
      matching.push({ vehicle: v, idx });
    }
  });
  if (subEl) {
    subEl.textContent = `Paso 2 de 2 · ${matching.length} ${matching.length === 1 ? 'modelo' : 'modelos'} en ${brandName}`;
  }

  const currentIdx = elVehicleSelect ? Number(elVehicleSelect.value) : 0;
  listEl.innerHTML = '';

  matching.forEach(({ vehicle: v, idx }) => {
    const imgSrc = resolvePickerImgUrl(v.imageUrl, 'images/asistente.jfif');
    const isSelected = idx === currentIdx;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'evea-picker-item' + (isSelected ? ' is-selected' : '');
    btn.setAttribute('role', 'listitem');
    btn.innerHTML = `
      <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(v.name)}" class="evea-picker-thumb" onerror="this.onerror=null;this.src='images/asistente.jfif';">
      <span class="evea-picker-info">
        <span class="evea-picker-name">${escapeHtml(v.name)}</span>
        <span class="evea-picker-meta">${v.type} · ${fmtNum(v.cap, 1)} kWh · ~${v.autonomy} km</span>
      </span>
      <span class="evea-picker-badge">${isSelected ? '<i class="bi bi-check-circle-fill" aria-hidden="true"></i>' : '<i class="bi bi-chevron-right" aria-hidden="true"></i>'}</span>
    `;
    btn.addEventListener('click', () => {
      if (elVehicleSelect) {
        elVehicleSelect.value = String(idx);
        elVehicleSelect.dispatchEvent(new Event('change'));
      }
      syncCalcVehicleReadonlyInput();
      closeModelPickerModal();
    });
    listEl.appendChild(btn);
  });

  modal.classList.add('is-open');
}

function getSelectedVehicle() {
  const idx = elVehicleSelect ? Number(elVehicleSelect.value) : 0;
  return vehicles[idx] || vehicles[0] || FALLBACK_VEHICLES[0];
}

function populateVehicleSelect() {
  if (Array.isArray(vehicles)) vehicles.sort(compareVehiclesCatalogOrder);
  if (!elVehicleSelect) return;
  const currentIdx = Number(elVehicleSelect.value);
  const currentVeh = Number.isFinite(currentIdx) && vehicles[currentIdx] ? vehicles[currentIdx] : getSelectedVehicle();
  const prevName = currentVeh ? currentVeh.name : '';

  elVehicleSelect.innerHTML = '';
  vehicles.forEach((v, idx) => {
    const opt = document.createElement('option');
    opt.value = String(idx);
    opt.textContent = `${v.name} (${fmtNum(v.cap, 1)} kWh • ~${v.autonomy} km)`;
    if (prevName && v.name === prevName) opt.selected = true;
    elVehicleSelect.appendChild(opt);
  });
  if (!elVehicleSelect.value && vehicles.length > 0) elVehicleSelect.value = '0';
  syncCalcVehicleReadonlyInput();

  const countText = `${vehicles.length} modelos en planilla`;
  if (elModelCountHint) elModelCountHint.textContent = countText;
  if (elHeroModelCount) elHeroModelCount.textContent = String(vehicles.length);

  renderQuickChips();
  renderCatalogCards();
  syncEcoVehicleSelect();
}

function renderQuickChips() {
  if (!elQuickChips) return;
  const currentIdx = elVehicleSelect ? Number(elVehicleSelect.value) : 0;
  const featured = vehicles.slice(0, 4);
  elQuickChips.innerHTML = '';
  featured.forEach((v) => {
    const realIdx = vehicles.findIndex(item => item.name === v.name);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chip' + (realIdx === currentIdx ? ' is-selected' : '');
    btn.textContent = v.name;
    btn.addEventListener('click', () => {
      if (elVehicleSelect && realIdx >= 0) {
        elVehicleSelect.value = String(realIdx);
        calculate();
        updateEcoPanel();
      }
    });
    elQuickChips.appendChild(btn);
  });
}

function renderCatalogCards() {
  if (!elCatalogGrid) return;
  const q = catalogSearch.trim().toLowerCase();
  const filtered = vehicles.filter(v => {
    if (catalogFilter !== 'ALL' && v.type !== catalogFilter) return false;
    if (q && !v.name.toLowerCase().includes(q) && !String(v.notes || '').toLowerCase().includes(q)) return false;
    return true;
  });

  if (elCatalogSummary) {
    const bevCount = vehicles.filter(v => v.type === 'BEV').length;
    const phevCount = vehicles.filter(v => v.type === 'PHEV').length;
    elCatalogSummary.textContent = `Mostrando ${filtered.length} de ${vehicles.length} modelos (${bevCount} BEV + ${phevCount} PHEV)`;
  }

  if (filtered.length === 0) {
    elCatalogGrid.innerHTML = '<div class="tile"><p class="vehicle-note">No se encontraron modelos con ese filtro.</p></div>';
    return;
  }

  elCatalogGrid.innerHTML = '';
  filtered.forEach(v => {
    const realIdx = vehicles.findIndex(item => item.name === v.name);
    const card = document.createElement('article');
    card.className = 'vehicle-card';
    const cardImgUrl = resolveDriveImageUrl(v.imageUrl || v.imagen || v.foto || '');
    const safeCardImgUrl = sanitizeSafeUrl(cardImgUrl);
    const safeSecLabel = escapeHtml(v.seccion || (v.type === 'PHEV' ? 'Híbrido Enchufable' : '100 % Eléctrico'));
    const safeVehName = escapeHtml(v.name || '');
    card.innerHTML = `
      <div class="vehicle-card-head">
        <div>
          <span class="badge ${v.type === 'PHEV' ? 'badge-phev' : 'badge-bev'}">${safeSecLabel}</span>
          <h3 class="tile-title" style="margin-top:var(--space-xs);">${safeVehName}</h3>
        </div>
        ${safeCardImgUrl ? `<img src="${escapeHtml(safeCardImgUrl)}" alt="${safeVehName}" data-model-name="${safeVehName}" class="catalog-card-thumb" loading="lazy" onerror="this.style.display='none'" />` : ''}
      </div>
      <div class="vehicle-metrics">
        <div class="spec-item"><span class="spec-key">Batería</span><span class="spec-val">${fmtNum(v.cap, 2)} kWh</span></div>
        <div class="spec-item"><span class="spec-key">Autonomía ref.</span><span class="spec-val">${v.autonomy} km</span></div>
        <div class="spec-item"><span class="spec-key">Tope AC / Bat.</span><span class="spec-val">${fmtNum(v.maxAcKw, 1)} / ${fmtNum(v.maxBattKw, 1)} kW</span></div>
        <div class="spec-item"><span class="spec-key">Ciclos</span><span class="spec-val">~${(v.chargeCycles || 3500).toLocaleString('es-AR')}</span></div>
      </div>
      <p class="vehicle-note">${v.notes || 'Disponible en planilla EVEA.'}</p>
      <div class="vehicle-actions">
        <button type="button" class="btn btn-secondary" data-select-vehicle="${realIdx}">Usar en calculadora</button>
        <button type="button" class="btn btn-secondary" data-info-total="${realIdx}">Info total</button>
      </div>
    `;
    const btn = card.querySelector('[data-select-vehicle]');
    if (btn) {
      btn.addEventListener('click', () => {
        if (elVehicleSelect && realIdx >= 0) {
          elVehicleSelect.value = String(realIdx);
          elVehicleSelect.dispatchEvent(new Event('change', { bubbles: true }));
          if (typeof syncCalcVehicleReadonlyInput === 'function') syncCalcVehicleReadonlyInput();
          if (typeof syncEcoVehicleSelect === 'function') syncEcoVehicleSelect();
          if (typeof syncEcoVehicleReadonlyInput === 'function') syncEcoVehicleReadonlyInput();
          calculate();
          updateEcoPanel();
          activateSector('sec-calculadora', 'navCalcBtn');
          requestAnimationFrame(() => {
            if (typeof syncCalcVehicleReadonlyInput === 'function') syncCalcVehicleReadonlyInput();
            calculate();
            updateEcoPanel();
          });
        }
      });
    }
    const infoBtn = card.querySelector('[data-info-total]');
    if (infoBtn) {
      infoBtn.addEventListener('click', () => {
        if (typeof window.openInfoTotalModal === 'function') {
          window.openInfoTotalModal(realIdx);
        }
      });
    }
    elCatalogGrid.appendChild(card);
  });
}


const PUNTOS_CARGA_GID = '2079314614';
const PUNTOS_GVIZ_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&gid=${PUNTOS_CARGA_GID}`;
const PUNTOS_CACHE_KEY = 'evea_puntos_carga_cache_v9011';
const FALLBACK_PUNTOS_CARGA = [{"id": "pto-sf-01", "nombre": "YPF Punto Eléctrico — Av. Arturo Illia 2123 (Funes)", "lat": -32.9168, "lng": -60.8105, "kw": 50.0, "conector": "CCS2 / Type 2 / CHAdeMO", "horario": "24 hs", "notas": "Santa Fe • Funes; acceso por RN9 / Autopista Ros-Cba"}, {"id": "pto-sf-02", "nombre": "Shell Recharge — FGC RP 34S / Av. Illia (Funes)", "lat": -32.9145, "lng": -60.8165, "kw": 50.0, "conector": "CCS2 / Type 2 / CHAdeMO", "horario": "24 hs", "notas": "Santa Fe • Funes; corredor oeste hacia Roldán / Córdoba"}, {"id": "pto-sf-03", "nombre": "Scame — Shopping Tierra Chica (Funes)", "lat": -32.9158, "lng": -60.8062, "kw": 22.0, "conector": "Type 2", "horario": "09:00 - 22:00", "notas": "Santa Fe • Funes; Córdoba 972"}, {"id": "pto-sf-04", "nombre": "Sux Solar — RN9 (Funes)", "lat": -32.9175, "lng": -60.822, "kw": 11.0, "conector": "Type 2", "horario": "08:00 - 20:00", "notas": "Santa Fe • Funes; corredor Ruta Nacional 9"}, {"id": "pto-sf-05", "nombre": "YPF Punto Eléctrico — Donado y Córdoba (Rosario)", "lat": -32.9462, "lng": -60.6965, "kw": 50.0, "conector": "CCS2 / Type 2 / CHAdeMO", "horario": "24 hs", "notas": "Santa Fe • Rosario oeste; referencia troncal BA-Córdoba"}, {"id": "pto-sf-06", "nombre": "YPF — Av. Eva Perón 7698 (Rosario)", "lat": -32.9565, "lng": -60.731, "kw": 50.0, "conector": "CCS2 / Type 2 / CHAdeMO", "horario": "24 hs", "notas": "Santa Fe • Rosario; corredor oeste"}, {"id": "pto-sf-07", "nombre": "YPF ACA — Blvd. Oroño 1302 / 3 de Febrero (Rosario)", "lat": -32.951, "lng": -60.654, "kw": 22.0, "conector": "Type 2", "horario": "24 hs", "notas": "Santa Fe • Rosario centro"}, {"id": "pto-sf-08", "nombre": "YPF — Santa Fe 1694 (Rosario)", "lat": -32.9442, "lng": -60.647, "kw": 22.0, "conector": "Type 2", "horario": "24 hs", "notas": "Santa Fe • Rosario centro"}, {"id": "pto-sf-09", "nombre": "Chargebox — McDonald's Av. Dante Alighieri 2222 (Rosario)", "lat": -32.9275, "lng": -60.6655, "kw": 22.0, "conector": "Type 2", "horario": "08:00 - 23:00", "notas": "Santa Fe • Rosario norte / Parque Alem"}, {"id": "pto-sf-10", "nombre": "DS Automobiles — Santa Fe 1539 (Rosario)", "lat": -32.9445, "lng": -60.6448, "kw": 22.0, "conector": "Type 2", "horario": "09:00 - 19:00", "notas": "Santa Fe • Rosario centro"}, {"id": "pto-sf-11", "nombre": "Audi Charging Station — Córdoba (Rosario)", "lat": -32.9468, "lng": -60.6395, "kw": 22.0, "conector": "Type 2", "horario": "09:00 - 19:00", "notas": "Santa Fe • Rosario centro"}, {"id": "pto-sf-12", "nombre": "Scame — Nissan Neostar Catamarca 2440 (Rosario)", "lat": -32.9412, "lng": -60.6562, "kw": 11.0, "conector": "Type 2", "horario": "08:30 - 19:00", "notas": "Santa Fe • Rosario; verificar disponibilidad en horario comercial"}, {"id": "pto-sf-13", "nombre": "Scame — Av. José Batlle y Ordóñez (Rosario)", "lat": -32.989, "lng": -60.668, "kw": 7.4, "conector": "Type 2 / Type 1", "horario": "Verificar acceso", "notas": "Santa Fe • Rosario sur; verificar acceso"}, {"id": "pto-sf-14", "nombre": "Chargebox — Paso del Bosque (Rosario)", "lat": -32.9185, "lng": -60.728, "kw": 22.0, "conector": "Type 2", "horario": "09:00 - 22:00", "notas": "Santa Fe • Rosario; zona oeste / Fisherton"}, {"id": "pto-sf-15", "nombre": "Scame — Gral. Julio Argentino Roca 650 (Granadero Baigorria)", "lat": -32.8565, "lng": -60.7085, "kw": 11.0, "conector": "Type 2", "horario": "08:00 - 20:00", "notas": "Santa Fe • Granadero Baigorria; corredor norte metropolitano"}, {"id": "pto-sf-16", "nombre": "YPF — Acceso a Capitán Bermúdez", "lat": -32.8285, "lng": -60.724, "kw": 50.0, "conector": "CCS2", "horario": "24 hs", "notas": "Santa Fe • Capitán Bermúdez; verificar estado operativo antes de viajar"}, {"id": "pto-sf-17", "nombre": "YPF — Autopista Aramburu Km 256 (Fighiera)", "lat": -33.218, "lng": -60.538, "kw": 50.0, "conector": "CCS2 / Type 2 / CHAdeMO", "horario": "24 hs", "notas": "Santa Fe • Autopista Rosario - Buenos Aires"}, {"id": "pto-sf-18", "nombre": "Shell Recharge — Autopista Aramburu Km 267 (Arroyo Seco)", "lat": -33.128, "lng": -60.582, "kw": 50.0, "conector": "CCS2 / Type 2 / CHAdeMO", "horario": "24 hs", "notas": "Santa Fe • Autopista Rosario - Buenos Aires"}, {"id": "pto-sf-19", "nombre": "Punto de Carga — Moreno 2210 (Casilda)", "lat": -33.0445, "lng": -61.1725, "kw": 22.0, "conector": "Type 2", "horario": "08:00 - 21:00", "notas": "Santa Fe • Casilda; corredor RN33"}, {"id": "pto-sf-20", "nombre": "DCIev — 500 Millas Argentinas 2781 (Rafaela)", "lat": -31.2535, "lng": -61.4915, "kw": 22.0, "conector": "Type 2", "horario": "08:00 - 21:00", "notas": "Santa Fe • Rafaela; corredor RN34"}, {"id": "pto-sf-21", "nombre": "Shell Recharge — RN7 Km 424 (Rufino)", "lat": -34.2685, "lng": -62.712, "kw": 50.0, "conector": "CCS2 / Type 2 / CHAdeMO", "horario": "24 hs", "notas": "Santa Fe • Rufino; corredor RN7 sur provincial"}, {"id": "pto-sf-22", "nombre": "Estación Autopista Rosario - Santa Fe (Coronda)", "lat": -31.972, "lng": -60.918, "kw": 50.0, "conector": "CCS2 / Type 2", "horario": "24 hs", "notas": "Santa Fe • Autopista AP01 hacia Santa Fe capital"}, {"id": "pto-sf-23", "nombre": "Punto de Carga — Santa Fe Capital (Costanera / Centro)", "lat": -31.6333, "lng": -60.7, "kw": 22.0, "conector": "Type 2", "horario": "08:00 - 22:00", "notas": "Santa Fe • Ciudad de Santa Fe"}, {"id": "pto-sf-24", "nombre": "Punto de Carga — Venado Tuerto (RN8 / RN33)", "lat": -33.7456, "lng": -61.9688, "kw": 22.0, "conector": "Type 2", "horario": "08:00 - 22:00", "notas": "Santa Fe • Sur santafesino / Venado Tuerto"}, {"id": "pto-cba-01", "nombre": "Shell Recharge — La Rotonda Au 9 Km 436 (Marcos Juárez)", "lat": -32.695, "lng": -62.104, "kw": 150.0, "conector": "CCS2 / Type 2 / CHAdeMO", "horario": "24 hs", "notas": "Córdoba • Autopista Rosario - Córdoba; alta potencia"}, {"id": "pto-cba-02", "nombre": "YPF — Autopista Córdoba - Rosario (Marcos Juárez)", "lat": -32.6975, "lng": -62.1025, "kw": 50.0, "conector": "CCS2 / Type 2 / CHAdeMO", "horario": "24 hs", "notas": "Córdoba • Marcos Juárez"}, {"id": "pto-cba-03", "nombre": "EPEC Punto E — San Martín 579 (Marcos Juárez)", "lat": -32.7005, "lng": -62.1055, "kw": 7.4, "conector": "Type 2", "horario": "08:00 - 20:00", "notas": "Córdoba • Red EPEC Marcos Juárez"}, {"id": "pto-cba-04", "nombre": "Chargebox — Move It (Marcos Juárez)", "lat": -32.699, "lng": -62.101, "kw": 22.0, "conector": "Type 2", "horario": "08:00 - 22:00", "notas": "Córdoba • Marcos Juárez"}, {"id": "pto-cba-05", "nombre": "YPF — Au Córdoba - Rosario Km 415 (Gral. Roca)", "lat": -32.655, "lng": -61.885, "kw": 50.0, "conector": "CCS2 / Type 2 / CHAdeMO", "horario": "24 hs", "notas": "Córdoba • Corredor Autopista este"}, {"id": "pto-cba-06", "nombre": "YPF — Au Córdoba - Villa María Km 665 (Pilar)", "lat": -31.685, "lng": -63.882, "kw": 50.0, "conector": "CCS2 / Type 2 / CHAdeMO", "horario": "24 hs", "notas": "Córdoba • Corredor Autopista central"}, {"id": "pto-cba-07", "nombre": "EPEC Punto E — Plaza Centenario Santa Fe 1127 (Villa María)", "lat": -32.4075, "lng": -63.2406, "kw": 50.0, "conector": "CCS2 / Type 2 / CHAdeMO", "horario": "24 hs", "notas": "Córdoba • Villa María"}, {"id": "pto-cba-08", "nombre": "Scame — Bv. Colón 18 (Villa María)", "lat": -32.411, "lng": -63.245, "kw": 11.0, "conector": "Type 2", "horario": "08:00 - 21:00", "notas": "Córdoba • Villa María"}, {"id": "pto-cba-09", "nombre": "EPEC Punto E — Edificio Central La Tablada 354 (Córdoba Capital)", "lat": -31.4165, "lng": -64.193, "kw": 50.0, "conector": "CCS2 / Type 2 / CHAdeMO", "horario": "24 hs", "notas": "Córdoba • Córdoba capital"}, {"id": "pto-cba-10", "nombre": "EPEC Punto E — Paseo del Buen Pastor Buenos Aires 641 (Córdoba Capital)", "lat": -31.4258, "lng": -64.1875, "kw": 22.0, "conector": "Type 2", "horario": "08:00 - 22:00", "notas": "Córdoba • Córdoba capital / Nueva Córdoba"}, {"id": "pto-cba-11", "nombre": "EPEC Punto E — Parque del Chateau Ramón Cárcano (Córdoba Capital)", "lat": -31.399, "lng": -64.253, "kw": 25.0, "conector": "Type 2", "horario": "08:00 - 21:00", "notas": "Córdoba • Córdoba capital oeste"}, {"id": "pto-cba-12", "nombre": "Chargebox — Patio Olmos (Córdoba Capital)", "lat": -31.4195, "lng": -64.1882, "kw": 22.0, "conector": "Type 2", "horario": "09:00 - 22:00", "notas": "Córdoba • Córdoba capital centro"}, {"id": "pto-cba-13", "nombre": "Audi Charging Station — Av. Colón (Córdoba Capital)", "lat": -31.4095, "lng": -64.202, "kw": 50.0, "conector": "CCS2 / Type 2", "horario": "08:30 - 19:30", "notas": "Córdoba • Córdoba capital"}, {"id": "pto-cba-14", "nombre": "DS Automobiles — Av. Colón 4546 (Córdoba Capital)", "lat": -31.3998, "lng": -64.2365, "kw": 22.0, "conector": "Type 2", "horario": "09:00 - 19:00", "notas": "Córdoba • Córdoba capital"}, {"id": "pto-cba-15", "nombre": "Puma Energy — Duarte Quirós (Córdoba Capital)", "lat": -31.4085, "lng": -64.215, "kw": 50.0, "conector": "CCS2 / Type 2", "horario": "24 hs", "notas": "Córdoba • Córdoba capital"}, {"id": "pto-cba-16", "nombre": "Chargebox — Villa Carlos Paz", "lat": -31.4241, "lng": -64.4978, "kw": 22.0, "conector": "Type 2", "horario": "08:00 - 23:00", "notas": "Córdoba • Valle de Punilla / Villa Carlos Paz"}, {"id": "pto-cba-17", "nombre": "Shell Recharge — RP E53 Km 19 (Río Ceballos)", "lat": -31.168, "lng": -64.316, "kw": 50.0, "conector": "CCS2 / Type 2 / CHAdeMO", "horario": "24 hs", "notas": "Córdoba • Sierras Chicas / Río Ceballos"}, {"id": "pto-cba-18", "nombre": "Shell Recharge — Autovía 36 Km 679 (Berrotarán)", "lat": -32.446, "lng": -64.388, "kw": 80.0, "conector": "CCS2 / Type 2 / CHAdeMO", "horario": "24 hs", "notas": "Córdoba • Corredor RN36"}, {"id": "pto-cba-19", "nombre": "Puma Energy — Cooperativa Elena (Elena)", "lat": -32.578, "lng": -64.395, "kw": 50.0, "conector": "CCS2 / Type 2", "horario": "24 hs", "notas": "Córdoba • Elena; corredor RN36"}, {"id": "pto-cba-20", "nombre": "EPEC Punto E — Hipólito Yrigoyen (Río Cuarto)", "lat": -33.1232, "lng": -64.3493, "kw": 22.1, "conector": "Type 2", "horario": "08:00 - 22:00", "notas": "Córdoba • Río Cuarto"}, {"id": "pto-cba-21", "nombre": "EPEC Punto E — Mateo Beres 361 (Alta Gracia)", "lat": -31.6529, "lng": -64.4283, "kw": 22.0, "conector": "Type 2", "horario": "08:00 - 21:00", "notas": "Córdoba • Alta Gracia"}, {"id": "pto-cba-22", "nombre": "Chargebox — Punto E Av. del Libertador Norte 211 (San Francisco)", "lat": -31.428, "lng": -62.0825, "kw": 45.0, "conector": "CCS2 / Type 2 / CHAdeMO", "horario": "08:00 - 21:00", "notas": "Córdoba • San Francisco; límite con Santa Fe por RN19"}, {"id": "pto-ba-01", "nombre": "Shell Recharge — Parador San Pedro RN9 Km 154 (San Pedro)", "lat": -33.712, "lng": -59.685, "kw": 150.0, "conector": "CCS2 / Type 2 / CHAdeMO", "horario": "24 hs", "notas": "Buenos Aires • RN9 Km 154; parada troncal Rosario - Buenos Aires"}, {"id": "pto-ba-02", "nombre": "Puma Energy — Ramallo RN9 Km 221 (Ramallo)", "lat": -33.488, "lng": -60.008, "kw": 50.0, "conector": "CCS2 / Type 2", "horario": "24 hs", "notas": "Buenos Aires • Corredor RN9 norte bonaerense"}, {"id": "pto-ba-03", "nombre": "YPF — Colectora Sur Las Colinas de Otamendi (Zárate - Campana)", "lat": -34.234, "lng": -58.898, "kw": 60.0, "conector": "CCS2 / Type 2 / CHAdeMO", "horario": "24 hs", "notas": "Buenos Aires • Acceso norte / Campana - Zárate"}, {"id": "pto-ba-04", "nombre": "Shell Recharge — Mandola RN9 Km 54 (Belén de Escobar)", "lat": -34.348, "lng": -58.788, "kw": 50.0, "conector": "CCS2 / Type 2 / CHAdeMO", "horario": "24 hs", "notas": "Buenos Aires • Corredor RN9 / Escobar"}, {"id": "pto-ba-05", "nombre": "Shell Recharge — Panamericana Ramal Pilar Km 54,5 (Pilar)", "lat": -34.452, "lng": -58.918, "kw": 22.0, "conector": "Type 2", "horario": "24 hs", "notas": "Buenos Aires • Ramal Pilar"}, {"id": "pto-ba-06", "nombre": "Shell Recharge — Paseo Pilar Del Viso Km 44 (Del Viso)", "lat": -34.4565, "lng": -58.821, "kw": 50.0, "conector": "CCS2 / Type 2", "horario": "09:00 - 22:00", "notas": "Buenos Aires • Del Viso / Pilar"}, {"id": "pto-ba-07", "nombre": "Chargebox — Tortugas Open Mall (Malvinas Argentinas)", "lat": -34.4535, "lng": -58.742, "kw": 50.0, "conector": "CCS2 / Type 2", "horario": "10:00 - 22:00", "notas": "Buenos Aires • Acceso Norte / Ramal Pilar"}, {"id": "pto-ba-08", "nombre": "Chargebox — Centro Comercial Nordelta (Tigre)", "lat": -34.3985, "lng": -58.652, "kw": 50.0, "conector": "CCS2 / Type 2", "horario": "10:00 - 22:00", "notas": "Buenos Aires • Tigre / Nordelta"}, {"id": "pto-ba-09", "nombre": "Chargebox — San Isidro Av. Centenario 72 (San Isidro)", "lat": -34.4715, "lng": -58.526, "kw": 50.0, "conector": "CCS2 / Type 2", "horario": "08:00 - 22:00", "notas": "Buenos Aires • Zona Norte AMBA"}, {"id": "pto-ba-10", "nombre": "Chargebox — Rotonda Gutiérrez (Berazategui)", "lat": -34.839, "lng": -58.208, "kw": 50.0, "conector": "CCS2 / Type 2", "horario": "24 hs", "notas": "Buenos Aires • Enlace RN2 / AU BsAs-La Plata"}, {"id": "pto-ba-11", "nombre": "YPF — Calle 7 y Av. 32 (La Plata)", "lat": -34.8965, "lng": -57.968, "kw": 60.0, "conector": "CCS2 / Type 2 / CHAdeMO", "horario": "24 hs", "notas": "Buenos Aires • La Plata"}, {"id": "pto-ba-12", "nombre": "Shell Recharge — RP2 Km 115,5 (Chascomús)", "lat": -35.575, "lng": -58.012, "kw": 80.0, "conector": "CCS2 / Type 2 / CHAdeMO", "horario": "24 hs", "notas": "Buenos Aires • Autovía 2; parada clave hacia la Costa"}, {"id": "pto-ba-13", "nombre": "Tupi — AU2 Km 115 (Chascomús)", "lat": -35.573, "lng": -58.015, "kw": 150.0, "conector": "CCS2 / Type 2 / CHAdeMO", "horario": "24 hs", "notas": "Buenos Aires • Autovía 2 / Chascomús"}, {"id": "pto-ba-14", "nombre": "YPF — RP2 Km 202,3 (Dolores)", "lat": -36.313, "lng": -57.679, "kw": 50.0, "conector": "CCS2 / Type 2", "horario": "24 hs", "notas": "Buenos Aires • Dolores / Autovía 2"}, {"id": "pto-ba-15", "nombre": "Shell Recharge — Ruta 2 Km 298 (Las Armas)", "lat": -36.854, "lng": -58.482, "kw": 50.0, "conector": "CCS2 / Type 2", "horario": "24 hs", "notas": "Buenos Aires • Las Armas / corredor sur bonaerense"}, {"id": "pto-ba-16", "nombre": "Chargebox — Pinamar Centro", "lat": -37.1085, "lng": -56.8645, "kw": 50.0, "conector": "CCS2 / Type 2", "horario": "09:00 - 23:00", "notas": "Buenos Aires • Costa Atlántica / Pinamar"}, {"id": "pto-ba-17", "nombre": "Chargebox — Mar del Plata Av. Constitución y R11", "lat": -37.965, "lng": -57.542, "kw": 50.0, "conector": "CCS2 / Type 2", "horario": "08:00 - 23:00", "notas": "Buenos Aires • Mar del Plata"}, {"id": "pto-ba-18", "nombre": "Chargebox — Tandil", "lat": -37.3217, "lng": -59.1332, "kw": 22.0, "conector": "Type 2", "horario": "08:00 - 22:00", "notas": "Buenos Aires • Tandil"}, {"id": "pto-ba-19", "nombre": "Audi Charging Station — Hipólito Yrigoyen (Bahía Blanca)", "lat": -38.7183, "lng": -62.2663, "kw": 22.0, "conector": "Type 2", "horario": "08:30 - 20:00", "notas": "Buenos Aires • Bahía Blanca"}, {"id": "pto-ba-20", "nombre": "Chargebox — Junín Ruta 7", "lat": -34.5935, "lng": -60.9585, "kw": 50.0, "conector": "CCS2 / Type 2", "horario": "24 hs", "notas": "Buenos Aires • Junín / corredor RN7"}, {"id": "pto-ba-21", "nombre": "Chargebox — Cañuelas RN3 y Aut. Cañuelas", "lat": -35.0525, "lng": -58.7605, "kw": 50.0, "conector": "CCS2 / Type 2", "horario": "24 hs", "notas": "Buenos Aires • Cañuelas / RN3"}, {"id": "pto-ba-22", "nombre": "Chargebox — Palermo / Paseo Alcorta (CABA)", "lat": -34.5768, "lng": -58.431, "kw": 50.0, "conector": "CCS2 / Type 2", "horario": "09:00 - 22:00", "notas": "CABA • Palermo"}, {"id": "pto-ba-23", "nombre": "Shell Recharge — Recoleta Mall Vicente López 2050 (CABA)", "lat": -34.5882, "lng": -58.3932, "kw": 22.0, "conector": "Type 2", "horario": "10:00 - 22:00", "notas": "CABA • Recoleta"}, {"id": "pto-ba-24", "nombre": "Shell Recharge — Hiper ChangoMás Constituyentes 6020 (CABA)", "lat": -34.572, "lng": -58.498, "kw": 22.0, "conector": "Type 2", "horario": "08:00 - 22:00", "notas": "CABA • Villa Urquiza / Constituyentes"}, {"id": "pto-ba-25", "nombre": "Etia — Parque Innovación (CABA)", "lat": -34.5445, "lng": -58.4645, "kw": 11.0, "conector": "Type 2", "horario": "08:00 - 20:00", "notas": "CABA • Núñez"}, {"id": "pto-ba-26", "nombre": "YPF ACA — Autódromo (CABA)", "lat": -34.6925, "lng": -58.459, "kw": 50.0, "conector": "CCS2 / Type 2 / CHAdeMO", "horario": "24 hs", "notas": "CABA • Villa Riachuelo / sur CABA"}, {"id": "pto-arg-01", "nombre": "Chargebox — Paraná Leandro N. Alem 950 (Entre Ríos)", "lat": -31.738, "lng": -60.525, "kw": 50.0, "conector": "CCS2 / Type 2", "horario": "08:00 - 22:00", "notas": "Entre Ríos • Paraná"}, {"id": "pto-arg-02", "nombre": "Shell Recharge — RN14 y RP22 256 (Concordia, Entre Ríos)", "lat": -31.3929, "lng": -58.0209, "kw": 50.0, "conector": "CCS2 / Type 2 / CHAdeMO", "horario": "24 hs", "notas": "Entre Ríos • Concordia / corredor RN14"}, {"id": "pto-arg-03", "nombre": "Chargebox — Gualeguaychú (Entre Ríos)", "lat": -33.0094, "lng": -58.5172, "kw": 22.0, "conector": "Type 2", "horario": "08:00 - 22:00", "notas": "Entre Ríos • Gualeguaychú"}, {"id": "pto-arg-04", "nombre": "Etia — Guaymallén / Acceso Este (Mendoza)", "lat": -32.89, "lng": -68.795, "kw": 22.0, "conector": "Type 2", "horario": "08:00 - 22:00", "notas": "Mendoza • Gran Mendoza"}, {"id": "pto-arg-05", "nombre": "Chargebox — Godoy Cruz (Mendoza)", "lat": -32.925, "lng": -68.844, "kw": 50.0, "conector": "CCS2 / Type 2", "horario": "08:00 - 22:00", "notas": "Mendoza • Gran Mendoza"}, {"id": "pto-arg-06", "nombre": "Chargebox — AMSAT (San Rafael, Mendoza)", "lat": -34.6177, "lng": -68.3301, "kw": 50.0, "conector": "CCS2 / Type 2", "horario": "08:30 - 20:00", "notas": "Mendoza • San Rafael"}, {"id": "pto-arg-07", "nombre": "Shell Recharge — RN7 Km 779 (San Luis)", "lat": -33.3017, "lng": -66.3378, "kw": 50.0, "conector": "CCS2 / Type 2 / CHAdeMO", "horario": "24 hs", "notas": "San Luis • Corredor RN7"}, {"id": "pto-arg-08", "nombre": "Chargebox — Neuquén Capital (Neuquén)", "lat": -38.9516, "lng": -68.0591, "kw": 50.0, "conector": "CCS2 / Type 2", "horario": "08:00 - 22:00", "notas": "Neuquén • Patagonia norte"}, {"id": "pto-arg-09", "nombre": "Chargebox — San Martín de los Andes (Neuquén)", "lat": -40.1579, "lng": -71.3534, "kw": 22.0, "conector": "Type 2", "horario": "08:00 - 22:00", "notas": "Neuquén • Corredor de los Siete Lagos"}, {"id": "pto-arg-10", "nombre": "Punto de Carga — San Carlos de Bariloche (Río Negro)", "lat": -41.1335, "lng": -71.3103, "kw": 22.0, "conector": "Type 2", "horario": "08:00 - 22:00", "notas": "Río Negro • Bariloche"}, {"id": "pto-arg-11", "nombre": "Punto de Carga — Comodoro Rivadavia (Chubut)", "lat": -45.8641, "lng": -67.4966, "kw": 22.0, "conector": "Type 2", "horario": "08:00 - 22:00", "notas": "Chubut • Patagonia sur"}, {"id": "pto-arg-12", "nombre": "Chargebox — Av. Belgrano Sur 2647 (Santiago del Estero)", "lat": -27.804, "lng": -64.262, "kw": 50.0, "conector": "CCS2 / Type 2", "horario": "08:00 - 22:00", "notas": "Santiago del Estero • Corredor RN9 / NOA"}, {"id": "pto-arg-13", "nombre": "Punto de Carga — San Miguel de Tucumán (Tucumán)", "lat": -26.8083, "lng": -65.2176, "kw": 22.0, "conector": "Type 2", "horario": "08:00 - 22:00", "notas": "Tucumán • NOA"}, {"id": "pto-arg-14", "nombre": "Punto de Carga — Salta Capital (Salta)", "lat": -24.7821, "lng": -65.4232, "kw": 22.0, "conector": "Type 2", "horario": "08:00 - 22:00", "notas": "Salta • NOA norte"}, {"id": "pto-arg-15", "nombre": "Punto de Carga — Jujuy Capital (Jujuy)", "lat": -24.1858, "lng": -65.2995, "kw": 22.0, "conector": "Type 2", "horario": "08:00 - 22:00", "notas": "Jujuy • NOA norte"}, {"id": "pto-arg-16", "nombre": "Punto de Carga — Corrientes Capital (Corrientes)", "lat": -27.4692, "lng": -58.8306, "kw": 22.0, "conector": "Type 2", "horario": "08:00 - 22:00", "notas": "Corrientes • NEA"}, {"id": "pto-arg-17", "nombre": "Punto de Carga — Posadas (Misiones)", "lat": -27.3671, "lng": -55.8961, "kw": 22.0, "conector": "Type 2", "horario": "08:00 - 22:00", "notas": "Misiones • NEA"}, {"id": "pto-arg-18", "nombre": "Etia — Puerto Iguazú (Misiones)", "lat": -25.5951, "lng": -54.5736, "kw": 22.0, "conector": "Type 2", "horario": "08:00 - 22:00", "notas": "Misiones • Puerto Iguazú"}];

let ecoPointsData = FALLBACK_PUNTOS_CARGA.slice();
let ecoVisibleCount = 3;
let ecoCoords = { lat: -32.9160, lng: -60.8150, source: 'Referencia inicial (Funes)' };

function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(a)));
}

function parsePuntosGviz(text) {
  const s = text.indexOf('{');
  const e = text.lastIndexOf('}');
  if (s === -1 || e === -1) return [];
  const data = JSON.parse(text.substring(s, e + 1));
  const rawCols = ((data.table ? data.table.cols : null) || []).map((c, idx) =>
    String(c.label || c.id || `col_${idx}`).trim().toLowerCase()
  );
  const rows = (data.table ? data.table.rows : null) || [];
  const out = [];
  rows.forEach((r, idx) => {
    const cells = r.c || [];
    const obj = {};
    cells.forEach((cell, cIdx) => {
      const key = rawCols[cIdx] || `col_${cIdx}`;
      obj[key] = cell ? (cell.v !== null && cell.v !== undefined ? cell.v : cell.f) : '';
    });
    const nombre = String(obj.nombre || obj.name || obj.punto || obj.estacion || '').trim();
    const lat = parseNum(obj.lat || obj.latitud);
    const lng = parseNum(obj.lng || obj.lon || obj.longitud);
    if (!nombre || !Number.isFinite(lat) || !Number.isFinite(lng) || (lat === 0 && lng === 0)) return;
    out.push({
      id: String(obj.id || `pto-${idx + 1}`),
      nombre,
      lat,
      lng,
      kw: parseNum(obj.kw || obj.potencia) || 0,
      conector: String(obj.conector || obj.conectores || '').trim(),
      horario: String(obj.horario || '').trim(),
      notas: String(obj.notas || obj.ubicacion || obj.provincia || '').trim()
    });
  });
  return out;
}

async function loadPuntosCargaFromSheet() {
  try {
    const cached = JSON.parse(localStorage.getItem(PUNTOS_CACHE_KEY) || 'null');
    if (cached && Array.isArray(cached.items) && cached.items.length > 0) {
      ecoPointsData = cached.items;
    }
  } catch (_) {}

  try {
    const text = await fetchSheetTextSmart(`${PUNTOS_GVIZ_URL}&_cb=${Date.now()}`, 6000);
    const parsed = parsePuntosGviz(text);
    if (parsed.length > 0) {
      ecoPointsData = parsed;
      try { localStorage.setItem(PUNTOS_CACHE_KEY, JSON.stringify({ items: parsed, ts: Date.now() })); } catch (_) {}
    }
  } catch (_) {}
  updateEcoPanel();
}

function syncEcoVehicleReadonlyInput() {
  const ecoInp = document.getElementById('ecoVehicleDisplayInput');
  if (!ecoInp) return;
  const v = getSelectedVehicle();
  if (v) {
    ecoInp.value = `${v.name} (${v.type}) • ${fmtNum(v.cap, 1)} kWh`;
  }
}

function syncEcoVehicleSelect() {
  const ecoSel = document.getElementById('ecoVehicleSelect');
  const curIdx = elVehicleSelect ? Number(elVehicleSelect.value) : 0;
  if (ecoSel) {
    ecoSel.innerHTML = '';
    vehicles.forEach((v, idx) => {
      const opt = document.createElement('option');
      opt.value = String(idx);
      opt.textContent = `${v.name} (${v.type}) • ${fmtNum(v.cap, 1)} kWh`;
      if (idx === curIdx) opt.selected = true;
      ecoSel.appendChild(opt);
    });
  }
  syncEcoVehicleReadonlyInput();
}

function getEcoBatteryPct() {
  const numEl = document.getElementById('ecoBatteryPctNum');
  const rngEl = document.getElementById('ecoBatteryPctRange');
  const raw = numEl ? Number(numEl.value) : (rngEl ? Number(rngEl.value) : 80);
  const pct = Math.min(100, Math.max(1, Number.isFinite(raw) ? raw : 80));
  if (numEl && String(numEl.value) !== String(pct)) numEl.value = String(pct);
  if (rngEl && String(rngEl.value) !== String(pct)) rngEl.value = String(pct);
  return pct;
}

function escapeHtml(value) {
  return String(value !== undefined && value !== null ? value : '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeSafeUrl(rawUrl, allowRelative = true) {
  const s = String(rawUrl || '').trim();
  if (!s) return '';
  const lower = s.toLowerCase();
  if (lower.startsWith('javascript:') || lower.startsWith('data:') || lower.startsWith('vbscript:')) {
    return '';
  }
  if (s.startsWith('https://')) return s;
  if (s.startsWith('http://')) {
    return 'https://' + s.slice(7);
  }
  if (allowRelative && (s.startsWith('./') || s.startsWith('/') || (!s.includes(':') && !s.startsWith('//')))) {
    return s;
  }
  return '';
}


function updateEcoPanel() {
  const v = getSelectedVehicle();
  syncEcoVehicleSelect();
  const battPct = getEcoBatteryPct();
  const customInp = document.getElementById('ecoCustomKmInput');
  const customVal = customInp ? Number(customInp.value) : 0;

  const fullAutonomy = v.autonomy || 280;
  const availableKm = fullAutonomy * (battPct / 100);
  const baseKm = customVal > 0 ? Math.round(customVal) : Math.max(1, Math.round(availableKm));
  const ecoReachKm = availableKm * 1.15;
  const safeReachKm = Math.max(0, ecoReachKm - 15);
  const aerialRadiusKm = Math.max(0, safeReachKm / 1.2);

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  setText('ecoBaseKm', `${baseKm} km`);
  setText(
    'ecoVehicleCaption',
    customVal > 0
      ? `${v.name} • Tramo manual (${battPct}% bat.)`
      : `${v.name} • ${battPct}% bat. (${fmtNum(availableKm, 0)} km)`
  );
  setText('ecoRangeKm', `${fmtNum(ecoReachKm, 1)} km`);
  setText('ecoSafeKm', `${fmtNum(safeReachKm, 1)} km`);
  setText('ecoRadiusKm', `${fmtNum(aerialRadiusKm, 1)} km`);

  const latInp = document.getElementById('ecoLatInput');
  const lngInp = document.getElementById('ecoLngInput');
  const latVal = latInp && Number.isFinite(Number(latInp.value)) ? Number(latInp.value) : ecoCoords.lat;
  const lngVal = lngInp && Number.isFinite(Number(lngInp.value)) ? Number(lngInp.value) : ecoCoords.lng;
  ecoCoords.lat = latVal;
  ecoCoords.lng = lngVal;

  const listEl = document.getElementById('ecoPointsList');
  const moreWrap = document.getElementById('ecoMoreWrap');
  const statusEl = document.getElementById('ecoStatusText');
  if (!listEl) return;

  const consPer100 = parseNum(v.kwhPer100) || ((v.cap || 30) / Math.max(1, fullAutonomy)) * 100;
  const targetKm = customVal > 0 ? customVal : null;

  const evaluated = ecoPointsData
    .map((pt) => {
      const straightKm = haversineKm(ecoCoords.lat, ecoCoords.lng, pt.lat, pt.lng);
      const roadKm = straightKm * 1.2;
      const evalKm = targetKm !== null ? targetKm : roadKm;
      const marginAfterEco = ecoReachKm - evalKm;
      const energyEst = (evalKm / 100) * consPer100;

      let statusLabel = 'Llega bien';
      let statusClass = 'is-good';
      if (evalKm > ecoReachKm) {
        statusLabel = `No llega (${fmtNum(marginAfterEco, 1)} km)`;
        statusClass = 'is-no';
      } else if (evalKm > safeReachKm) {
        statusLabel = `Llega justo (${fmtNum(marginAfterEco, 1)} km)`;
        statusClass = 'is-tight';
      } else {
        statusLabel = `Llega bien (+${fmtNum(marginAfterEco, 1)} km)`;
        statusClass = 'is-good';
      }

      return { ...pt, straightKm, roadKm, evalKm, energyEst, statusLabel, statusClass };
    })
    .sort((a, b) => a.straightKm - b.straightKm);

  const sliceList = evaluated.slice(0, ecoVisibleCount);
  listEl.innerHTML = '';
  sliceList.forEach((pt) => {
    const card = document.createElement('article');
    card.className = 'eco-point-card';
    card.innerHTML = `
      <div class="eco-point-top">
        <h3 class="eco-point-title">${escapeHtml(pt.nombre)}</h3>
        <span class="eco-fit-pill ${pt.statusClass}">${escapeHtml(pt.statusLabel)}</span>
      </div>
      <div class="eco-point-meta">
        <strong>${escapeHtml(v.name)} (${battPct}%)</strong> • Consumo Eco est.: <strong>${fmtNum(consPer100 * 0.87, 1)} kWh/100 km</strong> • Energía est.: <strong>${fmtNum(pt.energyEst, 1)} kWh</strong>
      </div>
      <div class="eco-point-meta">
        Distancia vial est.: <strong>${fmtNum(pt.roadKm, 1)} km</strong> (línea recta: ${fmtNum(pt.straightKm, 1)} km)
      </div>
      <div class="eco-point-meta">
        ${pt.kw ? `Potencia: <strong>${fmtNum(pt.kw, 1)} kW</strong>` : ''}${pt.kw && pt.conector ? ' • ' : ''}${pt.conector ? escapeHtml(pt.conector) : ''}
      </div>
      <div class="eco-point-meta">
        ${pt.horario ? `Horario: ${escapeHtml(pt.horario)} • ` : ''}Fuente: PuntosCarga
      </div>
      ${pt.notas ? `<div class="eco-point-meta">${escapeHtml(pt.notas)}</div>` : ''}
    `;
    listEl.appendChild(card);
  });

  if (moreWrap) {
    moreWrap.hidden = ecoVisibleCount >= evaluated.length;
  }

  if (statusEl) {
    statusEl.textContent = `Mostrando ${sliceList.length} de ${evaluated.length} puntos más cercanos • ${ecoCoords.source} (${ecoCoords.lat.toFixed(4)}, ${ecoCoords.lng.toFixed(4)})`;
  }
}

function extractDriveFileId(rawUrl) {
  const s = String(rawUrl || '').trim();
  if (!s) return '';
  const mFile = s.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (mFile && mFile[1]) return mFile[1];
  const mId = s.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (mId && mId[1]) return mId[1];
  const mLh3 = s.match(/lh3\.googleusercontent\.com\/d\/([a-zA-Z0-9_-]+)/);
  if (mLh3 && mLh3[1]) return mLh3[1];
  const mThumb = s.match(/drive\.google\.com\/thumbnail\?id=([a-zA-Z0-9_-]+)/);
  if (mThumb && mThumb[1]) return mThumb[1];
  return '';
}

function resolveDriveImageUrl(rawUrl) {
  const s = String(rawUrl || '').trim();
  if (!s) return '';
  const id = extractDriveFileId(s);
  if (id) {
    return `https://drive.google.com/thumbnail?id=${id}&sz=w1200`;
  }
  return s;
}


function syncVehiclePetrolConsDefault() {
  const v = getSelectedVehicle();
  const cons = parseNum((v.refL100Km !== undefined && v.refL100Km !== null ? v.refL100Km : (v.refl100km !== undefined && v.refl100km !== null ? v.refl100km : v.col_13))) || 8.5;
  if (elPetrolConsInput) {
    elPetrolConsInput.value = String(cons);
  }
}

async function loadPricesFromGoogleSheet() {
  let luz = 480;
  let nafta = 2450;
  try {
    const cached = JSON.parse(localStorage.getItem(PRICES_CACHE_KEY) || 'null');
    if (cached && Number(cached.luz) > 0 && Number(cached.nafta) > 0) {
      luz = Number(cached.luz);
      nafta = Number(cached.nafta);
    }
  } catch (_) {}

  try {
    const text = await fetchSheetTextSmart(`${PRICES_GVIZ_URL}&_cb=${Date.now()}`, 6000);
    const s = text.indexOf('{');
    const e = text.lastIndexOf('}');
    if (s !== -1 && e !== -1) {
      const data = JSON.parse(text.substring(s, e + 1));
      const cols = ((data.table ? data.table.cols : null) || []).map(c => String(c.label || c.id || '').trim().toUpperCase());
      const rows = (data.table ? data.table.rows : null) || [];
      rows.forEach(r => {
        const vals = (r.c || []).map(cell => cell ? (cell.v !== null && cell.v !== undefined ? cell.v : cell.f) : '');
        vals.forEach((val, idx) => {
          const colName = cols[idx] || '';
          const prevLabel = idx > 0 ? String(vals[idx - 1] || '').trim().toUpperCase() : '';
          if (colName === 'LUZ' || prevLabel === 'LUZ') {
            const n = parseNum(val);
            if (n > 0) luz = n;
          }
          if (colName === 'NAFTA' || prevLabel === 'NAFTA') {
            const n = parseNum(val);
            if (n > 0) nafta = n;
          }
        });
      });
    }
  } catch (_) {}

  if (elTariffInput) elTariffInput.value = String(luz);
  if (elPetrolPriceInput) elPetrolPriceInput.value = String(nafta);
  try { localStorage.setItem(PRICES_CACHE_KEY, JSON.stringify({ luz, nafta, ts: Date.now() })); } catch (_) {}
  calculate();
}

function calculate() {
  const v = getSelectedVehicle();
  if (typeof syncCalcVehicleReadonlyInput === 'function') syncCalcVehicleReadonlyInput();
  const sStart = Math.max(0, Math.min(99, Number((elSocStartNum ? elSocStartNum.value : 20)) || 0));
  const sEnd = Math.max(sStart + 1, Math.min(100, Number((elSocEndNum ? elSocEndNum.value : 80)) || 80));
  const tariff = Math.max(1, Number((elTariffInput ? elTariffInput.value : 480)) || 480);
  const petrolPrice = Math.max(1, Number((elPetrolPriceInput ? elPetrolPriceInput.value : 2450)) || 2450);
  const vDefaultCons = parseNum((v.refL100Km !== undefined && v.refL100Km !== null ? v.refL100Km : (v.refl100km !== undefined && v.refl100km !== null ? v.refl100km : v.col_13))) || 8.5;
  const petrolCons = Math.max(0.5, Number((elPetrolConsInput ? elPetrolConsInput.value : vDefaultCons)) || vDefaultCons);

  const deltaPct = Math.max(0, sEnd - sStart) / 100;
  const netKwh = (v.cap || 30) * deltaPct;
  const efficiency = 0.90;
  const gridKwh = netKwh / efficiency;

  const plugKw = (220 * selectedAmps) / 1000;
  const effKw = Math.max(0.5, Math.min(plugKw, v.maxAcKw || 7.4, v.maxBattKw || 7.0));
  const totalMinutes = Math.round((gridKwh / effKw) * 60);
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;

  const kmAdded = Math.round((v.autonomy || 280) * deltaPct);
  const totalCost = gridKwh * tariff;
  const costPerKm = kmAdded > 0 ? totalCost / kmAdded : 0;

  const kwhPer100 = v.autonomy > 0 ? ((v.cap / efficiency) / v.autonomy) * 100 : 12;
  const evCost100 = kwhPer100 * tariff;
  const gasCost100 = petrolCons * petrolPrice;
  const diff100 = Math.max(0, gasCost100 - evCost100);
  const pctSaved = gasCost100 > 0 ? Math.round((diff100 / gasCost100) * 100) : 0;
  const annualSaved = Math.round(diff100 * 150);

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  setText('resGridEnergy', `${fmtNum(gridKwh, 1)} kWh`);
  setText('resNetEnergy', `${fmtNum(netKwh, 1)} kWh netos a batería (90 %)`);
  setText('resTotalCost', fmtMoney(totalCost));
  setText('resCostPerKm', `~${fmtMoney(costPerKm)} por km cargado`);
  setText('resTime', `${hours} h ${mins} min`);
  setText('resEffPower', `Potencia efectiva: ${fmtNum(effKw, 1)} kW`);
  setText('resKmAdded', `+${kmAdded.toLocaleString('es-AR')} km`);
  setText('resFullRange', `Ref. 100 %: ${v.autonomy} km (${v.type})`);

  const badge = document.getElementById('specTypeBadge');
  if (badge) {
    badge.className = 'badge ' + (v.type === 'PHEV' ? 'badge-phev' : 'badge-bev');
    badge.textContent = v.type === 'PHEV' ? 'Híbrido Enchufable (PHEV)' : '100 % Eléctrico (BEV)';
  }
  setText('specVehicleName', v.name);
  const elSpecImg = document.getElementById('specVehicleImg');
  const elSpecPhotoWrap = document.getElementById('specVehiclePhotoWrap');
  const resolvedImg = resolveDriveImageUrl(v.imageUrl || v.imagen || v.foto || '');
  if (elSpecImg && elSpecPhotoWrap) {
    if (resolvedImg) {
      elSpecImg.alt = v.name;
      elSpecImg.onerror = () => {
        elSpecImg.style.display = 'none';
      };
      elSpecImg.onload = () => {
        elSpecImg.style.display = 'block';
      };
      elSpecImg.style.display = 'block';
      elSpecImg.src = resolvedImg;
      elSpecPhotoWrap.style.display = 'flex';
    } else {
      elSpecImg.removeAttribute('src');
      elSpecPhotoWrap.style.display = 'none';
    }
  }
  setText('specCap', `${fmtNum(v.cap, 2)} kWh`);
  setText('specAutonomy', `${v.autonomy} km`);
  setText('specLimits', `${fmtNum(v.maxAcKw, 1)} / ${fmtNum(v.maxBattKw, 1)} kW`);
  setText('specCycles', `~${(v.chargeCycles || 3500).toLocaleString('es-AR')} ciclos`);
  setText('specNotes', v.notes || 'Carga domiciliaria en corriente alterna 220 V.');

  const evCostPerKm = evCost100 / 100;
  const gasCostPerKm = gasCost100 / 100;
  const diffPerKm = diff100 / 100;

  window.__eveaLastSaving = {
    vehicleName: v.name || 'Vehículo seleccionado',
    kwhPer100,
    evCost100,
    gasCost100,
    diff100,
    evCostPerKm,
    gasCostPerKm,
    diffPerKm,
    pctSaved,
    tariff,
    petrolPrice,
    petrolCons
  };

  setText('petrolSavingBadge', `${pctSaved} % de ahorro`);
  setText('evCost100Text', `${fmtMoney(evCost100)} / 100 km`);
  setText('gasCost100Text', `${fmtMoney(gasCost100)} / 100 km`);
  setText('petrolSavingNote', `Ahorrás ${fmtMoney(diff100)} cada 100 km (~${fmtMoney(annualSaved)} al año en 15.000 km).`);
  setText('petrolSaving100Val', fmtMoney(diff100));
  setText('petrolSavingAnnualVal', fmtMoney(annualSaved));
  setText('calcHeroSavingAmount', fmtMoney(diff100));

  const maxBar = Math.max(evCost100, gasCost100, 1);
  const evBar = document.getElementById('evCostBar');
  const gasBar = document.getElementById('gasCostBar');
  if (evBar) evBar.style.width = `${Math.max(6, Math.round((evCost100 / maxBar) * 100))}%`;
  if (gasBar) gasBar.style.width = `${Math.max(6, Math.round((gasCost100 / maxBar) * 100))}%`;

  renderQuickChips();
}

function parseNum(v) {
  if (typeof v === 'number') return Number.isFinite(v) ? v : 0;
  const clean = String(v !== undefined && v !== null ? v : '').replace(/[^0-9.,-]/g, '').replace(',', '.');
  const n = parseFloat(clean);
  return Number.isFinite(n) ? n : 0;
}

function parseSheetCsvRows(csvText) {
  const rows = [];
  let row = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < csvText.length; i++) {
    const ch = csvText[i];
    const next = csvText[i + 1];
    if (ch === '"' && inQuotes && next === '"') {
      cur += '"';
      i++;
    } else if (ch === '"') {
      inQuotes = !inQuotes;
    } else if (ch === ',' && !inQuotes) {
      row.push(cur);
      cur = '';
    } else if ((ch === '\n' || ch === '\r') && !inQuotes) {
      if (ch === '\r' && next === '\n') i++;
      row.push(cur);
      cur = '';
      if (row.some(cell => String(cell).trim() !== '')) rows.push(row);
      row = [];
    } else {
      cur += ch;
    }
  }
  if (cur.length > 0 || row.length > 0) {
    row.push(cur);
    if (row.some(cell => String(cell).trim() !== '')) rows.push(row);
  }
  return rows;
}

function mapSheetRowToVehicle(obj) {
  const name = String(obj.name || obj.vehiculo || obj.modelo || obj.col_1 || obj.col_0 || '').trim();
  if (!name || /^(name|vehiculo|vehículo|modelo)$/i.test(name)) return null;
  const plugVal = (obj.plugin !== undefined && obj.plugin !== null ? obj.plugin : (obj.enchufable !== undefined && obj.enchufable !== null ? obj.enchufable : (obj.col_6 !== undefined ? obj.col_6 : '')));
  const plugStr = String(plugVal).trim().toUpperCase();
  const isPlugIn = plugVal === '' || plugVal === undefined || plugVal === null || plugVal === true ||
    plugStr === 'TRUE' || plugStr === 'SI' || plugStr === 'SÍ' || plugStr === '1';
  if (!isPlugIn) return null;
  const rawType = String(obj.type || obj.tipo || obj.col_2 || 'BEV').trim().toUpperCase();
  const type = rawType.includes('PHEV') || rawType.includes('HIBRIDO') || rawType.includes('HÍBRIDO') ? 'PHEV' : 'BEV';
  const cap = parseNum(obj.cap || obj.bateria || obj.batería || obj.kwh || obj.col_3) || (type === 'PHEV' ? 18.3 : 30.0);
  const autonomy = parseNum(obj.autonomy || obj.autonomia || obj.autonomía || obj.col_7) || (type === 'PHEV' ? 80 : 300);
  const maxAcKw = parseNum(obj.maxackw || obj.ac || obj.carga_ac || obj.col_4) || 7.0;
  const maxBattKw = parseNum(obj.maxbattkw || obj.bat || obj.carga_dc || obj.col_5) || maxAcKw;
  const chargeCycles = parseNum(obj.chargecycles || obj.ciclos || obj.col_10) || (type === 'PHEV' ? 3000 : 3500);
  const kwhPer100Raw = parseNum(obj.kwhper100 || obj.kwh_100 || obj.consumo_kwh || obj.col_11);
  const kwhPer100 = kwhPer100Raw || Number(((cap / Math.max(1, autonomy)) * 100).toFixed(2));
  const refNafta = String(obj.refnafta || obj.ref_nafta || obj.referencia_nafta || obj.col_12 || (type === 'PHEV' ? 'SUV / sedán naftero similar' : 'Vehículo naftero similar')).trim();
  const notes = String(obj.notes || obj.observacion || obj.observación || obj.nota || obj.col_8 || '').trim();
  const imageUrl = String(obj.imageurl || obj.imagen || obj.foto || obj.url_imagen || obj.img || obj.col_9 || '').trim() || 'images/citycar.png';
  const refL100Km = parseNum(obj.refl100km || obj.ref_l100_km || obj.col_13) || (type === 'PHEV' ? 7.8 : 7.5);
  const seccion = String(obj.seccion || obj.sección || obj.col_14 || (type === 'PHEV' ? 'Híbridos Enchufables (PHEV)' : 'Vehículos Eléctricos (BEV)')).trim();
  const brand = String(obj.marca || obj.brand || obj.col_15 || '').trim() || inferBrandFromName(name);
  const cicloBase = String(obj.ciclobase || obj.ciclo_base || obj.ciclo || obj.col_16 || (type === 'PHEV' ? 'WLTP / NEDC' : 'NEDC / CLTC')).trim();
  const autonomyWltp = String(obj.autonomywltp || obj.autonomia_wltp || obj.wltp || obj.col_17 || 'NO POSEE DATOS oficiales').trim();
  const garantiaBateria = String(obj.garantiabateria || obj.garantia_bateria || obj.garantía_batería || obj.garantia || obj.col_18 || 'Consultar garantía oficial').trim();
  const sheetId = String(obj.id || obj.col_0 || name.toLowerCase().replace(/[^a-z0-9]+/g, '-')).trim();
  const plugInLabel = (plugStr === 'FALSE' || plugStr === 'NO' || plugStr === '0' || plugVal === false) ? 'No (FALSE)' : 'Sí (TRUE)';
  const degFactorRaw = parseNum(obj.deg_factor || obj.degfactor || obj.factor_degradacion || obj.degradacion_factor);
  const chemistry = String(obj.quimica || obj.química || obj.chemistry || obj.celda || '').trim();
  return {
    id: sheetId,
    brand,
    marca: brand,
    name,
    type,
    cap,
    autonomy,
    maxAcKw,
    maxBattKw,
    plugIn: isPlugIn,
    plugInLabel,
    chargeCycles,
    kwhPer100,
    refNafta,
    refL100Km,
    seccion,
    cicloBase,
    autonomyWltp,
    garantiaBateria,
    degFactor: degFactorRaw > 0 ? degFactorRaw : null,
    chemistry,
    notes,
    imageUrl
  };
}

async function loadVehiclesFromGoogleSheet(forceFresh) {
  const skipCache = Boolean(forceFresh);
  try {
    const cached = skipCache ? null : JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
    if (!skipCache && Array.isArray((cached ? cached.items : null)) && cached.items.length > 0) {
      vehicles = cached.items;
      populateVehicleSelect();
      renderCatalogCards();
      calculate();
    } else {
      renderCatalogCards();
    }
  } catch (_) {
    renderCatalogCards();
  }

  let parsed = [];

  const parsedCandidates = [];

  try {
    const jsonUrls = [
      `${GVIZ_URL}&_cb=${Date.now()}&_r=${Math.random().toString(36).slice(2)}`,
      `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&gid=${SHEET_GID}&_cb=${Date.now()}&_r=${Math.random().toString(36).slice(2)}`
    ];
    for (const url of jsonUrls) {
      try {
        const text = await fetchSheetTextSmart(url, 6000);
        if (!text) continue;
        const s = text.indexOf('{');
        const e = text.lastIndexOf('}');
        if (s !== -1 && e !== -1) {
          const data = JSON.parse(text.substring(s, e + 1));
          const cols = ((data.table ? data.table.cols : null) || []).map(c => (c.label || c.id || '').trim().toLowerCase());
          const rows = (data.table ? data.table.rows : null) || [];

          const items = rows.map(r => {
            const obj = {};
            (r.c || []).forEach((cell, i) => {
              const val = cell ? (cell.v !== null && cell.v !== undefined ? cell.v : cell.f) : '';
              obj[cols[i] || `col_${i}`] = val;
              obj[`col_${i}`] = val;
            });
            return mapSheetRowToVehicle(obj);
          }).filter(Boolean);
          if (items.length > 0) parsedCandidates.push(items);
        }
      } catch (_) {}
    }
  } catch (_) {}

  if (!isFileOrNullOrigin()) {
    try {
      const csvUrls = [
        `${SHEET_CSV_URL}&_cb=${Date.now()}&_r=${Math.random().toString(36).slice(2)}`,
        `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&gid=${SHEET_GID}&_cb=${Date.now()}&_r=${Math.random().toString(36).slice(2)}`
      ];
      for (const csvUrl of csvUrls) {
        try {
          const res = await fetch(csvUrl, { cache: 'no-store' });
          const csvText = await res.text();
          const matrix = parseSheetCsvRows(csvText);
          if (matrix.length > 1) {
            const headers = matrix[0].map(h => String(h || '').trim().toLowerCase());
            const items = matrix.slice(1).map(cells => {
              const obj = {};
              cells.forEach((val, i) => {
                obj[headers[i] || `col_${i}`] = val;
                obj[`col_${i}`] = val;
              });
              return mapSheetRowToVehicle(obj);
            }).filter(Boolean);
            if (items.length > 0) parsedCandidates.push(items);
          }
        } catch (_) {}
      }
    } catch (_) {}
  }

  if (parsedCandidates.length > 0) {
    parsedCandidates.sort((a, b) => b.length - a.length);
    const mergedMap = new Map();
    parsedCandidates[0].forEach(item => {
      const key = String(item.id || item.name || '').trim().toLowerCase();
      if (key && !mergedMap.has(key)) mergedMap.set(key, item);
    });
    for (let i = 1; i < parsedCandidates.length; i++) {
      parsedCandidates[i].forEach(item => {
        const key = String(item.id || item.name || '').trim().toLowerCase();
        if (key && !mergedMap.has(key)) mergedMap.set(key, item);
      });
    }
    parsed = Array.from(mergedMap.values());
  }

  if (parsed.length > 0) {
    parsed.sort(compareVehiclesCatalogOrder);
    vehicles = parsed;
    populateVehicleSelect();
    if (typeof renderQuickChips === 'function') renderQuickChips();
    renderCatalogCards();
    if (typeof syncEcoVehicleSelect === 'function') syncEcoVehicleSelect();
    if (typeof syncVehiclePetrolConsDefault === 'function') syncVehiclePetrolConsDefault();
    calculate();
    try { localStorage.setItem(CACHE_KEY, JSON.stringify({ items: parsed, ts: Date.now() })); } catch (_) {}
  }
}

function extractGlobalCountFromPayload(payload) {
  if (!payload || typeof payload !== 'object') return null;
  const keys = ['count', 'value', 'visits', 'total', 'visitas'];
  for (const k of keys) {
    if (typeof payload[k] === 'number' && Number.isFinite(payload[k])) return payload[k];
    if (typeof payload[k] === 'string' && /^\d+$/.test(payload[k].trim())) return Number(payload[k].trim());
  }
  if (payload.data && typeof payload.data === 'object') {
    return extractGlobalCountFromPayload(payload.data);
  }
  return null;
}

function fetchJsonWithTimeout(url, timeoutMs = 4500) {
  return new Promise((resolve) => {
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = setTimeout(() => {
      if (ctrl) ctrl.abort();
      resolve(null);
    }, timeoutMs);
    fetch(url, { signal: ctrl ? ctrl.signal : undefined, cache: 'no-store' })
      .then(r => r.ok ? r.json() : null)
      .then(d => { clearTimeout(timer); resolve(d); })
      .catch(() => { clearTimeout(timer); resolve(null); });
  });
}

function fetchJsonpWithTimeout(baseUrl, timeoutMs = 5000) {
  return new Promise((resolve) => {
    let settled = false;
    const cbName = `eveaCounterCb_${Date.now()}_${Math.floor(Math.random() * 100000)}`;
    const sep = baseUrl.includes('?') ? '&' : '?';
    const script = document.createElement('script');
    const cleanup = () => {
      clearTimeout(timer);
      if (script.parentNode) script.parentNode.removeChild(script);
      try { delete window[cbName]; } catch (_) { window[cbName] = undefined; }
    };
    const timer = setTimeout(() => {
      if (!settled) { settled = true; cleanup(); resolve(null); }
    }, timeoutMs);
    window[cbName] = (payload) => {
      if (!settled) { settled = true; clearTimeout(timer); cleanup(); resolve(payload); }
    };
    script.src = `${baseUrl}${sep}callback=${encodeURIComponent(cbName)}`;
    script.async = true;
    script.onerror = () => {
      if (!settled) { settled = true; clearTimeout(timer); cleanup(); resolve(null); }
    };
    document.head.appendChild(script);
  });
}

const COUNTER_DB_SHEET_ID = '1MynpDT3Jd8ej2VMwCWcF1qfV0P2XgJZaZkXCVTmP-RI';
const COUNTER_DB_VISITAS_SHEET = 'Visitas';
const COUNTER_DB_VISITAS_GID = '484780070';
const VISITAS_GID = COUNTER_DB_VISITAS_GID;

function parseVisitasNumber(val) {
  if (typeof val === 'number' && Number.isFinite(val)) {
    const n = Math.floor(val);
    return n > 0 ? n : null;
  }
  if (val === null || val === undefined) return null;
  let s = String(val).trim();
  if (!s) return null;
  if (/^-?\d{1,3}(?:\.\d{3})+$/.test(s)) {
    s = s.replace(/\./g, '');
  } else if (s.includes('.') && s.includes(',')) {
    s = s.replace(/\./g, '').replace(',', '.');
  } else if (s.includes(',')) {
    s = s.split(',')[0].replace(/[^0-9]/g, '');
  }
  const cleaned = s.replace(/[^0-9]/g, '');
  if (!/^\d+$/.test(cleaned)) return null;
  const n = Number(cleaned);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : null;
}

function parseVisitasFromGvizText(text) {
  if (!text) return null;
  const s = text.indexOf('{');
  const e = text.lastIndexOf('}');
  if (s === -1 || e === -1) return null;
  const data = JSON.parse(text.substring(s, e + 1));
  const cols = ((data.table ? data.table.cols : null) || []).map(c =>
    String(c.label || c.id || '').trim().toLowerCase()
  );
  const rows = (data.table ? data.table.rows : null) || [];

  let visitasColIdx = cols.findIndex(c => ['visitas', 'visits', 'count', 'total', 'valor', 'value'].includes(c));
  if (visitasColIdx === -1 && cols.length >= 2) {
    visitasColIdx = 1;
  }

  for (const r of rows) {
    const cells = r.c || [];
    const keyCell = cells[0] ? String(cells[0].v ?? cells[0].f ?? '').trim() : '';
    if (keyCell && keyCell !== COUNTER_KEY && rows.length > 1) continue;
    if (visitasColIdx >= 0 && visitasColIdx < cells.length) {
      const cell = cells[visitasColIdx];
      if (cell) {
        const raw = cell.v !== null && cell.v !== undefined ? cell.v : cell.f;
        const parsed = parseVisitasNumber(raw);
        if (parsed !== null) return parsed;
      }
    }
  }

  for (const r of rows) {
    for (const cell of (r.c || [])) {
      if (!cell) continue;
      const raw = cell.v !== null && cell.v !== undefined ? cell.v : cell.f;
      const parsed = parseVisitasNumber(raw);
      if (parsed !== null) return parsed;
    }
  }
  return null;
}

function parseVisitasFromCsvText(text) {
  if (!text) return null;
  const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  if (lines.length === 0) return null;

  const splitCsvRow = (line) => {
    const out = [];
    let cur = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        inQuotes = !inQuotes;
      } else if (ch === ',' && !inQuotes) {
        out.push(cur.trim());
        cur = '';
      } else {
        cur += ch;
      }
    }
    out.push(cur.trim());
    return out;
  };

  const headers = splitCsvRow(lines[0]).map(h => h.replace(/^"|"$/g, '').trim().toLowerCase());
  let visitasIdx = headers.findIndex(h => ['visitas', 'visits', 'count', 'total', 'valor', 'value'].includes(h));
  if (visitasIdx === -1) visitasIdx = 1;

  for (let r = 1; r < lines.length; r++) {
    const cols = splitCsvRow(lines[r]);
    if (visitasIdx >= 0 && visitasIdx < cols.length) {
      const parsed = parseVisitasNumber(cols[visitasIdx].replace(/^"|"$/g, ''));
      if (parsed !== null) return parsed;
    }
  }

  for (const line of lines) {
    const cols = splitCsvRow(line);
    for (const c of cols) {
      const parsed = parseVisitasNumber(c.replace(/^"|"$/g, ''));
      if (parsed !== null) return parsed;
    }
  }
  return null;
}

async function fetchVisitasFromSheetCandidates() {
  const ts = Date.now();
  // Priorizar gid=484780070 directamente (sin sheet= que puede pisar el gid si el nombre difiere)
  const candidates = [
    {
      url: `https://docs.google.com/spreadsheets/d/${COUNTER_DB_SHEET_ID}/gviz/tq?tqx=out:json&gid=${COUNTER_DB_VISITAS_GID}&_cb=${ts}`,
      parser: parseVisitasFromGvizText,
      label: 'counter-db-gviz-gid-484780070',
      useJsonpFirst: true
    },
    {
      url: `https://docs.google.com/spreadsheets/d/${COUNTER_DB_SHEET_ID}/gviz/tq?tqx=out:csv&gid=${COUNTER_DB_VISITAS_GID}&_cb=${ts}`,
      parser: parseVisitasFromCsvText,
      label: 'counter-db-csv-gid-484780070',
      useJsonpFirst: false
    },
    {
      url: `https://docs.google.com/spreadsheets/d/${COUNTER_DB_SHEET_ID}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent(COUNTER_DB_VISITAS_SHEET)}&gid=${COUNTER_DB_VISITAS_GID}&_cb=${ts}`,
      parser: parseVisitasFromGvizText,
      label: 'counter-db-gviz-sheet-gid',
      useJsonpFirst: true
    }
  ];

  for (const cand of candidates) {
    try {
      let rawText = '';
      if (cand.useJsonpFirst && typeof fetchSheetGvizJsonp === 'function') {
        rawText = await fetchSheetGvizJsonp(cand.url, 4500);
      }
      if (!rawText && typeof fetchSheetTextSmart === 'function') {
        rawText = await fetchSheetTextSmart(cand.url, 4500);
      }
      if (!rawText) {
        const res = await fetch(cand.url, { cache: 'no-store' });
        if (res && res.ok) rawText = await res.text();
      }
      if (rawText) {
        const val = cand.parser(rawText);
        if (val !== null && Number.isFinite(val) && val > 0 && val < 1000000) {
          return { count: val, source: cand.label };
        }
      }
    } catch (_) {}
  }
  return null;
}

async function fetchOptionalTxtSeed() {
  try {
    if (window.location.protocol !== 'file:') return null;
    const res = await fetch(`./visitas.txt?_cb=${Date.now()}`, { cache: 'no-store' });
    if (!res || !res.ok) return null;
    const txt = await res.text();
    return parseVisitasNumber(txt);
  } catch (_) {
    return null;
  }
}

async function syncCounterToGoogleSheet(nextVal) {
  try {
    if (!DRIVE_COUNTER_API_URL || DRIVE_COUNTER_API_URL.includes('TU_ID_DE_IMPLEMENTACION')) return null;
    const ts = Date.now();
    const params = `id=${encodeURIComponent(COUNTER_KEY)}&clave=${encodeURIComponent(COUNTER_KEY)}&sheetId=${encodeURIComponent(COUNTER_DB_SHEET_ID)}&hoja=${encodeURIComponent(COUNTER_DB_VISITAS_SHEET)}&gid=${encodeURIComponent(COUNTER_DB_VISITAS_GID)}&action=increment&inc=1&count=${encodeURIComponent(String(nextVal))}&_cb=${ts}`;
    const sep = DRIVE_COUNTER_API_URL.includes('?') ? '&' : '?';
    const fullUrl = `${DRIVE_COUNTER_API_URL}${sep}${params}`;

    let remoteVal = null;
    if (typeof fetchJsonWithTimeout === 'function') {
      const jsonPayload = await fetchJsonWithTimeout(fullUrl, 4000);
      remoteVal = typeof extractGlobalCountFromPayload === 'function' ? extractGlobalCountFromPayload(jsonPayload) : null;
    }
    if (remoteVal === null && typeof fetchJsonpWithTimeout === 'function') {
      const jsonpPayload = await fetchJsonpWithTimeout(fullUrl, 4000);
      remoteVal = typeof extractGlobalCountFromPayload === 'function' ? extractGlobalCountFromPayload(jsonpPayload) : null;
    }

    // Disparar POST solo si GET/JSONP no devolvió respuesta confirmada (evita sumar +2 en Apps Script)
    if (remoteVal === null) {
      try {
        fetch(DRIVE_COUNTER_API_URL, {
          method: 'POST',
          mode: 'no-cors',
          cache: 'no-store',
          keepalive: true,
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            action: 'increment',
            id: COUNTER_KEY,
            clave: COUNTER_KEY,
            sheetId: COUNTER_DB_SHEET_ID,
            hoja: COUNTER_DB_VISITAS_SHEET,
            gid: COUNTER_DB_VISITAS_GID,
            inc: 1,
            count: nextVal,
            ts
          })
        }).catch(() => {});
      } catch (_) {}
    }

    if (remoteVal !== null && Number.isFinite(Number(remoteVal))) {
      const n = Math.floor(Number(remoteVal));
      if (n > 0 && n < 1000000) return n;
    }
    return null;
  } catch (_) {
    return null;
  }
}

let __eveaVisitCounterRan = false;
let __eveaVisitScrambleToken = 0;
let __eveaVisitFinalNumber = null;

function scrambleVisitCounterTo(elCount, targetNum, durationMs = 1000) {
  if (!elCount) return;
  const token = ++__eveaVisitScrambleToken;
  const finalVal = Math.max(0, Math.floor(Number(targetNum) || 0));
  const formattedTarget = finalVal.toLocaleString('es-AR');
  const badgeEl = elCount.closest ? elCount.closest('.visit-badge') : null;
  if (badgeEl) badgeEl.classList.add('is-scrambling');

  try {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      elCount.textContent = formattedTarget;
      if (badgeEl) badgeEl.classList.remove('is-scrambling');
      return;
    }
  } catch (_) {}

  const startTime = performance.now ? performance.now() : Date.now();
  const digits = '0123456789';

  function step(nowTs) {
    if (token !== __eveaVisitScrambleToken) return;
    const now = typeof nowTs === 'number' ? nowTs : (performance.now ? performance.now() : Date.now());
    const elapsed = now - startTime;
    const progress = Math.min(1, Math.max(0, elapsed / durationMs));

    if (progress >= 1) {
      elCount.textContent = formattedTarget;
      if (badgeEl) badgeEl.classList.remove('is-scrambling');
      return;
    }

    const settledChars = Math.floor(progress * formattedTarget.length);
    let out = '';
    for (let i = 0; i < formattedTarget.length; i++) {
      const ch = formattedTarget[i];
      if (!/[0-9]/.test(ch)) {
        out += ch;
      } else if (i < settledChars) {
        out += ch;
      } else {
        out += digits[Math.floor(Math.random() * digits.length)];
      }
    }
    elCount.textContent = out;
    requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

async function initVisitCounter() {
  const elCount = document.getElementById('visitCount');
  if (!elCount) return;

  if (__eveaVisitCounterRan && typeof __eveaVisitFinalNumber === 'number') {
    scrambleVisitCounterTo(elCount, __eveaVisitFinalNumber, 1000);
    return;
  }
  if (__eveaVisitCounterRan) return;
  __eveaVisitCounterRan = true;

  elCount.textContent = '0';

  // 1) Leer SIEMPRE la planilla oficial (gid=484780070) como fuente de verdad global
  const [sheetResult, txtSeed] = await Promise.all([
    fetchVisitasFromSheetCandidates(),
    fetchOptionalTxtSeed()
  ]);
  const sheetCount = sheetResult && sheetResult.count !== null ? sheetResult.count : null;

  let finalCount = null;
  if (sheetCount !== null) {
    // Tomar el valor real de la hoja + 1 para esta nueva visita
    finalCount = sheetCount + 1;
    const scriptConfirmed = await syncCounterToGoogleSheet(finalCount);
    if (scriptConfirmed !== null && scriptConfirmed >= sheetCount + 1) {
      finalCount = scriptConfirmed;
    }
  } else {
    // Si la lectura directa de la hoja no respondió, consultar Apps Script directamente
    const scriptConfirmed = await syncCounterToGoogleSheet(txtSeed || 1509);
    if (scriptConfirmed !== null) {
      finalCount = scriptConfirmed;
    } else {
      // Último recurso solo si no hubo conexión ni a Sheets ni a Apps Script
      let prevLocal = null;
      try {
        const cached = JSON.parse(localStorage.getItem(VISITAS_CACHE_KEY) || 'null');
        if (cached && Number.isFinite(Number(cached.count)) && Number(cached.count) < 1000000) {
          prevLocal = Math.max(1, Math.floor(Number(cached.count)));
        }
      } catch (_) {}
      finalCount = Math.max(1509, txtSeed || 0, prevLocal || 0) + 1;
    }
  }

  __eveaVisitFinalNumber = finalCount;
  window.__eveaVisitCount = finalCount;

  // Sobrescribir el caché local con el valor global real para eliminar cualquier desfase entre dispositivos
  try {
    localStorage.setItem(VISITAS_CACHE_KEY, JSON.stringify({
      count: finalCount,
      sheet: COUNTER_DB_VISITAS_SHEET,
      gid: COUNTER_DB_VISITAS_GID,
      ts: Date.now()
    }));
  } catch (_) {}
  try {
    sessionStorage.setItem(VISITAS_CACHE_KEY, String(finalCount));
  } catch (_) {}

  scrambleVisitCounterTo(elCount, finalCount, 1000);

  window.__eveaVisitDebug = {
    sheetId: COUNTER_DB_SHEET_ID,
    sheetName: COUNTER_DB_VISITAS_SHEET,
    gid: COUNTER_DB_VISITAS_GID,
    sheetResult: sheetResult || null,
    txtSeed: txtSeed || null,
    finalCount,
    origin: typeof window !== 'undefined' && window.location ? window.location.origin : ''
  };
}

// Sheet de Herramientas EVEA ("Más")
const elToolsSheet = document.getElementById('toolsSheetBackdrop');
const elOpenToolsBtn = document.getElementById('navMoreBtn');
const elCloseToolsBtn = document.getElementById('closeToolsSheetBtn');

function openToolsSheet() {
  if (elToolsSheet) elToolsSheet.classList.add('is-open');
}

function closeToolsSheet() {
  if (elToolsSheet) elToolsSheet.classList.remove('is-open');
}

function openMoreSection(sectionId) {
  closeToolsSheet();
  document.querySelectorAll('.sector-panel').forEach(panel => panel.classList.remove('is-active'));
  document.querySelectorAll('.bottom-nav .nav-item').forEach(n => n.classList.remove('is-active'));
  (function(){ var _b = document.getElementById('navMoreBtn'); if (_b) _b.classList.add('is-active'); })();
  document.querySelectorAll('.sub-section').forEach(sec => {
    const match = sec.id === sectionId;
    sec.classList.toggle('is-open', match);
    sec.classList.toggle('is-active', match);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

if (elOpenToolsBtn) elOpenToolsBtn.addEventListener('click', openToolsSheet);
if (elCloseToolsBtn) elCloseToolsBtn.addEventListener('click', closeToolsSheet);
if (elToolsSheet) {
  elToolsSheet.addEventListener('click', (e) => {
    if (e.target === elToolsSheet) closeToolsSheet();
  });
}

document.querySelectorAll('[data-open-section]').forEach(btn => {
  btn.addEventListener('click', () => {
    const sectionId = btn.getAttribute('data-open-section');
    if (!sectionId) return;
    document.querySelectorAll('.sector-panel').forEach(p => p.classList.remove('is-active'));
    document.querySelectorAll('.bottom-nav .nav-item').forEach(n => n.classList.remove('is-active'));
    const moreBtn = document.getElementById('navMoreBtn');
    if (moreBtn) moreBtn.classList.add('is-active');

    const allSub = Array.from(document.querySelectorAll('.sub-section'));
    allSub.forEach(sec => {
      const match = sec.id === sectionId;
      sec.classList.toggle('is-open', match);
      sec.classList.toggle('is-active', match);
      sec.classList.remove('evea-breath-waiting', 'evea-breath-reveal');
      sec.querySelectorAll('[data-evea-breath-overlay]').forEach(el => el.remove());
    });

    const targetSec = document.getElementById(sectionId);
    if (targetSec && typeof buildEveaBreathingSkeletonOverlay === 'function') {
      const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reduceMotion) {
        if (window._eveaSubSecTimer) {
          clearTimeout(window._eveaSubSecTimer);
          window._eveaSubSecTimer = null;
        }
        targetSec.classList.add('evea-breath-waiting');
        const overlay = buildEveaBreathingSkeletonOverlay(sectionId);
        targetSec.prepend(overlay);
        window._eveaSubSecTimer = setTimeout(() => {
          overlay.classList.add('is-fading');
          targetSec.classList.remove('evea-breath-waiting');
          targetSec.classList.add('evea-breath-reveal');
          setTimeout(() => overlay.remove(), 220);
          window._eveaSubSecTimer = null;
        }, 500);
      }
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (typeof closeToolsSheet === 'function') closeToolsSheet();
  });
});

// Navegación por sector: un botón = un sector
let _eveaNavTimer = null;
function buildEveaBreathingSkeletonOverlay(sectorId = 'sec-catalogo') {
  const wrap = document.createElement('div');
  wrap.className = 'evea-breath-overlay evea-breath-exact';
  wrap.setAttribute('data-evea-breath-overlay', '1');
  wrap.setAttribute('aria-hidden', 'true');

  if (sectorId === 'sec-catalogo') {
    let cardsHtml = '';
    for (let i = 0; i < 6; i++) {
      cardsHtml += `
        <div class="evea-breath-card evea-skel-cat-card">
          <div class="evea-skel-cat-top">
            <div class="evea-breath-bone evea-skel-cat-badge"></div>
            <div class="evea-breath-bone evea-skel-cat-thumb"></div>
          </div>
          <div class="evea-breath-bone evea-breath-line w-75"></div>
          <div class="evea-skel-cat-kpis">
            <div class="evea-breath-bone evea-skel-cat-kpi"></div>
            <div class="evea-breath-bone evea-skel-cat-kpi"></div>
            <div class="evea-breath-bone evea-skel-cat-kpi"></div>
            <div class="evea-breath-bone evea-skel-cat-kpi"></div>
          </div>
          <div class="evea-breath-bone evea-breath-line w-90"></div>
          <div class="evea-breath-bone evea-breath-line w-60"></div>
          <div class="evea-skel-cat-btns">
            <div class="evea-breath-bone evea-skel-cat-btn-main"></div>
            <div class="evea-breath-bone evea-skel-cat-btn-sec"></div>
          </div>
        </div>
      `;
    }
    wrap.innerHTML = `
      <div class="evea-skel-section-header">
        <div class="evea-skel-header-left">
          <div class="evea-breath-bone evea-breath-line w-40"></div>
          <div class="evea-breath-bone evea-skel-title"></div>
          <div class="evea-breath-bone evea-breath-line w-60"></div>
          <div class="evea-skel-filter-row">
            <div class="evea-breath-bone evea-skel-chip-sm"></div>
            <div class="evea-breath-bone evea-skel-chip-md"></div>
            <div class="evea-breath-bone evea-skel-chip-md"></div>
          </div>
        </div>
        <div class="evea-breath-bone evea-skel-search"></div>
      </div>
      <div class="evea-breath-card evea-skel-sponsor">
        <div class="evea-breath-bone evea-skel-sponsor-img"></div>
        <div class="evea-skel-sponsor-body">
          <div class="evea-breath-bone evea-breath-line w-40"></div>
          <div class="evea-breath-bone evea-skel-sponsor-title"></div>
          <div class="evea-breath-bone evea-breath-line w-90"></div>
          <div class="evea-breath-bone evea-breath-line w-75"></div>
          <div class="evea-breath-bone evea-skel-sponsor-btn"></div>
        </div>
      </div>
      <div class="evea-skel-cat-grid">${cardsHtml}</div>
    `;
    return wrap;
  }

  if (sectorId === 'sec-calculadora') {
    wrap.innerHTML = `
      <div class="evea-skel-section-header">
        <div class="evea-skel-header-left">
          <div class="evea-breath-bone evea-breath-line w-40"></div>
          <div class="evea-breath-bone evea-skel-title"></div>
        </div>
      </div>
      <div class="evea-skel-kpi-grid">
        <div class="evea-breath-card evea-skel-kpi-card">
          <div class="evea-breath-bone evea-breath-line w-40"></div>
          <div class="evea-breath-bone evea-skel-kpi-val"></div>
        </div>
        <div class="evea-breath-card evea-skel-kpi-card">
          <div class="evea-breath-bone evea-breath-line w-40"></div>
          <div class="evea-breath-bone evea-skel-kpi-val"></div>
        </div>
        <div class="evea-breath-card evea-skel-kpi-card">
          <div class="evea-breath-bone evea-breath-line w-40"></div>
          <div class="evea-breath-bone evea-skel-kpi-val"></div>
        </div>
        <div class="evea-breath-card evea-skel-kpi-card">
          <div class="evea-breath-bone evea-breath-line w-40"></div>
          <div class="evea-breath-bone evea-skel-kpi-val"></div>
        </div>
      </div>
      <div class="evea-breath-card evea-skel-form-card">
        <div class="evea-breath-bone evea-breath-line w-40"></div>
        <div class="evea-skel-input-row">
          <div class="evea-breath-bone evea-skel-input"></div>
          <div class="evea-breath-bone evea-skel-plus"></div>
        </div>
        <div class="evea-breath-bone evea-skel-slider"></div>
        <div class="evea-skel-tab-row">
          <div class="evea-breath-bone evea-skel-tab"></div>
          <div class="evea-breath-bone evea-skel-tab"></div>
          <div class="evea-breath-bone evea-skel-tab"></div>
          <div class="evea-breath-bone evea-skel-tab"></div>
        </div>
      </div>
    `;
    return wrap;
  }

  // Default / sec-inicio: exact hero frame wireframe
  wrap.innerHTML = `
    <div class="evea-breath-card evea-skel-hero">
      <div class="evea-breath-bone evea-skel-hero-stage"></div>
      <div class="evea-breath-bone evea-skel-hero-marquee"></div>
    </div>
  `;
  return wrap;
}

function activateSector(sectorId, navBtnId = null) {
  const targetPanel = document.getElementById(sectorId);
  const allPanels = Array.from(document.querySelectorAll('.sector-panel'));
  const prevActive = allPanels.find(p => p.classList.contains('is-active') && p.id !== sectorId);

  if (_eveaNavTimer) {
    clearTimeout(_eveaNavTimer);
    _eveaNavTimer = null;
  }

  document.querySelectorAll('[data-evea-breath-overlay]').forEach(el => el.remove());

  document.querySelectorAll('.sub-section').forEach(sec => {
    sec.classList.remove('is-active', 'is-open');
  });
  document.querySelectorAll('.bottom-nav .nav-item').forEach(n => n.classList.remove('is-active'));
  if (navBtnId) {
    const b = document.getElementById(navBtnId);
    if (b) b.classList.add('is-active');
  }

  if (!targetPanel) return;

  allPanels.forEach(p => {
    p.classList.remove('evea-xfade-in', 'evea-xfade-out', 'evea-breath-waiting', 'evea-breath-reveal');
    p.classList.toggle('is-active', p.id === sectorId);
  });

  // Mostrar Breathing Skeleton exactamente 500ms y luego revelar la sección
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion) {
    targetPanel.classList.add('evea-breath-waiting');
    const overlay = buildEveaBreathingSkeletonOverlay(sectorId);
    targetPanel.prepend(overlay);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    _eveaNavTimer = setTimeout(() => {
      overlay.classList.add('is-fading');
      targetPanel.classList.remove('evea-breath-waiting');
      targetPanel.classList.add('evea-breath-reveal');
      setTimeout(() => overlay.remove(), 220);
      _eveaNavTimer = null;
    }, 500);
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

const elNavCalc = document.getElementById('navCalcBtn');
const elNavCatalog = document.getElementById('navCatalogBtn');
if (elNavCalc) {
  elNavCalc.addEventListener('click', () => {
    activateSector('sec-calculadora', 'navCalcBtn');
  });
}
if (elNavCatalog) {
  elNavCatalog.addEventListener('click', () => {
    activateSector('sec-catalogo', 'navCatalogBtn');
  });
}

// Filtros del catálogo
document.querySelectorAll('[data-catalog-filter]').forEach(btn => {
  btn.addEventListener('click', () => {
    catalogFilter = btn.getAttribute('data-catalog-filter') || 'ALL';
    document.querySelectorAll('[data-catalog-filter]').forEach(b => b.classList.toggle('is-selected', b === btn));
    renderCatalogCards();
  });
});
if (elCatalogSearch) {
  elCatalogSearch.addEventListener('input', () => {
    catalogSearch = elCatalogSearch.value || '';
    renderCatalogCards();
  });
}

// Asistente EVEA vinculado a la pestaña "Dudas" (gid=1657820788) con búsqueda en toda la planilla
const DUDAS_SHEET_NAME = 'Dudas';
const DUDAS_GID = '1657820788';
const DUDAS_GVIZ_BY_NAME_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent(DUDAS_SHEET_NAME)}`;
const DUDAS_GVIZ_BY_GID_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&gid=${DUDAS_GID}`;
const DUDAS_CACHE_KEY = 'evea_dudas_cache_v90114';
const SHEET_GLOBAL_INDEX_CACHE_KEY = 'evea_sheet_global_index_v90114';

const FALLBACK_DUDAS = [
  {
    id: 'duda-1',
    tematica: 'Carga y amperaje',
    pregunta: '¿Cuánto tarda en cargar en casa de 10 A a 32 A en 220 V?',
    respuesta: 'Con un toma común de 10 A (~2,2 kW) una carga puede llevar muchas horas, mientras que con circuito dedicado de 32 A (~7 kW) se reduce drásticamente el tiempo según la capacidad de la batería y el cargador embarcado (OBC).'
  },
  {
    id: 'duda-2',
    tematica: 'Batería y BMS',
    pregunta: '¿Por qué cargar habitualmente entre 20% y 80% y hacer una carga al 100% periódica?',
    respuesta: 'Mantener el rango diario moderado reduce el estrés térmico y de voltaje, y completar al 100% periódicamente ayuda a balancear celdas y calibrar la estimación del BMS (especialmente en químicas LFP).'
  },
  {
    id: 'duda-3',
    tematica: 'Ahorro y costos',
    pregunta: '¿Cuánto ahorro frente a un auto naftero?',
    respuesta: 'Cargando en domicilio con tarifa residencial, el costo por cada 100 km suele ser notablemente menor al de un vehículo naftero equivalente; podés ajustar tarifa, consumo y km recorridos en la calculadora.'
  },
  {
    id: 'duda-4',
    tematica: 'Modelos y autonomía',
    pregunta: '¿Cómo influyen el consumo real (kWh/100 km) y el modo regenerativo en la autonomía?',
    respuesta: 'El consumo real varía según velocidad, ruta/ciudad, clima y nivel de frenado regenerativo; consultá los modelos cargados en la planilla y compará tu consumo de tablero o BMS.'
  }
];

let dudasData = FALLBACK_DUDAS.slice();
let sheetGlobalRecords = [];
let activeDudasTopic = '';
let activeDudasQuery = '';

function normalizeSearchText(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function inferDudaTematica(pregunta, respuesta, rawTema) {
  if (rawTema && String(rawTema).trim()) return String(rawTema).trim();
  const txt = normalizeSearchText(`${pregunta} ${respuesta}`);
  if (txt.includes('ahorr') || txt.includes('nafta') || txt.includes('tarifa') || txt.includes('costo') || txt.includes('peso')) {
    return 'Ahorro y costos';
  }
  if (txt.includes('bater') || txt.includes('bms') || txt.includes('lfp') || txt.includes('80%') || txt.includes('100%')) {
    return 'Batería y BMS';
  }
  if (txt.includes('modelo') || txt.includes('autonom') || txt.includes('kwh/100') || txt.includes('consumo') || txt.includes('regenera')) {
    return 'Modelos y autonomía';
  }
  return 'Carga y amperaje';
}

function parseDudasFromGvizText(text) {
  const s = text.indexOf('{');
  const e = text.lastIndexOf('}');
  if (s === -1 || e === -1) return [];
  const data = JSON.parse(text.substring(s, e + 1));
  const cols = ((data.table ? data.table.cols : null) || []).map((c, idx) =>
    normalizeSearchText(c.label || c.id || `col_${idx}`)
  );
  const rows = (data.table ? data.table.rows : null) || [];
  const parsed = [];

  const getCellStr = (cells, idx) => {
    if (idx < 0 || !cells || !cells[idx]) return '';
    const cell = cells[idx];
    const val = (cell.v !== null && cell.v !== undefined) ? cell.v : cell.f;
    return val !== null && val !== undefined ? String(val).trim() : '';
  };

  const findColIdx = (keys) => {
    for (const k of keys) {
      const idx = cols.findIndex((col) => col === k || col.includes(k));
      if (idx !== -1) return idx;
    }
    return -1;
  };

  const idColIdx = findColIdx(['id']);
  const qColIdx = findColIdx(['pregunta', 'consulta', 'duda', 'titulo']);
  const aColIdx = findColIdx(['respuesta', 'detalle', 'explicacion', 'contenido', 'texto']);
  const tColIdx = findColIdx(['tematica', 'categoria', 'tag', 'seccion', 'tipo']);

  rows.forEach((r, rowIdx) => {
    const cells = r.c || [];
    const c0 = getCellStr(cells, 0);
    const c1 = getCellStr(cells, 1);
    const c2 = getCellStr(cells, 2);
    const c3 = getCellStr(cells, 3);

    // Omitir fila si es cabecera literal
    if (
      rowIdx === 0 &&
      /^id$/i.test(c0) &&
      /^(pregunta|consulta|duda)$/i.test(c1)
    ) {
      return;
    }

    const col0IsId = (idColIdx === 0) || /^duda[-_ ]?\d+$/i.test(c0);

    let rawId = col0IsId ? c0 : (idColIdx !== -1 ? getCellStr(cells, idColIdx) : '');
    let pregunta = '';
    let respuesta = '';
    let rawTema = '';

    if (qColIdx !== -1 && qColIdx !== idColIdx) {
      pregunta = getCellStr(cells, qColIdx);
    } else if (col0IsId) {
      pregunta = c1;
    } else {
      pregunta = c0;
    }

    if (aColIdx !== -1 && aColIdx !== idColIdx && aColIdx !== qColIdx) {
      respuesta = getCellStr(cells, aColIdx);
    } else if (col0IsId) {
      respuesta = c2;
    } else {
      respuesta = c1 || c2;
    }

    if (tColIdx !== -1 && tColIdx !== idColIdx && tColIdx !== qColIdx && tColIdx !== aColIdx) {
      rawTema = getCellStr(cells, tColIdx);
    } else if (col0IsId && c3 && c3.length <= 40 && !c3.endsWith('.')) {
      rawTema = c3;
    }

    // Salvaguarda si por algún motivo 'pregunta' quedó con el ID (ej. 'duda-14') y 'respuesta' con la pregunta
    if (/^duda[-_ ]?\d+$/i.test(pregunta) && c1) {
      rawId = pregunta;
      pregunta = c1;
      respuesta = c2 || respuesta;
    }

    if (pregunta || respuesta) {
      const qClean = pregunta || `Consulta #${rowIdx + 1}`;
      const aClean = respuesta || 'Sin respuesta cargada en la planilla.';
      const cleanId = rawId || `duda-${rowIdx + 1}`;
      parsed.push({
        id: cleanId,
        tematica: inferDudaTematica(qClean, aClean, rawTema),
        pregunta: qClean,
        respuesta: aClean
      });
    }
  });

  return parsed;
}

function extractGenericSheetRows(gvizText, sourceLabel) {
  const s = gvizText.indexOf('{');
  const e = gvizText.lastIndexOf('}');
  if (s === -1 || e === -1) return [];
  const data = JSON.parse(gvizText.substring(s, e + 1));
  const cols = ((data.table ? data.table.cols : null) || []).map((c, idx) =>
    String(c.label || c.id || `Col ${idx + 1}`).trim()
  );
  const rows = (data.table ? data.table.rows : null) || [];
  const records = [];

  rows.forEach((r, idx) => {
    const cells = r.c || [];
    const pairs = [];
    cols.forEach((colName, cIdx) => {
      const cell = cells[cIdx];
      const val = cell && cell.v != null ? String(cell.f || cell.v).trim() : '';
      if (val) pairs.push(`${colName}: ${val}`);
    });
    if (pairs.length > 0) {
      const title = pairs[0] || `Registro #${idx + 1}`;
      records.push({
        id: `sheet-${sourceLabel}-${idx + 1}`,
        tematica: `Planilla · ${sourceLabel}`,
        pregunta: title,
        respuesta: pairs.slice(1).join(' | ') || title,
        rawText: pairs.join(' ')
      });
    }
  });

  return records;
}

function matchDudas(queryText, topicKey) {
  const qNorm = normalizeSearchText(queryText);
  const tNorm = normalizeSearchText(topicKey);
  const tokens = qNorm ? qNorm.split(/\s+/).filter(Boolean) : [];

  // Sin búsqueda ni temática activa: devolver las ÚLTIMAS 4 filas de Dudas
  if (tokens.length === 0 && !tNorm) {
    return dudasData.slice(-4);
  }

  // Con búsqueda o temática: buscar en TODAS las filas de Dudas y también en todo el Google Sheet indexado
  const combinedPool = [
    ...dudasData.map((d, idx) => ({ item: d, isDuda: true, orderIdx: idx })),
    ...sheetGlobalRecords.map((g, idx) => ({ item: g, isDuda: false, orderIdx: idx }))
  ];

  const scored = combinedPool
    .map(({ item, isDuda, orderIdx }) => {
      const temaNorm = normalizeSearchText(item.tematica);
      const pregNorm = normalizeSearchText(item.pregunta);
      const respNorm = normalizeSearchText(item.respuesta);
      const rawNorm = normalizeSearchText(item.rawText || '');
      const fullNorm = `${temaNorm} ${pregNorm} ${respNorm} ${rawNorm}`;

      if (tNorm && !fullNorm.includes(tNorm)) {
        return null;
      }

      if (tokens.length === 0) {
        return { item, score: isDuda ? 10 : 5, orderIdx };
      }

      let score = isDuda ? 4 : 0;
      for (const tok of tokens) {
        const inTema = temaNorm.includes(tok);
        const inPreg = pregNorm.includes(tok);
        const inResp = respNorm.includes(tok);
        const inRaw = rawNorm.includes(tok);
        if (!inTema && !inPreg && !inResp && !inRaw) {
          return null;
        }
        if (inTema) score += 3;
        if (inPreg) score += 2;
        if (inResp) score += 1;
        if (inRaw) score += 1;
      }
      return { item, score, orderIdx };
    })
    .filter(Boolean)
    .sort((a, b) => (b.score !== a.score ? b.score - a.score : b.orderIdx - a.orderIdx));

  // Máximo 4 resultados visibles por vez
  return scored.slice(0, 4).map((x) => x.item);
}

function formatDudaRichHtml(rawText) {
  const src = String(rawText || '');
  // Detectar URLs http/https incluyendo corchetes, paréntesis y parámetros de Mercado Libre
  const urlRegex = /https?:\/\/[^\s<>"']+/gi;
  let out = '';
  let lastIdx = 0;
  let match;

  while ((match = urlRegex.exec(src)) !== null) {
    const start = match.index;
    let rawUrl = match[0];
    // Quitar puntuación final suelta si no pertenece a la URL (ej. punto o coma final)
    let trailing = '';
    while (rawUrl.length > 0 && /[.,;:!?)]$/.test(rawUrl)) {
      if (rawUrl.endsWith(')') && (rawUrl.match(/\(/g) || []).length >= (rawUrl.match(/\)/g) || []).length) {
        break;
      }
      trailing = rawUrl.slice(-1) + trailing;
      rawUrl = rawUrl.slice(0, -1);
    }

    out += escapeHtml(src.slice(lastIdx, start)).replace(/\r?\n/g, '<br>');

    const safeHref = typeof sanitizeSafeUrl === 'function' ? sanitizeSafeUrl(rawUrl, true) : rawUrl;
    if (safeHref) {
      let labelText = rawUrl;
      if (/mercadolibre\.com/i.test(rawUrl)) {
        labelText = 'Ver opciones en Mercado Libre ↗';
      } else if (labelText.length > 52) {
        labelText = labelText.slice(0, 49) + '...';
      }
      out += '<a class="duda-inline-link" href="' + escapeHtml(safeHref) + '" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation();">' + escapeHtml(labelText) + '</a>';
    } else {
      out += escapeHtml(rawUrl);
    }
    out += escapeHtml(trailing);
    lastIdx = start + match[0].length;
  }

  out += escapeHtml(src.slice(lastIdx)).replace(/\r?\n/g, '<br>');
  out = out.replace(
    /#sec-balanceo\b/gi,
    '<button type="button" class="duda-action-pill" onclick="event.stopPropagation(); openMoreSection(\'sec-balanceo\');"><i class="bi bi-battery-charging" aria-hidden="true"></i> Abrir simulador Balanceo y Degradación</button>'
  );
  return out;
}

function renderDudasCards() {
  const quickListEl = document.getElementById('assistantQuickMatches');
  const badgeEl = document.getElementById('assistantSourceBadge');
  if (!quickListEl) return;

  const matches = matchDudas(activeDudasQuery, activeDudasTopic);
  const isDefaultLatest4 = !normalizeSearchText(activeDudasQuery) && !normalizeSearchText(activeDudasTopic);
  if (badgeEl) {
    badgeEl.textContent = isDefaultLatest4
      ? `Últimas ${matches.length}/4 · Dudas`
      : `Resultados ${matches.length}/4 · Sheet`;
  }

  if (!matches.length) {
    quickListEl.innerHTML = `<div class="assistant-qa-a">No se encontraron coincidencias para "${escapeHtml(activeDudasQuery || activeDudasTopic)}" en el Google Sheet. Probá con otra palabra clave o temática.</div>`;
    return;
  }

  quickListEl.innerHTML = matches
    .map(
      (d) => `
      <div role="button" tabindex="0" class="assistant-qa-card" data-duda-id="${escapeHtml(d.id)}" title="Ver respuesta completa">
        <span class="assistant-qa-tag">${escapeHtml(String(d.tematica || '').toUpperCase())}</span>
        <span class="assistant-qa-q">${escapeHtml(d.pregunta)}</span>
        <span class="assistant-qa-a">${formatDudaRichHtml(d.respuesta)}</span>
        <div class="assistant-qa-footer">
          <button type="button" class="assistant-qa-more-btn" data-duda-more="${escapeHtml(d.id)}">
            <span>Ver más</span> <i class="bi bi-arrows-angle-expand" aria-hidden="true"></i>
          </button>
        </div>
      </div>`
    )
    .join('');

  const allPool = [...dudasData, ...sheetGlobalRecords];
  quickListEl.querySelectorAll('.assistant-qa-card').forEach((cardEl) => {
    const openModalForCard = () => {
      const id = cardEl.getAttribute('data-duda-id');
      const selected = allPool.find((x) => x.id === id);
      if (!selected) return;
      if (typeof openEveaDudaModal === 'function') {
        openEveaDudaModal(selected);
      }
    };
    cardEl.addEventListener('click', (e) => {
      if (e.target && e.target.closest && e.target.closest('a, .duda-action-pill')) return;
      openModalForCard();
    });
    cardEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        if (e.target && e.target.closest && e.target.closest('a, .duda-action-pill')) return;
        e.preventDefault();
        openModalForCard();
      }
    });
  });
}

function appendAssistantExchange(userText, botText) {
  const chatBox = document.getElementById('assistantChatBox');
  if (!chatBox) return;

  const userDiv = document.createElement('div');
  userDiv.className = 'chat-msg is-user';
  userDiv.textContent = userText;
  chatBox.appendChild(userDiv);

  const botDiv = document.createElement('div');
  botDiv.className = 'chat-msg is-bot';
  botDiv.innerHTML = formatDudaRichHtml(botText);
  chatBox.appendChild(botDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
}

async function loadDudasFromGoogleSheet(forceFresh) {
  const skipCache = Boolean(forceFresh);
  try {
    const cached = skipCache ? null : JSON.parse(localStorage.getItem(DUDAS_CACHE_KEY) || 'null');
    if (!skipCache && cached && Array.isArray(cached.items) && cached.items.length > 0) {
      dudasData = cached.items;
      renderDudasCards();
    }
    const cachedGlobal = skipCache ? null : JSON.parse(localStorage.getItem(SHEET_GLOBAL_INDEX_CACHE_KEY) || 'null');
    if (!skipCache && cachedGlobal && Array.isArray(cachedGlobal.items) && cachedGlobal.items.length > 0) {
      sheetGlobalRecords = cachedGlobal.items;
    }
  } catch (_) {}

  const urls = [
    `${DUDAS_GVIZ_BY_NAME_URL}&_cb=${Date.now()}`,
    `${DUDAS_GVIZ_BY_GID_URL}&_cb=${Date.now()}`
  ];

  for (const url of urls) {
    try {
      const txt = typeof fetchSheetTextSmart === 'function'
        ? await fetchSheetTextSmart(url, 6000)
        : await (await fetch(url, { cache: 'no-store' })).text();
      if (!txt) continue;
      const parsed = parseDudasFromGvizText(txt);
      if (parsed && parsed.length > 0) {
        dudasData = parsed;
        try {
          localStorage.setItem(DUDAS_CACHE_KEY, JSON.stringify({ items: parsed, ts: Date.now() }));
        } catch (_) {}
        renderDudasCards();
        break;
      }
    } catch (_) {}
  }

  // Indexar también otras pestañas conocidas del Google Sheet para búsqueda global
  const extraSheets = [
    { label: 'Precios', url: `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&sheet=precios&_cb=${Date.now()}` },
    { label: 'Vehículos', url: `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&sheet=vehiculos&_cb=${Date.now()}` },
    { label: 'PuntosCarga', url: `${PUNTOS_GVIZ_URL}&_cb=${Date.now()}` }
  ];

  const extraCollected = [];
  for (const sInfo of extraSheets) {
    try {
      const t = typeof fetchSheetTextSmart === 'function'
        ? await fetchSheetTextSmart(sInfo.url, 6000)
        : await (await fetch(sInfo.url, { cache: 'no-store' })).text();
      if (!t) continue;
      extraCollected.push(...extractGenericSheetRows(t, sInfo.label));
    } catch (_) {}
  }

  if (extraCollected.length > 0) {
    sheetGlobalRecords = extraCollected;
    try {
      localStorage.setItem(SHEET_GLOBAL_INDEX_CACHE_KEY, JSON.stringify({ items: extraCollected, ts: Date.now() }));
    } catch (_) {}
    if (normalizeSearchText(activeDudasQuery) || normalizeSearchText(activeDudasTopic)) {
      renderDudasCards();
    }
  }
}

const elChatForm = document.getElementById('assistantForm');
const elChatInput = document.getElementById('assistantInput');
const elChatBox = document.getElementById('assistantChatBox');

document.querySelectorAll('#assistantTopicChips .assistant-topic-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('#assistantTopicChips .assistant-topic-chip').forEach((c) => c.classList.remove('is-active'));
    chip.classList.add('is-active');
    activeDudasTopic = chip.getAttribute('data-topic') || '';
    renderDudasCards();
  });
});

if (elChatInput) {
  elChatInput.addEventListener('input', () => {
    activeDudasQuery = elChatInput.value || '';
    renderDudasCards();
  });
}

if (elChatForm && elChatInput && elChatBox) {
  elChatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = elChatInput.value.trim();
    if (!q) return;
    activeDudasQuery = q;
    renderDudasCards();

    const matches = matchDudas(q, activeDudasTopic);
    if (matches.length > 0) {
      const top = matches[0];
      if (typeof openEveaDudaModal === 'function') {
        openEveaDudaModal(top);
      }
    } else {
      const v = getSelectedVehicle();
      appendAssistantExchange(
        q,
        `No encontré una coincidencia en el Google Sheet para "${q}". Como referencia con ${v.name} (${fmtNum(v.cap, 1)} kWh) a ${selectedAmps} A en 220 V, cargar de 20% a 80% toma ~${fmtNum((v.cap * 0.6 / 0.9) / Math.min((220 * selectedAmps) / 1000, v.maxAcKw, v.maxBattKw), 1)} h.`
      );
    }
    elChatInput.value = '';
  });
}

renderDudasCards();
try { loadDudasFromGoogleSheet(); } catch (_) {}

// Eventos de la calculadora
if (elVehicleSelect) {
  elVehicleSelect.addEventListener('change', () => {
    syncCalcVehicleReadonlyInput();
    syncVehiclePetrolConsDefault();
    calculate();
    updateEcoPanel();
  });
}

(function initVehicleBrandModelPicker() {
  const plusBtn = document.getElementById('openVehiclePickerBtn');
  const dispInp = document.getElementById('calcVehicleDisplayInput');
  const brandModal = document.getElementById('brandPickerModal');
  const modelModal = document.getElementById('modelPickerModal');
  const closeBrandBtn = document.getElementById('closeBrandPickerModalBtn');
  const closeModelBtn = document.getElementById('closeModelPickerModalBtn');
  const backToBrandBtn = document.getElementById('backToBrandPickerBtn');

  const ecoPlusBtn = document.getElementById('openEcoVehiclePickerBtn');
  const ecoDispInp = document.getElementById('ecoVehicleDisplayInput');

  const triggerPicker = (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    loadBrandsUrlsFromGoogleSheet().finally(() => openBrandPickerModal());
  };

  if (plusBtn) {
    plusBtn.addEventListener('click', triggerPicker);
  }
  if (dispInp) {
    dispInp.addEventListener('click', triggerPicker);
  }
  if (ecoPlusBtn) {
    ecoPlusBtn.addEventListener('click', triggerPicker);
  }
  if (ecoDispInp) {
    ecoDispInp.addEventListener('click', triggerPicker);
  }
  if (closeBrandBtn) {
    closeBrandBtn.addEventListener('click', (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      closeBrandPickerModal();
    });
  }
  if (closeModelBtn) {
    closeModelBtn.addEventListener('click', (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      closeModelPickerModal();
    });
  }
  if (backToBrandBtn) {
    backToBrandBtn.addEventListener('click', (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      closeModelPickerModal();
      openBrandPickerModal();
    });
  }
  if (brandModal) {
    brandModal.addEventListener('click', (ev) => {
      if (ev.target === brandModal) closeBrandPickerModal();
    });
  }
  if (modelModal) {
    modelModal.addEventListener('click', (ev) => {
      if (ev.target === modelModal) closeModelPickerModal();
    });
  }

  document.addEventListener('click', (ev) => {
    const target = ev.target && ev.target.closest ? ev.target : null;
    if (!target) return;
    if (target.closest('#closeBrandPickerModalBtn')) {
      ev.preventDefault();
      closeBrandPickerModal();
    } else if (target.closest('#closeModelPickerModalBtn')) {
      ev.preventDefault();
      closeModelPickerModal();
    } else if (target.closest('#backToBrandPickerBtn')) {
      ev.preventDefault();
      closeModelPickerModal();
      openBrandPickerModal();
    }
  });

  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') {
      const mMod = document.getElementById('modelPickerModal');
      const bMod = document.getElementById('brandPickerModal');
      if (mMod && mMod.classList.contains('is-open')) closeModelPickerModal();
      else if (bMod && bMod.classList.contains('is-open')) closeBrandPickerModal();
    }
  });
  syncCalcVehicleReadonlyInput();
  loadBrandsUrlsFromGoogleSheet();
})();

if (elSocStartRange && elSocStartNum) {
  elSocStartRange.addEventListener('input', () => { elSocStartNum.value = elSocStartRange.value; calculate(); });
  elSocStartNum.addEventListener('input', () => { elSocStartRange.value = elSocStartNum.value; calculate(); });
}
if (elSocEndRange && elSocEndNum) {
  elSocEndRange.addEventListener('input', () => { elSocEndNum.value = elSocEndRange.value; calculate(); });
  elSocEndNum.addEventListener('input', () => { elSocEndRange.value = elSocEndNum.value; calculate(); });
}

document.querySelectorAll('[data-soc-preset]').forEach(btn => {
  btn.addEventListener('click', () => {
    const [a, b] = String(btn.getAttribute('data-soc-preset')).split('-').map(Number);
    if (elSocStartRange && elSocStartNum) { elSocStartRange.value = a; elSocStartNum.value = a; }
    if (elSocEndRange && elSocEndNum) { elSocEndRange.value = b; elSocEndNum.value = b; }
    calculate();
  });
});

document.querySelectorAll('[data-tariff-preset]').forEach(btn => {
  btn.addEventListener('click', () => {
    const val = Number(btn.getAttribute('data-tariff-preset'));
    if (elTariffInput) elTariffInput.value = val;
    document.querySelectorAll('[data-tariff-preset]').forEach(b => b.classList.toggle('is-selected', b === btn));
    calculate();
  });
});

document.querySelectorAll('#ampSelector .amp-option').forEach(opt => {
  opt.addEventListener('click', () => {
    selectedAmps = Number(opt.getAttribute('data-amps')) || 32;
    document.querySelectorAll('#ampSelector .amp-option').forEach(o => o.classList.toggle('is-selected', o === opt));
    syncCalcAmpSummaryAndModals();
    calculate();
  });
});

[elTariffInput, elPetrolPriceInput, elPetrolConsInput].forEach(inp => {
  if (inp) inp.addEventListener('input', calculate);
});

let savedTheme = 'dark';
try { savedTheme = localStorage.getItem(THEME_KEY) || 'dark'; } catch (_) {}
try { applyTheme(savedTheme); } catch (_) {}
try { populateVehicleSelect(); } catch (_) {}
try { syncVehiclePetrolConsDefault(); } catch (_) {}
try { calculate(); } catch (_) {}
try { syncCalcAmpSummaryAndModals(); } catch (_) {}
try { updateEcoPanel(); } catch (_) {}
try { loadPricesFromGoogleSheet(); } catch (_) {}
try { loadVehiclesFromGoogleSheet().then(() => { syncVehiclePetrolConsDefault(); calculate(); updateEcoPanel(); }); } catch (_) {}
try { initVisitCounter(); } catch (_) {}

function triggerEcoBatterySync(sourceVal) {
  const rng = document.getElementById('ecoBatteryPctRange');
  const num = document.getElementById('ecoBatteryPctNum');
  const raw = Number(sourceVal);
  const clamped = Math.min(100, Math.max(1, Number.isFinite(raw) ? raw : 80));
  if (rng && String(rng.value) !== String(clamped)) rng.value = String(clamped);
  if (num && String(num.value) !== String(clamped)) num.value = String(clamped);
  if (typeof updateEcoPanel === 'function') updateEcoPanel();
}

function triggerEcoGpsAction() {
  const latInp = document.getElementById('ecoLatInput');
  const lngInp = document.getElementById('ecoLngInput');
  const statusEl = document.getElementById('ecoStatusText');

  if (latInp && Number.isFinite(Number(latInp.value)) && String(latInp.value).trim() !== '') {
    ecoCoords.lat = Number(latInp.value);
  }
  if (lngInp && Number.isFinite(Number(lngInp.value)) && String(lngInp.value).trim() !== '') {
    ecoCoords.lng = Number(lngInp.value);
  }

  const isLocalFile = typeof location !== 'undefined' && location.protocol === 'file:';
  if (!navigator.geolocation || isLocalFile) {
    ecoCoords.source = isLocalFile
      ? 'Modo archivo local (file://) • Referencia activa'
      : 'GPS no soportado • Referencia activa';
    ecoVisibleCount = 3;
    if (typeof updateEcoPanel === 'function') updateEcoPanel();
    if (statusEl) {
      statusEl.textContent = isLocalFile
        ? `En archivo local (file://) el navegador bloquea el GPS. Evaluando desde (${ecoCoords.lat.toFixed(4)}, ${ecoCoords.lng.toFixed(4)}) o cargá lat/lng manual.`
        : `GPS no disponible. Evaluando desde (${ecoCoords.lat.toFixed(4)}, ${ecoCoords.lng.toFixed(4)}) o editá lat/lng.`;
    }
    return;
  }

  if (statusEl) statusEl.textContent = 'Obteniendo ubicación GPS...';
  let done = false;
  const fallbackTimer = setTimeout(() => {
    if (done) return;
    done = true;
    ecoCoords.source = 'Sin respuesta GPS • Coordenadas actuales';
    ecoVisibleCount = 3;
    if (typeof updateEcoPanel === 'function') updateEcoPanel();
    if (statusEl) {
      statusEl.textContent = `Tiempo de espera GPS agotado. Evaluando desde (${ecoCoords.lat.toFixed(4)}, ${ecoCoords.lng.toFixed(4)}) o editá lat/lng.`;
    }
  }, 5500);

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      if (done) return;
      done = true;
      clearTimeout(fallbackTimer);
      ecoCoords = {
        lat: Number(pos.coords.latitude.toFixed(4)),
        lng: Number(pos.coords.longitude.toFixed(4)),
        source: 'Ubicación GPS activa'
      };
      if (latInp) latInp.value = String(ecoCoords.lat);
      if (lngInp) lngInp.value = String(ecoCoords.lng);
      ecoVisibleCount = 3;
      if (typeof updateEcoPanel === 'function') updateEcoPanel();
    },
    (err) => {
      if (done) return;
      done = true;
      clearTimeout(fallbackTimer);
      const detail = err && err.message ? ` (${err.message})` : '';
      ecoCoords.source = `GPS sin permiso/señal${detail} • Coordenadas actuales`;
      ecoVisibleCount = 3;
      if (typeof updateEcoPanel === 'function') updateEcoPanel();
      if (statusEl) {
        statusEl.textContent = `No se pudo obtener GPS${detail}. Evaluando desde (${ecoCoords.lat.toFixed(4)}, ${ecoCoords.lng.toFixed(4)}) o editá lat/lng.`;
      }
    },
    { enableHighAccuracy: false, maximumAge: 60000, timeout: 4500 }
  );
}

function triggerEcoSearchAction() {
  const latInp = document.getElementById('ecoLatInput');
  const lngInp = document.getElementById('ecoLngInput');
  const statusEl = document.getElementById('ecoStatusText');
  if (latInp && Number.isFinite(Number(latInp.value))) ecoCoords.lat = Number(latInp.value);
  if (lngInp && Number.isFinite(Number(lngInp.value))) ecoCoords.lng = Number(lngInp.value);
  ecoVisibleCount = 3;
  if (typeof updateEcoPanel === 'function') updateEcoPanel();
  const scrollBox = document.getElementById('ecoPointsScroll');
  if (scrollBox) scrollBox.scrollTop = 0;
  if (statusEl && statusEl.textContent.indexOf('Actualizado') === -1) {
    statusEl.textContent = `${statusEl.textContent} • Búsqueda actualizada`;
  }
}

function bindEcoControls() {
  const ecoSel = document.getElementById('ecoVehicleSelect');
  const rng = document.getElementById('ecoBatteryPctRange');
  const num = document.getElementById('ecoBatteryPctNum');
  const kmInp = document.getElementById('ecoCustomKmInput');
  const latInp = document.getElementById('ecoLatInput');
  const lngInp = document.getElementById('ecoLngInput');
  const gpsBtn = document.getElementById('ecoUseGpsBtn');
  const evalBtn = document.getElementById('ecoEvaluateBtn');
  const moreBtn = document.getElementById('ecoLoadMoreBtn');
  const secPuntos = document.getElementById('sec-puntos');

  if (ecoSel) {
    ecoSel.addEventListener('change', () => {
      const idx = Number(ecoSel.value);
      if (elVehicleSelect && Number.isFinite(idx) && vehicles[idx]) {
        elVehicleSelect.value = String(idx);
        syncVehiclePetrolConsDefault();
        calculate();
      }
      ecoVisibleCount = 3;
      updateEcoPanel();
    });
  }

  if (rng) {
    ['input', 'change'].forEach((evName) => {
      rng.addEventListener(evName, () => triggerEcoBatterySync(rng.value));
    });
  }
  if (num) {
    ['input', 'change'].forEach((evName) => {
      num.addEventListener(evName, () => triggerEcoBatterySync(num.value));
    });
  }

  if (kmInp) {
    ['input', 'change'].forEach((evName) => {
      kmInp.addEventListener(evName, () => updateEcoPanel());
    });
  }

  [latInp, lngInp].forEach((inp) => {
    if (inp) {
      ['input', 'change'].forEach((evName) => {
        inp.addEventListener(evName, () => {
          const la = latInp ? Number(latInp.value) : NaN;
          const lo = lngInp ? Number(lngInp.value) : NaN;
          if (Number.isFinite(la)) ecoCoords.lat = la;
          if (Number.isFinite(lo)) ecoCoords.lng = lo;
          ecoCoords.source = 'Coordenadas manuales';
          updateEcoPanel();
        });
      });
    }
  });

  if (gpsBtn) {
    gpsBtn.addEventListener('click', (e) => {
      e.preventDefault();
      triggerEcoGpsAction();
    });
  }

  if (evalBtn) {
    evalBtn.addEventListener('click', (e) => {
      e.preventDefault();
      triggerEcoSearchAction();
    });
  }

  if (moreBtn) {
    moreBtn.addEventListener('click', (e) => {
      e.preventDefault();
      ecoVisibleCount += 6;
      updateEcoPanel();
    });
  }

  if (secPuntos && !secPuntos.dataset.ecoDelegated) {
    secPuntos.dataset.ecoDelegated = '1';
    secPuntos.addEventListener('input', (e) => {
      const t = e.target;
      if (!t) return;
      if (t.id === 'ecoBatteryPctRange' || t.id === 'ecoBatteryPctNum') {
        triggerEcoBatterySync(t.value);
      } else if (t.id === 'ecoCustomKmInput' || t.id === 'ecoLatInput' || t.id === 'ecoLngInput') {
        updateEcoPanel();
      }
    });
    secPuntos.addEventListener('click', (e) => {
      const btn = e.target && e.target.closest ? e.target.closest('button') : null;
      if (!btn) return;
      if (btn.id === 'ecoUseGpsBtn') {
        e.preventDefault();
        triggerEcoGpsAction();
      } else if (btn.id === 'ecoEvaluateBtn') {
        e.preventDefault();
        triggerEcoSearchAction();
      } else if (btn.id === 'ecoLoadMoreBtn') {
        e.preventDefault();
        ecoVisibleCount += 2;
        updateEcoPanel();
      }
    });
  }
}

bindEcoControls();
loadPuntosCargaFromSheet();


// Noticias EVEA desde Google Sheet (pestaña "news") — últimas 6 ordenadas de la última hacia atrás
const NEWS_SHEET_NAME = 'news';
const NEWS_GVIZ_URL = 'https://docs.google.com/spreadsheets/d/' + SHEET_ID + '/gviz/tq?tqx=out:json&sheet=' + encodeURIComponent(NEWS_SHEET_NAME);
const NEWS_CACHE_KEY = 'evea_news_cache_v90123';

const FALLBACK_EVEA_NEWS = [
  {
    id: 'noticia-7',
    numeroLabel: 'Noticia #7',
    titulo: 'Noticias Diciembre 2026 - Primer Semana',
    descripcion: 'Novedades dell mundo electrico',
    reelUrl: '',
    posterUrl: '',
    igUrl: 'https://www.instagram.com/reel/DgsMVMaxBwe/?utm_source=ig_web_copy_link&avpt=MzRlODBiNWFlZA=='
  },
  {
    id: 'noticia-6',
    numeroLabel: 'Noticia #6',
    titulo: 'Editorial EVEA: eléctricos e híbridos enchufables, el cambio de era que ya se vive en Argentina',
    descripcion: 'Con más de 66.000 vehículos electrificados patentados en los primeros nueve meses de 2026 y un parque enchufable que superó las 20.000 unidades, la discusión ya no es si van a llegar, sino cómo elegir mejor.',
    reelUrl: '',
    posterUrl: '',
    igUrl: 'https://www.instagram.com/reel/DgkDV2NRj-p/?utm_source=ig_web_copy_link&fqnt=MzRlODBiNWFlZA=='
  },
  {
    id: 'noticia-5',
    numeroLabel: 'Noticia #5',
    titulo: 'Recorrimos agencias para conocer las opiniones de distintas marcas',
    descripcion: 'Recorrimos agencias de distintas marcas para ver cómo presentan y explican los vehículos eléctricos e híbridos enchufables: qué consultan los visitantes, cómo comparan autonomía, carga y postventa y qué matices aparecen en cada propuesta.',
    reelUrl: '',
    posterUrl: '',
    igUrl: 'https://www.instagram.com/reel/Dgi-GmyxgeP/?utm_source=ig_web_copy_link&bqrl=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA=='
  },
  {
    id: 'noticia-4',
    numeroLabel: 'Noticia #4',
    titulo: 'La calle opina: ¿qué piensa la gente sobre los autos eléctricos e híbridos?',
    descripcion: 'Salimos a escuchar qué opina la calle sobre la movilidad eléctrica e híbrida enchufable: entre la curiosidad por el silencio al andar y el ahorro diario frente a la nafta, aparecen dudas concretas sobre cómo es cargar en casa.',
    reelUrl: '',
    posterUrl: '',
    igUrl: 'https://www.instagram.com/reel/DgTnT0Kx1F4/?utm_source=ig_web_copy_link&fqnt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA=='
  },
  {
    id: 'noticia-3',
    numeroLabel: 'Noticia #3',
    titulo: 'Preventa en Argentina del nuevo Chery Q eléctrico',
    descripcion: 'A más de una década del debut del Chery QQ en Argentina, se anunció la preventa del renovado Chery Q 100% eléctrico con batería de 42.7 kWh y hasta 400 km de autonomía homologada (NEDC).',
    reelUrl: '',
    posterUrl: 'https://lh3.googleusercontent.com/d/1z_mLqdnwKDGUqXjLf1Z6GFWGNNVG9WaX',
    igUrl: 'https://lh3.googleusercontent.com/d/1z_mLqdnwKDGUqXjLf1Z6GFWGNNVG9WaX'
  },
  {
    id: 'noticia-2',
    numeroLabel: 'Noticia #2',
    titulo: 'Un nuevo auto compacto 100% eléctrico llegará al mercado en 2027: cuál es y contra quiénes competirá',
    descripcion: 'General Motors lo anunció durante el Next 2026, el evento donde se presentó la Captiva PHEV brasileña, confirmando un tercer vehículo 100% eléctrico para la región en 2027.',
    reelUrl: '',
    posterUrl: 'https://www.infobae.com/resizer/v2/44HXFPWK55HS5LSB2NY555LZWM.jpeg?auth=5f68c87cf49ae2fc35688d118699a5eedd37fa2a6d18f0176a03ab25b0785416&smart=true&width=992&height=558&quality=85',
    igUrl: 'https://www.infobae.com/resizer/v2/44HXFPWK55HS5LSB2NY555LZWM.jpeg?auth=5f68c87cf49ae2fc35688d118699a5eedd37fa2a6d18f0176a03ab25b0785416&smart=true&width=992&height=558&quality=85'
  }
];

let eveaNewsItems = FALLBACK_EVEA_NEWS.slice();
let activeExpandedNewsId = '';

function extractDriveDirectUrl(rawUrl) {
  const s = String(rawUrl || '').trim();
  if (!s) return '';
  const mFile = s.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (mFile && mFile[1]) {
    return 'https://drive.google.com/uc?export=download&id=' + mFile[1];
  }
  const mId = s.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (mId && mId[1]) {
    return 'https://drive.google.com/uc?export=download&id=' + mId[1];
  }
  return s;
}

function getInstagramEmbedUrl(rawUrl) {
  const s = String(rawUrl || '').trim();
  if (!s) return '';
  const m = s.match(/instagram\.com\/(?:reel|reels|p)\/([a-zA-Z0-9_-]+)/i);
  if (m && m[1]) {
    return 'https://www.instagram.com/reel/' + m[1] + '/embed/';
  }
  return '';
}

function isDirectVideoFileUrl(url) {
  const clean = String(url || '').toLowerCase().split('?')[0];
  return clean.endsWith('.mp4') || clean.endsWith('.webm') || clean.endsWith('.ogg') || clean.endsWith('.mov');
}

function normalizeDriveImageUrl(rawUrl) {
  const s = String(rawUrl || '').trim();
  if (!s) return '';
  if (/drive\.google\.com|docs\.google\.com\/uc/i.test(s)) {
    const mFile = s.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    const mId = s.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    const id = (mFile && mFile[1]) || (mId && mId[1]);
    if (id) {
      return 'https://drive.google.com/thumbnail?id=' + id + '&sz=w1200';
    }
  }
  return s;
}

function parseNewsFromGvizText(text) {
  if (!text) return [];
  const s = text.indexOf('{');
  const e = text.lastIndexOf('}');
  if (s === -1 || e === -1) return [];
  const data = JSON.parse(text.substring(s, e + 1));
  const table = data && data.table ? data.table : {};
  const cols = (table.cols || []).map(function(c, idx) {
    return normalizeSearchText(c && (c.label || c.id) ? (c.label || c.id) : ('col_' + idx));
  });
  const rows = table.rows || [];
  const parsed = [];

  for (let rIdx = 0; rIdx < rows.length; rIdx++) {
    const r = rows[rIdx];
    const cells = r && r.c ? r.c : [];
    const rowMap = {};
    const nonEmptyVals = [];

    for (let cIdx = 0; cIdx < cells.length; cIdx++) {
      const cell = cells[cIdx];
      const val = cell ? (cell.v !== null && cell.v !== undefined ? cell.v : cell.f) : '';
      const key = cols[cIdx] || ('col_' + cIdx);
      rowMap[key] = val;
      if (val !== null && val !== undefined && String(val).trim() !== '') {
        nonEmptyVals.push(String(val).trim());
      }
    }

    if (nonEmptyVals.length === 0) continue;

    const rawNum = String(rowMap.numero || rowMap.nro || rowMap.id || rowMap.noticia || '').trim();
    const titulo = String(rowMap.titulo || rowMap.titular || rowMap.nombre || rowMap.asunto || rowMap.col_1 || nonEmptyVals[0] || '').trim();
    const descripcion = String(rowMap.descripcion || rowMap.bajada || rowMap.resumen || rowMap.contenido || rowMap.texto || rowMap.col_2 || '').trim();
    const rawVideo = String(rowMap.video || rowMap.reel || rowMap.reel_url || rowMap.video_url || rowMap.url_video || rowMap.mp4 || '').trim();
    const rawPoster = String(rowMap.imagen || rowMap.foto || rowMap.portada || rowMap.poster || rowMap.thumb || '').trim();
    const rawLink = String(rowMap.link || rowMap.url || rowMap.instagram || rowMap.ig || '').trim();

    let numeroLabel = 'Noticia #' + (rIdx + 1);
    if (rawNum) {
      numeroLabel = /^noticia/i.test(rawNum) ? rawNum : ('Noticia #' + rawNum.replace(/^#/, ''));
    }

    const rawUrlCol = String(rowMap.url || rowMap.link || rowMap.instagram || rowMap.ig || '').trim();
    const isIgReelUrl = /instagram\.com\/(reel|reels|p)\//i.test(rawUrlCol) || /instagram\.com\/(reel|reels|p)\//i.test(rawVideo);
    const isExplicitVideo = Boolean(rawVideo) && !isIgReelUrl && isDirectVideoFileUrl(rawVideo);
    const isUrlColVideo = !isIgReelUrl && isDirectVideoFileUrl(rawUrlCol);
    const reelUrl = isExplicitVideo ? extractDriveDirectUrl(rawVideo) : (isUrlColVideo ? extractDriveDirectUrl(rawUrlCol) : '');
    const posterCandidate = rawPoster || (!isIgReelUrl && !isUrlColVideo ? rawUrlCol : '');
    const posterUrl = normalizeDriveImageUrl(posterCandidate) || '';
    const igUrl = rawLink || rawUrlCol || rawVideo || 'https://www.instagram.com/evea.movilidad/';

    parsed.push({
      id: 'evea-news-' + rIdx,
      orderIndex: rIdx,
      numeroLabel: numeroLabel,
      titulo: titulo || numeroLabel,
      descripcion: descripcion,
      reelUrl: reelUrl,
      posterUrl: posterUrl,
      igUrl: igUrl
    });
  }

  parsed.reverse();
  return parsed.slice(0, 6);
}

function renderEveaNewsAccordion() {
  const container = document.getElementById('eveaNewsAccordion');
  const subEl = document.getElementById('eveaNewsCountSub');
  if (!container) return;

  const items = eveaNewsItems.slice(0, 6);
  if (subEl) {
    subEl.textContent = items.length + ' noticias cargadas (de mayor a menor) · Tocá el título para desplegar y reproducir el reel';
  }

  function isNewsImageUrl(u) {
    const raw = String(u || '').trim();
    if (!raw) return false;
    const clean = raw.toLowerCase().split('?')[0];
    return /\.(?:jpe?g|png|webp|gif|avif|svg)$/i.test(clean) ||
      /lh3\.googleusercontent\.com\//i.test(raw) ||
      /drive\.google\.com\/thumbnail/i.test(raw) ||
      /infobae\.com\/resizer\//i.test(raw);
  }

  container.innerHTML = items.map(function(item) {
    const isOpen = activeExpandedNewsId === item.id;
    const hasDirectVideo = item.reelUrl && isDirectVideoFileUrl(item.reelUrl);
    const igEmbedUrl = getInstagramEmbedUrl(item.igUrl);
    const isIgReel = Boolean(igEmbedUrl) || /instagram\.com\/(?:reel|reels|p)\//i.test(String(item.igUrl || ''));
    const imgCandidate = item.posterUrl || (isNewsImageUrl(item.igUrl) ? item.igUrl : '');

    let mediaHtml = '';
    let actionsHtml = '';
    if (hasDirectVideo) {
      mediaHtml =
        '<div class="evea-reel-box">' +
          '<video class="evea-reel-video" controls playsinline preload="metadata"' + (item.posterUrl ? ' poster="' + escapeHtml(item.posterUrl) + '"' : '') + ' src="' + escapeHtml(item.reelUrl) + '"></video>' +
        '</div>';
      actionsHtml =
        '<div class="evea-news-actions">' +
          '<a class="evea-reel-link" href="' + escapeHtml(item.igUrl) + '" target="_blank" rel="noopener noreferrer"><i class="bi bi-play-circle" aria-hidden="true"></i> Ver reel</a>' +
        '</div>';
    } else if (isIgReel && igEmbedUrl) {
      mediaHtml =
        '<div class="evea-reel-box evea-reel-box--embed">' +
          '<iframe class="evea-reel-iframe" src="' + escapeHtml(igEmbedUrl) + '" title="' + escapeHtml(item.titulo) + '" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>' +
        '</div>';
      actionsHtml =
        '<div class="evea-news-actions">' +
          '<a class="evea-reel-link" href="' + escapeHtml(item.igUrl) + '" target="_blank" rel="noopener noreferrer"><i class="bi bi-play-circle" aria-hidden="true"></i> Ver reel</a>' +
        '</div>';
    } else if (imgCandidate) {
      mediaHtml =
        '<div class="evea-news-embedded-img-wrap">' +
          '<img src="' + escapeHtml(imgCandidate) + '" alt="' + escapeHtml(item.titulo) + '" class="evea-news-embedded-img" data-lightbox-src="' + escapeHtml(imgCandidate) + '" data-lightbox-model="' + escapeHtml(item.titulo) + '" loading="lazy" />' +
        '</div>';
    } else if (isIgReel) {
      actionsHtml =
        '<div class="evea-news-actions">' +
          '<a class="evea-reel-link" href="' + escapeHtml(item.igUrl) + '" target="_blank" rel="noopener noreferrer"><i class="bi bi-play-circle" aria-hidden="true"></i> Ver reel</a>' +
        '</div>';
    }

    return (
      '<article class="evea-news-item' + (isOpen ? ' is-open' : '') + '" data-news-id="' + escapeHtml(item.id) + '">' +
        '<button type="button" class="evea-news-trigger" aria-expanded="' + (isOpen ? 'true' : 'false') + '">' +
          '<span class="evea-news-trigger-main">' +
            '<span class="evea-news-num">' + escapeHtml(item.numeroLabel) + '</span>' +
            '<span class="evea-news-title">' + escapeHtml(item.titulo) + '</span>' +
          '</span>' +
          '<i class="bi bi-chevron-down evea-news-chevron" aria-hidden="true"></i>' +
        '</button>' +
        '<div class="evea-news-panel">' +
          (item.descripcion ? '<p class="evea-news-desc">' + escapeHtml(item.descripcion) + '</p>' : '') +
          mediaHtml +
          actionsHtml +
        '</div>' +
      '</article>'
    );
  }).join('');

  container.querySelectorAll('.evea-news-trigger').forEach(function(btn) {
    btn.addEventListener('click', function() {
      const card = btn.closest('.evea-news-item');
      if (!card) return;
      const nid = card.getAttribute('data-news-id') || '';
      const wasOpen = card.classList.contains('is-open');

      container.querySelectorAll('video').forEach(function(v) {
        try { v.pause(); } catch (_) {}
      });

      container.querySelectorAll('.evea-news-item').forEach(function(other) {
        other.classList.remove('is-open');
        const tr = other.querySelector('.evea-news-trigger');
        if (tr) tr.setAttribute('aria-expanded', 'false');
      });

      if (!wasOpen) {
        card.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
        activeExpandedNewsId = nid;
        const vid = card.querySelector('video');
        if (vid) {
          try { vid.play().catch(function() {}); } catch (_) {}
        }
      } else {
        activeExpandedNewsId = '';
      }
    });
  });

  container.querySelectorAll('[data-reel-play], .evea-reel-play-btn--inline').forEach(function(el) {
    el.addEventListener('click', function(ev) {
      ev.stopPropagation();
      const href = el.getAttribute('data-reel-href');
      if (href) {
        window.open(href, '_blank', 'noopener,noreferrer');
      }
    });
  });
}

async function loadEveaNewsFromGoogleSheet() {
  try {
    const cached = JSON.parse(localStorage.getItem(NEWS_CACHE_KEY) || 'null');
    if (cached && Array.isArray(cached.items) && cached.items.length > 0) {
      eveaNewsItems = cached.items.slice(0, 6);
      renderEveaNewsAccordion();
    }
  } catch (_) {}

  try {
    const txt = await fetchSheetTextSmart(NEWS_GVIZ_URL + '&_cb=' + Date.now(), 6000);
    if (txt) {
      const parsed = parseNewsFromGvizText(txt);
      if (parsed && parsed.length > 0) {
        eveaNewsItems = parsed.slice(0, 6);
        try {
          localStorage.setItem(NEWS_CACHE_KEY, JSON.stringify({ items: eveaNewsItems, ts: Date.now() }));
        } catch (_) {}
        renderEveaNewsAccordion();
      }
    }
  } catch (_) {}
}

renderEveaNewsAccordion();
try { loadEveaNewsFromGoogleSheet(); } catch (_) {}


// Patrocinadores / Flyers desde Google Sheet (pestaña "flyer", gid=1317618807) — solo imagen + link, sin title
const FLYER_SHEET_NAME = 'flyer';
const FLYER_SHEET_GID = '1317618807';
const FLYER_GVIZ_URL = 'https://docs.google.com/spreadsheets/d/' + SHEET_ID + '/gviz/tq?tqx=out:json&sheet=' + encodeURIComponent(FLYER_SHEET_NAME) + '&gid=' + FLYER_SHEET_GID;
const FLYER_GVIZ_GID_ONLY_URL = 'https://docs.google.com/spreadsheets/d/' + SHEET_ID + '/gviz/tq?tqx=out:json&gid=' + FLYER_SHEET_GID;
const FLYER_CACHE_KEY = 'evea_flyers_cache_v90168';

const FALLBACK_EVEA_FLYERS = [
  { id: 'ig-promo', img: 'images/0002.jpeg', url: 'https://www.instagram.com/cadcomputacion/', title: 'Instagram @cadcomputacion' },
  { id: 'ad-chargers', img: 'images/0003.jpeg', url: 'https://www.instagram.com/evea.movilidad/?hl=es-la', title: 'Wallboxes y cargadores domiciliarios' },
  { id: 'ad-publicidad', img: 'images/0004.jpeg', url: 'https://www.instagram.com/evea.movilidad/?hl=es-la', title: 'Wallboxes y cargadores domiciliarios' },
  { id: 'ad-gac', img: 'images/0005.jpeg', url: 'https://www.instagram.com/gac.rosario/', title: 'Wallboxes y cargadores domiciliarios' }
];

let eveaFlyerItems = FALLBACK_EVEA_FLYERS.slice();

function resolveFlyerImageSrc(rawImg) {
  let s = String(rawImg || '').trim();
  if (!s) return '';
  // Quitar comillas envolventes o fórmulas simples si vienen de la celda
  s = s.replace(/^["']+|["']+$/g, '').trim();
  const formulaMatch = s.match(/^=\s*(?:HYPERLINK|IMAGE)\(\s*["']([^"']+)["']/i);
  if (formulaMatch && formulaMatch[1]) {
    s = formulaMatch[1].trim();
  }
  if (!s) return '';

  // Normalizar enlaces de Google Drive a URL directa de imagen
  if (/drive\.google\.com|docs\.google\.com\/uc/i.test(s)) {
    const id = extractDriveFileId(s) || (s.match(/\/d\/([a-zA-Z0-9_-]+)/) || [])[1];
    if (id) {
      return 'https://drive.google.com/thumbnail?id=' + id + '&sz=w1200';
    }
  }

  // Normalizar rutas locales tipo ./images/... o /images/... o images/...
  if (/^http:\/\//i.test(s)) {
    return 'https://' + s.slice(7);
  }
  if (/^https:\/\//i.test(s)) {
    return s;
  }
  if (s.startsWith('./')) {
    return s.slice(2);
  }
  if (s.startsWith('/')) {
    return s.slice(1);
  }
  return s;
}

function parseFlyersFromGvizText(text) {
  if (!text) return [];
  const s = text.indexOf('{');
  const e = text.lastIndexOf('}');
  if (s === -1 || e === -1) return [];
  const data = JSON.parse(text.substring(s, e + 1));
  const table = data && data.table ? data.table : {};
  const cols = (table.cols || []).map(function(c, idx) {
    return normalizeSearchText(c && (c.label || c.id) ? (c.label || c.id) : ('col_' + idx));
  });
  const rows = table.rows || [];
  const parsed = [];

  for (let rIdx = 0; rIdx < rows.length; rIdx++) {
    const r = rows[rIdx];
    const cells = r && r.c ? r.c : [];
    const rowMap = {};
    const cellValues = [];

    for (let cIdx = 0; cIdx < cells.length; cIdx++) {
      const cell = cells[cIdx];
      const rawV = cell ? cell.v : '';
      const rawF = cell ? cell.f : '';
      const val = (rawV !== null && rawV !== undefined && String(rawV).trim() !== '')
        ? rawV
        : (rawF !== null && rawF !== undefined ? rawF : '');
      const key = cols[cIdx] || ('col_' + cIdx);
      rowMap[key] = val;
      cellValues.push(String(val || '').trim());
    }

    const rawId = String(rowMap.id || cellValues[0] || ('flyer-' + rIdx)).trim();
    let rawImg = String(
      rowMap.img ||
      rowMap.imagen ||
      rowMap.image ||
      rowMap.imgurl ||
      rowMap.imageurl ||
      rowMap.urlimagen ||
      rowMap.foto ||
      rowMap.ruta ||
      cellValues[1] ||
      ''
    ).trim();

    let rawUrl = String(
      rowMap.url ||
      rowMap.link ||
      rowMap.enlace ||
      rowMap.href ||
      cellValues[2] ||
      ''
    ).trim();

    const rawTitle = String(rowMap.title || rowMap.titulo || cellValues[3] || '').trim();

    // Si alguien pegó la URL de la imagen en columna url y dejó img vacía, rescatarla
    if (!rawImg && /^https?:\/\/.*\.(?:png|jpe?g|webp|gif|avif)(?:\?.*)?$/i.test(rawUrl)) {
      rawImg = rawUrl;
      rawUrl = '#';
    }

    if (!rawImg || /^img$/i.test(rawImg) || /^imagen$/i.test(rawImg)) continue;

    const resolvedImg = resolveFlyerImageSrc(rawImg);
    const safeImg = typeof sanitizeSafeUrl === 'function' ? sanitizeSafeUrl(resolvedImg, true) : resolvedImg;
    if (!safeImg) continue;

    const safeHref = rawUrl && rawUrl !== '#'
      ? (typeof sanitizeSafeUrl === 'function' ? sanitizeSafeUrl(rawUrl, true) : rawUrl)
      : '';

    parsed.push({
      id: rawId,
      img: safeImg,
      url: safeHref || '#',
      title: rawTitle
    });
  }

  return parsed;
}

function renderEveaFlyersGrid() {
  const grid = document.getElementById('eveaFlyersGrid');
  if (!grid) return;

  const validItems = eveaFlyerItems.filter(function(item) {
    return item && item.img && !/0001\.jpe?g$/i.test(String(item.img).trim());
  });

  grid.innerHTML = validItems.map(function(item) {
    const href = String(item.url || '').trim();
    const hasLink = href && href !== '#';
    const altText = escapeHtml(item.title || item.id || 'Flyer EVEA');
    const imgSrc = escapeHtml(item.img);
    const fallbackSrc = escapeHtml(
      (FALLBACK_EVEA_FLYERS.find(function(f) { return f.id === item.id; }) || {}).img || 'images/0001.jpeg'
    );
    const onErrAttr = ' onerror="if(!this.dataset.fbApplied){this.dataset.fbApplied=\'1\';this.src=\'' + fallbackSrc + '\';}"';

    if (hasLink) {
      return (
        '<a class="flyer-sponsor-link" href="' + escapeHtml(href) + '" target="_blank" rel="noopener noreferrer">' +
          '<img class="flyer-sponsor-img" src="' + imgSrc + '" alt="' + altText + '" loading="lazy"' + onErrAttr + ' />' +
        '</a>'
      );
    }
    return (
      '<div class="flyer-sponsor-link">' +
        '<img class="flyer-sponsor-img" src="' + imgSrc + '" alt="' + altText + '" loading="lazy"' + onErrAttr + ' />' +
      '</div>'
    );
  }).join('');
}

async function loadEveaFlyersFromGoogleSheet() {
  try {
    const cached = JSON.parse(localStorage.getItem(FLYER_CACHE_KEY) || 'null');
    if (cached && Array.isArray(cached.items) && cached.items.length > 0) {
      eveaFlyerItems = cached.items;
      renderEveaFlyersGrid();
    }
  } catch (_) {}

  const urlsToTry = [
    FLYER_GVIZ_GID_ONLY_URL + '&_cb=' + Date.now(),
    FLYER_GVIZ_URL + '&_cb=' + Date.now()
  ];

  for (let i = 0; i < urlsToTry.length; i++) {
    try {
      const txt = await fetchSheetTextSmart(urlsToTry[i], 6000);
      if (txt) {
        const parsed = parseFlyersFromGvizText(txt);
        if (parsed && parsed.length > 0) {
          eveaFlyerItems = parsed;
          try {
            localStorage.setItem(FLYER_CACHE_KEY, JSON.stringify({ items: eveaFlyerItems, ts: Date.now() }));
          } catch (_) {}
          renderEveaFlyersGrid();
          break;
        }
      }
    } catch (_) {}
  }
}

renderEveaFlyersGrid();
try { loadEveaFlyersFromGoogleSheet(); } catch (_) {}

// Recargar catálogo y todas las hojas de la planilla (sin tocar el contador de visitas)
async function reloadCatalogAndSheets() {
  const btn = document.getElementById('reloadCatalogBtn');
  const icon = document.getElementById('reloadCatalogIcon');
  const label = document.getElementById('reloadCatalogLabel');

  if (btn) {
    btn.disabled = true;
    btn.classList.remove('is-done');
  }
  if (icon) {
    icon.classList.add('is-spinning');
  }
  if (label) {
    label.textContent = 'Actualizando...';
  }

  // Limpiar cachés de datos de hojas (nunca VISITAS_CACHE_KEY)
  try {
    localStorage.removeItem(CACHE_KEY);
    localStorage.removeItem(PRICES_CACHE_KEY);
    localStorage.removeItem(PUNTOS_CACHE_KEY);
    localStorage.removeItem(DUDAS_CACHE_KEY);
    localStorage.removeItem(SHEET_GLOBAL_INDEX_CACHE_KEY);
    localStorage.removeItem(NEWS_CACHE_KEY);
    localStorage.removeItem(FLYER_CACHE_KEY);
  } catch (_) {}

  const tasks = [];
  if (typeof loadVehiclesFromGoogleSheet === 'function') tasks.push(loadVehiclesFromGoogleSheet(true));
  if (typeof loadPricesFromGoogleSheet === 'function') tasks.push(loadPricesFromGoogleSheet());
  if (typeof loadPuntosCargaFromSheet === 'function') tasks.push(loadPuntosCargaFromSheet());
  if (typeof loadDudasFromGoogleSheet === 'function') tasks.push(loadDudasFromGoogleSheet(true));
  if (typeof loadEveaNewsFromGoogleSheet === 'function') tasks.push(loadEveaNewsFromGoogleSheet());
  if (typeof loadEveaFlyersFromGoogleSheet === 'function') tasks.push(loadEveaFlyersFromGoogleSheet());

  try {
    await Promise.allSettled(tasks);
  } catch (_) {}

  // Forzar recálculo y re-renderizado de todos los componentes y vistas
  try {
    if (typeof populateVehicleSelect === 'function') populateVehicleSelect();
    if (typeof renderQuickChips === 'function') renderQuickChips();
    if (typeof renderCatalogCards === 'function') renderCatalogCards();
    if (typeof syncEcoVehicleSelect === 'function') syncEcoVehicleSelect();
    if (typeof syncVehiclePetrolConsDefault === 'function') syncVehiclePetrolConsDefault();
    if (typeof calculate === 'function') calculate();
    if (typeof renderDudasCards === 'function') renderDudasCards();
    if (typeof renderEveaNewsAccordion === 'function') renderEveaNewsAccordion();
    if (typeof renderEveaFlyersGrid === 'function') renderEveaFlyersGrid();
  } catch (_) {}

  if (icon) {
    icon.classList.remove('is-spinning');
  }
  if (label) {
    label.textContent = 'Actualizado';
  }
  if (btn) {
    btn.classList.add('is-done');
    btn.disabled = false;
  }

  setTimeout(function() {
    if (label) label.textContent = 'Recargar catálogo';
    if (btn) btn.classList.remove('is-done');
  }, 1800);
}

window.reloadCatalogAndSheets = reloadCatalogAndSheets;
window.eveaForceReloadSheets = reloadCatalogAndSheets;

const elReloadCatalogBtn = document.getElementById('reloadCatalogBtn');
if (elReloadCatalogBtn) {
  elReloadCatalogBtn.addEventListener('click', function() {
    reloadCatalogAndSheets();
  });
}


if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
  window.addEventListener('load', function() {
    navigator.serviceWorker.register('./sw.js', { scope: './', updateViaCache: 'none' }).catch(function() {});
  });
}
if (typeof caches !== 'undefined' && caches.keys) {
  caches.keys().then(function(keys) {
    keys.forEach(function(k) {
      if (!/visitas/i.test(k)) caches.delete(k);
    });
  }).catch(function() {});
}


(function initEveaScrollTopAndLightbox() {
  const topBtn = document.getElementById('scrollToTopBtn');
  if (topBtn) {
    const toggleTopBtn = () => {
      const y = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
      if (y > 220) {
        topBtn.classList.add('is-visible');
      } else {
        topBtn.classList.remove('is-visible');
      }
    };
    window.addEventListener('scroll', toggleTopBtn, { passive: true });
    toggleTopBtn();

    topBtn.addEventListener('click', () => {
      try {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch (_) {
        window.scrollTo(0, 0);
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      }
    });
  }

  const lightbox = document.getElementById('eveaImageLightbox');
  const lightboxImg = document.getElementById('eveaImageLightboxImg');
  const lightboxModel = document.getElementById('eveaImageLightboxModel');
  const lightboxClose = document.getElementById('eveaImageLightboxClose');

  if (!lightbox || !lightboxImg || !lightboxModel) return;

  const closeLightbox = () => {
    lightbox.setAttribute('hidden', '');
    lightboxImg.src = '';
    lightboxImg.alt = '';
    lightboxModel.textContent = '';
    document.body.style.overflow = '';
  };

  const openLightbox = (src, modelName) => {
    if (!src) return;
    if (lightbox.parentElement !== document.body) {
      document.body.appendChild(lightbox);
    }
    lightbox.style.zIndex = '20000';
    lightboxImg.src = src;
    lightboxImg.alt = modelName || 'Imagen del modelo';
    lightboxModel.textContent = modelName || '';
    lightbox.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
  };

  document.addEventListener('click', (e) => {
    const target = e.target;
    if (!target || !(target instanceof Element)) return;

    if (target.closest('[data-lightbox-close="true"]') || target.closest('#eveaImageLightboxClose')) {
      closeLightbox();
      return;
    }

    const thumbTrigger = target.closest('[data-lightbox-src]');
    if (thumbTrigger) {
      e.preventDefault();
      e.stopPropagation();
      openLightbox(
        thumbTrigger.getAttribute('data-lightbox-src') || '',
        thumbTrigger.getAttribute('data-lightbox-model') || ''
      );
      return;
    }

    const imgEl = target.closest('img.catalog-card-thumb, .vehicle-card img');
    if (imgEl && imgEl.getAttribute('src')) {
      e.preventDefault();
      e.stopPropagation();
      const card = imgEl.closest('.vehicle-card');
      const modelTitle =
        imgEl.getAttribute('data-model-name') ||
        (card ? (card.querySelector('.tile-title') || {}).textContent : '') ||
        imgEl.getAttribute('alt') ||
        '';
      openLightbox(imgEl.getAttribute('src'), String(modelTitle).trim());
    }
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lightbox.hasAttribute('hidden')) {
      closeLightbox();
    }
  });
})();


(function initEpeBillReaders() {
  const pdfBtn = document.getElementById('epeReadPdfBtn');
  const ocrBtn = document.getElementById('epeReadOcrBtn');
  const pdfInput = document.getElementById('epePdfFileInput');
  const imgInput = document.getElementById('epeImgFileInput');
  const statusEl = document.getElementById('epeBillStatus');
  const tariffEl = document.getElementById('tariffInput');

  if (!pdfBtn && !ocrBtn) return;

  function parseArgentineNumber(str) {
    if (!str) return NaN;
    let s = String(str).replace(/\*/g, '').replace(/\$/g, '').trim();
    if (!s) return NaN;
    if (s.includes('.') && s.includes(',')) {
      s = s.replace(/\./g, '').replace(',', '.');
    } else if (s.includes(',')) {
      s = s.replace(',', '.');
    } else if (/^\d{1,3}(?:\.\d{3})+$/.test(s)) {
      s = s.replace(/\./g, '');
    }
    return Number(s);
  }

  function applyTotalPerKwh(rateVal, totalBill, kwhTotal, sourceLabel) {
    const num = Number(rateVal);
    if (!isFinite(num) || num <= 0) return false;
    const rounded = Math.round(num * 100) / 100;
    if (tariffEl) {
      tariffEl.value = String(rounded);
      tariffEl.dispatchEvent(new Event('input', { bubbles: true }));
      tariffEl.dispatchEvent(new Event('change', { bubbles: true }));
    }
    if (typeof calculate === 'function') {
      try { calculate(); } catch (_) {}
    }
    if (statusEl) {
      const detail =
        isFinite(totalBill) && isFinite(kwhTotal) && kwhTotal > 0
          ? `$ ${fmtNum(totalBill, 2)} / ${fmtNum(kwhTotal, 0)} kWh`
          : '';
      statusEl.innerHTML =
        `<strong>${escapeHtml(sourceLabel)}:</strong> Aplicada <strong>$ ${fmtNum(rounded, 2)} / kWh</strong>` +
        (detail ? ` <span class="epe-bill-meta">(${escapeHtml(detail)})</span>` : '') +
        `<div class="epe-rate-choices"><button type="button" class="chip epe-rate-chip is-selected" disabled>Total factura / kWh: $ ${fmtNum(rounded, 2)}</button></div>`;
      statusEl.removeAttribute('hidden');
    }
    return true;
  }

  function analyzeEpeBillTotalPerKwh(rawText) {
    const lines = String(rawText || '')
      .split(/\r?\n/)
      .map((l) => l.replace(/\s+/g, ' ').trim())
      .filter(Boolean);
    const clean = lines.join(' ');

    let kwhTotal = NaN;
    const kwhPatterns = [
      /consumo\s*total\s*[:\s-]*([0-9]{1,4}(?:[.,][0-9]{1,2})?)\s*k\s*w\s*h/i,
      /consumo\s*total\s*[:\s-]*([0-9]{1,4}(?:[.,][0-9]{1,2})?)/i,
      /\bconsumo\b[^0-9]{0,20}([0-9]{1,4}(?:[.,][0-9]{1,2})?)\s*k\s*w\s*h/i,
      /([0-9]{2,4}(?:[.,][0-9]{1,2})?)\s*k\s*w\s*h/i
    ];
    for (const rx of kwhPatterns) {
      const m = clean.match(rx);
      if (m && m[1]) {
        const cand = parseArgentineNumber(m[1]);
        if (isFinite(cand) && cand >= 1 && cand <= 20000) {
          kwhTotal = cand;
          break;
        }
      }
    }

    let totalBill = NaN;
    const totalPatterns = [
      /\btotal\b[^0-9$*]{0,30}\$?[*\s]*([0-9]{1,3}(?:\.[0-9]{3})*,[0-9]{2})/i,
      /importe\s*total[^0-9$*]{0,30}\$?[*\s]*([0-9]{1,3}(?:\.[0-9]{3})*,[0-9]{2})/i,
      /\btotal\b[^0-9$*]{0,30}\$?[*\s]*([0-9]+(?:[.,][0-9]{1,2})?)/i,
      /\$[*\s]*([0-9]{1,3}(?:\.[0-9]{3})*,[0-9]{2})/i
    ];
    for (const rx of totalPatterns) {
      const m = clean.match(rx);
      if (m && m[1]) {
        const cand = parseArgentineNumber(m[1]);
        if (isFinite(cand) && cand >= 500 && cand <= 50000000) {
          totalBill = cand;
          break;
        }
      }
    }

    const rate =
      isFinite(totalBill) && isFinite(kwhTotal) && kwhTotal > 0 && totalBill > 0
        ? totalBill / kwhTotal
        : NaN;

    return {
      rate: isFinite(rate) ? rate : null,
      kwhTotal: isFinite(kwhTotal) ? kwhTotal : null,
      totalBill: isFinite(totalBill) ? totalBill : null
    };
  }

  function renderOnlyTotalPerKwh(analysis, sourceLabel) {
    if (!statusEl) return;
    if (analysis.rate == null) {
      statusEl.innerHTML =
        `<strong>${escapeHtml(sourceLabel)}:</strong> No se pudo calcular <strong>Total factura / kWh</strong> automáticamente. ` +
        `Podés escribir el valor directo en <strong>Tarifa eléctrica ($ / kWh)</strong>.`;
      statusEl.removeAttribute('hidden');
      return;
    }
    applyTotalPerKwh(analysis.rate, analysis.totalBill, analysis.kwhTotal, sourceLabel);
  }

  function loadScriptOnce(src) {
    return new Promise((resolve, reject) => {
      const existing = document.querySelector('script[src="' + src + '"]');
      if (existing) {
        if (existing.dataset.loaded === '1') {
          resolve();
          return;
        }
        existing.addEventListener('load', () => resolve(), { once: true });
        existing.addEventListener('error', () => reject(new Error('Error cargando ' + src)), { once: true });
        return;
      }
      const s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.onload = () => {
        s.dataset.loaded = '1';
        resolve();
      };
      s.onerror = () => reject(new Error('No se pudo cargar ' + src));
      document.head.appendChild(s);
    });
  }

  async function ensurePdfJs() {
    if (!window.pdfjsLib || typeof window.pdfjsLib.getDocument !== 'function') {
      await loadScriptOnce('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js');
    }
    if (window.pdfjsLib && window.pdfjsLib.GlobalWorkerOptions) {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc =
        'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    }
    return window.pdfjsLib;
  }

  async function ensureTesseract() {
    if (!window.Tesseract || typeof window.Tesseract.recognize !== 'function') {
      await loadScriptOnce('https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js');
    }
    return window.Tesseract;
  }

  function prepareHighContrastCanvasFromImage(sourceImgOrCanvas) {
    const w = sourceImgOrCanvas.naturalWidth || sourceImgOrCanvas.width || 0;
    const h = sourceImgOrCanvas.naturalHeight || sourceImgOrCanvas.height || 0;
    if (!w || !h) return sourceImgOrCanvas;
    const scale = w < 1400 ? Math.min(2.5, 1600 / w) : 1.5;
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    const ctx = canvas.getContext('2d');
    if (!ctx) return sourceImgOrCanvas;
    ctx.filter = 'grayscale(1) contrast(1.45) brightness(1.05)';
    ctx.drawImage(sourceImgOrCanvas, 0, 0, canvas.width, canvas.height);
    return canvas;
  }

  async function extractPdfTextOrOcr(file) {
    const buf = await file.arrayBuffer();
    try {
      const pdfjs = await ensurePdfJs();
      if (pdfjs && typeof pdfjs.getDocument === 'function') {
        const doc = await pdfjs.getDocument({ data: buf }).promise;
        let fullText = '';
        for (let p = 1; p <= doc.numPages; p++) {
          const page = await doc.getPage(p);
          const content = await page.getTextContent();
          fullText += ' ' + content.items.map((it) => it.str || '').join(' ');
        }
        if (fullText.trim().length > 25) {
          return { text: fullText, mode: 'Factura EPE PDF' };
        }

        const Tess = await ensureTesseract();
        let ocrCombined = '';
        const maxPages = Math.min(doc.numPages, 2);
        for (let p = 1; p <= maxPages; p++) {
          const page = await doc.getPage(p);
          const viewport = page.getViewport({ scale: 2.5 });
          const canvas = document.createElement('canvas');
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          const ctx = canvas.getContext('2d');
          ctx.filter = 'grayscale(1) contrast(1.4) brightness(1.05)';
          await page.render({ canvasContext: ctx, viewport }).promise;
          if (Tess && typeof Tess.recognize === 'function') {
            const res = await Tess.recognize(canvas, 'spa+eng');
            if (res && res.data && res.data.text) {
              ocrCombined += '\n' + res.data.text;
            }
          }
        }
        return { text: ocrCombined, mode: 'Factura EPE PDF escaneado (OCR)' };
      }
    } catch (_) {}

    const dec = new TextDecoder('latin1');
    return {
      text: dec.decode(buf).replace(/[^\x20-\x7E\u00A0-\u00FF]/g, ' '),
      mode: 'Factura EPE PDF'
    };
  }

  async function extractImageOcrText(file) {
    const Tess = await ensureTesseract();
    if (!Tess || typeof Tess.recognize !== 'function') return '';
    try {
      const bitmap = await createImageBitmap(file);
      const canvas = prepareHighContrastCanvasFromImage(bitmap);
      const res = await Tess.recognize(canvas, 'spa+eng');
      return (res && res.data && res.data.text) ? res.data.text : '';
    } catch (_) {
      const res = await Tess.recognize(file, 'spa+eng');
      return (res && res.data && res.data.text) ? res.data.text : '';
    }
  }

  if (pdfBtn && pdfInput) {
    pdfBtn.addEventListener('click', () => pdfInput.click());
    pdfInput.addEventListener('change', async () => {
      const file = pdfInput.files && pdfInput.files[0];
      if (!file) return;
      if (statusEl) {
        statusEl.innerHTML = `Leyendo factura EPE (<strong>${escapeHtml(file.name)}</strong>)...`;
        statusEl.removeAttribute('hidden');
      }
      try {
        const extracted = await extractPdfTextOrOcr(file);
        const analysis = analyzeEpeBillTotalPerKwh(extracted.text);
        renderOnlyTotalPerKwh(analysis, extracted.mode);
      } catch (_) {
        if (statusEl) {
          statusEl.innerHTML = `No se pudo leer el archivo <strong>${escapeHtml(file.name)}</strong>. Podés ingresar el valor en <strong>Tarifa eléctrica ($ / kWh)</strong>.`;
          statusEl.removeAttribute('hidden');
        }
      } finally {
        pdfInput.value = '';
      }
    });
  }

  if (ocrBtn && imgInput) {
    ocrBtn.addEventListener('click', () => imgInput.click());
    imgInput.addEventListener('change', async () => {
      const file = imgInput.files && imgInput.files[0];
      if (!file) return;
      if (statusEl) {
        statusEl.innerHTML = `Analizando imagen de factura EPE con OCR (<strong>${escapeHtml(file.name)}</strong>)...`;
        statusEl.removeAttribute('hidden');
      }
      try {
        const txt = await extractImageOcrText(file);
        const analysis = analyzeEpeBillTotalPerKwh(txt);
        renderOnlyTotalPerKwh(analysis, 'Factura EPE Foto / OCR');
      } catch (_) {
        if (statusEl) {
          statusEl.innerHTML = `No se pudo ejecutar el OCR sobre <strong>${escapeHtml(file.name)}</strong>. Podés ingresar el valor en <strong>Tarifa eléctrica ($ / kWh)</strong>.`;
          statusEl.removeAttribute('hidden');
        }
      } finally {
        imgInput.value = '';
      }
    });
  }
})();



(function initEveaBmsBalanceoModule() {
  const cellsGrid = document.getElementById('bmsCellsGrid');
  const btn80 = document.getElementById('bmsBtn80');
  const btn100 = document.getElementById('bmsBtn100');
  const btnDesbalancear = document.getElementById('bmsBtnDesbalancear');
  const btnBalancear = document.getElementById('bmsBtnBalancear');
  const alwaysBalBarBtn = document.getElementById('bmsAlwaysBalanceoBtn');
  const modeBadge = document.getElementById('bmsModeBadge');
  const deltaVEl = document.getElementById('bmsDeltaV');
  const balStatusEl = document.getElementById('bmsBalStatus');
  const socStatusEl = document.getElementById('bmsSocStatus');
  const simExplanationEl = document.getElementById('bmsSimExplanation');

  let targetCharge = 80;
  let isBalancing = false;
  let balanceTimer = null;
  let cellVoltages = [3.318, 3.321, 3.315, 3.324, 3.319, 3.320];

  function setPresetVoltages(mode, imbalanced) {
    if (mode === 80) {
      cellVoltages = imbalanced
        ? [3.332, 3.285, 3.328, 3.279, 3.325, 3.290]
        : [3.318, 3.321, 3.315, 3.324, 3.319, 3.320];
    } else {
      cellVoltages = imbalanced
        ? [3.635, 3.555, 3.628, 3.548, 3.630, 3.562]
        : [3.588, 3.591, 3.586, 3.593, 3.589, 3.590];
    }
  }

  function renderCells() {
    if (!cellsGrid) return;
    const minV = Math.min(...cellVoltages);
    const maxV = Math.max(...cellVoltages);
    const diffV = maxV - minV;
    const avgV = cellVoltages.reduce((a, b) => a + b, 0) / cellVoltages.length;

    cellsGrid.innerHTML = '';
    cellVoltages.forEach((v, idx) => {
      const isHigh = diffV > 0.035 && v >= maxV - 0.008;
      const pct = Math.max(20, Math.min(100, ((v - 3.10) / (3.66 - 3.10)) * 100));

      const box = document.createElement('div');
      box.className = 'bms-cell-box' + (isBalancing && isHigh ? ' is-balancing' : '');

      const label = document.createElement('div');
      label.className = 'bms-cell-name';
      label.textContent = `Celda #${idx + 1}`;

      const cap = document.createElement('div');
      cap.className = 'bms-cell-cap';

      const meter = document.createElement('div');
      meter.className = 'bms-cell-meter';

      const fill = document.createElement('div');
      fill.className = 'bms-cell-fill';
      fill.style.height = `${pct.toFixed(0)}%`;
      meter.appendChild(fill);

      const volt = document.createElement('div');
      volt.className = 'bms-cell-volt tabular';
      volt.textContent = `${v.toFixed(3)} V`;

      const state = document.createElement('div');
      state.className = 'bms-cell-state' + (isBalancing && isHigh ? ' is-bal' : '');
      if (isBalancing && isHigh) {
        state.textContent = 'Balanceando';
      } else if (diffV > 0.035 && v === maxV) {
        state.textContent = 'Más alta';
      } else if (diffV > 0.035 && v === minV) {
        state.textContent = 'Más baja';
      } else {
        state.textContent = 'Equilibrada';
      }

      box.appendChild(label);
      box.appendChild(cap);
      box.appendChild(meter);
      box.appendChild(volt);
      box.appendChild(state);
      cellsGrid.appendChild(box);
    });

    if (deltaVEl) {
      deltaVEl.textContent = `${diffV.toFixed(3)} V`;
      deltaVEl.style.color = diffV > 0.035 ? '#fbbf24' : 'var(--primary)';
    }

    if (balStatusEl) {
      if (isBalancing) {
        balStatusEl.textContent = 'Activo · Emparejando';
        balStatusEl.style.color = '#fbbf24';
      } else if (diffV > 0.035) {
        balStatusEl.textContent = 'Desbalance detectado';
        balStatusEl.style.color = '#fbbf24';
      } else {
        balStatusEl.textContent = 'Equilibrado';
        balStatusEl.style.color = 'var(--primary)';
      }
    }

    if (targetCharge === 80) {
      if (modeBadge) {
        modeBadge.textContent = 'Modo: Carga al 80 % (Uso diario)';
        modeBadge.className = 'bms-mode-badge is-blue';
      }
      if (socStatusEl) socStatusEl.textContent = `80 % · Prom. ${avgV.toFixed(3)} V`;
      if (simExplanationEl) {
        simExplanationEl.innerHTML =
          '<strong>Carga al 80 %:</strong> ideal para el uso cotidiano. Reduce el estrés en el tramo alto de tensión y deja margen para el frenado regenerativo desde el primer kilómetro.';
      }
    } else {
      if (modeBadge) {
        modeBadge.textContent = 'Modo: Carga al 100 % (Viaje / Calibración)';
        modeBadge.className = 'bms-mode-badge is-green';
      }
      if (socStatusEl) socStatusEl.textContent = `100 % · Prom. ${avgV.toFixed(3)} V`;
      if (simExplanationEl) {
        simExplanationEl.innerHTML =
          '<strong>Carga al 100 %:</strong> aprovecha toda la capacidad disponible y facilita que el BMS calibre el SoC y complete el balanceo al llegar arriba; conviene salir a rodar sin dejarlo días al 100 %.';
      }
    }
  }

  function stopBalancing() {
    isBalancing = false;
    if (balanceTimer) {
      clearInterval(balanceTimer);
      balanceTimer = null;
    }
  }

  function triggerBalanceAnimation() {
    stopBalancing();
    isBalancing = true;
    renderCells();

    balanceTimer = setInterval(() => {
      const target = targetCharge === 80 ? 3.319 : 3.589;
      cellVoltages = cellVoltages.map((v) => {
        const step = (target - v) * 0.28;
        const nextV = Math.abs(step) < 0.001 ? target : v + step;
        return Number(nextV.toFixed(3));
      });

      const maxDelta = Math.max(...cellVoltages) - Math.min(...cellVoltages);
      renderCells();

      if (maxDelta <= 0.006) {
        stopBalancing();
        renderCells();
      }
    }, 260);
  }

  if (btn80) {
    btn80.addEventListener('click', () => {
      stopBalancing();
      targetCharge = 80;
      btn80.classList.add('is-active');
      if (btn100) btn100.classList.remove('is-active');
      setPresetVoltages(80, false);
      renderCells();
    });
  }

  if (btn100) {
    btn100.addEventListener('click', () => {
      stopBalancing();
      targetCharge = 100;
      btn100.classList.add('is-active');
      if (btn80) btn80.classList.remove('is-active');
      setPresetVoltages(100, false);
      renderCells();
    });
  }

  if (btnDesbalancear) {
    btnDesbalancear.addEventListener('click', () => {
      stopBalancing();
      setPresetVoltages(targetCharge, true);
      renderCells();
    });
  }

  if (btnBalancear) btnBalancear.addEventListener('click', triggerBalanceAnimation);
  if (alwaysBalBarBtn) alwaysBalBarBtn.addEventListener('click', triggerBalanceAnimation);

  // Sección Degradación (line chart mes a mes hasta 10 años en vivo)
  const DEG_PROFILES = {
    casa_siempre: {
      shortLabel: '100 % CARGA LENTA / DOMICILIARIA',
      title: '100 % CARGA LENTA / DOMICILIARIA (CASA)',
      initDrop: 2.35,
      annualRate: 0.63,
      color: '#00d48a',
      stress: 'Bajo · Carga lenta / domiciliaria',
      tip: 'Carga lenta / domiciliaria en casa (CA): menor temperatura y menor estrés en celdas. En baterías LFP (~8–13 % de pérdida estimada a 10 años), hacé una carga al 100 % periódica para calibrar el BMS.'
    },
    '80_20': {
      shortLabel: '80 % CARGA LENTA / DOMICILIARIA · 20 % CARGA RÁPIDA',
      title: '80 % CARGA LENTA / DOMICILIARIA · 20 % CARGA RÁPIDA',
      initDrop: 2.65,
      annualRate: 0.72,
      color: '#38bdf8',
      stress: 'Bajo–Moderado · 80 % lenta / 20 % rápida',
      tip: 'Predomina la carga lenta / domiciliaria en casa (80 %) con un 20 % de carga rápida ocasional en ruta o ciudad, manteniendo el desgaste acotado.'
    },
    '50_50': {
      shortLabel: '50 % CARGA LENTA / DOMICILIARIA · 50 % CARGA RÁPIDA',
      title: '50 % CARGA LENTA / DOMICILIARIA · 50 % CARGA RÁPIDA',
      initDrop: 3.00,
      annualRate: 0.81,
      color: '#a78bfa',
      stress: 'Moderado · 50 % lenta / 50 % rápida',
      tip: 'Mitad de cargas lentas / domiciliarias y mitad de cargas rápidas: mayor temperatura acumulada que en casa, conviene evitar dejar el auto al 100 % con calor.'
    },
    '20_80': {
      shortLabel: '20 % CARGA LENTA / DOMICILIARIA · 80 % CARGA RÁPIDA',
      title: '20 % CARGA LENTA / DOMICILIARIA · 80 % CARGA RÁPIDA',
      initDrop: 3.35,
      annualRate: 0.90,
      color: '#fbbf24',
      stress: 'Moderado–Alto · 20 % lenta / 80 % rápida',
      tip: 'Predominio marcado de carga rápida (80 %, con puntos de 50 kW, 100 kW o más) frente a carga lenta / domiciliaria (20 %): mayor exigencia térmica y de corriente (~10–16 % a 10 años).'
    },
    '100_pct': {
      shortLabel: '100 % (CARGA RÁPIDA / MÁXIMA)',
      title: 'CARGA AL 100 % HABITUAL (ALTA TENSIÓN / RÁPIDA)',
      initDrop: 3.75,
      annualRate: 1.00,
      color: '#fb7185',
      stress: 'Alto · 100 % / exigencia elevada',
      tip: 'Llevar siempre al 100 % (especialmente con carga rápida de 50 kW, 100 kW o más, o dejando el auto estacionado a carga máxima) aumenta el estrés químico; reservá el 100 % para viajes o calibración.'
    }
  };

  // Potencia de carga rápida seleccionada en el <select>: 50 kW, 100 kW o 150 kW
  const FAST_CHARGE_POWER_SPECS = {
    '50kw':  { kw: 50,  label: 'Carga rápida 50 kW',  deteriorationMult: 0.92 },
    '100kw': { kw: 100, label: 'Carga rápida 100 kW', deteriorationMult: 1.00 },
    '150kw': { kw: 150, label: 'Carga rápida 150 kW', deteriorationMult: 1.14 }
  };

  function getSelectedFastPowerKey() {
    const sel = document.getElementById('bmsFastChargeSelect');
    const val = sel ? sel.value : '100kw';
    return FAST_CHARGE_POWER_SPECS[val] ? val : '100kw';
  }

  function getFastDcShare(key) {
    if (key === '80_20') return 0.20;
    if (key === '50_50') return 0.50;
    if (key === '20_80') return 0.80;
    if (key === '100_pct') return 1.00;
    return 0.0;
  }

  function getVehicleDegradationProfile(vOverride) {
    const v = vOverride || (typeof getSelectedVehicle === 'function' ? getSelectedVehicle() : (vehicles[0] || FALLBACK_VEHICLES[0]));
    const vehName = v && v.name ? v.name : 'Vehículo seleccionado';
    const type = String((v && v.type) || 'BEV').toUpperCase();
    const cap = Math.max(8, Number(v && v.cap) || (type === 'PHEV' ? 18.3 : 45));
    const cycles = Math.max(1000, Number(v && v.chargeCycles) || (type === 'PHEV' ? 3000 : 3500));
    const maxDc = Math.max(3.7, Number(v && v.maxBattKw) || Number(v && v.maxAcKw) || 50);

    // Si la planilla define deg_factor explícito, se respeta directamente
    if (v && Number(v.degFactor) > 0) {
      const customMult = Math.max(0.65, Math.min(1.55, Number(v.degFactor)));
      return {
        vehName,
        type,
        cap,
        cycles,
        maxDc,
        chemistryLabel: v.chemistry || 'Definido en planilla',
        modelMult: Number(customMult.toFixed(2)),
        reason: `Factor planilla (${customMult.toFixed(2)}x)`
      };
    }

    // 1. Factor por vida útil en ciclos (referencia 3.500 ciclos = 1.00; más ciclos => menor degradación)
    const cycleFactor = Math.max(0.84, Math.min(1.18, Math.pow(3500 / cycles, 0.42)));

    // 2. Factor por tamaño de pack y estrés C-rate (packs chicos ciclan más veces para los mismos km)
    const capFactor = type === 'PHEV'
      ? 1.12
      : (cap <= 32 ? 1.08 : (cap <= 46 ? 1.02 : (cap >= 60 ? 0.94 : 0.98)));

    // 3. Relación potencia máxima de carga / capacidad (tasa C máxima)
    const cRate = maxDc / cap;
    const cRateFactor = cRate > 2.2 ? 1.05 : (cRate < 1.2 ? 0.97 : 1.00);

    const rawMult = cycleFactor * capFactor * cRateFactor;
    const modelMult = Number(Math.max(0.78, Math.min(1.35, rawMult)).toFixed(2));

    const chemGuess = v && v.chemistry
      ? v.chemistry
      : (cycles >= 3500 ? 'LFP / Alta durabilidad' : 'NCM / Estándar');

    return {
      vehName,
      type,
      cap,
      cycles,
      maxDc,
      chemistryLabel: chemGuess,
      modelMult,
      reason: `${fmtNum(cap, 1)} kWh · ${Math.round(cycles).toLocaleString('es-AR')} ciclos (${modelMult.toFixed(2)}x)`
    };
  }

  window.getVehicleDegradationProfile = getVehicleDegradationProfile;

  // Calcula el deterioro (pérdida de SOH) en función del modelo de vehículo, potencia rápida y perfil
  function getMonthlySohSeries(prof, fastPowerKey = getSelectedFastPowerKey()) {
    const spec = FAST_CHARGE_POWER_SPECS[fastPowerKey] || FAST_CHARGE_POWER_SPECS['100kw'];
    const dcShare = getFastDcShare(activeDegKey);
    const powerFactor = dcShare > 0 ? (1 + dcShare * (spec.deteriorationMult - 1)) : 1.0;
    const vehDeg = getVehicleDegradationProfile();
    const totalFactor = powerFactor * vehDeg.modelMult;
    const vSel = typeof getSelectedVehicle === 'function' ? getSelectedVehicle() : (vehicles[0] || FALLBACK_VEHICLES[0]);
    const autonomyKm = Math.max(40, Number(vSel && vSel.autonomy) || 300);
    const totalCycles = Math.max(500, Math.round(Number(vSel && vSel.chargeCycles) || 3500));
    const kmInput = document.getElementById('bmsDegKmMonthInput');
    const kmPerMonth = kmInput ? Math.max(50, Math.min(30000, Number(kmInput.value) || 1200)) : 1200;
    const cyclesPerMonth = kmPerMonth / autonomyKm;
    const series = [];
    let cumOverCyclePenalty = 0;
    for (let m = 0; m <= 120; m++) {
      const cyclesAtM = m * cyclesPerMonth;
      if (m > 0 && cyclesAtM > totalCycles) {
        const overRatio = Math.min(2.5, (cyclesAtM - totalCycles) / totalCycles);
        cumOverCyclePenalty += 0.045 * (1 + overRatio * 1.4) * vehDeg.modelMult;
      }
      const knee = (prof.initDrop * totalFactor) * (1 - Math.exp(-m / 18));
      const linear = (prof.annualRate * totalFactor) * (m / 12);
      const val = Math.max(50, Math.min(100, 100 - knee - linear - cumOverCyclePenalty));
      series.push(Number(val.toFixed(2)));
    }
    return series;
  }

  let activeDegKey = 'casa_siempre';
  let currentDegMonth = 0;
  let degAnimTimer = null;

  function stopDegAnimation() {
    if (degAnimTimer) {
      clearInterval(degAnimTimer);
      degAnimTimer = null;
    }
  }

  function drawDegLineChart(prof, series, upToMonth) {
    try {
      const vSel = (typeof getSelectedVehicle === 'function')
        ? getSelectedVehicle()
        : (Array.isArray(vehicles) && vehicles[0]) || null;
      const kmInput = document.getElementById('bmsDegKmMonthInput');
      const fastSel = document.getElementById('bmsFastChargeSelect');
      window.__eveaLastDegSimulation = {
        prof,
        profileKey: (typeof activeDegKey !== 'undefined') ? activeDegKey : 'casa_siempre',
        fastKey: (fastSel && fastSel.value) || '100kw',
        kmPerMonth: kmInput ? (Number(kmInput.value) || 1200) : 1200,
        upToMonth: Number(upToMonth) || 0,
        series: Array.isArray(series) ? series.slice() : null,
        vehicle: vSel ? {
          name: vSel.name || 'Vehículo EVEA',
          autonomy: Number(vSel.autonomy) || 330,
          cap: Number(vSel.cap) || 30.24
        } : null
      };
      if (typeof window.__eveaRefreshAutonomyYearModal === 'function') {
        window.__eveaRefreshAutonomyYearModal();
      }
    } catch (_) {}

    const canvas = document.getElementById('bmsDegLineChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const padL = 46;
    const padR = 18;
    const padT = 16;
    const padB = 34;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    const minY = 82;
    const maxY = 101;

    ctx.clearRect(0, 0, w, h);

    ctx.font = '11px Inter, sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let yPct = 84; yPct <= 100; yPct += 4) {
      const yPos = padT + plotH * (1 - (yPct - minY) / (maxY - minY));
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.10)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(padL, yPos);
      ctx.lineTo(padL + plotW, yPos);
      ctx.stroke();

      ctx.fillStyle = '#94a3b8';
      ctx.fillText(`${yPct}%`, padL - 7, yPos);
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (let yr = 0; yr <= 10; yr++) {
      const mTick = yr * 12;
      const xPos = padL + plotW * (mTick / 120);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(xPos, padT);
      ctx.lineTo(xPos, padT + plotH);
      ctx.stroke();

      ctx.fillStyle = '#94a3b8';
      ctx.fillText(`${yr}a`, xPos, padT + plotH + 8);
    }

    const maxIdx = Math.max(0, Math.min(120, upToMonth));

    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    for (let m = 0; m <= 120; m++) {
      const x = padL + plotW * (m / 120);
      const y = padT + plotH * (1 - (series[m] - minY) / (maxY - minY));
      if (m === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();

    ctx.strokeStyle = prof.color || '#00d48a';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    for (let m = 0; m <= maxIdx; m++) {
      const x = padL + plotW * (m / 120);
      const y = padT + plotH * (1 - (series[m] - minY) / (maxY - minY));
      if (m === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    const curX = padL + plotW * (maxIdx / 120);
    const curY = padT + plotH * (1 - (series[maxIdx] - minY) / (maxY - minY));
    ctx.fillStyle = prof.color || '#00d48a';
    ctx.beginPath();
    ctx.arc(curX, curY, 5.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#07111a';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  function getDegCycleStats(clampedMonth) {
    const v = typeof getSelectedVehicle === 'function' ? getSelectedVehicle() : (vehicles[0] || FALLBACK_VEHICLES[0]);
    const vehName = v && v.name ? v.name : 'Vehículo';
    const autonomyKm = Math.max(40, Number(v && v.autonomy) || 300);
    const totalCycles = Math.max(500, Math.round(Number(v && v.chargeCycles) || 3500));
    const kmInput = document.getElementById('bmsDegKmMonthInput');
    const kmPerMonth = kmInput ? Math.max(50, Math.min(30000, Number(kmInput.value) || 1200)) : 1200;
    const cyclesPerMonth = kmPerMonth / autonomyKm;
    const cyclesDone = Math.round(clampedMonth * cyclesPerMonth);
    const cyclesPct = Math.min(999, (cyclesDone / totalCycles) * 100);
    const kmAccum = Math.round(clampedMonth * kmPerMonth);
    return {
      vehName,
      autonomyKm,
      totalCycles,
      kmPerMonth,
      cyclesPerMonth,
      cyclesDone,
      cyclesPct,
      kmAccum
    };
  }

  function updateDegReadout(prof, series, monthVal, isLiveRunning = false) {
    const clampedMonth = Math.max(0, Math.min(120, Number(monthVal) || 0));
    const valNow = series[clampedMonth].toFixed(2);
    const lostNow = (100 - series[clampedMonth]).toFixed(2);
    const yrNow = Math.floor(clampedMonth / 12);
    const moInYr = clampedMonth % 12;
    const cStats = getDegCycleStats(clampedMonth);

    const readoutEl = document.getElementById('bmsDegTimelineReadout');
    const badgeEl = document.getElementById('bmsDegMonthBadge');
    const statusTag = isLiveRunning
      ? ' · EN VIVO'
      : (clampedMonth === 120 ? ' · FINAL A 10 AÑOS' : '');
    const fastSpec = FAST_CHARGE_POWER_SPECS[getSelectedFastPowerKey()] || FAST_CHARGE_POWER_SPECS['100kw'];
    const fastTag = getFastDcShare(activeDegKey) > 0 ? ` · ${fastSpec.label}` : '';
    const cyclesFmt = cStats.cyclesDone.toLocaleString('es-AR');
    const totalCyclesFmt = cStats.totalCycles.toLocaleString('es-AR');

    if (readoutEl) {
      readoutEl.textContent = `Mes ${clampedMonth} / 120 (Año ${yrNow}, Mes ${moInYr}) · Salud: ${valNow} % (-${lostNow} %) · Ciclos: ${cyclesFmt} / ${totalCyclesFmt}${fastTag}${statusTag}`;
    }
    if (badgeEl) {
      badgeEl.textContent = `${valNow}% · ${clampedMonth}m · ${cyclesFmt} ciclos`;
    }

    const vehRefSubEl = document.getElementById('bmsDegVehRefSub');
    if (vehRefSubEl) {
      vehRefSubEl.textContent = `${cStats.vehName} (~${cStats.autonomyKm} km/ciclo)`;
    }
    const isExceeded = cStats.cyclesDone >= cStats.totalCycles || cStats.cyclesPct >= 100;
    const isNear = !isExceeded && cStats.cyclesPct >= 80;
    const stateClass = isExceeded ? 'is-exceeded' : (isNear ? 'is-near' : 'is-ok');
    const excessCycles = Math.max(0, cStats.cyclesDone - cStats.totalCycles);
    const remainingCycles = Math.max(0, cStats.totalCycles - cStats.cyclesDone);

    const cyclesCardEl = document.getElementById('bmsDegCyclesCard');
    if (cyclesCardEl) {
      cyclesCardEl.classList.remove('is-ok', 'is-near', 'is-exceeded');
      cyclesCardEl.classList.add(stateClass);
    }
    const cyclesBadgeEl = document.getElementById('bmsDegCyclesStatusBadge');
    if (cyclesBadgeEl) {
      cyclesBadgeEl.classList.remove('is-ok', 'is-near', 'is-exceeded');
      cyclesBadgeEl.classList.add(stateClass);
      cyclesBadgeEl.textContent = isExceeded
        ? 'EXCEDIDO'
        : (isNear ? 'CERCA DEL LÍMITE' : 'EN RANGO');
    }
    const cyclesCounterEl = document.getElementById('bmsDegCyclesCounter');
    if (cyclesCounterEl) {
      cyclesCounterEl.classList.remove('is-ok', 'is-near', 'is-exceeded');
      cyclesCounterEl.classList.add(stateClass);
      cyclesCounterEl.textContent = `${cyclesFmt} / ${totalCyclesFmt} ciclos`;
    }
    const cyclesFillEl = document.getElementById('bmsDegCyclesProgressFill');
    if (cyclesFillEl) {
      cyclesFillEl.classList.remove('is-ok', 'is-near', 'is-exceeded');
      cyclesFillEl.classList.add(stateClass);
      cyclesFillEl.style.width = `${Math.min(100, cStats.cyclesPct).toFixed(1)}%`;
    }
    const cyclesPctSubEl = document.getElementById('bmsDegCyclesPctSub');
    if (cyclesPctSubEl) {
      cyclesPctSubEl.classList.remove('is-ok', 'is-near', 'is-exceeded');
      cyclesPctSubEl.classList.add(stateClass);
      if (isExceeded) {
        cyclesPctSubEl.textContent = `${fmtNum(cStats.cyclesPct, 1)} % · +${excessCycles.toLocaleString('es-AR')} ciclos sobre nominal`;
      } else if (isNear) {
        cyclesPctSubEl.textContent = `${fmtNum(cStats.cyclesPct, 1)} % · Restan ${remainingCycles.toLocaleString('es-AR')} ciclos`;
      } else {
        cyclesPctSubEl.textContent = `${fmtNum(cStats.cyclesPct, 1)} % de vida útil en ciclos`;
      }
    }
    if (badgeEl) {
      badgeEl.classList.remove('is-near', 'is-exceeded');
      if (isExceeded) badgeEl.classList.add('is-exceeded');
      else if (isNear) badgeEl.classList.add('is-near');
    }
    const kmAccumEl = document.getElementById('bmsDegKmAccumVal');
    if (kmAccumEl) {
      kmAccumEl.textContent = `${cStats.kmAccum.toLocaleString('es-AR')} km`;
    }
    const cyclesRateSubEl = document.getElementById('bmsDegCyclesRateSub');
    if (cyclesRateSubEl) {
      cyclesRateSubEl.textContent = `~${fmtNum(cStats.cyclesPerMonth, 1)} ciclos/mes · SOH ${valNow} %`;
    }

    drawDegLineChart(prof, series, clampedMonth);
  }

  function renderDegProfile(key, startLiveFrom100 = true) {
    activeDegKey = DEG_PROFILES[key] ? key : 'casa_siempre';
    const prof = DEG_PROFILES[activeDegKey];
    const fastKey = getSelectedFastPowerKey();
    const series = getMonthlySohSeries(prof, fastKey);

    document.querySelectorAll('[data-deg-profile]').forEach((tab) => {
      tab.classList.toggle('is-active', tab.getAttribute('data-deg-profile') === activeDegKey);
    });

    const degDispInput = document.getElementById('bmsDegProfileDisplayInput');
    if (degDispInput) {
      degDispInput.value = prof.shortLabel || prof.title;
    }
    const degStressHint = document.getElementById('bmsDegProfileStressHint');
    if (degStressHint) {
      degStressHint.textContent = prof.stress || '';
    }

    const vehDegInfo = getVehicleDegradationProfile();
    const degVehInput = document.getElementById('bmsDegVehicleDisplayInput');
    if (degVehInput) {
      degVehInput.value = `${vehDegInfo.vehName} (${fmtNum(vehDegInfo.cap, 1)} kWh)`;
    }
    const degVehHint = document.getElementById('bmsDegVehicleModelHint');
    if (degVehHint) {
      degVehHint.textContent = `Factor modelo: ${fmtNum(vehDegInfo.modelMult, 2)}x · ${Math.round(vehDegInfo.cycles).toLocaleString('es-AR')} ciclos`;
    }

    window.__eveaLastDegInfo = {
      title: prof.title,
      soh5: series[60].toFixed(1),
      soh10: series[120].toFixed(1),
      stress: prof.stress,
      tip: prof.tip
    };
    if (typeof window.__eveaRenderDegInfoModal === 'function') {
      window.__eveaRenderDegInfoModal();
    }

    stopDegAnimation();

    if (startLiveFrom100) {
      currentDegMonth = 0;
      const rangeEl = document.getElementById('bmsDegMonthRange');
      if (rangeEl) rangeEl.value = '0';
      updateDegReadout(prof, series, currentDegMonth, true);

      degAnimTimer = setInterval(() => {
        if (currentDegMonth < 120) {
          currentDegMonth += 1;
          const rangeEl2 = document.getElementById('bmsDegMonthRange');
          if (rangeEl2) rangeEl2.value = String(currentDegMonth);
          const stillAnimating = currentDegMonth < 120;
          updateDegReadout(prof, series, currentDegMonth, stillAnimating);
          if (!stillAnimating) {
            stopDegAnimation();
          }
        } else {
          stopDegAnimation();
          updateDegReadout(prof, series, 120, false);
        }
      }, 95);
    } else {
      const rangeEl = document.getElementById('bmsDegMonthRange');
      currentDegMonth = rangeEl ? Math.max(0, Math.min(120, Number(rangeEl.value) || 0)) : 0;
      updateDegReadout(prof, series, currentDegMonth, false);
    }
  }

  function openDegProfilePickerModal() {
    const modal = document.getElementById('degProfilePickerModal');
    const listEl = document.getElementById('degProfilePickerList');
    if (!modal || !listEl) return;

    listEl.innerHTML = '';
    Object.keys(DEG_PROFILES).forEach((key) => {
      const p = DEG_PROFILES[key];
      const isSelected = key === activeDegKey;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'evea-picker-item' + (isSelected ? ' is-selected' : '');
      btn.setAttribute('role', 'listitem');
      btn.setAttribute('data-deg-profile', key);
      btn.innerHTML = `
        <span class="deg-profile-option-dot" style="background:${p.color || '#38bdf8'};" aria-hidden="true"></span>
        <span class="evea-picker-info">
          <span class="evea-picker-name">${escapeHtml(p.shortLabel || p.title)}</span>
          <span class="evea-picker-meta">${escapeHtml(p.stress)} · ${escapeHtml(p.tip)}</span>
        </span>
        <span class="evea-picker-badge">${isSelected ? '<i class="bi bi-check-circle-fill" aria-hidden="true"></i>' : '<i class="bi bi-chevron-right" aria-hidden="true"></i>'}</span>
      `;
      btn.addEventListener('click', () => {
        renderDegProfile(key, true);
        closeDegProfilePickerModal();
      });
      listEl.appendChild(btn);
    });

    modal.classList.add('is-open');
  }

  function closeDegProfilePickerModal() {
    const modal = document.getElementById('degProfilePickerModal');
    if (modal) modal.classList.remove('is-open');
  }

  function triggerVehiclePickerFromDeg() {
    const mainOpenBtn = document.getElementById('openVehiclePickerBtn');
    if (mainOpenBtn) {
      mainOpenBtn.click();
    }
  }
  const openDegVehBtn = document.getElementById('openDegVehiclePickerBtn');
  if (openDegVehBtn) {
    openDegVehBtn.addEventListener('click', triggerVehiclePickerFromDeg);
  }
  const degVehInputClick = document.getElementById('bmsDegVehicleDisplayInput');
  if (degVehInputClick) {
    degVehInputClick.addEventListener('click', triggerVehiclePickerFromDeg);
  }

  const openDegPickerBtn = document.getElementById('openDegProfilePickerBtn');
  if (openDegPickerBtn) {
    openDegPickerBtn.addEventListener('click', openDegProfilePickerModal);
  }
  const degDispInputClick = document.getElementById('bmsDegProfileDisplayInput');
  if (degDispInputClick) {
    degDispInputClick.addEventListener('click', openDegProfilePickerModal);
  }
  const closeDegPickerBtn = document.getElementById('closeDegProfilePickerModalBtn');
  if (closeDegPickerBtn) {
    closeDegPickerBtn.addEventListener('click', closeDegProfilePickerModal);
  }
  const degPickerModalEl = document.getElementById('degProfilePickerModal');
  if (degPickerModalEl) {
    degPickerModalEl.addEventListener('click', (ev) => {
      if (ev.target === degPickerModalEl) closeDegProfilePickerModal();
    });
  }
  document.addEventListener('keydown', (ev) => {
    const m = document.getElementById('degProfilePickerModal');
    if (ev.key === 'Escape' && m && m.classList.contains('is-open')) {
      closeDegProfilePickerModal();
    }
  });

  const degReplayBtn = document.getElementById('bmsDegReplayBtn');
  if (degReplayBtn) {
    degReplayBtn.addEventListener('click', () => {
      renderDegProfile(activeDegKey, true);
    });
  }

  const degRangeEl = document.getElementById('bmsDegMonthRange');
  if (degRangeEl) {
    degRangeEl.addEventListener('input', () => {
      stopDegAnimation();
      renderDegProfile(activeDegKey, false);
    });
  }

  const fastChargeSelectEl = document.getElementById('bmsFastChargeSelect');
  if (fastChargeSelectEl) {
    fastChargeSelectEl.addEventListener('change', () => {
      renderDegProfile(activeDegKey, true);
    });
  }

  const degKmMonthInputEl = document.getElementById('bmsDegKmMonthInput');
  if (degKmMonthInputEl) {
    degKmMonthInputEl.addEventListener('input', () => {
      renderDegProfile(activeDegKey, false);
    });
  }

  const mainVehSelForDeg = document.getElementById('calcVehicleSelect');
  if (mainVehSelForDeg) {
    mainVehSelForDeg.addEventListener('change', () => {
      renderDegProfile(activeDegKey, false);
    });
  }

  renderDegProfile(activeDegKey, true);
  renderCells();
})();


(function initSavingBreakdownModal() {
  const modalEl = document.getElementById('savingBreakdownModal');
  const openBtn = document.getElementById('openSavingModalBtn');
  const closeBtn = document.getElementById('closeSavingModalBtn');
  const bodyEl = document.getElementById('savingModalBody');
  if (!modalEl || !openBtn || !bodyEl) return;

  function renderSavingModal() {
    const d = window.__eveaLastSaving || {
      vehicleName: 'Vehículo seleccionado',
      evCost100: 0,
      gasCost100: 0,
      diff100: 0,
      pctSaved: 0
    };

    const baseEvPerKm = (typeof d.evCostPerKm === 'number' && Number.isFinite(d.evCostPerKm)) ? d.evCostPerKm : ((d.evCost100 || 0) / 100);
    const baseGasPerKm = (typeof d.gasCostPerKm === 'number' && Number.isFinite(d.gasCostPerKm)) ? d.gasCostPerKm : ((d.gasCost100 || 0) / 100);
    const baseDiffPerKm = (typeof d.diffPerKm === 'number' && Number.isFinite(d.diffPerKm)) ? d.diffPerKm : ((d.diff100 || 0) / 100);

    const tramos = [
      { label: 'Cada 100 km', km: 100 },
      { label: 'Cada 1.000 km', km: 1000 },
      { label: 'Cada 10.000 km', km: 10000 },
      { label: 'Cada 100.000 km', km: 100000 }
    ];

    const rows = tramos.map((t) => {
      const evAmt = baseEvPerKm * t.km;
      const gasAmt = baseGasPerKm * t.km;
      const netSave = baseDiffPerKm * t.km;
      return `
        <tr>
          <td><strong>${escapeHtml(t.label)}</strong></td>
          <td class="tabular">${fmtMoney(evAmt)}</td>
          <td class="tabular">${fmtMoney(gasAmt)}</td>
          <td class="tabular saving-col-highlight">${fmtMoney(netSave)}</td>
        </tr>
      `;
    }).join('');

    const cardsHtml = tramos.map((t) => {
      const evAmt = baseEvPerKm * t.km;
      const gasAmt = baseGasPerKm * t.km;
      const netSave = baseDiffPerKm * t.km;
      return `
        <article class="saving-mobile-card">
          <div class="saving-mobile-card-head">
            <span class="saving-mobile-km">${escapeHtml(t.label)}</span>
          </div>
          <div class="saving-mobile-row">
            <span class="saving-mobile-label">Costo EV</span>
            <span class="saving-mobile-val tabular">${fmtMoney(evAmt)}</span>
          </div>
          <div class="saving-mobile-row">
            <span class="saving-mobile-label">Costo Nafta</span>
            <span class="saving-mobile-val tabular">${fmtMoney(gasAmt)}</span>
          </div>
          <div class="saving-mobile-row saving-mobile-row-saving">
            <span class="saving-mobile-label">Ahorro</span>
            <span class="saving-mobile-saving tabular">${fmtMoney(netSave)}</span>
          </div>
        </article>
      `;
    }).join('');

    bodyEl.innerHTML = `
      <p style="margin:0;font-size:0.88rem;color:var(--on-surface-variant);">
        Vehículo: <strong style="color:var(--on-surface);">${escapeHtml(d.vehicleName)}</strong> · Ahorro relativo: <strong style="color:var(--positive);">${escapeHtml(String(d.pctSaved))} %</strong>
      </p>
      <div class="saving-modal-table-wrap">
        <table class="saving-modal-table">
          <thead>
            <tr>
              <th>Distancia</th>
              <th>Costo EV</th>
              <th>Costo Nafta</th>
              <th>Ahorro</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      <div class="saving-mobile-cards">${cardsHtml}</div>
    `;
  }

  function openModal() {
    renderSavingModal();
    modalEl.classList.add('is-open');
  }

  function closeModal() {
    modalEl.classList.remove('is-open');
  }

  openBtn.addEventListener('click', openModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  modalEl.addEventListener('click', (ev) => {
    if (ev.target === modalEl) closeModal();
  });
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && modalEl.classList.contains('is-open')) {
      closeModal();
    }
  });
})();


(function initDegInfoModal() {
  const modalEl = document.getElementById('degInfoModal');
  const openBtn = document.getElementById('openDegInfoModalBtn');
  const closeBtn = document.getElementById('closeDegInfoModalBtn');
  const bodyEl = document.getElementById('degInfoModalBody');
  if (!modalEl || !openBtn) return;

  function renderDegModalContent() {
    if (!bodyEl) return;
    const info = window.__eveaLastDegInfo || {
      title: '100 % CARGA LENTA / DOMICILIARIA (CASA)',
      soh5: '96.4',
      soh10: '94.3',
      stress: 'Bajo · Carga lenta / domiciliaria',
      tip: 'Carga lenta / domiciliaria en casa (CA): menor temperatura y menor estrés en celdas. Si usás química LFP, hacé una carga al 100 % periódica para calibrar el BMS.'
    };

    bodyEl.innerHTML = `
      <div class="saving-modal-table-wrap">
        <table class="saving-modal-table">
          <thead>
            <tr>
              <th>Tipo de carga</th>
              <th>Qué significa</th>
              <th>Impacto térmico y químico</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Carga lenta / domiciliaria</strong></td>
              <td>Cargador en casa en corriente alterna (CA · 2,2 a 7,4 kW)</td>
              <td>Baja temperatura de celdas y mínimo estrés; ideal para uso diario al 80 %.</td>
            </tr>
            <tr>
              <td><strong>Carga rápida</strong></td>
              <td>Estaciones rápidas en corriente continua (CC · 50 kW, 100 kW o más)</td>
              <td>Mayor corriente y temperatura acumulada a 50 kW, 100 kW o más; usada seguido acelera la pérdida de SOH.</td>
            </tr>
            <tr>
              <td><strong>100 % habitual</strong></td>
              <td>Llevar al 100 % con frecuencia o dejar el auto estacionado al máximo</td>
              <td>Mayor tensión por celda; conviene reservar el 100 % para viajes o calibración periódica LFP.</td>
            </tr>
          </tbody>
        </table>
      </div>
      ${(() => {
        const vehDeg = typeof window.getVehicleDegradationProfile === 'function'
          ? window.getVehicleDegradationProfile()
          : { vehName: 'Vehículo seleccionado', cap: 45, cycles: 3500, modelMult: 1.0 };
        return `<div class="info-total-notes-box" style="margin-top:0.2rem;">
        <strong>Modelo activo (${escapeHtml(vehDeg.vehName)}):</strong>
        capacidad <strong>${fmtNum(vehDeg.cap, 1)} kWh</strong>,
        vida útil nominal <strong>${Math.round(vehDeg.cycles).toLocaleString('es-AR')} ciclos</strong>
        y factor de desgaste por modelo <strong>${fmtNum(vehDeg.modelMult, 2)}x</strong>
        (SOH estimado: <strong>${escapeHtml(info.soh5)} %</strong> a Año 5 · <strong>${escapeHtml(info.soh10)} %</strong> a Año 10).
        Podés personalizar un factor exacto desde Google Sheets agregando la columna opcional <code>deg_factor</code>.
      </div>`;
      })()}
      <p class="kpi-caption" style="margin:0;">El Estado de Salud (SOH) proyectado a Año 5 y Año 10 es una estimación orientativa que combina perfil de carga, potencia rápida y características del pack del vehículo.</p>
    `;
  }

  window.__eveaRenderDegInfoModal = renderDegModalContent;

  function openModal() {
    renderDegModalContent();
    modalEl.classList.add('is-open');
  }

  function closeModal() {
    modalEl.classList.remove('is-open');
  }

  openBtn.addEventListener('click', openModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  modalEl.addEventListener('click', (ev) => {
    if (ev.target === modalEl) closeModal();
  });
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && modalEl.classList.contains('is-open')) {
      closeModal();
    }
  });
})();


(function initEveaCinemaSequence() {
  const stage = document.getElementById('eveaCinemaStage');
  const w1 = document.getElementById('eveaWord1');
  const w2 = document.getElementById('eveaWord2');
  const w3 = document.getElementById('eveaWord3');
  const logoCol = document.getElementById('eveaLogoRightCol');
  const navIntroBtn = document.getElementById('navIntroBtn');

  let timers = [];

  function clearTimers() {
    timers.forEach((id) => clearTimeout(id));
    timers = [];
  }

  function runSequence() {
    if (!stage || !w1 || !w2 || !w3 || !logoCol) return;
    clearTimers();

    // Carga letra por letra tipo Wallbox: arranca con todas las letras ocultas (opacity: 0)
    const wbCol = document.getElementById('eveaWordsCol');
    const wbMeter = document.getElementById('eveaWallboxMeter');
    const wbFill = document.getElementById('eveaWallboxFill');
    const wbStatus = document.getElementById('eveaWallboxStatus');

    if (wbCol) wbCol.classList.remove('is-wb-ready');
    stage.classList.remove('is-lights-on');
    stage.classList.remove('is-guinio-active');
    stage.classList.remove('is-voltage-sweeping');
    logoCol.classList.remove('is-visible');
    logoCol.classList.remove('is-led-ready');

    const lines = [w1, w2, w3];
    const allChars = [];

    lines.forEach((lineEl) => {
      const raw = lineEl.getAttribute('data-text') || lineEl.textContent || '';
      lineEl.innerHTML = '';
      Array.from(raw).forEach((ch) => {
        const span = document.createElement('span');
        span.className = 'evea-wb-char';
        span.textContent = ch === ' ' ? '\u00A0' : ch;
        lineEl.appendChild(span);
        allChars.push(span);
      });
    });

    if (wbCol) {
      void wbCol.offsetWidth;
      wbCol.classList.add('is-wb-ready');
    }
    if (wbMeter) wbMeter.classList.add('is-active');
    if (wbFill) wbFill.style.width = '0%';
    if (wbStatus) {
      wbStatus.classList.remove('is-complete');
      wbStatus.textContent = 'CARGANDO 0%';
    }

    const startDelay = 240;
    const stepMs = 56;
    const totalChars = allChars.length;

    allChars.forEach((charSpan, idx) => {
      timers.push(setTimeout(() => {
        charSpan.classList.add('is-loaded');
        const pct = Math.round(((idx + 1) / totalChars) * 100);
        if (wbFill) wbFill.style.width = `${pct}%`;
        if (wbStatus) {
          if (pct >= 100) {
            wbStatus.classList.add('is-complete');
            wbStatus.textContent = '100% LISTO';
          } else {
            wbStatus.textContent = `CARGANDO ${pct}%`;
          }
        }
        // Al completar el 100% de la carga de letras enciende las luces del vehículo
        if (idx === totalChars - 1) {
          stage.classList.add('is-lights-on');
        }
      }, startDelay + idx * stepMs));
    });

    timers.push(setTimeout(() => {
      logoCol.classList.add('is-visible');
    }, 1800));

    timers.push(setTimeout(() => {
      if (logoCol.classList.contains('is-visible')) {
        logoCol.classList.add('is-led-ready');
      }
    }, 2420));

    // Una vez que el logo termina de iluminarse, simula el guiño con images/citycar_guinio.jpg
    timers.push(setTimeout(() => {
      if (stage.classList.contains('is-lights-on') && logoCol.classList.contains('is-led-ready')) {
        stage.classList.add('is-guinio-active');
      }
    }, 3250));
  }

  window.addEventListener('load', () => {
    runSequence();
  });

  if (navIntroBtn) {
    navIntroBtn.addEventListener('click', () => {
      activateSector('sec-inicio', 'navIntroBtn');
      runSequence();
    });
  }
})();


(function initEveaMarquees() {
  const bars = document.querySelectorAll('.evea-marquee-bar');
  bars.forEach((bar) => {
    bar.addEventListener('pointerdown', () => {
      bar.classList.add('is-paused');
    }, { passive: true });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach((evName) => {
      bar.addEventListener(evName, () => {
        bar.classList.remove('is-paused');
      }, { passive: true });
    });
    bar.addEventListener('touchstart', () => {
      bar.classList.add('is-paused');
    }, { passive: true });
    ['touchend', 'touchcancel'].forEach((evName) => {
      bar.addEventListener(evName, () => {
        bar.classList.remove('is-paused');
      }, { passive: true });
    });
  });
})();


(function initEveaCarBrushEffect() {
  const stage = document.getElementById('eveaCinemaStage');
  const nakedImg = document.getElementById('eveaCarNakedImg');
  if (!stage || !nakedImg) return;

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let rafId = null;
  let isActive = false;

  function updateCoordsFromClient(clientX, clientY) {
    const rect = nakedImg.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    targetX = clientX - rect.left;
    targetY = clientY - rect.top;
    if (!isActive) {
      currentX = targetX;
      currentY = targetY;
      nakedImg.style.setProperty('--brush-x', `${currentX.toFixed(1)}px`);
      nakedImg.style.setProperty('--brush-y', `${currentY.toFixed(1)}px`);
    }
  }

  function tickBrush() {
    if (!isActive) {
      rafId = null;
      return;
    }
    currentX += (targetX - currentX) * 0.28;
    currentY += (targetY - currentY) * 0.28;
    nakedImg.style.setProperty('--brush-x', `${currentX.toFixed(1)}px`);
    nakedImg.style.setProperty('--brush-y', `${currentY.toFixed(1)}px`);
    rafId = requestAnimationFrame(tickBrush);
  }

  function activateBrush(clientX, clientY) {
    if (!stage.classList.contains('is-lights-on')) return;
    updateCoordsFromClient(clientX, clientY);
    if (!isActive) {
      isActive = true;
      stage.classList.add('is-brush-active');
      if (!rafId) rafId = requestAnimationFrame(tickBrush);
    }
  }

  function deactivateBrush() {
    isActive = false;
    stage.classList.remove('is-brush-active');
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  stage.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse' || e.pointerType === 'pen') {
      activateBrush(e.clientX, e.clientY);
    }
  });

  stage.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse' || e.pointerType === 'pen') {
      activateBrush(e.clientX, e.clientY);
    }
  });

  stage.addEventListener('pointerleave', () => {
    deactivateBrush();
  });

  stage.addEventListener('touchstart', (e) => {
    if (e.touches && e.touches.length > 0) {
      activateBrush(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: true });

  stage.addEventListener('touchmove', (e) => {
    if (e.touches && e.touches.length > 0) {
      activateBrush(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: true });

  ['touchend', 'touchcancel'].forEach((evName) => {
    stage.addEventListener(evName, () => {
      deactivateBrush();
    }, { passive: true });
  });
})();


(function initInfoTotalModal() {
  function getModal() {
    return document.getElementById('infoTotalModal');
  }

  function renderInfoTotalContent(vehicleIdx) {
    const modalEl = getModal();
    if (!modalEl) return;
    const list = Array.isArray(vehicles) && vehicles.length > 0 ? vehicles : FALLBACK_VEHICLES;
    const idx = Number(vehicleIdx);
    const v = (Number.isFinite(idx) && idx >= 0 && list[idx]) ? list[idx] : (typeof getSelectedVehicle === 'function' ? getSelectedVehicle() : list[0]);
    if (!v) return;

    const cardEl = modalEl.querySelector('.saving-modal-card') || modalEl.querySelector('.info-total-modal-card');
    if (cardEl) cardEl.classList.add('info-total-modal-card');

    const headEl = modalEl.querySelector('.saving-modal-head');
    if (headEl) headEl.style.display = 'none';

    const bodyEl = document.getElementById('infoTotalModalBody');
    if (!bodyEl) return;

    const seccionText = escapeHtml(v.seccion || (v.type === 'PHEV' ? 'Híbridos Enchufables (PHEV)' : 'Vehículos Eléctricos (BEV)'));
    const nameText = escapeHtml(v.name || 'Modelo EV');
    const brandText = escapeHtml(v.marca || v.brand || inferBrandFromName(v.name || ''));
    const typeText = escapeHtml(v.type || 'BEV');
    const idText = escapeHtml(v.id || '');
    const cicloBaseText = escapeHtml(v.cicloBase || (v.type === 'PHEV' ? 'WLTP / NEDC' : 'NEDC / CLTC'));

    const capNum = parseNum(v.cap) || 0;
    const autonomyNum = parseNum(v.autonomy) || 0;
    const maxAcNum = parseNum(v.maxAcKw) || 0;
    const maxBattNum = parseNum(v.maxBattKw) || maxAcNum;
    const cyclesNum = parseNum(v.chargeCycles) || 3500;
    const consEvNum = parseNum(v.kwhPer100) || (autonomyNum > 0 ? (capNum / autonomyNum) * 100 : 0);

    const wltpRawStr = String(v.autonomyWltp || '').trim();
    const wltpParsedNum = parseNum(wltpRawStr);
    const hasWltpNum = Boolean(wltpRawStr) && !/no posee|sin dato|n\/a|-/i.test(wltpRawStr) && Number.isFinite(wltpParsedNum) && wltpParsedNum > 0;

    const wltpSubLabel = hasWltpNum ? `WLTP: ${fmtNum(wltpParsedNum, 0)} km` : `WLTP: ${escapeHtml(wltpRawStr || 'NO POSEE DATOS oficiales')}`;

    let diffBadgeHtml = '<span class="info-total-diff-badge is-neutral">WLTP sin dato oficial</span>';
    let wltpBarWidthPct = 0;
    let wltpRightLabel = escapeHtml(wltpRawStr || 'NO POSEE DATOS oficiales');

    if (hasWltpNum && autonomyNum > 0) {
      const diffKm = Math.round(wltpParsedNum - autonomyNum);
      const diffPct = ((diffKm / autonomyNum) * 100).toFixed(1);
      const sign = diffKm > 0 ? '+' : '';
      diffBadgeHtml = `<span class="info-total-diff-badge">${sign}${diffKm} km (${sign}${diffPct}%) vs ${cicloBaseText}</span>`;
      wltpBarWidthPct = Math.max(4, Math.min(100, (wltpParsedNum / autonomyNum) * 100));
      wltpRightLabel = `${fmtNum(wltpParsedNum, 0)} km`;
    }

    const garantiaText = escapeHtml(v.garantiaBateria || 'Consultar garantía oficial');
    const refNaftaText = escapeHtml(v.refNafta || 'Vehículo naftero similar');
    const refL100Num = parseNum(v.refL100Km) || 7.5;
    const plugInText = escapeHtml(v.plugInLabel || (v.plugIn === false ? 'No (FALSE)' : 'Sí (TRUE)'));
    const notesText = escapeHtml(v.notes || 'Disponible en planilla EVEA.');

    const rawImg = String(v.imageUrl || '').trim();
    const driveMatch = rawImg.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) || rawImg.match(/[?&]id=([a-zA-Z0-9_-]+)/) || rawImg.match(/\/d\/([a-zA-Z0-9_-]+)/);
    const normalizedImg = driveMatch && driveMatch[1]
      ? `https://drive.google.com/thumbnail?id=${driveMatch[1]}&sz=w1200`
      : rawImg;
    const safeImgSrc = sanitizeSafeUrl(normalizedImg, true);

    bodyEl.innerHTML = `
      <div class="info-total-top">
        <div>
          <span class="info-total-pill">${seccionText}</span>
          <h3 class="info-total-title" id="infoTotalModalTitle">${nameText}</h3>
          <div class="info-total-sub">${brandText} · Tipo ${typeText} · ID: ${idText}</div>
        </div>
        <button type="button" class="tools-close-btn" id="closeInfoTotalModalBtn" aria-label="Cerrar">
          <i class="bi bi-x-lg" aria-hidden="true"></i>
        </button>
      </div>

      <hr class="info-total-divider" />

      <div class="info-total-kpis">
        <div class="info-total-kpi-box">
          <span class="info-total-kpi-label">Batería (cap)</span>
          <span class="info-total-kpi-val">${fmtNum(capNum, 2)} kWh</span>
          <span class="info-total-kpi-sub">Ciclos: ${Math.round(cyclesNum).toLocaleString('es-AR')}</span>
        </div>
        <div class="info-total-kpi-box">
          <span class="info-total-kpi-label">Autonomía (${cicloBaseText})</span>
          <span class="info-total-kpi-val">${fmtNum(autonomyNum, 0)} km</span>
          <span class="info-total-kpi-sub">${wltpSubLabel}</span>
        </div>
        <div class="info-total-kpi-box">
          <span class="info-total-kpi-label">Consumo EV</span>
          <span class="info-total-kpi-val">${fmtNum(consEvNum, 2)}</span>
          <span class="info-total-kpi-sub">kWh / 100 km</span>
        </div>
        <div class="info-total-kpi-box">
          <span class="info-total-kpi-label">Carga AC / Batería</span>
          <span class="info-total-kpi-val">${fmtNum(maxAcNum, 1)} kW</span>
          <span class="info-total-kpi-sub">Tope batt: ${fmtNum(maxBattNum, 1)} kW</span>
        </div>
      </div>

      <div class="info-total-cycle-box">
        <div class="info-total-cycle-head">
          <span class="info-total-cycle-title">Diferencia de Ciclos de Autonomía</span>
          ${diffBadgeHtml}
        </div>
        <div class="info-total-bar-row">
          <div class="info-total-bar-meta">
            <span class="info-total-bar-label">Ciclo Base (${cicloBaseText})</span>
            <span class="info-total-bar-val">${fmtNum(autonomyNum, 0)} km</span>
          </div>
          <div class="info-total-bar-track">
            <div class="info-total-bar-fill-base" style="width: 100%;"></div>
          </div>
        </div>
        <div class="info-total-bar-row">
          <div class="info-total-bar-meta">
            <span class="info-total-bar-label">Ciclo WLTP Oficial</span>
            <span class="info-total-bar-val">${wltpRightLabel}</span>
          </div>
          <div class="info-total-bar-track">
            <div class="info-total-bar-fill-wltp" style="width: ${wltpBarWidthPct.toFixed(1)}%;"></div>
          </div>
        </div>
      </div>

      <div class="info-total-specs-grid">
        <div class="info-total-spec-cell">
          <span class="info-total-spec-key">GARANTÍA DE BATERÍA</span>
          <span class="info-total-spec-val">${garantiaText}</span>
        </div>
        <div class="info-total-spec-cell">
          <span class="info-total-spec-key">REFERENCIA NAFTERA (REFNAFTA)</span>
          <span class="info-total-spec-val">${refNaftaText}</span>
        </div>
        <div class="info-total-spec-cell">
          <span class="info-total-spec-key">CONSUMO NAFTA REF. (REFL100KM)</span>
          <span class="info-total-spec-val">${fmtNum(refL100Num, 1)} L / 100 km</span>
        </div>
        <div class="info-total-spec-cell">
          <span class="info-total-spec-key">PLUG-IN</span>
          <span class="info-total-spec-val">${plugInText}</span>
        </div>
        <div class="info-total-spec-cell">
          <span class="info-total-spec-key">CICLOS DE CARGA</span>
          <span class="info-total-spec-val">${Math.round(cyclesNum).toLocaleString('es-AR')} ciclos</span>
        </div>
        <div class="info-total-spec-cell">
          ${safeImgSrc ? `<button type="button" class="info-total-thumb-btn" data-lightbox-src="${escapeHtml(safeImgSrc)}" data-lightbox-model="${nameText}" title="Tocar para agrandar"><img src="${escapeHtml(safeImgSrc)}" alt="${nameText}" class="info-total-thumb" loading="lazy" /><span class="info-total-thumb-hint">Tocar para ampliar</span></button>` : '<span class="info-total-spec-val">Sin imagen</span>'}
        </div>
      </div>

      <div class="info-total-notes-box">
        <strong>Notas de planilla:</strong> ${notesText}
      </div>
    `;
  }

  function openModal(vehicleIdx) {
    const modalEl = getModal();
    if (!modalEl) return;
    renderInfoTotalContent(vehicleIdx);
    modalEl.classList.add('is-open');
    modalEl.style.display = 'flex';
    modalEl.style.zIndex = '9999';
  }

  function closeModal() {
    const modalEl = getModal();
    if (!modalEl) return;
    modalEl.classList.remove('is-open');
    modalEl.style.display = 'none';
  }

  window.openInfoTotalModal = openModal;
  window.closeInfoTotalModal = closeModal;

  document.addEventListener('click', (ev) => {
    const infoTrigger = ev.target && ev.target.closest ? ev.target.closest('[data-info-total]') : null;
    if (infoTrigger) {
      ev.preventDefault();
      const idxAttr = infoTrigger.getAttribute('data-info-total');
      openModal(idxAttr);
      return;
    }
    const closeBtn = ev.target && ev.target.closest ? ev.target.closest('#closeInfoTotalModalBtn') : null;
    if (closeBtn) {
      ev.preventDefault();
      closeModal();
      return;
    }
    const modalEl = getModal();
    if (modalEl && ev.target === modalEl) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (ev) => {
    const modalEl = getModal();
    if (ev.key === 'Escape' && modalEl && modalEl.classList.contains('is-open')) {
      closeModal();
    }
  });
})();


(function bindEveaLightboxCapture() {
  document.addEventListener('click', function(e) {
    const target = e.target;
    if (!target || !(target instanceof Element)) return;
    const trigger = target.closest('[data-lightbox-src]');
    if (!trigger) return;
    const src = trigger.getAttribute('data-lightbox-src') || '';
    const model = trigger.getAttribute('data-lightbox-model') || '';
    if (!src) return;
    e.preventDefault();
    e.stopPropagation();
    const lb = document.getElementById('eveaImageLightbox');
    const lbImg = document.getElementById('eveaImageLightboxImg');
    const lbModel = document.getElementById('eveaImageLightboxModel');
    if (lb && lbImg && lbModel) {
      if (lb.parentElement !== document.body) {
        document.body.appendChild(lb);
      }
      lb.style.zIndex = '20000';
      lbImg.src = src;
      lbImg.alt = model || 'Imagen del modelo';
      lbModel.textContent = model || '';
      lb.removeAttribute('hidden');
      document.body.style.overflow = 'hidden';
    }
  }, true);
})();

(function initEveaSponsor3dShowcase() {
  const showcase = document.getElementById('eveaSponsor3dShowcase');
  const replayBtn = document.getElementById('eveaReplaySponsor3dBtn');
  if (!showcase) return;

  let timers = [];

  function clearShowcaseTimers() {
    timers.forEach((id) => clearTimeout(id));
    timers = [];
  }

  function runSponsorSequenceWithDelay() {
    clearShowcaseTimers();
    showcase.classList.remove('is-stage-cutout', 'is-stage-full');
    void showcase.offsetWidth;

    // Arranca exactamente a los 0.5 segundos (500 ms) de tocar Sponsors
    timers.push(setTimeout(() => {
      showcase.classList.add('is-stage-cutout');
    }, 500));

    // Expansión lenta en 3D hacia la imagen completa (images/0005.jpeg)
    timers.push(setTimeout(() => {
      showcase.classList.add('is-stage-full');
    }, 1850));
  }

  // Lógica 3D estilo Atropos para CAD Computación (images/0002.jpeg) con inicio a los 0.5s
  const cadShowcase = document.getElementById('eveaCadAtroposShowcase');
  const cadRoot = document.getElementById('eveaCadAtroposRoot');
  const cadRotate = document.getElementById('eveaCadAtroposRotate');
  const cadHighlight = document.getElementById('eveaCadAtroposHighlight');
  const cadBgImg = cadShowcase ? cadShowcase.querySelector('.evea-atropos-bg-img') : null;
  const cadHud = cadShowcase ? cadShowcase.querySelector('.evea-atropos-floating-hud') : null;

  let cadTimers = [];
  function clearCadTimers() {
    cadTimers.forEach((id) => clearTimeout(id));
    cadTimers = [];
  }

  function applyAtroposTilt(normX, normY) {
    if (!cadRotate) return;
    // normX, normY en rango [-1, 1]
    const maxRotX = 11;
    const maxRotY = 13;
    const rotX = (-normY * maxRotX).toFixed(2);
    const rotY = (normX * maxRotY).toFixed(2);

    cadRotate.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;

    if (cadBgImg) {
      const bgX = (-normX * 10).toFixed(1);
      const bgY = (-normY * 8).toFixed(1);
      cadBgImg.style.transform = `translate3d(${bgX}px, ${bgY}px, -10px) scale(1.04)`;
    }
    if (cadHud) {
      const hudX = (normX * 14).toFixed(1);
      const hudY = (normY * 10).toFixed(1);
      cadHud.style.transform = `translate3d(${hudX}px, ${hudY}px, 42px)`;
    }
    if (cadHighlight) {
      const hlX = (normX * 26).toFixed(1);
      const hlY = (normY * 22).toFixed(1);
      cadHighlight.style.transform = `translate3d(${hlX}%, ${hlY}%, 0)`;
    }
  }

  function resetAtroposTilt() {
    if (cadShowcase) cadShowcase.classList.remove('is-atropos-hovered', 'is-atropos-demo');
    if (cadRotate) cadRotate.style.transform = 'rotateX(0deg) rotateY(0deg)';
    if (cadBgImg) cadBgImg.style.transform = 'translate3d(0px, 0px, 0px) scale(1.02)';
    if (cadHud) cadHud.style.transform = 'translate3d(0px, 0px, 38px)';
    if (cadHighlight) cadHighlight.style.transform = 'translate3d(0%, 0%, 0)';
  }

  function runCadAtroposSequence() {
    if (!cadShowcase) return;
    clearCadTimers();
    cadShowcase.classList.remove('is-atropos-ready', 'is-atropos-hovered', 'is-atropos-demo');
    resetAtroposTilt();
    void cadShowcase.offsetWidth;

    // Arranca exactamente a los 0.5 segundos (500 ms) de tocar Sponsors
    cadTimers.push(setTimeout(() => {
      cadShowcase.classList.add('is-atropos-ready', 'is-atropos-demo');
      applyAtroposTilt(-0.55, -0.35);
    }, 500));

    cadTimers.push(setTimeout(() => {
      if (!cadShowcase.classList.contains('is-atropos-hovered')) {
        applyAtroposTilt(0.55, 0.25);
      }
    }, 1250));

    cadTimers.push(setTimeout(() => {
      if (!cadShowcase.classList.contains('is-atropos-hovered')) {
        resetAtroposTilt();
      }
    }, 2100));
  }

  if (cadRoot && cadShowcase) {
    const handlePointerMove = (clientX, clientY) => {
      const rect = cadRoot.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const relX = (clientX - rect.left) / rect.width;
      const relY = (clientY - rect.top) / rect.height;
      const normX = Math.max(-1, Math.min(1, (relX - 0.5) * 2));
      const normY = Math.max(-1, Math.min(1, (relY - 0.5) * 2));
      cadShowcase.classList.remove('is-atropos-demo');
      cadShowcase.classList.add('is-atropos-hovered');
      applyAtroposTilt(normX, normY);
    };

    cadRoot.addEventListener('pointerenter', () => {
      clearCadTimers();
      cadShowcase.classList.add('is-atropos-ready', 'is-atropos-hovered');
    });

    cadRoot.addEventListener('pointermove', (ev) => {
      handlePointerMove(ev.clientX, ev.clientY);
    });

    cadRoot.addEventListener('pointerleave', resetAtroposTilt);

    cadRoot.addEventListener('touchmove', (ev) => {
      if (ev.touches && ev.touches[0]) {
        handlePointerMove(ev.touches[0].clientX, ev.touches[0].clientY);
      }
    }, { passive: true });

    cadRoot.addEventListener('touchend', resetAtroposTilt);
  }

  function triggerAllSponsors() {
    runSponsorSequenceWithDelay();
    runCadAtroposSequence();
  }

  document.addEventListener('click', (ev) => {
    const trigger = ev.target && ev.target.closest('[data-target="sec-patrocinadores"], [onclick*="sec-patrocinadores"]');
    if (trigger) {
      triggerAllSponsors();
    }
  }, true);

  if (replayBtn) {
    replayBtn.addEventListener('click', triggerAllSponsors);
  }

  const section = document.getElementById('sec-patrocinadores');
  if (section && 'MutationObserver' in window) {
    let wasVisible = !section.hidden && section.offsetParent !== null;
    const obs = new MutationObserver(() => {
      const isVisible = !section.hidden && section.offsetParent !== null;
      if (isVisible && !wasVisible) {
        triggerAllSponsors();
      }
      wasVisible = isVisible;
    });
    obs.observe(section, { attributes: true, attributeFilter: ['class', 'hidden', 'style'] });
  }
})();


(function initDrivePngFallbackGuard() {
  document.addEventListener('error', function(ev) {
    const img = ev.target;
    if (!img || img.tagName !== 'IMG') return;
    const src = img.getAttribute('src') || '';
    const step = Number(img.dataset.driveFallbackStep || '0');
    const id = extractDriveFileId(src);
    if (!id) return;
    if (step === 0) {
      img.dataset.driveFallbackStep = '1';
      img.src = 'https://lh3.googleusercontent.com/d/' + id + '=s1200';
    } else if (step === 1) {
      img.dataset.driveFallbackStep = '2';
      img.src = 'https://drive.google.com/uc?export=view&id=' + id;
    }
  }, true);
})();


(function initEveaSectionSponsorBanners() {
  const catalogBtn = document.getElementById('eveaCatalogSponsorFilterBtn');
  if (catalogBtn) {
    catalogBtn.addEventListener('click', () => {
      const searchInput = document.getElementById('catalogSearchInput');
      if (searchInput) {
        searchInput.value = 'Aion UT';
        searchInput.dispatchEvent(new Event('input', { bubbles: true }));
        searchInput.dispatchEvent(new Event('change', { bubbles: true }));
        searchInput.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }

  const calcBtn = document.getElementById('eveaCalcSponsorApplyBtn');
  if (calcBtn) {
    calcBtn.addEventListener('click', () => {
      const candidates = [
        'chargerKwInput',
        'calcChargerKw',
        'acPowerInput',
        'calcAcKw',
        'wallboxKwInput'
      ];
      let applied = false;
      for (const id of candidates) {
        const el = document.getElementById(id);
        if (el && ('value' in el)) {
          el.value = '7.4';
          el.dispatchEvent(new Event('input', { bubbles: true }));
          el.dispatchEvent(new Event('change', { bubbles: true }));
          applied = true;
        }
      }
      if (!applied) {
        const calcBox = document.getElementById('view-calculadora');
        if (calcBox) {
          calcBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
      if (typeof showToast === 'function') {
        showToast('Cargador patrocinado: Wallbox 7.4 kW seleccionado');
      }
    });
  }
})();


(function initEveaCatalogSponsorZoom() {
  const mediaBox = document.getElementById('eveaCatalogSponsorMediaBox');
  const zoomBtn = document.getElementById('eveaCatalogSponsorZoomBtn');
  function openSponsorImgLightbox(ev) {
    if (ev) {
      ev.preventDefault();
      ev.stopPropagation();
    }
    const lb = document.getElementById('eveaImageLightbox');
    const lbImg = document.getElementById('eveaImageLightboxImg');
    const lbModel = document.getElementById('eveaImageLightboxModel');
    if (lb && lbImg && lbModel) {
      if (lb.parentElement !== document.body) {
        document.body.appendChild(lb);
      }
      lb.style.zIndex = '20000';
      lbImg.src = 'images/aion_ut.jpg';
      lbImg.alt = 'GAC Aion UT';
      lbModel.textContent = 'GAC Aion UT';
      lb.removeAttribute('hidden');
      document.body.style.overflow = 'hidden';
    }
  }
  if (zoomBtn) zoomBtn.addEventListener('click', openSponsorImgLightbox);
  if (mediaBox) {
    mediaBox.addEventListener('click', function(e) {
      if (e.target && e.target.closest('button, a')) return;
      openSponsorImgLightbox(e);
    });
  }
})();


(function initEveaCalcVideoInline() {
  const thumbVideo = document.getElementById('eveaCalcSponsorVideo');
  if (thumbVideo) {
    thumbVideo.play().catch(function() {});
  }
})();





function openEveaDudaModal(duda) {
  if (!duda) return;
  const modal = document.getElementById('eveaDudaModal');
  const tagEl = document.getElementById('eveaDudaModalTag');
  const titleEl = document.getElementById('eveaDudaModalTitle');
  const contentEl = document.getElementById('eveaDudaModalContent');
  if (!modal || !titleEl || !contentEl) return;

  if (modal.parentElement !== document.body) {
    document.body.appendChild(modal);
  }
  modal.style.zIndex = '20100';
  if (tagEl) tagEl.textContent = String(duda.tematica || 'ASISTENTE EVEA').toUpperCase();
  titleEl.textContent = duda.pregunta || 'Consulta';
  const rawResp = String(duda.respuesta || '').trim();
  const formattedBlocks = rawResp
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      if (/^\d+[.)]\s+/.test(line)) {
        return '<div class="evea-duda-step-card">' + formatDudaRichHtml(line) + '</div>';
      }
      return '<p>' + formatDudaRichHtml(line) + '</p>';
    })
    .join('');
  contentEl.innerHTML = formattedBlocks || formatDudaRichHtml(rawResp);
  modal.style.display = 'flex';
  modal.removeAttribute('hidden');
  document.body.style.overflow = 'hidden';
}

function closeEveaDudaModal() {
  const modal = document.getElementById('eveaDudaModal');
  if (!modal) return;
  modal.setAttribute('hidden', '');
  modal.style.display = 'none';
  document.body.style.overflow = '';
}

(function initEveaDudaModalListeners() {
  document.addEventListener('click', (e) => {
    const t = e.target;
    if (!t || !(t instanceof Element)) return;
    if (t.closest('#eveaDudaModalClose') || t.closest('[data-duda-close="true"]')) {
      e.preventDefault();
      e.stopPropagation();
      closeEveaDudaModal();
    }
  }, true);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const modal = document.getElementById('eveaDudaModal');
      if (modal && !modal.hasAttribute('hidden')) {
        closeEveaDudaModal();
      }
    }
  });
})();


function syncCalcAmpSummaryAndModals() {
  const activeOpt = document.querySelector('#ampSelector .amp-option.is-selected') || document.querySelector('#ampSelector .amp-option');
  const titleEl = document.getElementById('calcAmpSelectedTitle');
  const subEl = document.getElementById('calcAmpSelectedSub');
  if (activeOpt) {
    const t = activeOpt.querySelector('.amp-title')?.textContent?.trim() || '';
    const s = activeOpt.querySelector('.amp-sub')?.textContent?.trim() || '';
    if (titleEl) titleEl.textContent = t;
    if (subEl) subEl.textContent = s;
  }
}

(function initCalcModals() {
  function openModalById(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.removeAttribute('hidden');
    el.hidden = false;
    el.classList.add('is-open');
  }

  function closeModalById(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('is-open');
  }

  function renderMetricsModal() {
    const metricsBody = document.getElementById('calcMetricsModalBody');
    if (!metricsBody) return;
    const costVal = document.getElementById('resTotalCost')?.textContent || '$ 0';
    const costSub = document.getElementById('resCostPerKm')?.textContent || '';
    const gridVal = document.getElementById('resGridEnergy')?.textContent || '0,0 kWh';
    const gridSub = document.getElementById('resNetEnergy')?.textContent || '';
    const timeVal = document.getElementById('resTime')?.textContent || '0 h 0 min';
    const timeSub = document.getElementById('resEffPower')?.textContent || '';
    const kmVal = document.getElementById('resKmAdded')?.textContent || '+0 km';
    const kmSub = document.getElementById('resFullRange')?.textContent || '';

    metricsBody.innerHTML = `
      <div class="calc-modal-kpi-item is-accent">
        <span class="calc-modal-kpi-label">1. Costo estimado de carga</span>
        <span class="calc-modal-kpi-val">${costVal}</span>
        <span class="calc-modal-kpi-sub">${costSub}</span>
      </div>
      <div class="calc-modal-kpi-item">
        <span class="calc-modal-kpi-label">2. Energía desde red</span>
        <span class="calc-modal-kpi-val">${gridVal}</span>
        <span class="calc-modal-kpi-sub">${gridSub}</span>
      </div>
      <div class="calc-modal-kpi-item">
        <span class="calc-modal-kpi-label">3. Tiempo estimado</span>
        <span class="calc-modal-kpi-val">${timeVal}</span>
        <span class="calc-modal-kpi-sub">${timeSub}</span>
      </div>
      <div class="calc-modal-kpi-item">
        <span class="calc-modal-kpi-label">4. Autonomía recuperada</span>
        <span class="calc-modal-kpi-val">${kmVal}</span>
        <span class="calc-modal-kpi-sub">${kmSub}</span>
      </div>
    `;
  }

  function renderAmpModal() {
    const ampBody = document.getElementById('ampPickerModalBody');
    const ampModal = document.getElementById('ampPickerModal');
    if (!ampBody) return;
    const opts = Array.from(document.querySelectorAll('#ampSelector .amp-option'));
    ampBody.innerHTML = opts.map((opt) => {
      const amps = opt.getAttribute('data-amps') || '32';
      const title = opt.querySelector('.amp-title')?.textContent?.trim() || '';
      const sub = opt.querySelector('.amp-sub')?.textContent?.trim() || '';
      const isSel = opt.classList.contains('is-selected');
      return `
        <button type="button" class="calc-modal-amp-choice ${isSel ? 'is-selected' : ''}" data-modal-amps="${amps}">
          <div>
            <div class="amp-title">${title}</div>
            <div class="amp-sub">${sub}</div>
          </div>
          <span>${isSel ? 'Seleccionado' : 'Elegir'}</span>
        </button>
      `;
    }).join('');

    ampBody.querySelectorAll('[data-modal-amps]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = Number(btn.getAttribute('data-modal-amps')) || 32;
        selectedAmps = chosen;
        document.querySelectorAll('#ampSelector .amp-option').forEach((o) => {
          o.classList.toggle('is-selected', Number(o.getAttribute('data-amps')) === chosen);
        });
        if (typeof syncCalcAmpSummaryAndModals === 'function') syncCalcAmpSummaryAndModals();
        if (typeof calculate === 'function') calculate();
        if (ampModal) ampModal.classList.remove('is-open');
      });
    });
  }

  document.addEventListener('click', (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;

    if (target.closest('#openCalcMetricsModalBtn')) {
      e.preventDefault();
      renderMetricsModal();
      openModalById('calcMetricsModal');
      return;
    }

    if (target.closest('#closeCalcMetricsModalBtn') || target.id === 'calcMetricsModal') {
      closeModalById('calcMetricsModal');
      return;
    }

    if (target.closest('#openAmpPickerModalBtn')) {
      e.preventDefault();
      renderAmpModal();
      openModalById('ampPickerModal');
      return;
    }

    if (target.closest('#closeAmpPickerModalBtn') || target.id === 'ampPickerModal') {
      closeModalById('ampPickerModal');
      return;
    }
  });
})();


(function initSideBySideCalcMobile() {
  const kpiRow = document.querySelector('#sec-calculadora .calc-kpi-compact-row');
  const ampHead = document.querySelector('#sec-calculadora .calc-amp-head');
  const ampFieldGroup = ampHead ? ampHead.closest('.field-group') : null;
  const ampPill = document.getElementById('calcAmpSelectedSummary');
  const workspaceGrid = document.querySelector('#sec-calculadora .workspace-grid');
  if (!kpiRow || !ampFieldGroup || !ampPill || !workspaceGrid) return;

  let sideCard = document.getElementById('calcSideAmpCard');
  if (!sideCard) {
    sideCard = document.createElement('div');
    sideCard.id = 'calcSideAmpCard';
    sideCard.className = 'calc-side-amp-card';
    sideCard.style.cssText = 'min-height: 76px; padding: 0.55rem 0.65rem; border-radius: 12px; border: 1px solid var(--outline-variant); background: var(--background); display: none; flex-direction: column; justify-content: center; gap: 0.25rem;';
    kpiRow.parentNode.insertBefore(sideCard, workspaceGrid);
  }

  const originalParent = ampFieldGroup.parentNode;
  const originalNext = ampFieldGroup.nextSibling;

  function syncLayout() {
    const clearDiv = document.getElementById('calcSideClearFix');
    if (ampFieldGroup.parentNode !== sideCard) {
      sideCard.appendChild(ampFieldGroup);
    }
    sideCard.style.display = 'flex';
    if (clearDiv) clearDiv.style.display = 'none';
  }

  syncLayout();
  window.addEventListener('resize', syncLayout);
})();



(function initEveaV1220BentoModals() {
  let syncScheduled = false;

  function syncSummariesNow() {
    syncScheduled = false;
    const vName = document.getElementById('specVehicleName')?.textContent?.trim();
    const vEl = document.getElementById('bentoVehicleTitleSummary');
    if (vEl && vName && vEl.textContent !== vName) vEl.textContent = vName;

    const badge = document.getElementById('petrolSavingBadge')?.textContent?.trim();
    const pEl = document.getElementById('bentoPetrolSummaryVal');
    if (pEl && badge && pEl.textContent !== badge) pEl.textContent = badge;
  }

  function scheduleSync() {
    if (syncScheduled) return;
    syncScheduled = true;
    requestAnimationFrame(syncSummariesNow);
  }

  syncSummariesNow();
  window.addEventListener('load', scheduleSync);
  document.addEventListener('input', (e) => {
    if (e.target instanceof Element && e.target.closest('#sec-calculadora')) scheduleSync();
  });
  document.addEventListener('change', (e) => {
    if (e.target instanceof Element && e.target.closest('#sec-calculadora')) scheduleSync();
  });
  setInterval(syncSummariesNow, 1500);

  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.removeAttribute('hidden');
    el.hidden = false;
    el.classList.add('is-open');
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('is-open');
  }

  function renderVehicleSpecModal() {
    const body = document.getElementById('calcVehicleSpecModalBody');
    if (!body) return;
    const name = document.getElementById('specVehicleName')?.textContent?.trim() || 'Vehículo';
    const type = document.getElementById('specTypeBadge')?.textContent?.trim() || 'BEV';
    const cap = document.getElementById('specCap')?.textContent?.trim() || '-';
    const auto = document.getElementById('specAutonomy')?.textContent?.trim() || '-';
    const limits = document.getElementById('specLimits')?.textContent?.trim() || '-';
    const cycles = document.getElementById('specCycles')?.textContent?.trim() || '-';
    const notes = document.getElementById('specNotes')?.textContent?.trim() || '';
    const imgSrc = document.getElementById('specVehicleImg')?.getAttribute('src') || '';

    const list = (typeof VEHICLES !== 'undefined' && Array.isArray(VEHICLES) && VEHICLES.length)
      ? VEHICLES
      : (typeof FALLBACK_VEHICLES !== 'undefined' ? FALLBACK_VEHICLES : []);
    const selIdx = Number(document.getElementById('vehicleSelect')?.value ?? -1);
    const veh = (selIdx >= 0 && list[selIdx]) ? list[selIdx] : list.find(v => v && v.name === name) || null;

    const cicloBase = (veh?.cicloBase || document.getElementById('specCicloBase')?.textContent || '-').toString().trim() || '-';
    const rawWltp = (veh?.autonomyWltp || document.getElementById('specAutonomyWltp')?.textContent || '-').toString().trim() || '-';
    const autonomyWltp = /^\d+(\.\d+)?$/.test(rawWltp) ? `${rawWltp} km` : rawWltp;
    const garantiaBateria = (veh?.garantiaBateria || document.getElementById('specGarantiaBateria')?.textContent || '-').toString().trim() || '-';
    const pantallaMultimedia = getEveaScreenSize(veh, name);

    const elCiclo = document.getElementById('specCicloBase');
    const elWltp = document.getElementById('specAutonomyWltp');
    const elGar = document.getElementById('specGarantiaBateria');
    const elScreen = document.getElementById('specPantallaMultimedia');
    if (elCiclo) elCiclo.textContent = cicloBase;
    if (elWltp) elWltp.textContent = autonomyWltp;
    if (elGar) elGar.textContent = garantiaBateria;
    if (elScreen) elScreen.textContent = pantallaMultimedia;

        const extra = getEveaExtraVehicleSpecs(veh, name);
    const rawBattKw = (veh?.maxBattKw ?? '').toString().trim();
    const battCapReal = rawBattKw
      ? (/^\d+(?:[.,]\d+)?$/.test(rawBattKw) ? `~${rawBattKw.replace('.', ',')} kW` : rawBattKw)
      : (limits.includes('/') ? limits.split('/')[1].trim() : limits);

    syncEveaExtraSpecsToDom(veh, name, extra);
body.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;margin-bottom:0.75rem;">
        <div>
          <span class="badge badge-bev">${type}</span>
          <h4 style="margin:0.3rem 0 0;font-size:1.05rem;">${name}</h4>
        </div>
        ${imgSrc ? `<button type="button" class="evea-zoomable-img-btn" data-zoom-src="${imgSrc}" data-zoom-title="${name}" title="Ampliar imagen" aria-label="Ampliar imagen de ${name}"><img src="${imgSrc}" alt="${name}" style="width:96px;height:60px;object-fit:contain;border-radius:10px;background:var(--background);padding:4px;"></button>` : ''}
      </div>
      <div class="evea-modal-top-cap-banner">
        <span class="evea-modal-top-cap-label">Tope real en batería</span>
        <strong class="evea-modal-top-cap-val">${battCapReal}</strong>
      </div>
      <div class="calc-modal-kpi-grid evea-modal-kpi-grid-4">
        <div class="calc-modal-kpi-item"><span class="calc-modal-kpi-label">Batería</span><span class="calc-modal-kpi-val">${cap}</span></div>
        <div class="calc-modal-kpi-item"><span class="calc-modal-kpi-label">Autonomía ref.</span><span class="calc-modal-kpi-val">${auto}</span></div>
        <div class="calc-modal-kpi-item"><span class="calc-modal-kpi-label">Tope AC / Bat.</span><span class="calc-modal-kpi-val">${limits}</span></div>
        <div class="calc-modal-kpi-item"><span class="calc-modal-kpi-label">Ciclos est.</span><span class="calc-modal-kpi-val">${cycles}</span></div>
        <div class="calc-modal-kpi-item"><span class="calc-modal-kpi-label">Ciclo base</span><span class="calc-modal-kpi-val">${cicloBase}</span></div>
        <div class="calc-modal-kpi-item"><span class="calc-modal-kpi-label">WLTP</span><span class="calc-modal-kpi-val">${autonomyWltp}</span></div>
        <div class="calc-modal-kpi-item"><span class="calc-modal-kpi-label">Pantalla</span><span class="calc-modal-kpi-val">${pantallaMultimedia}</span></div>
        <div class="calc-modal-kpi-item"><span class="calc-modal-kpi-label">Garantía bat.</span><span class="calc-modal-kpi-val">${garantiaBateria}</span></div>
        <div class="calc-modal-kpi-item"><span class="calc-modal-kpi-label">Conector AC</span><span class="calc-modal-kpi-val">${extra.conectorAc}</span></div>
        <div class="calc-modal-kpi-item"><span class="calc-modal-kpi-label">Conector DC</span><span class="calc-modal-kpi-val">${extra.conectorDc}</span></div>
        <div class="calc-modal-kpi-item"><span class="calc-modal-kpi-label">DC máx.</span><span class="calc-modal-kpi-val">${extra.cargaRapidaDcKw}</span></div>
        <div class="calc-modal-kpi-item"><span class="calc-modal-kpi-label">DC 10–80%</span><span class="calc-modal-kpi-val">${extra.tiempoDc10_80Min}</span></div>
        <div class="calc-modal-kpi-item"><span class="calc-modal-kpi-label">Potencia</span><span class="calc-modal-kpi-val">${extra.potenciaCv}</span></div>
        <div class="calc-modal-kpi-item"><span class="calc-modal-kpi-label">Torque</span><span class="calc-modal-kpi-val">${extra.torqueNm}</span></div>
        <div class="calc-modal-kpi-item"><span class="calc-modal-kpi-label">Tracción</span><span class="calc-modal-kpi-val">${extra.traccion}</span></div>
        <div class="calc-modal-kpi-item"><span class="calc-modal-kpi-label">Química</span><span class="calc-modal-kpi-val">${extra.quimicaBateria}</span></div>
        <div class="calc-modal-kpi-item"><span class="calc-modal-kpi-label">V2L</span><span class="calc-modal-kpi-val">${extra.v2lSoporte}</span></div>
        <div class="calc-modal-kpi-item"><span class="calc-modal-kpi-label">Segmento</span><span class="calc-modal-kpi-val">${extra.segmento}</span></div>
        <div class="calc-modal-kpi-item" style="grid-column:span 2;"><span class="calc-modal-kpi-label">Origen</span><span class="calc-modal-kpi-val">${extra.origenImportacion}</span></div>
      </div></div>
      ${notes ? `<p class="vehicle-note" style="margin-top:0.75rem;">${notes}</p>` : ''}
    `;
  }

  document.addEventListener('click', (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;

    if (target.closest('#openCalcVehicleSpecModalBtn')) {
      e.preventDefault();
      renderVehicleSpecModal();
      openModal('calcVehicleSpecModal');
      return;
    }

    if (target.closest('#closeCalcVehicleSpecModalBtn') || target.id === 'calcVehicleSpecModal') {
      closeModal('calcVehicleSpecModal');
      return;
    }

    if (target.closest('#openCalcPetrolModalBtn')) {
      e.preventDefault();
      const openSavingBtn = document.getElementById('openSavingModalBtn');
      if (openSavingBtn) openSavingBtn.click();
      openModal('savingBreakdownModal');
      return;
    }
  });
})();


(function initEveaPuntosModals() {
  function openM(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.removeAttribute('hidden');
    el.hidden = false;
    el.classList.add('is-open');
  }
  function closeM(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('is-open');
  }

  function syncPuntosListModal() {
    const src = document.getElementById('ecoPointsList');
    const dst = document.getElementById('puntosListModalBody');
    const sub = document.getElementById('puntosListModalSub');
    const status = document.getElementById('ecoStatusText');
    const moreWrap = document.getElementById('ecoMoreWrap');
    const footer = document.getElementById('puntosListModalFooter');
    if (sub && status) sub.textContent = status.textContent || 'Puntos de carga';
    if (src && dst) {
      dst.innerHTML = src.innerHTML || '<p class="kpi-caption">Tocá Evaluar para calcular llegada a los puntos.</p>';
    }
    if (footer && moreWrap) {
      footer.style.display = moreWrap.hidden ? 'none' : 'flex';
    }
  }

  function syncPuntosInfoModal(focusText) {
    const cap = document.getElementById('puntosModalVehCaption');
    const srcCap = document.getElementById('ecoVehicleCaption');
    if (cap && srcCap) cap.textContent = (focusText ? focusText + ' • ' : '') + (srcCap.textContent || '');
  }

  document.addEventListener('click', (e) => {
    const t = e.target;
    if (!(t instanceof Element)) return;

    if (t.closest('#openPuntosCoordsModalBtn')) {
      e.preventDefault();
      const lat = document.getElementById('ecoLatInput')?.value ?? '-32.9167';
      const lng = document.getElementById('ecoLngInput')?.value ?? '-60.8150';
      const mLat = document.getElementById('puntosModalLatInput');
      const mLng = document.getElementById('puntosModalLngInput');
      if (mLat) mLat.value = lat;
      if (mLng) mLng.value = lng;
      openM('puntosCoordsModal');
      return;
    }

    if (t.closest('#applyPuntosCoordsModalBtn')) {
      e.preventDefault();
      const mLat = document.getElementById('puntosModalLatInput')?.value;
      const mLng = document.getElementById('puntosModalLngInput')?.value;
      const latEl = document.getElementById('ecoLatInput');
      const lngEl = document.getElementById('ecoLngInput');
      if (latEl && mLat !== undefined) latEl.value = mLat;
      if (lngEl && mLng !== undefined) lngEl.value = mLng;
      closeM('puntosCoordsModal');
      document.getElementById('ecoEvaluateBtn')?.click();
      setTimeout(syncPuntosListModal, 250);
      return;
    }

    if (t.closest('#closePuntosCoordsModalBtn') || t.id === 'puntosCoordsModal') {
      closeM('puntosCoordsModal');
      return;
    }

    if (t.closest('#openPuntosListModalBtn')) {
      e.preventDefault();
      if (typeof ecoVisibleCount === 'number') ecoVisibleCount = 3;
      if (typeof updateEcoPanel === 'function') updateEcoPanel();
      syncPuntosListModal();
      openM('puntosListModal');
      return;
    }

    if (t.closest('#puntosModalLoadMoreBtn')) {
      e.preventDefault();
      if (typeof ecoVisibleCount === 'number') ecoVisibleCount += 2;
      if (typeof updateEcoPanel === 'function') updateEcoPanel();
      syncPuntosListModal();
      const dst = document.getElementById('puntosListModalBody');
      if (dst) dst.scrollTop = dst.scrollHeight;
      return;
    }

    if (t.closest('#closePuntosListModalBtn') || t.id === 'puntosListModal') {
      closeM('puntosListModal');
      return;
    }

    if (t.closest('#openPuntosInfoModalBtn')) {
      e.preventDefault();
      syncPuntosInfoModal('Modo Eco (+15 %)');
      openM('puntosInfoModal');
      return;
    }
    if (t.closest('#openPuntosBaseModalBtn')) {
      e.preventDefault();
      syncPuntosInfoModal('Autonomía base');
      openM('puntosInfoModal');
      return;
    }
    if (t.closest('#openPuntosSafeModalBtn')) {
      e.preventDefault();
      syncPuntosInfoModal('Llegada holgada (-15 km)');
      openM('puntosInfoModal');
      return;
    }
    if (t.closest('#openPuntosRadiusModalBtn')) {
      e.preventDefault();
      syncPuntosInfoModal('Radio GPS (x1,20)');
      openM('puntosInfoModal');
      return;
    }
    if (t.closest('#closePuntosInfoModalBtn') || t.id === 'puntosInfoModal') {
      closeM('puntosInfoModal');
      return;
    }
  });
})();


// EVEA v12.4.0.39 — Animaciones de aparición al hacer scroll (IntersectionObserver)
(function initEveaScrollReveal() {
  const targets = document.querySelectorAll(
    '.evea-reveal, .evea-bento-summary-card, .evea-bento-main-card, .evea-featured-sponsor-banner, .tile, .kpi-tile'
  );
  if (!targets.length) return;

  targets.forEach((el) => {
    if (!el.classList.contains('evea-reveal')) el.classList.add('evea-reveal');
  });

  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-inview'));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-inview');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
  );

  targets.forEach((el) => io.observe(el));

  // Failsafe: mostrar el hero inmediatamente al cargar
  const hero = document.getElementById('eveaHeroVideoBlock');
  if (hero) hero.classList.add('is-inview');
})();


// EVEA v12.4.0.39 — Parallax sutil en scroll para hero mockup y glow
(function initEveaParallax() {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const layers = Array.from(document.querySelectorAll('[data-parallax-speed]'));
  if (!layers.length) return;

  let ticking = false;
  function update() {
    const y = window.scrollY || window.pageYOffset || 0;
    for (const el of layers) {
      const speed = parseFloat(el.getAttribute('data-parallax-speed')) || 0;
      const offset = Math.max(-48, Math.min(48, y * speed));
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    }
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }, { passive: true });
})();


// EVEA v12.4.0.39 — Sincronizar columnas Q/R/S (cicloBase, autonomyWltp, garantiaBateria) del Google Sheet
(function initEveaSheetColsQRS() {
  function syncSheetCols() {
    const list = (typeof VEHICLES !== 'undefined' && Array.isArray(VEHICLES) && VEHICLES.length)
      ? VEHICLES
      : (typeof FALLBACK_VEHICLES !== 'undefined' ? FALLBACK_VEHICLES : []);
    const sel = document.getElementById('vehicleSelect');
    const idx = sel ? Number(sel.value) : -1;
    const veh = (idx >= 0 && list[idx]) ? list[idx] : null;
    if (!veh) return;
    const rawWltp = (veh.autonomyWltp || '').toString().trim();
    const wltpText = /^\d+(\.\d+)?$/.test(rawWltp) ? `${rawWltp} km` : (rawWltp || 'NO POSEE DATOS oficiales');
    const elCiclo = document.getElementById('specCicloBase');
    const elWltp = document.getElementById('specAutonomyWltp');
    const elGar = document.getElementById('specGarantiaBateria');
    if (elCiclo && veh.cicloBase) elCiclo.textContent = String(veh.cicloBase).trim();
    if (elWltp) elWltp.textContent = wltpText;
    if (elGar && veh.garantiaBateria) elGar.textContent = String(veh.garantiaBateria).trim();
  }
  document.addEventListener('change', (e) => {
    if (e.target && e.target.id === 'vehicleSelect') setTimeout(syncSheetCols, 0);
  });
  window.addEventListener('DOMContentLoaded', () => setTimeout(syncSheetCols, 300));
  setTimeout(syncSheetCols, 800);
})();


// EVEA v12.4.0.39 — Pantalla multimedia (columna T / pantallaMultimedia) + Click para agrandar imagen
const EVEA_SCREEN_SIZES = {
  'chevrolet captiva phev': '15,6"',
  'gac aion ut': '14,6"',
  'gac aion ut premium': '14,6"',
  'jmev easy 3': '10,1"',
  'byd yuan pro': '12,8"'
};

function getEveaScreenSize(veh, fallbackName) {
  if (veh && (veh.pantallaMultimedia || veh.pantalla || veh.screenSize)) {
    return String(veh.pantallaMultimedia || veh.pantalla || veh.screenSize).trim();
  }
  const key = String(fallbackName || '').toLowerCase().trim();
  if (EVEA_SCREEN_SIZES[key]) return EVEA_SCREEN_SIZES[key];
  for (const k of Object.keys(EVEA_SCREEN_SIZES)) {
    if (key.includes(k)) return EVEA_SCREEN_SIZES[k];
  }
  return 'Consultar ficha';
}

(function initEveaImageLightbox() {
  function ensureLightbox() {
    let lb = document.getElementById('eveaImgLightboxModal');
    if (lb) return lb;
    lb = document.createElement('div');
    lb.id = 'eveaImgLightboxModal';
    lb.className = 'evea-lightbox-backdrop';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', 'Vista ampliada del vehículo');
    lb.innerHTML = `
      <div class="evea-lightbox-card">
        <button type="button" class="evea-lightbox-close" id="eveaLightboxClose" aria-label="Cerrar imagen ampliada">✕</button>
        <img id="eveaLightboxImg" src="" alt="" />
        <p id="eveaLightboxCaption" class="evea-lightbox-caption"></p>
      </div>
    `;
    document.body.appendChild(lb);

    const close = () => {
      lb.classList.remove('is-open');
    };
    lb.addEventListener('click', (e) => {
      if (e.target === lb || e.target.id === 'eveaLightboxClose') close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lb.classList.contains('is-open')) close();
    });
    return lb;
  }

  document.addEventListener('click', (e) => {
    const zoomBtn = e.target.closest('[data-zoom-src]');
    const specImg = e.target.closest('#specVehicleImg');
    if (!zoomBtn && !specImg) return;

    const src = zoomBtn
      ? zoomBtn.getAttribute('data-zoom-src')
      : specImg.getAttribute('src');
    const title = zoomBtn
      ? zoomBtn.getAttribute('data-zoom-title')
      : (document.getElementById('specVehicleName')?.textContent?.trim() || 'Vehículo');
    if (!src) return;

    const lb = ensureLightbox();
    const img = document.getElementById('eveaLightboxImg');
    const cap = document.getElementById('eveaLightboxCaption');
    if (img) {
      img.src = src;
      img.alt = title;
    }
    if (cap) cap.textContent = title;
    lb.classList.add('is-open');
  });

  // Sincronizar pantallaMultimedia en la ficha técnica al cambiar vehículo
  function syncScreen() {
    const elScreen = document.getElementById('specPantallaMultimedia');
    if (!elScreen) return;
    const name = document.getElementById('specVehicleName')?.textContent?.trim() || '';
    const list = (typeof VEHICLES !== 'undefined' && Array.isArray(VEHICLES) && VEHICLES.length)
      ? VEHICLES
      : (typeof FALLBACK_VEHICLES !== 'undefined' ? FALLBACK_VEHICLES : []);
    const selIdx = Number(document.getElementById('vehicleSelect')?.value ?? -1);
    const veh = (selIdx >= 0 && list[selIdx]) ? list[selIdx] : null;
    elScreen.textContent = getEveaScreenSize(veh, name);
  }
  document.addEventListener('change', (e) => {
    if (e.target && e.target.id === 'vehicleSelect') setTimeout(syncScreen, 0);
  });
  setTimeout(syncScreen, 800);
})();


// EVEA v12.4.0.39 — 11 columnas expandidas (sin precios) integradas a la ficha y modal del auto
const EVEA_EXTRA_SPECS_BY_ID = {"byd-dolphin-mini": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "40-60 kW (verificar)", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "Consultar ficha", "segmento": "Citycar / Hatch", "origenImportacion": "China (verificar cupo/arancel)"}, "byd-yuan-pro": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "40-60 kW (verificar)", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "Consultar ficha", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "chevrolet-spark-euv": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "40-60 kW (verificar)", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "Consultar ficha", "v2lSoporte": "Consultar ficha", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "jmev-easy3": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "40-60 kW (verificar)", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "Consultar ficha", "segmento": "Citycar / Hatch", "origenImportacion": "China (verificar cupo/arancel)"}, "arcfox-t1": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "40-60 kW (verificar)", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "Consultar ficha", "v2lSoporte": "Consultar ficha", "segmento": "Citycar / Hatch", "origenImportacion": "China (verificar cupo/arancel)"}, "arcfox-s5": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "80-130 kW (verificar)", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "Consultar ficha", "v2lSoporte": "Consultar ficha", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "arcfox-t5": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "80-130 kW (verificar)", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "Consultar ficha", "v2lSoporte": "Consultar ficha", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "gac-aion-ut": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "80-130 kW (verificar)", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "Consultar ficha", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "dongfeng-box": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "40-60 kW (verificar)", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "Consultar ficha", "v2lSoporte": "Consultar ficha", "segmento": "Citycar / Hatch", "origenImportacion": "China (verificar cupo/arancel)"}, "geely-ex5": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "80-130 kW (verificar)", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "Consultar ficha", "v2lSoporte": "Consultar ficha", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "byd-atto-2": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "No / Consultar", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "byd-song-pro": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "No / Consultar", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "chevrolet-captiva-phev": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "Consultar ficha", "v2lSoporte": "No / Consultar", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "changan-cs55-plus-phev": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "Consultar ficha", "v2lSoporte": "No / Consultar", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "jetour-t1-phev": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "Consultar ficha", "v2lSoporte": "No / Consultar", "segmento": "Citycar / Hatch", "origenImportacion": "China (verificar cupo/arancel)"}, "byd-shark": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "No / Consultar", "segmento": "Pickup", "origenImportacion": "China (verificar cupo/arancel)"}, "byd-seal-u-dmi": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "No / Consultar", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "chery-tiggo-7-phev": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "Consultar ficha", "v2lSoporte": "No / Consultar", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "chery-arrizo-8-phev": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "Consultar ficha", "v2lSoporte": "No / Consultar", "segmento": "Sedán", "origenImportacion": "China (verificar cupo/arancel)"}, "jac-js6-phev": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "Consultar ficha", "v2lSoporte": "No / Consultar", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "leapmotor-b10-phev": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "40-60 kW (verificar)", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "No / Consultar", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "forthing-friday-reev": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "40-60 kW (verificar)", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "163 CV", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "No / Consultar", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "leapmotor-c10-phev": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "40-60 kW (verificar)", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "No / Consultar", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "baic-bj30-phev": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "Consultar ficha", "v2lSoporte": "No / Consultar", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "baic-bj40-phev": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "Consultar ficha", "v2lSoporte": "No / Consultar", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "smart-1-bev": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "80-130 kW (verificar)", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "Consultar ficha", "v2lSoporte": "Consultar ficha", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "dfsk-e5-plus-phev": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "No / Consultar", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "ds7-e-tense-phev": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "300 CV", "torqueNm": "Consultar ficha", "traccion": "AWD", "quimicaBateria": "Consultar ficha", "v2lSoporte": "No / Consultar", "segmento": "SUV", "origenImportacion": "Europa / Extrazona"}, "renault-megane-e-tech-bev": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "130 kW", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "220 CV", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "Consultar ficha", "v2lSoporte": "Consultar ficha", "segmento": "SUV", "origenImportacion": "Mercosur / Europa (según modelo)"}, "tesla-model-3-performance": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "250 kW", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "618 CV", "torqueNm": "Consultar ficha", "traccion": "AWD", "quimicaBateria": "NMC", "v2lSoporte": "Consultar ficha", "segmento": "Sedán", "origenImportacion": "EE. UU. / China (según lote)"}, "tesla-model-y-performance": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "250 kW", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "AWD", "quimicaBateria": "NMC", "v2lSoporte": "Consultar ficha", "segmento": "Sedán", "origenImportacion": "EE. UU. / China (según lote)"}, "jac-e30x": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "40-60 kW (verificar)", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "Consultar ficha", "segmento": "Citycar / Hatch", "origenImportacion": "China (verificar cupo/arancel)"}, "audi-etron-gt": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "270 kW", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "NMC", "v2lSoporte": "Consultar ficha", "segmento": "Sedán", "origenImportacion": "Europa / Extrazona"}, "maxus-edeliver-9": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "150+ kW (verificar)", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "Consultar ficha", "segmento": "Utilitario", "origenImportacion": "China (verificar cupo/arancel)"}, "geely-icon": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "181 CV", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "Consultar ficha", "v2lSoporte": "No / Consultar", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "gac-s7": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "492 CV", "torqueNm": "Consultar ficha", "traccion": "AWD", "quimicaBateria": "LFP", "v2lSoporte": "No / Consultar", "segmento": "Sedán", "origenImportacion": "China (verificar cupo/arancel)"}, "gac-aion-v": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "150+ kW (verificar)", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "Consultar ficha", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "gac-aion-es": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "80-130 kW (verificar)", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "136 CV", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "Consultar ficha", "segmento": "Sedán", "origenImportacion": "China (verificar cupo/arancel)"}, "ora-03": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "40-60 kW (verificar)", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "Consultar ficha", "segmento": "Citycar / Hatch", "origenImportacion": "China (verificar cupo/arancel)"}, "arcfox-kaola-s": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "80-130 kW (verificar)", "tiempoDc10_80Min": "~26 min", "potenciaCv": "163 CV", "torqueNm": "240 Nm", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "Consultar ficha", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "forthing-s7-reev": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "40-60 kW (verificar)", "tiempoDc10_80Min": "~30 min", "potenciaCv": "209 CV", "torqueNm": "310 Nm", "traccion": "RWD", "quimicaBateria": "LFP", "v2lSoporte": "Sí", "segmento": "Sedán", "origenImportacion": "China (verificar cupo/arancel)"}, "forthing-v9": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "Consultar ficha", "v2lSoporte": "No / Consultar", "segmento": "Monovolumen", "origenImportacion": "China (verificar cupo/arancel)"}, "changan-eado-plus-phev": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "212 HP", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "No / Consultar", "segmento": "Sedán", "origenImportacion": "China (verificar cupo/arancel)"}, "deepal-s05": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "218 CV", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "No / Consultar", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "bmw-x1-phev": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "NMC", "v2lSoporte": "No / Consultar", "segmento": "SUV", "origenImportacion": "Europa / Extrazona"}, "renault-kangoo-e-tech": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "80 kW", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "Consultar ficha", "v2lSoporte": "Consultar ficha", "segmento": "Utilitario", "origenImportacion": "Mercosur / Europa (según modelo)"}, "dfsk-ec35": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "40 kW", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "Consultar ficha", "segmento": "Utilitario", "origenImportacion": "China (verificar cupo/arancel)"}, "byd-song-pro-gs": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "Sí", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}};
const EVEA_EXTRA_SPECS_BY_NAME = {"byd dolphin mini": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "40-60 kW (verificar)", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "Consultar ficha", "segmento": "Citycar / Hatch", "origenImportacion": "China (verificar cupo/arancel)"}, "byd yuan pro": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "40-60 kW (verificar)", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "Consultar ficha", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "chevrolet spark euv": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "40-60 kW (verificar)", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "Consultar ficha", "v2lSoporte": "Consultar ficha", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "jmev easy 3": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "40-60 kW (verificar)", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "Consultar ficha", "segmento": "Citycar / Hatch", "origenImportacion": "China (verificar cupo/arancel)"}, "arcfox t1": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "40-60 kW (verificar)", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "Consultar ficha", "v2lSoporte": "Consultar ficha", "segmento": "Citycar / Hatch", "origenImportacion": "China (verificar cupo/arancel)"}, "arcfox s5": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "80-130 kW (verificar)", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "Consultar ficha", "v2lSoporte": "Consultar ficha", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "arcfox t5": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "80-130 kW (verificar)", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "Consultar ficha", "v2lSoporte": "Consultar ficha", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "gac aion ut premium": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "80-130 kW (verificar)", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "Consultar ficha", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "dongfeng box": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "40-60 kW (verificar)", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "Consultar ficha", "v2lSoporte": "Consultar ficha", "segmento": "Citycar / Hatch", "origenImportacion": "China (verificar cupo/arancel)"}, "geely ex5": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "80-130 kW (verificar)", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "Consultar ficha", "v2lSoporte": "Consultar ficha", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "byd atto 2 phev": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "No / Consultar", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "byd song pro dm-i": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "No / Consultar", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "chevrolet captiva phev": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "Consultar ficha", "v2lSoporte": "No / Consultar", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "changan cs55 plus phev": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "Consultar ficha", "v2lSoporte": "No / Consultar", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "jetour t1 phev": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "Consultar ficha", "v2lSoporte": "No / Consultar", "segmento": "Citycar / Hatch", "origenImportacion": "China (verificar cupo/arancel)"}, "byd shark": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "No / Consultar", "segmento": "Pickup", "origenImportacion": "China (verificar cupo/arancel)"}, "byd seal u dm-i": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "No / Consultar", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "chery tiggo 7 phev": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "Consultar ficha", "v2lSoporte": "No / Consultar", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "chery arrizo 8 phev": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "Consultar ficha", "v2lSoporte": "No / Consultar", "segmento": "Sedán", "origenImportacion": "China (verificar cupo/arancel)"}, "jac js6 phev": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "Consultar ficha", "v2lSoporte": "No / Consultar", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "leapmotor b10 reev (phev)": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "40-60 kW (verificar)", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "No / Consultar", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "forthing friday reev": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "40-60 kW (verificar)", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "163 CV", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "No / Consultar", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "leapmotor c10 reev (phev)": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "40-60 kW (verificar)", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "No / Consultar", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "baic bj30 híbrido / enchufable": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "Consultar ficha", "v2lSoporte": "No / Consultar", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "baic bj40 enchufable": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "Consultar ficha", "v2lSoporte": "No / Consultar", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "smart #1 eléctrico (bev)": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "80-130 kW (verificar)", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "Consultar ficha", "v2lSoporte": "Consultar ficha", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "dfsk e5 plus (phev)": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "No / Consultar", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "ds 7 e-tense (phev)": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "300 CV", "torqueNm": "Consultar ficha", "traccion": "AWD", "quimicaBateria": "Consultar ficha", "v2lSoporte": "No / Consultar", "segmento": "SUV", "origenImportacion": "Europa / Extrazona"}, "renault megane e-tech (bev)": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "130 kW", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "220 CV", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "Consultar ficha", "v2lSoporte": "Consultar ficha", "segmento": "SUV", "origenImportacion": "Mercosur / Europa (según modelo)"}, "tesla model 3 performance": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "250 kW", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "618 CV", "torqueNm": "Consultar ficha", "traccion": "AWD", "quimicaBateria": "NMC", "v2lSoporte": "Consultar ficha", "segmento": "Sedán", "origenImportacion": "EE. UU. / China (según lote)"}, "tesla model y performance": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "250 kW", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "AWD", "quimicaBateria": "NMC", "v2lSoporte": "Consultar ficha", "segmento": "Sedán", "origenImportacion": "EE. UU. / China (según lote)"}, "jac e30x (ev30x)": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "40-60 kW (verificar)", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "Consultar ficha", "segmento": "Citycar / Hatch", "origenImportacion": "China (verificar cupo/arancel)"}, "audi rs e-tron gt": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "270 kW", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "NMC", "v2lSoporte": "Consultar ficha", "segmento": "Sedán", "origenImportacion": "Europa / Extrazona"}, "maxus edeliver 9": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "150+ kW (verificar)", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "Consultar ficha", "segmento": "Utilitario", "origenImportacion": "China (verificar cupo/arancel)"}, "geely icon": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "181 CV", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "Consultar ficha", "v2lSoporte": "No / Consultar", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "gac s7": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "492 CV", "torqueNm": "Consultar ficha", "traccion": "AWD", "quimicaBateria": "LFP", "v2lSoporte": "No / Consultar", "segmento": "Sedán", "origenImportacion": "China (verificar cupo/arancel)"}, "gac aion v": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "150+ kW (verificar)", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "Consultar ficha", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "gac aion es": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "80-130 kW (verificar)", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "136 CV", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "Consultar ficha", "segmento": "Sedán", "origenImportacion": "China (verificar cupo/arancel)"}, "ora 03": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "40-60 kW (verificar)", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "Consultar ficha", "segmento": "Citycar / Hatch", "origenImportacion": "China (verificar cupo/arancel)"}, "arcfox kaola s": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "80-130 kW (verificar)", "tiempoDc10_80Min": "~26 min", "potenciaCv": "163 CV", "torqueNm": "240 Nm", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "Consultar ficha", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "forthing s7 reev": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "40-60 kW (verificar)", "tiempoDc10_80Min": "~30 min", "potenciaCv": "209 CV", "torqueNm": "310 Nm", "traccion": "RWD", "quimicaBateria": "LFP", "v2lSoporte": "Sí", "segmento": "Sedán", "origenImportacion": "China (verificar cupo/arancel)"}, "forthing v9": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "Consultar ficha", "v2lSoporte": "No / Consultar", "segmento": "Monovolumen", "origenImportacion": "China (verificar cupo/arancel)"}, "changan eado plus phev": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "212 HP", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "No / Consultar", "segmento": "Sedán", "origenImportacion": "China (verificar cupo/arancel)"}, "deepal s05": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "218 CV", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "No / Consultar", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "bmw x1 híbrido enchufable": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "NMC", "v2lSoporte": "No / Consultar", "segmento": "SUV", "origenImportacion": "Europa / Extrazona"}, "chery tiggo 7 phev (csh)": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "Consultar ficha", "v2lSoporte": "No / Consultar", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}, "renault kangoo e-tech": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "80 kW", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "Consultar ficha", "v2lSoporte": "Consultar ficha", "segmento": "Utilitario", "origenImportacion": "Mercosur / Europa (según modelo)"}, "dfsk ec35": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "CCS2 (verificar)", "cargaRapidaDcKw": "40 kW", "tiempoDc10_80Min": "Consultar ficha", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "Consultar ficha", "segmento": "Utilitario", "origenImportacion": "China (verificar cupo/arancel)"}, "byd song pro gs": {"conectorAc": "Tipo 2 (verificar)", "conectorDc": "No aplica / Verificar", "cargaRapidaDcKw": "", "tiempoDc10_80Min": "", "potenciaCv": "Consultar ficha", "torqueNm": "Consultar ficha", "traccion": "FWD (verificar)", "quimicaBateria": "LFP", "v2lSoporte": "Sí", "segmento": "SUV", "origenImportacion": "China (verificar cupo/arancel)"}};

function getEveaExtraVehicleSpecs(veh, fallbackName) {
  const empty = {
    conectorAc: '-',
    conectorDc: '-',
    cargaRapidaDcKw: '-',
    tiempoDc10_80Min: '-',
    potenciaCv: '-',
    torqueNm: '-',
    traccion: '-',
    quimicaBateria: '-',
    v2lSoporte: '-',
    segmento: '-',
    origenImportacion: '-'
  };
  const idKey = String(veh?.id || '').toLowerCase().trim();
  const nameKey = String(veh?.name || fallbackName || '').toLowerCase().trim();
  let base = (idKey && EVEA_EXTRA_SPECS_BY_ID[idKey])
    || (nameKey && EVEA_EXTRA_SPECS_BY_NAME[nameKey])
    || null;
  if (!base && nameKey) {
    for (const k of Object.keys(EVEA_EXTRA_SPECS_BY_NAME)) {
      if (nameKey.includes(k) || k.includes(nameKey)) {
        base = EVEA_EXTRA_SPECS_BY_NAME[k];
        break;
      }
    }
  }
  const merged = Object.assign({}, empty, base || {});
  if (veh) {
    for (const key of Object.keys(empty)) {
      if (veh[key] !== undefined && veh[key] !== null && String(veh[key]).trim() !== '') {
        merged[key] = String(veh[key]).trim();
      }
    }
  }
  return merged;
}

function syncEveaExtraSpecsToDom(veh, fallbackName, precomputed) {
  const extra = precomputed || getEveaExtraVehicleSpecs(veh, fallbackName);
  const map = {
    specConectorAc: extra.conectorAc,
    specConectorDc: extra.conectorDc,
    specCargaRapidaDc: extra.cargaRapidaDcKw,
    specTiempoDc: extra.tiempoDc10_80Min,
    specPotenciaCv: extra.potenciaCv,
    specTorqueNm: extra.torqueNm,
    specTraccion: extra.traccion,
    specQuimicaBat: extra.quimicaBateria,
    specV2l: extra.v2lSoporte,
    specSegmento: extra.segmento,
    specOrigen: extra.origenImportacion
  };
  for (const [id, val] of Object.entries(map)) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  }
}

(function initEveaExtraSpecsSync() {
  function runSync() {
    const name = document.getElementById('specVehicleName')?.textContent?.trim() || '';
    const list = (typeof VEHICLES !== 'undefined' && Array.isArray(VEHICLES) && VEHICLES.length)
      ? VEHICLES
      : (typeof FALLBACK_VEHICLES !== 'undefined' ? FALLBACK_VEHICLES : []);
    const selIdx = Number(document.getElementById('vehicleSelect')?.value ?? -1);
    const veh = (selIdx >= 0 && list[selIdx]) ? list[selIdx] : list.find(v => v && v.name === name) || null;
    syncEveaExtraSpecsToDom(veh, name);
  }
  document.addEventListener('change', (e) => {
    if (e.target && e.target.id === 'vehicleSelect') setTimeout(runSync, 0);
  });
  window.addEventListener('DOMContentLoaded', () => setTimeout(runSync, 350));
  setTimeout(runSync, 900);
})();

// EVEA v12.4.0.39 — Marcar logos negros con .logo-negro SOLO en el selector de marcas
(function initEveaDarkBrandLogosHelper() {
  const DARK_LOGO_BRANDS = new Set([
    'arcfox',
    'audi',
    'byd',
    'forthing',
    'geely',
    'jac',
    'jetour',
    'jmev',
    'leapmotor',
    'maxus',
    'ora',
    'renault',
    'smart',
    'volvo'
  ]);

  function applyDarkBrandLogoClasses() {
    const imgs = document.querySelectorAll('#brandPickerModal .evea-picker-thumb, #brandPickerModal .evea-picker-item img');
    imgs.forEach((img) => {
      const card = img.closest('.evea-picker-item') || img.parentElement;
      const label = (
        img.getAttribute('alt') ||
        card?.dataset?.brand ||
        card?.querySelector('.evea-picker-name')?.textContent ||
        card?.textContent ||
        ''
      ).toLowerCase();
      const isDarkBrand = Array.from(DARK_LOGO_BRANDS).some((b) => label.includes(b));
      if (isDarkBrand) {
        img.classList.add('logo-negro');
      } else {
        img.classList.remove('logo-negro');
      }
    });
  }

  const observer = new MutationObserver(() => {
    applyDarkBrandLogoClasses();
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      applyDarkBrandLogoClasses();
      const modal = document.getElementById('brandPickerModal') || document.body;
      observer.observe(modal, { childList: true, subtree: true });
    });
  } else {
    applyDarkBrandLogoClasses();
    const modal = document.getElementById('brandPickerModal') || document.body;
    observer.observe(modal, { childList: true, subtree: true });
  }
})();


// EVEA v12.4.0.39 — Ficha editorial breve (perfilIdeal / tipsUso) para modal y Asistente EVEA
(function initEveaEditorialBrief() {
  const EVEA_EDITORIAL_MAP = {"byd-dolphin-mini": {"name": "BYD Dolphin Mini", "perfilIdeal": "Ideal ciudad y trayectos diarios; carga ágil en wallbox hogareño", "tipsUso": "Aprovechá regeneración en ciudad y planificá carga rápida solo en ruta."}, "byd-yuan-pro": {"name": "BYD Yuan Pro", "perfilIdeal": "Equilibrio urbano y periurbano; buena base para uso diario + escapadas", "tipsUso": "Aprovechá regeneración en ciudad y planificá carga rápida solo en ruta."}, "chevrolet-spark-euv": {"name": "Chevrolet Spark EUV", "perfilIdeal": "Equilibrio urbano y periurbano; buena base para uso diario + escapadas", "tipsUso": "Aprovechá regeneración en ciudad y planificá carga rápida solo en ruta."}, "jmev-easy3": {"name": "JMEV Easy 3", "perfilIdeal": "Ideal ciudad + escapadas cortas; ojo con carga en monofásica (3,2 kW)", "tipsUso": "Priorizá carga nocturna programada y verificá protecciones en línea monofásica."}, "arcfox-t1": {"name": "Arcfox T1", "perfilIdeal": "Ideal ciudad y trayectos diarios; carga ágil en wallbox hogareño", "tipsUso": "Aprovechá regeneración en ciudad y planificá carga rápida solo en ruta."}, "arcfox-s5": {"name": "Arcfox S5", "perfilIdeal": "Ideal ruta y uso intensivo; gran respaldo de batería para viajes largos", "tipsUso": "Alterná carga diaria al 80% con cargas completas periódicas según manual."}, "arcfox-t5": {"name": "Arcfox T5", "perfilIdeal": "Ideal ruta y uso intensivo; gran respaldo de batería para viajes largos", "tipsUso": "Alterná carga diaria al 80% con cargas completas periódicas según manual."}, "gac-aion-ut": {"name": "GAC Aion UT Premium", "perfilIdeal": "Ideal ruta y uso intensivo; gran respaldo de batería para viajes largos", "tipsUso": "Alterná carga diaria al 80% con cargas completas periódicas según manual."}, "dongfeng-box": {"name": "Dongfeng Box", "perfilIdeal": "Equilibrio urbano y periurbano; buena base para uso diario + escapadas", "tipsUso": "Aprovechá regeneración en ciudad y planificá carga rápida solo en ruta."}, "geely-ex5": {"name": "Geely EX5", "perfilIdeal": "Ideal ruta y uso intensivo; gran respaldo de batería para viajes largos", "tipsUso": "Alterná carga diaria al 80% con cargas completas periódicas según manual."}, "byd-atto-2": {"name": "BYD Atto 2 PHEV", "perfilIdeal": "Híbrido enchufable versátil; ideal uso diario eléctrico + viajes largos", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "byd-song-pro": {"name": "BYD Song Pro DM-i", "perfilIdeal": "Híbrido enchufable versátil; ideal uso diario eléctrico + viajes largos", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "chevrolet-captiva-phev": {"name": "Chevrolet Captiva PHEV", "perfilIdeal": "Híbrido enchufable versátil; ideal uso diario eléctrico + viajes largos", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "changan-cs55-plus-phev": {"name": "Changan CS55 Plus PHEV", "perfilIdeal": "Híbrido enchufable versátil; ideal uso diario eléctrico + viajes largos", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "jetour-t1-phev": {"name": "Jetour T1 PHEV", "perfilIdeal": "PHEV de gran autonomía eléctrica; ideal ruta + uso diario sin estrés", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "byd-shark": {"name": "BYD Shark", "perfilIdeal": "PHEV de gran autonomía eléctrica; ideal ruta + uso diario sin estrés", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "byd-seal-u-dmi": {"name": "BYD Seal U DM-i", "perfilIdeal": "Híbrido enchufable versátil; ideal uso diario eléctrico + viajes largos", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "chery-tiggo-7-phev": {"name": "Chery Tiggo 7 PHEV (CSH)", "perfilIdeal": "Híbrido enchufable versátil; ideal uso diario eléctrico + viajes largos", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "chery-arrizo-8-phev": {"name": "Chery Arrizo 8 PHEV", "perfilIdeal": "Híbrido enchufable versátil; ideal uso diario eléctrico + viajes largos", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "jac-js6-phev": {"name": "JAC JS6 PHEV", "perfilIdeal": "Híbrido enchufable versátil; ideal uso diario eléctrico + viajes largos", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "leapmotor-b10-phev": {"name": "Leapmotor B10 REEV (PHEV)", "perfilIdeal": "Híbrido enchufable versátil; ideal uso diario eléctrico + viajes largos", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "forthing-friday-reev": {"name": "Forthing Friday REEV", "perfilIdeal": "PHEV de gran autonomía eléctrica; ideal ruta + uso diario sin estrés", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "leapmotor-c10-phev": {"name": "Leapmotor C10 REEV (PHEV)", "perfilIdeal": "PHEV de gran autonomía eléctrica; ideal ruta + uso diario sin estrés", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "baic-bj30-phev": {"name": "BAIC BJ30 Híbrido / Enchufable", "perfilIdeal": "Híbrido enchufable versátil; ideal uso diario eléctrico + viajes largos", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "baic-bj40-phev": {"name": "BAIC BJ40 Enchufable", "perfilIdeal": "Híbrido enchufable versátil; ideal uso diario eléctrico + viajes largos", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "smart-1-bev": {"name": "Smart #1 Eléctrico (BEV)", "perfilIdeal": "Ideal ruta y uso intensivo; gran respaldo de batería para viajes largos", "tipsUso": "Alterná carga diaria al 80% con cargas completas periódicas según manual."}, "dfsk-e5-plus-phev": {"name": "DFSK E5 Plus (PHEV)", "perfilIdeal": "Híbrido enchufable versátil; ideal uso diario eléctrico + viajes largos", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "ds7-e-tense-phev": {"name": "DS 7 E-Tense (PHEV)", "perfilIdeal": "Híbrido enchufable versátil; ideal uso diario eléctrico + viajes largos", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "renault-megane-e-tech-bev": {"name": "Renault Megane E-Tech (BEV)", "perfilIdeal": "Ideal ruta y uso intensivo; gran respaldo de batería para viajes largos", "tipsUso": "Alterná carga diaria al 80% con cargas completas periódicas según manual."}, "tesla-model-3-performance": {"name": "Tesla Model 3 Performance", "perfilIdeal": "Ideal ruta y uso intensivo; gran respaldo de batería para viajes largos", "tipsUso": "Alterná carga diaria al 80% con cargas completas periódicas según manual."}, "tesla-model-y-performance": {"name": "Tesla Model Y Performance", "perfilIdeal": "Ideal ruta y uso intensivo; gran respaldo de batería para viajes largos", "tipsUso": "Alterná carga diaria al 80% con cargas completas periódicas según manual."}, "jac-e30x": {"name": "JAC E30X (EV30X)", "perfilIdeal": "Equilibrio urbano y periurbano; buena base para uso diario + escapadas", "tipsUso": "Aprovechá regeneración en ciudad y planificá carga rápida solo en ruta."}, "audi-etron-gt": {"name": "Audi RS e-tron GT", "perfilIdeal": "Ideal ruta y uso intensivo; gran respaldo de batería para viajes largos", "tipsUso": "Alterná carga diaria al 80% con cargas completas periódicas según manual."}, "maxus-edeliver-9": {"name": "Maxus eDeliver 9", "perfilIdeal": "Ideal ruta y uso intensivo; gran respaldo de batería para viajes largos", "tipsUso": "Alterná carga diaria al 80% con cargas completas periódicas según manual."}, "geely-icon": {"name": "Geely Icon", "perfilIdeal": "Híbrido enchufable versátil; ideal uso diario eléctrico + viajes largos", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "gac-s7": {"name": "GAC S7", "perfilIdeal": "PHEV de gran autonomía eléctrica; ideal ruta + uso diario sin estrés", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "gac-aion-v": {"name": "GAC Aion V", "perfilIdeal": "Ideal ruta y uso intensivo; gran respaldo de batería para viajes largos", "tipsUso": "Alterná carga diaria al 80% con cargas completas periódicas según manual."}, "gac-aion-es": {"name": "GAC Aion ES", "perfilIdeal": "Ideal ruta y uso intensivo; gran respaldo de batería para viajes largos", "tipsUso": "Aprovechá regeneración en ciudad y planificá carga rápida solo en ruta."}, "ora-03": {"name": "ORA 03", "perfilIdeal": "Equilibrio urbano y periurbano; buena base para uso diario + escapadas", "tipsUso": "Aprovechá regeneración en ciudad y planificá carga rápida solo en ruta."}, "arcfox-kaola-s": {"name": "Arcfox Kaola S", "perfilIdeal": "Ideal ruta y uso intensivo; gran respaldo de batería para viajes largos", "tipsUso": "Aprovechá regeneración en ciudad y planificá carga rápida solo en ruta."}, "forthing-s7-reev": {"name": "Forthing S7 REEV", "perfilIdeal": "PHEV de gran autonomía eléctrica; ideal ruta + uso diario sin estrés", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "forthing-v9": {"name": "Forthing V9", "perfilIdeal": "PHEV de gran autonomía eléctrica; ideal ruta + uso diario sin estrés", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "changan-eado-plus-phev": {"name": "Changan Eado Plus PHEV", "perfilIdeal": "Híbrido enchufable versátil; ideal uso diario eléctrico + viajes largos", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "deepal-s05": {"name": "Deepal S05", "perfilIdeal": "Híbrido enchufable versátil; ideal uso diario eléctrico + viajes largos", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "bmw-x1-phev": {"name": "BMW X1 Híbrido Enchufable", "perfilIdeal": "Híbrido enchufable versátil; ideal uso diario eléctrico + viajes largos", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "renault-kangoo-e-tech": {"name": "Renault Kangoo E-Tech", "perfilIdeal": "Equilibrio urbano y periurbano; buena base para uso diario + escapadas", "tipsUso": "Aprovechá regeneración en ciudad y planificá carga rápida solo en ruta."}, "dfsk-ec35": {"name": "DFSK EC35", "perfilIdeal": "Equilibrio urbano y periurbano; buena base para uso diario + escapadas", "tipsUso": "Aprovechá regeneración en ciudad y planificá carga rápida solo en ruta."}, "byd-song-pro-gs": {"name": "BYD Song Pro GS", "perfilIdeal": "Híbrido enchufable versátil; ideal uso diario eléctrico + viajes largos", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "volvo-ex30": {"name": "Volvo EX30", "perfilIdeal": "Ideal ruta y uso intensivo; gran respaldo de batería para viajes largos", "tipsUso": "Alterná carga diaria al 80% con cargas completas periódicas según manual."}, "volvo-xc60-phev": {"name": "Volvo XC60 Plug-in Hybrid", "perfilIdeal": "PHEV de gran autonomía eléctrica; ideal ruta + uso diario sin estrés", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "volvo-xc90-phev": {"name": "Volvo XC90 Plug-in Hybrid", "perfilIdeal": "PHEV de gran autonomía eléctrica; ideal ruta + uso diario sin estrés", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "bmw-ix2": {"name": "BMW iX2", "perfilIdeal": "Ideal ruta y uso intensivo; gran respaldo de batería para viajes largos", "tipsUso": "Alterná carga diaria al 80% con cargas completas periódicas según manual."}, "bmw-ix3": {"name": "BMW iX3", "perfilIdeal": "Ideal ruta y uso intensivo; gran respaldo de batería para viajes largos", "tipsUso": "Alterná carga diaria al 80% con cargas completas periódicas según manual."}};

  function normalizeKey(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  }

  function getEditorialForVehicle(vehicleOrId) {
    if (!vehicleOrId) return null;
    if (typeof vehicleOrId === 'object') {
      if (vehicleOrId.perfilIdeal || vehicleOrId.tipsUso) {
        return {
          perfilIdeal: vehicleOrId.perfilIdeal || '',
          tipsUso: vehicleOrId.tipsUso || ''
        };
      }
      const key = normalizeKey(vehicleOrId.id || vehicleOrId.name || '');
      if (EVEA_EDITORIAL_MAP[key]) return EVEA_EDITORIAL_MAP[key];
      const byName = Object.entries(EVEA_EDITORIAL_MAP).find(([, v]) =>
        normalizeKey(v.name || '').includes(key) || key.includes(normalizeKey(v.name || ''))
      );
      if (byName) return byName[1];
    } else {
      const key = normalizeKey(vehicleOrId);
      if (EVEA_EDITORIAL_MAP[key]) return EVEA_EDITORIAL_MAP[key];
      const byName = Object.entries(EVEA_EDITORIAL_MAP).find(([, v]) =>
        v.name && key.includes(normalizeKey(v.name))
      );
      if (byName) return byName[1];
    }
    return null;
  }

  window.EVEA_EDITORIAL_MAP = EVEA_EDITORIAL_MAP;
  window.getEveaEditorial = getEditorialForVehicle;

  function injectEditorialIntoModals() {
    const modals = document.querySelectorAll('.modal, [role="dialog"], #vehicleDetailModal, #detailModal, #eveaAssistantModal');
    modals.forEach((modal) => {
      const isVisible = modal.classList.contains('is-open') || modal.classList.contains('open') || modal.classList.contains('active') || getComputedStyle(modal).display !== 'none';
      if (!isVisible) return;
      const body = modal.querySelector('.modal-body, .evea-modal-body, .detail-body, [class*="content"]') || modal;
      if (!body || body.querySelector('.evea-editorial-box')) return;

      const titleEl = modal.querySelector('h1, h2, h3, [class*="title"]');
      const titleText = titleEl ? titleEl.textContent.trim() : '';
      const entry = getEditorialForVehicle(titleText);
      if (!entry) return;

      const box = document.createElement('div');
      box.className = 'evea-editorial-box';
      box.innerHTML = `
        <div class="evea-editorial-perfil">Perfil ideal: ${entry.perfilIdeal}</div>
        <div class="evea-editorial-tip">Tip de uso: ${entry.tipsUso}</div>
      `;
      body.appendChild(box);
    });
  }

  const obs = new MutationObserver(() => injectEditorialIntoModals());
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      injectEditorialIntoModals();
      obs.observe(document.body, { childList: true, subtree: true, attributes: true });
    });
  } else {
    injectEditorialIntoModals();
    obs.observe(document.body, { childList: true, subtree: true, attributes: true });
  }
})();


// EVEA v12.4.0.39 — Sincronización de perfilIdeal (col U) y tipsUso (col V) desde Google Sheets
(function initEveaSheetEditorialSync() {
  const SHEET_ID = '1C4vqotZtILTHRSFhQB8ledDFvYXwirq5uM9Y0QstVKc';
  const SHEET_GID = '2079314614';
  const GVIZ_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&gid=${SHEET_GID}`;
  const FALLBACK_MAP = {"byd-dolphin-mini": {"name": "BYD Dolphin Mini", "perfilIdeal": "Ideal ciudad y trayectos diarios; carga ágil en wallbox hogareño", "tipsUso": "Aprovechá regeneración en ciudad y planificá carga rápida solo en ruta."}, "byd-yuan-pro": {"name": "BYD Yuan Pro", "perfilIdeal": "Equilibrio urbano y periurbano; buena base para uso diario + escapadas", "tipsUso": "Aprovechá regeneración en ciudad y planificá carga rápida solo en ruta."}, "chevrolet-spark-euv": {"name": "Chevrolet Spark EUV", "perfilIdeal": "Equilibrio urbano y periurbano; buena base para uso diario + escapadas", "tipsUso": "Aprovechá regeneración en ciudad y planificá carga rápida solo en ruta."}, "jmev-easy3": {"name": "JMEV Easy 3", "perfilIdeal": "Ideal ciudad + escapadas cortas; ojo con carga en monofásica (3,2 kW)", "tipsUso": "Priorizá carga nocturna programada y verificá protecciones en línea monofásica."}, "arcfox-t1": {"name": "Arcfox T1", "perfilIdeal": "Ideal ciudad y trayectos diarios; carga ágil en wallbox hogareño", "tipsUso": "Aprovechá regeneración en ciudad y planificá carga rápida solo en ruta."}, "arcfox-s5": {"name": "Arcfox S5", "perfilIdeal": "Ideal ruta y uso intensivo; gran respaldo de batería para viajes largos", "tipsUso": "Alterná carga diaria al 80% con cargas completas periódicas según manual."}, "arcfox-t5": {"name": "Arcfox T5", "perfilIdeal": "Ideal ruta y uso intensivo; gran respaldo de batería para viajes largos", "tipsUso": "Alterná carga diaria al 80% con cargas completas periódicas según manual."}, "gac-aion-ut": {"name": "GAC Aion UT Premium", "perfilIdeal": "Ideal ruta y uso intensivo; gran respaldo de batería para viajes largos", "tipsUso": "Alterná carga diaria al 80% con cargas completas periódicas según manual."}, "dongfeng-box": {"name": "Dongfeng Box", "perfilIdeal": "Equilibrio urbano y periurbano; buena base para uso diario + escapadas", "tipsUso": "Aprovechá regeneración en ciudad y planificá carga rápida solo en ruta."}, "geely-ex5": {"name": "Geely EX5", "perfilIdeal": "Ideal ruta y uso intensivo; gran respaldo de batería para viajes largos", "tipsUso": "Alterná carga diaria al 80% con cargas completas periódicas según manual."}, "byd-atto-2": {"name": "BYD Atto 2 PHEV", "perfilIdeal": "Híbrido enchufable versátil; ideal uso diario eléctrico + viajes largos", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "byd-song-pro": {"name": "BYD Song Pro DM-i", "perfilIdeal": "Híbrido enchufable versátil; ideal uso diario eléctrico + viajes largos", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "chevrolet-captiva-phev": {"name": "Chevrolet Captiva PHEV", "perfilIdeal": "Híbrido enchufable versátil; ideal uso diario eléctrico + viajes largos", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "changan-cs55-plus-phev": {"name": "Changan CS55 Plus PHEV", "perfilIdeal": "Híbrido enchufable versátil; ideal uso diario eléctrico + viajes largos", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "jetour-t1-phev": {"name": "Jetour T1 PHEV", "perfilIdeal": "PHEV de gran autonomía eléctrica; ideal ruta + uso diario sin estrés", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "byd-shark": {"name": "BYD Shark", "perfilIdeal": "PHEV de gran autonomía eléctrica; ideal ruta + uso diario sin estrés", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "byd-seal-u-dmi": {"name": "BYD Seal U DM-i", "perfilIdeal": "Híbrido enchufable versátil; ideal uso diario eléctrico + viajes largos", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "chery-tiggo-7-phev": {"name": "Chery Tiggo 7 PHEV (CSH)", "perfilIdeal": "Híbrido enchufable versátil; ideal uso diario eléctrico + viajes largos", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "chery-arrizo-8-phev": {"name": "Chery Arrizo 8 PHEV", "perfilIdeal": "Híbrido enchufable versátil; ideal uso diario eléctrico + viajes largos", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "jac-js6-phev": {"name": "JAC JS6 PHEV", "perfilIdeal": "Híbrido enchufable versátil; ideal uso diario eléctrico + viajes largos", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "leapmotor-b10-phev": {"name": "Leapmotor B10 REEV (PHEV)", "perfilIdeal": "Híbrido enchufable versátil; ideal uso diario eléctrico + viajes largos", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "forthing-friday-reev": {"name": "Forthing Friday REEV", "perfilIdeal": "PHEV de gran autonomía eléctrica; ideal ruta + uso diario sin estrés", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "leapmotor-c10-phev": {"name": "Leapmotor C10 REEV (PHEV)", "perfilIdeal": "PHEV de gran autonomía eléctrica; ideal ruta + uso diario sin estrés", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "baic-bj30-phev": {"name": "BAIC BJ30 Híbrido / Enchufable", "perfilIdeal": "Híbrido enchufable versátil; ideal uso diario eléctrico + viajes largos", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "baic-bj40-phev": {"name": "BAIC BJ40 Enchufable", "perfilIdeal": "Híbrido enchufable versátil; ideal uso diario eléctrico + viajes largos", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "smart-1-bev": {"name": "Smart #1 Eléctrico (BEV)", "perfilIdeal": "Ideal ruta y uso intensivo; gran respaldo de batería para viajes largos", "tipsUso": "Alterná carga diaria al 80% con cargas completas periódicas según manual."}, "dfsk-e5-plus-phev": {"name": "DFSK E5 Plus (PHEV)", "perfilIdeal": "Híbrido enchufable versátil; ideal uso diario eléctrico + viajes largos", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "ds7-e-tense-phev": {"name": "DS 7 E-Tense (PHEV)", "perfilIdeal": "Híbrido enchufable versátil; ideal uso diario eléctrico + viajes largos", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "renault-megane-e-tech-bev": {"name": "Renault Megane E-Tech (BEV)", "perfilIdeal": "Ideal ruta y uso intensivo; gran respaldo de batería para viajes largos", "tipsUso": "Alterná carga diaria al 80% con cargas completas periódicas según manual."}, "tesla-model-3-performance": {"name": "Tesla Model 3 Performance", "perfilIdeal": "Ideal ruta y uso intensivo; gran respaldo de batería para viajes largos", "tipsUso": "Alterná carga diaria al 80% con cargas completas periódicas según manual."}, "tesla-model-y-performance": {"name": "Tesla Model Y Performance", "perfilIdeal": "Ideal ruta y uso intensivo; gran respaldo de batería para viajes largos", "tipsUso": "Alterná carga diaria al 80% con cargas completas periódicas según manual."}, "jac-e30x": {"name": "JAC E30X (EV30X)", "perfilIdeal": "Equilibrio urbano y periurbano; buena base para uso diario + escapadas", "tipsUso": "Aprovechá regeneración en ciudad y planificá carga rápida solo en ruta."}, "audi-etron-gt": {"name": "Audi RS e-tron GT", "perfilIdeal": "Ideal ruta y uso intensivo; gran respaldo de batería para viajes largos", "tipsUso": "Alterná carga diaria al 80% con cargas completas periódicas según manual."}, "maxus-edeliver-9": {"name": "Maxus eDeliver 9", "perfilIdeal": "Ideal ruta y uso intensivo; gran respaldo de batería para viajes largos", "tipsUso": "Alterná carga diaria al 80% con cargas completas periódicas según manual."}, "geely-icon": {"name": "Geely Icon", "perfilIdeal": "Híbrido enchufable versátil; ideal uso diario eléctrico + viajes largos", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "gac-s7": {"name": "GAC S7", "perfilIdeal": "PHEV de gran autonomía eléctrica; ideal ruta + uso diario sin estrés", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "gac-aion-v": {"name": "GAC Aion V", "perfilIdeal": "Ideal ruta y uso intensivo; gran respaldo de batería para viajes largos", "tipsUso": "Alterná carga diaria al 80% con cargas completas periódicas según manual."}, "gac-aion-es": {"name": "GAC Aion ES", "perfilIdeal": "Ideal ruta y uso intensivo; gran respaldo de batería para viajes largos", "tipsUso": "Aprovechá regeneración en ciudad y planificá carga rápida solo en ruta."}, "ora-03": {"name": "ORA 03", "perfilIdeal": "Equilibrio urbano y periurbano; buena base para uso diario + escapadas", "tipsUso": "Aprovechá regeneración en ciudad y planificá carga rápida solo en ruta."}, "arcfox-kaola-s": {"name": "Arcfox Kaola S", "perfilIdeal": "Ideal ruta y uso intensivo; gran respaldo de batería para viajes largos", "tipsUso": "Aprovechá regeneración en ciudad y planificá carga rápida solo en ruta."}, "forthing-s7-reev": {"name": "Forthing S7 REEV", "perfilIdeal": "PHEV de gran autonomía eléctrica; ideal ruta + uso diario sin estrés", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "forthing-v9": {"name": "Forthing V9", "perfilIdeal": "PHEV de gran autonomía eléctrica; ideal ruta + uso diario sin estrés", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "changan-eado-plus-phev": {"name": "Changan Eado Plus PHEV", "perfilIdeal": "Híbrido enchufable versátil; ideal uso diario eléctrico + viajes largos", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "deepal-s05": {"name": "Deepal S05", "perfilIdeal": "Híbrido enchufable versátil; ideal uso diario eléctrico + viajes largos", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "bmw-x1-phev": {"name": "BMW X1 Híbrido Enchufable", "perfilIdeal": "Híbrido enchufable versátil; ideal uso diario eléctrico + viajes largos", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "renault-kangoo-e-tech": {"name": "Renault Kangoo E-Tech", "perfilIdeal": "Equilibrio urbano y periurbano; buena base para uso diario + escapadas", "tipsUso": "Aprovechá regeneración en ciudad y planificá carga rápida solo en ruta."}, "dfsk-ec35": {"name": "DFSK EC35", "perfilIdeal": "Equilibrio urbano y periurbano; buena base para uso diario + escapadas", "tipsUso": "Aprovechá regeneración en ciudad y planificá carga rápida solo en ruta."}, "byd-song-pro-gs": {"name": "BYD Song Pro GS", "perfilIdeal": "Híbrido enchufable versátil; ideal uso diario eléctrico + viajes largos", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "volvo-ex30": {"name": "Volvo EX30", "perfilIdeal": "Ideal ruta y uso intensivo; gran respaldo de batería para viajes largos", "tipsUso": "Alterná carga diaria al 80% con cargas completas periódicas según manual."}, "volvo-xc60-phev": {"name": "Volvo XC60 Plug-in Hybrid", "perfilIdeal": "PHEV de gran autonomía eléctrica; ideal ruta + uso diario sin estrés", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "volvo-xc90-phev": {"name": "Volvo XC90 Plug-in Hybrid", "perfilIdeal": "PHEV de gran autonomía eléctrica; ideal ruta + uso diario sin estrés", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}, "bmw-ix2": {"name": "BMW iX2", "perfilIdeal": "Ideal ruta y uso intensivo; gran respaldo de batería para viajes largos", "tipsUso": "Alterná carga diaria al 80% con cargas completas periódicas según manual."}, "bmw-ix3": {"name": "BMW iX3", "perfilIdeal": "Ideal ruta y uso intensivo; gran respaldo de batería para viajes largos", "tipsUso": "Alterná carga diaria al 80% con cargas completas periódicas según manual."}, "bmw-x5-xdrive50e": {"name": "BMW X5 xDrive50e", "perfilIdeal": "PHEV de gran autonomía eléctrica; ideal ruta + uso diario sin estrés", "tipsUso": "Enchufalo a diario para aprovechar el modo EV y hacé circular el motor térmico."}};

  function normalizeKey(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  }

  function parseGvizJson(rawText) {
    const match = rawText.match(/google\.visualization\.Query\.setResponse\(([\s\S]*?)\);?\s*$/);
    if (!match) return null;
    return JSON.parse(match[1]);
  }

  async function fetchSheetEditorialMap() {
    const map = Object.assign({}, FALLBACK_MAP);
    try {
      const resp = await fetch(GVIZ_URL, { cache: 'no-store' });
      if (!resp.ok) return map;
      const text = await resp.text();
      const data = parseGvizJson(text);
      const rows = data?.table?.rows || [];
      rows.forEach((row) => {
        const c = row.c || [];
        const idVal = c[0]?.v ? String(c[0].v).trim() : '';
        const nameVal = c[1]?.v ? String(c[1].v).trim() : '';
        const perfilVal = c[20]?.v ? String(c[20].v).trim() : ''; // Columna U (índice 20)
        const tipsVal = c[21]?.v ? String(c[21].v).trim() : '';   // Columna V (índice 21)
        if (!perfilVal && !tipsVal) return;
        const entry = { name: nameVal, perfilIdeal: perfilVal, tipsUso: tipsVal };
        if (idVal) map[normalizeKey(idVal)] = entry;
        if (nameVal) map[normalizeKey(nameVal)] = entry;
      });
      window.EVEA_EDITORIAL_MAP = map;
      window.EVEA_EDITORIAL_SOURCE = 'google-sheet';
    } catch (_) {
      window.EVEA_EDITORIAL_SOURCE = 'fallback';
    }
    return map;
  }

  // Reemplazar helper global para priorizar siempre el mapa sincronizado con la planilla
  window.EVEA_SHEET_CONFIG = { spreadsheetId: SHEET_ID, gid: SHEET_GID, cols: { perfilIdeal: 'U', tipsUso: 'V' } };
  window.fetchEveaSheetEditorial = fetchSheetEditorialMap;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { fetchSheetEditorialMap(); });
  } else {
    fetchSheetEditorialMap();
  }
})();

// EVEA v12.4.0.39 — Skeleton Loader con retardo mínimo visible (~650ms–750ms) en toda la web
(function initEveaSkeletonGlobalV10() {
  const TARGET_GRIDS = [
    'catalogGrid',
    'newsGrid',
    'flyerGrid',
    'puntosCargaGrid',
    'dudasList',
    'brandPickerList',
    'modelPickerList'
  ];

  const config = {
    initialHoldMs: 650,
    reloadHoldMs: 750
  };

  let skeletonShownAt = 0;
  let hideTimer = null;
  let pendingHideAfterRealRender = false;

  function buildSkeletonCards(count) {
    const wrap = document.createElement('div');
    wrap.className = 'evea-skeleton-grid';
    wrap.setAttribute('data-evea-skeleton', '1');
    for (let i = 0; i < count; i++) {
      const card = document.createElement('div');
      card.className = 'evea-skeleton-card';
      card.innerHTML = `
        <div class="evea-skeleton evea-skel-media"></div>
        <div class="evea-skel-line w-80"></div>
        <div class="evea-skel-line w-60"></div>
        <div class="evea-skel-row">
          <div class="evea-skeleton evea-skel-pill"></div>
          <div class="evea-skeleton evea-skel-pill"></div>
        </div>
      `;
      wrap.appendChild(card);
    }
    return wrap;
  }

  function renderSkeletonIntoGrids(forceReplace) {
    let anyShown = false;
    TARGET_GRIDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const hasSkel = !!el.querySelector('[data-evea-skeleton]');
      if (!forceReplace && el.children.length > 0 && !hasSkel) {
        return;
      }
      if (!hasSkel || forceReplace) {
        el.innerHTML = '';
        el.appendChild(buildSkeletonCards(id === 'brandPickerList' ? 8 : 6));
        anyShown = true;
      }
    });
    ['sec-calculadora', 'sec-catalogo'].forEach((secId) => {
      const sec = document.getElementById(secId);
      if (sec) sec.classList.add('evea-section-loading');
    });
    if (anyShown) {
      skeletonShownAt = performance.now();
    }
  }

  function showInitialSkeletons() {
    renderSkeletonIntoGrids(true);
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      if (!pendingHideAfterRealRender) {
        clearSkeletonsNow();
      }
    }, config.initialHoldMs);
  }

  function triggerReloadSkeletons() {
    pendingHideAfterRealRender = true;
    renderSkeletonIntoGrids(true);
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      pendingHideAfterRealRender = false;
      clearSkeletonsNow();
    }, config.reloadHoldMs);
  }

  function clearSkeletonsNow() {
    document.querySelectorAll('[data-evea-skeleton]').forEach((n) => {
      n.classList.add('is-hiding');
      setTimeout(() => n.remove(), 220);
    });
    ['sec-calculadora', 'sec-catalogo'].forEach((secId) => {
      const sec = document.getElementById(secId);
      if (sec) sec.classList.remove('evea-section-loading');
    });
  }

  function scheduleClearSkeletons(minMs) {
    const elapsed = skeletonShownAt ? (performance.now() - skeletonShownAt) : minMs;
    const remaining = Math.max(0, (minMs || config.reloadHoldMs) - elapsed);
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      pendingHideAfterRealRender = false;
      clearSkeletonsNow();
    }, remaining);
  }

  // Envolver fetch para mantener visible el skeleton al menos reloadHoldMs en consultas a Google Sheets / gviz
  if (typeof window.fetch === 'function' && !window.__eveaFetchWrappedV10) {
    const origFetch = window.fetch.bind(window);
    let activeRequests = 0;
    window.fetch = function (...args) {
      const url = typeof args[0] === 'string' ? args[0] : (args[0]?.url || '');
      const isSheetReq = url.includes('docs.google.com/spreadsheets') || url.includes('gviz');
      if (isSheetReq) {
        activeRequests++;
        renderSkeletonIntoGrids(false);
        if (!skeletonShownAt) skeletonShownAt = performance.now();
      }
      return origFetch(...args).finally(() => {
        if (isSheetReq) {
          activeRequests = Math.max(0, activeRequests - 1);
          if (activeRequests === 0) {
            scheduleClearSkeletons(config.reloadHoldMs);
          }
        }
      });
    };
    window.__eveaFetchWrappedV10 = true;
  }

  // Botón de recarga de catálogo
  document.addEventListener('click', (ev) => {
    const btn = ev.target.closest('#reloadCatalogBtn, [data-action="reload-catalog"]');
    if (btn) {
      triggerReloadSkeletons();
    }
  });

  // Cuando se pueblan las grillas, respetar el tiempo mínimo visible antes de quitar skeletons
  const obs = new MutationObserver((mutations) => {
    mutations.forEach((m) => {
      const target = m.target;
      if (!(target instanceof HTMLElement)) return;
      if (TARGET_GRIDS.includes(target.id)) {
        const hasRealContent = Array.from(target.children).some(
          (ch) => !ch.hasAttribute('data-evea-skeleton')
        );
        if (hasRealContent && target.querySelector('[data-evea-skeleton]')) {
          scheduleClearSkeletons(config.initialHoldMs);
        }
      }
    });
  });

  window.eveaSkeleton = {
    show: () => renderSkeletonIntoGrids(true),
    reload: triggerReloadSkeletons,
    hide: clearSkeletonsNow,
    config: (opts) => Object.assign(config, opts || {})
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      showInitialSkeletons();
      obs.observe(document.body, { childList: true, subtree: true });
    });
  } else {
    showInitialSkeletons();
    obs.observe(document.body, { childList: true, subtree: true });
  }
})();


// EVEA v12.4.0.39 — Parallax suave por puntero, scroll y orientación en #sec-inicio
(function initEveaParallaxHero() {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  const stage = document.getElementById('eveaCinemaStage');
  const carLayer = document.getElementById('eveaCarLightsLayer');
  if (!stage || !carLayer) return;

  let targetX = 0;
  let targetY = 0;
  let scrollShift = 0;
  let rafId = null;

  function applyParallax() {
    rafId = null;
    const px = (targetX * 16).toFixed(2) + 'px';
    const py = (targetY * 10).toFixed(2) + 'px';
    const ps = scrollShift.toFixed(2) + 'px';
    const tiltY = (targetX * 3.2).toFixed(2) + 'deg';
    const tiltX = (-targetY * 2.4).toFixed(2) + 'deg';

    carLayer.style.setProperty('--px', px);
    carLayer.style.setProperty('--py', py);
    carLayer.style.setProperty('--ps', ps);
    carLayer.style.setProperty('--tilt-y', tiltY);
    carLayer.style.setProperty('--tilt-x', tiltX);

    stage.style.setProperty('--px', px);
    stage.style.setProperty('--py', py);
  }

  function schedule() {
    if (!rafId) {
      rafId = requestAnimationFrame(applyParallax);
    }
  }

  stage.addEventListener('pointermove', (e) => {
    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    targetX = Math.max(-1, Math.min(1, nx));
    targetY = Math.max(-1, Math.min(1, ny));
    schedule();
  }, { passive: true });

  stage.addEventListener('pointerleave', () => {
    targetX = 0;
    targetY = 0;
    schedule();
  }, { passive: true });

  window.addEventListener('scroll', () => {
    const rect = stage.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const progress = Math.max(-1, Math.min(1, (vh * 0.5 - rect.top) / vh));
    scrollShift = progress * 18;
    schedule();
  }, { passive: true });

  window.addEventListener('deviceorientation', (e) => {
    if (typeof e.gamma !== 'number' || typeof e.beta !== 'number') return;
    targetX = Math.max(-1, Math.min(1, e.gamma / 25));
    targetY = Math.max(-1, Math.min(1, (e.beta - 45) / 25));
    schedule();
  }, { passive: true });
})();


// EVEA v12.4.0.39 — Registro PWA Service Worker (compatible con raíz y subcarpetas)
(function initEveaPwaRegister() {
  if (!('serviceWorker' in navigator)) return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js', { scope: './', updateViaCache: 'none' }).catch(() => {});
  });
})();










// EVEA v12.4.0.39 — Soporte explícito de instalación PWA (beforeinstallprompt)
(function initEveaPwaInstallPrompt() {
  window.__eveaDeferredInstallPrompt = null;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    window.__eveaDeferredInstallPrompt = e;
    document.dispatchEvent(new CustomEvent('evea:pwa-installable'));
  });
})();


// EVEA v12.4.0.39 — Secuencia por estados sincronizados (apagado -> apertura -> encendido -> cierre)
(function initEveaHeroStatesLoop() {
  const stage = document.getElementById('eveaHeroStatesStage');
  const layer = document.getElementById('eveaCarLightsLayer');
  const unlock = document.getElementById('eveaUnlockOverlay');
  const keyfob = document.getElementById('eveaKeyfobOverlay');
  if (!stage) return;

  const isMobile = window.matchMedia && window.matchMedia('(max-width: 768px)').matches;
  let timers = [];
  let running = false;

  const clearTimers = () => {
    timers.forEach((id) => clearTimeout(id));
    timers = [];
  };

  const resetOverlays = () => {
    stage.dataset.state = 'off';
    stage.classList.remove('is-blink');
    if (unlock) unlock.classList.remove('is-visible', 'is-pressing');
    if (keyfob) keyfob.classList.remove('is-visible', 'is-pressing');
    if (layer) layer.classList.remove('is-lock-blink', 'is-unlock-blink');
  };

  const schedule = (fn, ms) => {
    const id = setTimeout(fn, ms);
    timers.push(id);
  };

  const runCycle = () => {
    if (!running) return;
    clearTimers();
    resetOverlays();

    // 1. Apagado base (0ms) -> Apertura con mano (450ms)
    schedule(() => {
      if (!running) return;
      stage.dataset.state = 'unlock';
      if (unlock) unlock.classList.add('is-visible');
    }, 450);

    schedule(() => {
      if (!running) return;
      if (unlock) unlock.classList.add('is-pressing');
      stage.classList.add('is-blink');
      if (layer && !isMobile) layer.classList.add('is-unlock-blink');
    }, 850);

    // 2. Encendido estable (1850ms)
    schedule(() => {
      if (!running) return;
      stage.dataset.state = 'on';
      stage.classList.remove('is-blink');
      if (unlock) unlock.classList.remove('is-visible', 'is-pressing');
    }, 1850);

    // 3. Cierre con mano (5600ms)
    schedule(() => {
      if (!running) return;
      stage.dataset.state = 'lock';
      if (keyfob) keyfob.classList.add('is-visible');
    }, 5600);

    schedule(() => {
      if (!running) return;
      if (keyfob) keyfob.classList.add('is-pressing');
      stage.classList.add('is-blink');
      if (layer && !isMobile) layer.classList.add('is-lock-blink');
    }, 6200);

    // 4. Apagado suave y reinicio del ciclo (7400ms -> 8200ms)
    schedule(() => {
      if (!running) return;
      stage.classList.remove('is-blink');
      if (keyfob) keyfob.classList.remove('is-visible', 'is-pressing');
      stage.dataset.state = 'off';
    }, 7400);

    schedule(() => {
      if (running) runCycle();
    }, 8200);
  };

  const start = () => {
    if (running) return;
    running = true;
    runCycle();
  };

  const stop = () => {
    running = false;
    clearTimers();
  };

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else start();
  });

  start();
})();


// EVEA v12.4.0.39 — Asegurar que el logo de MG reciba logo-negro y data-brand="mg"
(function initEveaMgDarkLogoFix() {
  const applyMgFix = () => {
    const modal = document.getElementById('brandPickerModal');
    if (!modal) return;
    modal.querySelectorAll('.evea-picker-card, [class*="picker-card"], [class*="brand-card"]').forEach((card) => {
      const txt = (card.textContent || '').toLowerCase();
      const img = card.querySelector('img');
      const alt = ((img && img.alt) || '').toLowerCase();
      if (txt.includes('mg') || alt === 'mg') {
        card.setAttribute('data-brand', 'mg');
        if (img) img.classList.add('logo-negro');
      }
    });
  };
  const obs = new MutationObserver(applyMgFix);
  obs.observe(document.body, { childList: true, subtree: true });
  document.addEventListener('DOMContentLoaded', applyMgFix);
  applyMgFix();
})();


// EVEA v12.4.0.39 — Caja #292828 real alrededor de logos blancos (.logo-negro) en modo oscuro
(function initEveaWhiteLogoBoxWrap() {
  const wrapLogos = () => {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const modal = document.getElementById('brandPickerModal');
    if (!modal) return;
    modal.querySelectorAll('img.evea-picker-thumb.logo-negro, img.logo-negro').forEach((img) => {
      if (img.dataset.eveaBoxWrapped === '1') {
        const box = img.parentElement;
        if (box && box.classList.contains('evea-logo-box-dark')) {
          box.style.display = isLight ? 'none' : 'inline-flex';
        }
        return;
      }
      const box = document.createElement('span');
      box.className = 'evea-logo-box-dark';
      img.parentNode.insertBefore(box, img);
      box.appendChild(img);
      img.dataset.eveaBoxWrapped = '1';
      box.style.display = isLight ? 'none' : 'inline-flex';
    });
  };

  const obs = new MutationObserver(wrapLogos);
  obs.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-theme', 'class'] });
  document.addEventListener('DOMContentLoaded', wrapLogos);
  wrapLogos();
})();


// EVEA v12.4.0.39 — Gráfico del modal 100% vinculado a la última simulación activa
(function initEveaAutonomyYearModal() {
  const getEls = () => ({
    modal: document.getElementById('eveaAutonomyYearModal'),
    canvas: document.getElementById('eveaAutonomyYearCanvas'),
    subEl: document.getElementById('eveaAutonomyYearSub'),
    tableWrap: document.getElementById('eveaAutonomyYearTableWrap')
  });

  const getSimulationSnapshot = () => {
    const sim = window.__eveaLastDegSimulation || null;
    const vSel = (sim && sim.vehicle) || (
      (typeof getSelectedVehicle === 'function')
        ? getSelectedVehicle()
        : (Array.isArray(vehicles) && vehicles[0]) || { name: 'Vehículo EVEA', autonomy: 330, cap: 30.24 }
    );
    const baseKm = Math.max(20, Number(vSel && vSel.autonomy) || 330);
    const capKwh = Math.max(1, Number(vSel && vSel.cap) || 30.24);
    const vehName = (vSel && vSel.name) || 'Vehículo EVEA';

    const profileKey = (sim && sim.profileKey) || ((typeof activeDegKey !== 'undefined') ? activeDegKey : 'casa_siempre');
    const prof = (sim && sim.prof) || ((typeof DEG_PROFILES !== 'undefined' && DEG_PROFILES[profileKey]) || null);
    const profLabel = (prof && (prof.shortLabel || prof.title)) || profileKey;
    const strokeColor = (prof && prof.color) || '#14D9C4';

    const fastKey = (sim && sim.fastKey) || (document.getElementById('bmsFastChargeSelect')?.value || '100kw');
    const fastLabel = (typeof FAST_CHARGE_POWER_SPECS !== 'undefined' && FAST_CHARGE_POWER_SPECS[fastKey])
      ? FAST_CHARGE_POWER_SPECS[fastKey].label
      : fastKey;

    const kmMonth = (sim && sim.kmPerMonth) || (Number(document.getElementById('bmsDegKmMonthInput')?.value) || 1200);
    const upToMonth = Math.max(0, Math.min(120, Number(sim && sim.upToMonth) || 120));

    let series = (sim && Array.isArray(sim.series) && sim.series.length >= 121) ? sim.series : null;
    if (!series && typeof getMonthlySohSeries === 'function' && prof) {
      series = getMonthlySohSeries(prof, fastKey);
    }

    const rows = [];
    for (let yr = 0; yr <= 10; yr++) {
      const monthIdx = yr * 12;
      let soh = (series && series[monthIdx] != null)
        ? Number(series[monthIdx])
        : Math.max(50, 100 - yr * 1.1);
      if (yr === 0) soh = 100;
      const kmEst = (baseKm * soh) / 100;
      const kwhEst = (capKwh * soh) / 100;
      const isSimulated = monthIdx <= upToMonth;
      rows.push({ year: yr, soh, kmEst, kwhEst, isSimulated });
    }
    return { vehName, baseKm, capKwh, profLabel, strokeColor, fastLabel, kmMonth, upToMonth, rows };
  };

  const drawChart = () => {
    const { canvas, subEl, tableWrap } = getEls();
    if (!canvas) return;
    const { vehName, baseKm, capKwh, profLabel, strokeColor, fastLabel, kmMonth, upToMonth, rows } = getSimulationSnapshot();
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const lastIdx = Math.min(10, Math.floor(upToMonth / 12));
    const y0 = rows[0].kmEst.toFixed(0);
    const yLast = rows[lastIdx].kmEst.toFixed(0);

    if (subEl) {
      subEl.textContent = `${vehName} · Base ${baseKm} km (${capKwh} kWh) · ${kmMonth.toLocaleString('es-AR')} km/mes · ${profLabel} · ${fastLabel} · Mes ${upToMonth}/120 → A${lastIdx}: ~${yLast} km (desde ~${y0} km)`;
    }

    const w = canvas.width;
    const h = canvas.height;
    const padL = 58;
    const padR = 22;
    const padT = 24;
    const padB = 42;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    ctx.clearRect(0, 0, w, h);

    const minKm = Math.max(0, Math.floor((Math.min(...rows.map(r => r.kmEst)) * 0.85) / 20) * 20);
    const maxKm = Math.ceil((Math.max(...rows.map(r => r.kmEst)) * 1.05) / 20) * 20 || 100;
    const spanKm = Math.max(1, maxKm - minKm);

    const isLightTheme = document.body.getAttribute('data-theme') === 'light'
      || document.documentElement.getAttribute('data-theme') === 'light'
      || document.body.classList.contains('light-theme')
      || document.body.classList.contains('theme-light');
    ctx.strokeStyle = isLightTheme ? 'rgba(15, 23, 42, 0.14)' : 'rgba(255, 255, 255, 0.09)';
    ctx.lineWidth = 1;
    ctx.font = '12px Inter, system-ui, sans-serif';
    ctx.fillStyle = isLightTheme ? '#0b0f17' : 'rgba(226, 232, 240, 0.75)';
    for (let i = 0; i <= 4; i++) {
      const ratio = i / 4;
      const y = padT + plotH * (1 - ratio);
      const val = minKm + spanKm * ratio;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(w - padR, y);
      ctx.stroke();
      ctx.fillText(`${Math.round(val)} km`, 6, y + 4);
    }

    const xForYear = (yr) => padL + (yr / 10) * plotW;
    const yForKm = (km) => padT + plotH * (1 - (km - minKm) / spanKm);

    // Área bajo curva
    ctx.beginPath();
    rows.forEach((r, idx) => {
      const x = xForYear(r.year);
      const y = yForKm(r.kmEst);
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.lineTo(xForYear(10), padT + plotH);
    ctx.lineTo(xForYear(0), padT + plotH);
    ctx.closePath();
    ctx.fillStyle = 'rgba(20, 217, 196, 0.14)';
    ctx.fill();

    // Línea principal con color del perfil simulado
    ctx.beginPath();
    rows.forEach((r, idx) => {
      const x = xForYear(r.year);
      const y = yForKm(r.kmEst);
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 3;
    ctx.stroke();

    rows.forEach((r) => {
      const x = xForYear(r.year);
      const y = yForKm(r.kmEst);
      ctx.beginPath();
      ctx.arc(x, y, r.year === lastIdx ? 6 : 4.2, 0, Math.PI * 2);
      ctx.fillStyle = r.year === lastIdx ? '#ffffff' : strokeColor;
      ctx.fill();

      ctx.fillStyle = isLightTheme ? '#0b0f17' : 'rgba(226, 232, 240, 0.85)';
      ctx.fillText(`A${r.year}`, x - 10, h - 14);
      ctx.fillStyle = isLightTheme ? '#0b0f17' : '#ffffff';
      ctx.fillText(`${Math.round(r.kmEst)}`, x - 14, y - 10);
    });

    if (tableWrap) {
      const trs = rows.map(r => {
        const mark = r.year === lastIdx ? ' style="background:rgba(20,217,196,0.12);"' : '';
        return `<tr${mark}><td>Año ${r.year}</td><td>${r.soh.toFixed(2)} %</td><td><strong>${Math.round(r.kmEst)} km</strong></td><td>${r.kwhEst.toFixed(2)} kWh</td></tr>`;
      }).join('');
      tableWrap.innerHTML = `<table class="evea-autonomy-table"><thead><tr><th>Año</th><th>SOH estimado</th><th>Autonomía</th><th>Capacidad</th></tr></thead><tbody>${trs}</tbody></table>`;
    }
  };

  const isModalOpen = () => {
    const { modal } = getEls();
    return Boolean(modal && !modal.hidden && modal.classList.contains('is-open'));
  };

  const openModal = () => {
    const { modal } = getEls();
    if (!modal) return;
    drawChart();
    modal.hidden = false;
    modal.classList.add('is-open');
    modal.style.display = 'flex';
  };

  const closeModal = () => {
    const { modal } = getEls();
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.style.display = 'none';
    modal.hidden = true;
  };

  const syncIfOpen = () => {
    if (isModalOpen()) drawChart();
  };

  const ACTION_TARGETS = [
    '#bmsDegReplayBtn',
    '#eveaOpenAutonomyModalBtn',
    '#bmsDegOpenVehiclePickerBtn',
    '#bmsDegOpenProfilePickerBtn',
    '#bmsDegKmMonthInput'
  ];

  const setSimSkeleton = (active) => {
    ACTION_TARGETS.forEach((sel) => {
      document.querySelectorAll(sel).forEach((el) => {
        el.classList.toggle('evea-sim-skeleton', active);
      });
    });
  };

  let simSkeletonTimer = null;
  const triggerSimSkeleton = (durationMs = 1350) => {
    setSimSkeleton(true);
    if (simSkeletonTimer) clearTimeout(simSkeletonTimer);
    simSkeletonTimer = setTimeout(() => {
      setSimSkeleton(false);
    }, durationMs);
  };

  document.addEventListener('click', (e) => {
    if (e.target && e.target.closest('#eveaOpenAutonomyModalBtn')) {
      e.preventDefault();
      openModal();
      return;
    }
    if (e.target && (e.target.closest('#eveaCloseAutonomyModalBtn') || e.target.id === 'eveaAutonomyYearModal')) {
      e.preventDefault();
      closeModal();
      return;
    }
    if (e.target && e.target.closest('#bmsDegReplayBtn')) {
      triggerSimSkeleton(1600);
      setTimeout(syncIfOpen, 60);
      return;
    }
    if (e.target && e.target.closest('[data-deg-profile]')) {
      triggerSimSkeleton(1100);
      setTimeout(syncIfOpen, 60);
    }
  });

  document.addEventListener('change', (e) => {
    const id = e.target && e.target.id;
    if (id === 'bmsFastChargeSelect' || id === 'calcVehicleSelect' || id === 'bmsDegKmMonthInput') {
      triggerSimSkeleton(1000);
      setTimeout(syncIfOpen, 60);
    }
  });

  document.addEventListener('input', (e) => {
    if (e.target && e.target.id === 'bmsDegKmMonthInput') {
      triggerSimSkeleton(850);
      syncIfOpen();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isModalOpen()) closeModal();
  });

  window.__eveaRefreshAutonomyYearModal = syncIfOpen;
})();


(function initEveaMagicUiVanilla() {
  if (window.__eveaMagicUiInit) return;
  window.__eveaMagicUiInit = true;

  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;

  // Magic Card spotlight tracking
  const bindCards = () => {
    const cards = document.querySelectorAll('[data-magic-card], .card, .evea-card, .calc-card, .catalog-card');
    cards.forEach((el) => {
      if (el.dataset.magicBound) return;
      el.dataset.magicBound = '1';
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) return;
        const x = ((e.clientX - r.left) / r.width) * 100;
        const y = ((e.clientY - r.top) / r.height) * 100;
        el.style.setProperty('--magic-x', x.toFixed(1) + '%');
        el.style.setProperty('--magic-y', y.toFixed(1) + '%');
      }, { passive: true });
    });
  };

  // Number Ticker for numeric result nodes (non-destructive, respects Sheet values)
  const parseNum = (txt) => {
    const cleaned = txt.replace(/[^\d,.-]/g, '').trim();
    if (!cleaned) return null;
    const normalized = cleaned.includes(',') && !cleaned.includes('.')
      ? cleaned.replace(',', '.')
      : cleaned.replace(/,/g, '');
    const n = Number(normalized);
    return Number.isFinite(n) ? n : null;
  };

  const animateNode = (node, fromVal, toVal) => {
    const start = performance.now();
    const dur = 420;
    const decimals = (String(toVal).split('.')[1] || '').length;
    const step = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      const cur = fromVal + (toVal - fromVal) * eased;
      const formatted = decimals > 0 ? cur.toFixed(decimals) : Math.round(cur).toString();
      node.dataset.magicVal = String(toVal);
      if (node.dataset.magicPrefix || node.dataset.magicSuffix) {
        node.textContent = (node.dataset.magicPrefix || '') + formatted + (node.dataset.magicSuffix || '');
      }
      if (t < 1) requestAnimationFrame(step);
      else node.textContent = node.dataset.magicRaw || node.textContent;
    };
    requestAnimationFrame(step);
  };

  const observeTickers = () => {
    const targets = document.querySelectorAll('[data-number-ticker], .kpi-value, .resultado-valor, .ahorro-valor');
    targets.forEach((node) => {
      if (node.dataset.tickerObserved) return;
      node.dataset.tickerObserved = '1';
      const obs = new MutationObserver(() => {
        const raw = (node.textContent || '').trim();
        const num = parseNum(raw);
        if (num === null) return;
        const prev = Number(node.dataset.magicVal);
        node.dataset.magicRaw = raw;
        if (Number.isFinite(prev) && prev !== num) {
          animateNode(node, prev, num);
        } else {
          node.dataset.magicVal = String(num);
        }
      });
      obs.observe(node, { childList: true, characterData: true, subtree: true });
    });
  };

  const boot = () => {
    bindCards();
    observeTickers();
    const rootObs = new MutationObserver(() => {
      bindCards();
      observeTickers();
    });
    rootObs.observe(document.body, { childList: true, subtree: true });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();


(function initEveaVideoEffectsV18() {
  if (window.__eveaVideoEffectsV18) return;
  window.__eveaVideoEffectsV18 = true;

  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const layer = document.getElementById('eveaCarLightsLayer');
  const video = document.getElementById('eveaHeroVideo');
  const veil = document.getElementById('eveaVideoLoopVeil');
  if (!video) return;

  video.muted = true;
  video.loop = true;

  // Toggle focus state on tap/click for mobile & keyboard users
  if (layer) {
    layer.setAttribute('tabindex', layer.getAttribute('tabindex') || '0');
    layer.addEventListener('click', () => {
      layer.classList.toggle('is-video-focused');
    });
  }

  if (reduced) return;

  // Loop crossfade sync using eveaVideoLoopVeil near the end & start of video_1.mp4
  let fadeTimer = null;
  let lastFadeAt = -1;

  const triggerLoopVeil = () => {
    if (!veil) return;
    veil.classList.add('is-loop-fade');
    clearTimeout(fadeTimer);
    fadeTimer = setTimeout(() => {
      veil.classList.remove('is-loop-fade');
    }, 260);
  };

  video.addEventListener('timeupdate', () => {
    if (!veil || !video.duration || !Number.isFinite(video.duration) || video.duration < 1.2) return;
    const remaining = video.duration - video.currentTime;
    if (remaining <= 0.28 && Math.abs(video.currentTime - lastFadeAt) > 0.8) {
      lastFadeAt = video.currentTime;
      triggerLoopVeil();
    }
  }, { passive: true });

  video.addEventListener('seeked', () => {
    if (video.currentTime < 0.35) {
      triggerLoopVeil();
    }
  }, { passive: true });
})();


(function initEveaDaisyTokensV19() {
  if (window.__eveaDaisyTokensV19) return;
  window.__eveaDaisyTokensV19 = true;

  const ensureStack = () => {
    let stack = document.getElementById('eveaToastStack');
    if (!stack) {
      stack = document.createElement('div');
      stack.id = 'eveaToastStack';
      stack.className = 'evea-toast-stack';
      stack.setAttribute('aria-live', 'polite');
      stack.setAttribute('aria-atomic', 'false');
      document.body.appendChild(stack);
    }
    return stack;
  };

  window.eveaToast = (message, durationMs = 2400) => {
    if (!message) return;
    const stack = ensureStack();
    const el = document.createElement('div');
    el.className = 'evea-toast';
    el.textContent = String(message);
    stack.appendChild(el);
    requestAnimationFrame(() => el.classList.add('is-visible'));
    setTimeout(() => {
      el.classList.remove('is-visible');
      setTimeout(() => el.remove(), 260);
    }, durationMs);
  };

  // Subtle LFP / EV badges on catalog cards if not already tagged
  const decorateCards = () => {
    const cards = document.querySelectorAll('.catalog-card, .evea-card');
    cards.forEach((card) => {
      if (card.dataset.daisyTagged) return;
      card.dataset.daisyTagged = '1';
      const txt = (card.textContent || '').toLowerCase();
      if (txt.includes('lfp') && !card.querySelector('.evea-badge--lfp')) {
        const badge = document.createElement('span');
        badge.className = 'evea-badge evea-badge--lfp';
        badge.textContent = 'LFP';
        card.prepend(badge);
      }
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', decorateCards);
  } else {
    decorateCards();
  }
})();












(function initEveaPuzzleHeroV25() {
  if (window.__eveaPuzzleHeroV25) return;
  window.__eveaPuzzleHeroV25 = true;

  const COLS = 24;
  const ROWS = 12; // 288 smaller square/grid tiles

  const computeCoverMetrics = (stageW, stageH, imgW, imgH) => {
    if (!stageW || !stageH || !imgW || !imgH) {
      return { bgW: stageW, bgH: stageH, offX: 0, offY: 0 };
    }
    const stageRatio = stageW / stageH;
    const imgRatio = imgW / imgH;
    let bgW, bgH, offX, offY;
    if (imgRatio > stageRatio) {
      bgH = stageH;
      bgW = stageH * imgRatio;
      offX = (stageW - bgW) / 2;
      offY = 0;
    } else {
      bgW = stageW;
      bgH = stageW / imgRatio;
      offX = 0;
      offY = (stageH - bgH) / 2;
    }
    return { bgW, bgH, offX, offY };
  };

  const buildPuzzle = () => {
    const stage = document.getElementById('eveaPuzzleStage');
    const grid = document.getElementById('eveaPuzzleGrid');
    if (!stage || !grid) return;

    const scanline = stage.querySelector('.evea-puzzle-scanline');
    if (scanline) scanline.remove();

    const src = stage.dataset.src || 'images/auto_color.png';
    const img = new Image();
    img.src = src;

    let completeTimer = null;

    const render = () => {
      const rect = stage.getBoundingClientRect();
      const stageW = Math.max(1, rect.width);
      const stageH = Math.max(1, rect.height);
      const tileW = stageW / COLS;
      const tileH = stageH / ROWS;
      const metrics = computeCoverMetrics(stageW, stageH, img.naturalWidth || 16, img.naturalHeight || 9);

      const frag = document.createDocumentFragment();
      let maxDelay = 0;

      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const tile = document.createElement('div');
          tile.className = 'evea-puzzle-tile';
          tile.style.backgroundImage = `url('${src}')`;
          tile.style.backgroundSize = `${metrics.bgW.toFixed(2)}px ${metrics.bgH.toFixed(2)}px`;
          const bgPosX = metrics.offX - (c * tileW);
          const bgPosY = metrics.offY - (r * tileH);
          tile.style.backgroundPosition = `${bgPosX.toFixed(2)}px ${bgPosY.toFixed(2)}px`;

          const isCharger = c >= COLS - 5;
          const jitterX = (Math.random() - 0.5) * 18;
          const jitterY = (Math.random() - 0.5) * 18;
          const tx = isCharger ? (22 + jitterX * 0.4) : jitterX;
          const ty = jitterY;

          // Car tiles assemble first, charging station tiles (right) finish last
          const delay = isCharger
            ? 780 + (c - (COLS - 5)) * 85 + r * 18
            : (c * 26) + (r * 16) + Math.round(Math.random() * 48);

          if (delay > maxDelay) maxDelay = delay;

          tile.style.setProperty('--tx', `${tx.toFixed(0)}px`);
          tile.style.setProperty('--ty', `${ty.toFixed(0)}px`);
          tile.style.setProperty('--tdelay', `${delay}ms`);
          frag.appendChild(tile);
        }
      }

      grid.innerHTML = '';
      grid.appendChild(frag);
      return maxDelay;
    };

    const play = () => {
      clearTimeout(completeTimer);
      stage.classList.remove('is-complete', 'is-solved', 'is-line-active');
      const maxDelay = render();
      void stage.offsetWidth;
      requestAnimationFrame(() => {
        stage.classList.add('is-solved');
        completeTimer = setTimeout(() => {
          stage.classList.add('is-complete');
        }, maxDelay + 620);
      });
    };

    stage.addEventListener('click', play);

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        render();
        stage.classList.add('is-solved', 'is-complete');
      }, 90);
    }, { passive: true });

    if (img.complete && img.naturalWidth) {
      setTimeout(play, 100);
    } else {
      img.addEventListener('load', () => setTimeout(play, 100), { once: true });
      img.addEventListener('error', () => setTimeout(play, 100), { once: true });
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', buildPuzzle);
  } else {
    buildPuzzle();
  }
})();








(function initEveaWaveGridV39() {
  if (window.__eveaWaveGridV39) return;
  window.__eveaWaveGridV39 = true;

  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  const start = () => {
    const stage = document.getElementById('eveaPuzzleStage');
    if (!stage) return;

    let canvas = stage.querySelector('.evea-puzzle-ambient-canvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.className = 'evea-puzzle-ambient-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      stage.insertBefore(canvas, stage.firstChild);
    }

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let w = 0, h = 0, dpr = 1;
    let cols = 0, rows = 0, cell = 36;
    let ripples = [];
    let pointerActive = false;
    let pointerX = 0.56, pointerY = 0.48;
    let smoothX = 0.56, smoothY = 0.48;
    let lastRippleTime = 0;
    let lastAutoRipple = 0;
    let rafId = 0;

    const pushRipple = (nx, ny, strength, speed, thickness, life) => {
      ripples.push({
        x: nx,
        y: ny,
        t0: performance.now(),
        speed: speed || 0.20,
        thickness: thickness || 0.14,
        life: life || 3800,
        strength: strength || 0.72
      });
      if (ripples.length > 10) ripples.shift();
    };

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      w = Math.max(1, Math.round(rect.width));
      h = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cell = w < 640 ? 30 : 38;
      cols = Math.ceil(w / cell) + 1;
      rows = Math.ceil(h / cell) + 1;
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const onPointerMove = (e) => {
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      if (nx >= -0.05 && nx <= 1.05 && ny >= -0.15 && ny <= 1.15) {
        pointerActive = true;
        pointerX = Math.max(0, Math.min(1, nx));
        pointerY = Math.max(0, Math.min(1, ny));
        const now = performance.now();
        if (now - lastRippleTime >= 190) {
          lastRippleTime = now;
          pushRipple(pointerX, pointerY, 0.65, 0.21, 0.13, 3200);
        }
      } else {
        pointerActive = false;
      }
    };

    const onPointerDown = (e) => {
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      if (nx >= 0 && nx <= 1 && ny >= 0 && ny <= 1) {
        pointerActive = true;
        pointerX = nx;
        pointerY = ny;
        pushRipple(nx, ny, 0.90, 0.23, 0.15, 3600);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    pushRipple(0.42, 0.36, 0.62, 0.19, 0.14, 3900);
    setTimeout(() => pushRipple(0.60, 0.54, 0.55, 0.19, 0.14, 3900), 900);

    const draw = (now) => {
      if (document.hidden) {
        rafId = requestAnimationFrame(draw);
        return;
      }

      if (now - lastAutoRipple > 4600) {
        lastAutoRipple = now;
        const ax = 0.22 + ((Math.sin(now * 0.00028) * 0.5 + 0.5) * 0.52);
        const ay = 0.26 + ((Math.cos(now * 0.00024) * 0.5 + 0.5) * 0.46);
        pushRipple(ax, ay, 0.56, 0.18, 0.14, 4000);
      }

      smoothX += (pointerX - smoothX) * 0.10;
      smoothY += (pointerY - smoothY) * 0.10;

      ripples = ripples.filter(rp => (now - rp.t0) < rp.life);

      ctx.fillStyle = '#090b0d';
      ctx.fillRect(0, 0, w, h);

      const aspect = w / Math.max(h, 1);

      for (let r = 0; r < rows; r++) {
        const y = r * cell;
        const ny = (y + cell * 0.5) / h;
        for (let c = 0; c < cols; c++) {
          const x = c * cell;
          const nx = (x + cell * 0.5) / w;

          const dxC = (nx - 0.865) / 0.115;
          const dyC = (ny - 0.52) / 0.46;
          const d2C = dxC * dxC + dyC * dyC;
          const chargerFactor = d2C < 1.35 ? Math.max(0.06, Math.min(1, (d2C - 0.35) / 1.0)) : 1;

          let wave = 0;
          let gradX = 0;
          let gradY = 0;

          for (let i = 0; i < ripples.length; i++) {
            const rp = ripples[i];
            const age = (now - rp.t0) / 1000;
            const fade = Math.max(0, 1 - (now - rp.t0) / rp.life);
            const dx = (nx - rp.x) * aspect;
            const dy = ny - rp.y;
            const dist = Math.sqrt(dx * dx + dy * dy) + 0.0001;
            const radius = age * rp.speed;
            const delta = Math.abs(dist - radius);
            if (delta < rp.thickness) {
              const t = 1 - delta / rp.thickness;
              const ring = Math.cos((1 - t) * Math.PI * 0.5);
              const amp = ring * ring * fade * rp.strength;
              wave += amp;
              const sign = dist >= radius ? 1 : -1;
              gradX += (dx / dist) * amp * sign;
              gradY += (dy / dist) * amp * sign;
            }
          }

          if (pointerActive) {
            const pdx = (nx - smoothX) * aspect;
            const pdy = ny - smoothY;
            const pdist = Math.sqrt(pdx * pdx + pdy * pdy);
            if (pdist < 0.16) {
              const spot = Math.pow(1 - pdist / 0.16, 2.2) * 0.24;
              wave += spot;
              gradX -= (pdx / (pdist + 0.001)) * spot * 0.35;
              gradY -= (pdy / (pdist + 0.001)) * spot * 0.35;
            }
          }

          wave = Math.min(1, wave) * chargerFactor;

          // Luxury dark slate cube (#0e1114) with muted EVEA green elevation
          const baseR = 14, baseG = 17, baseB = 20;
          const rCol = Math.min(255, Math.round(baseR + wave * 9));
          const gCol = Math.min(255, Math.round(baseG + wave * 42));
          const bCol = Math.min(255, Math.round(baseB + wave * 18));

          ctx.fillStyle = `rgb(${rCol},${gCol},${bCol})`;
          ctx.fillRect(x, y, cell, cell);

          // Soft 3D cube bevel shading
          const bevel = Math.min(1, wave * 1.15 + 0.04);
          const topAlpha = (0.018 + bevel * 0.095 + Math.max(0, -gradY) * 0.075) * chargerFactor;
          const leftAlpha = (0.014 + bevel * 0.075 + Math.max(0, -gradX) * 0.065) * chargerFactor;
          const botAlpha = (0.12 + bevel * 0.15 + Math.max(0, gradY) * 0.09) * chargerFactor;
          const rightAlpha = (0.10 + bevel * 0.12 + Math.max(0, gradX) * 0.08) * chargerFactor;

          const bSize = Math.max(2, Math.round(cell * 0.12));

          ctx.fillStyle = `rgba(134, 239, 172, ${topAlpha.toFixed(3)})`;
          ctx.fillRect(x, y, cell, bSize);
          ctx.fillStyle = `rgba(74, 222, 128, ${leftAlpha.toFixed(3)})`;
          ctx.fillRect(x, y, bSize, cell);
          ctx.fillStyle = `rgba(0, 0, 0, ${botAlpha.toFixed(3)})`;
          ctx.fillRect(x, y + cell - bSize, cell, bSize);
          ctx.fillStyle = `rgba(0, 0, 0, ${rightAlpha.toFixed(3)})`;
          ctx.fillRect(x + cell - bSize, y, bSize, cell);

          ctx.strokeStyle = `rgba(34, 197, 94, ${(0.012 + wave * 0.075 * chargerFactor).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.strokeRect(x + 0.5, y + 0.5, cell - 1, cell - 1);
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
