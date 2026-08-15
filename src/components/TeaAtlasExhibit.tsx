"use client";

import { useState } from "react";
import { useLanguage } from "@/lib/language";
import styles from "./TeaAtlasExhibit.module.css";

type LocalizedCopy = {
  en: string;
  zh: string;
};

type TeaOrigin = {
  tea: string;
  teaZh: string;
  locality: string;
  localityZh: string;
  province: string;
  provinceZh: string;
  x: string;
  y: string;
  labelSide?: "left" | "right";
  type: LocalizedCopy;
  landscape: LocalizedCopy;
  process: LocalizedCopy;
  story: LocalizedCopy;
  ritual: LocalizedCopy;
};

const origins: TeaOrigin[] = [
  {
    tea: "Tieguanyin",
    teaZh: "鐵觀音",
    locality: "Anxi",
    localityZh: "安溪",
    province: "Fujian",
    provinceZh: "福建",
    x: "69%",
    y: "69%",
    labelSide: "left",
    type: { en: "Oolong tea", zh: "烏龍茶" },
    landscape: { en: "Cool, clouded hills shaped by the southeast monsoon", zh: "受東南季風滋養的清涼雲霧丘陵" },
    process: { en: "Withered, shaken, partially oxidized, rolled and fired", zh: "萎凋、搖青、部分氧化、揉捻與烘焙" },
    story: {
      en: "Anxi is the traditional home of Tieguanyin, the Iron Goddess of Mercy, prized for its lifted floral fragrance.",
      zh: "安溪是鐵觀音的傳統故鄉，以清揚花香而聞名。"
    },
    ritual: { en: "Porcelain gaiwan, clear water and several attentive infusions", zh: "以瓷蓋碗、清水，專注沖泡數巡" }
  },
  {
    tea: "Da Hong Pao",
    teaZh: "大紅袍",
    locality: "Wuyi Mountains",
    localityZh: "武夷山",
    province: "Fujian",
    provinceZh: "福建",
    x: "67%",
    y: "62%",
    labelSide: "left",
    type: { en: "Wuyi rock oolong", zh: "武夷岩茶" },
    landscape: { en: "Sheer sandstone cliffs, narrow valleys and mineral-rich soils", zh: "陡峭丹霞岩壁、狹長山谷與富含礦物的土壤" },
    process: { en: "Withered, shaken, oxidized and traditionally roasted", zh: "萎凋、搖青、氧化與傳統焙火" },
    story: {
      en: "Da Hong Pao belongs to Wuyi's rock-tea tradition, where the celebrated yan yun — rock rhyme — links cliff and cup.",
      zh: "大紅袍源自武夷岩茶傳統，以連結岩壁與茶湯的「岩韻」著稱。"
    },
    ritual: { en: "A small gaiwan, generous leaf and short, aromatic infusions", zh: "小蓋碗、足量投茶，以短泡細品香氣" }
  },
  {
    tea: "Longjing",
    teaZh: "龍井",
    locality: "West Lake, Hangzhou",
    localityZh: "杭州西湖",
    province: "Zhejiang",
    provinceZh: "浙江",
    x: "70%",
    y: "50%",
    labelSide: "left",
    type: { en: "Green tea", zh: "綠茶" },
    landscape: { en: "Lake humidity, spring mist and sheltered garden slopes", zh: "湖畔濕氣、春霧與受山勢庇護的茶園" },
    process: { en: "Tender leaves hand pan-fired into a flat, smooth shape", zh: "嫩葉手工炒製，形成扁平光滑的外形" },
    story: {
      en: "West Lake Longjing is closely tied to Hangzhou's spring landscape and the clarity of early-picked green tea.",
      zh: "西湖龍井與杭州春日風景相連，呈現早春綠茶的清澈氣息。"
    },
    ritual: { en: "Lower-temperature water in glass or porcelain; watch the leaves open", zh: "以較低水溫沖泡於玻璃或瓷器中，靜看茶葉舒展" }
  },
  {
    tea: "Pu'er",
    teaZh: "普洱",
    locality: "Xishuangbanna",
    localityZh: "西雙版納",
    province: "Yunnan",
    provinceZh: "雲南",
    x: "34%",
    y: "74%",
    type: { en: "Post-fermented tea", zh: "後發酵茶" },
    landscape: { en: "Humid mountain forests and old tea-growing villages", zh: "潮濕山林與延續古老茶樹傳統的村寨" },
    process: { en: "Sun-dried maocha, often compressed and transformed through aging", zh: "日曬毛茶，常經緊壓並在陳化中轉變" },
    story: {
      en: "Southern Yunnan is a historic heartland of Pu'er, shaped by old trees, mountain communities and long-distance tea routes.",
      zh: "滇南是普洱茶的重要歷史腹地，由古茶樹、山地社群與漫長茶路共同塑造。"
    },
    ritual: { en: "Rinse gently, then explore many short infusions in clay or porcelain", zh: "輕柔潤茶後，以陶或瓷器細品多次短泡" }
  },
  {
    tea: "Mengding Ganlu",
    teaZh: "蒙頂甘露",
    locality: "Mengding Mountain, Ya'an",
    localityZh: "雅安蒙頂山",
    province: "Sichuan",
    provinceZh: "四川",
    x: "44%",
    y: "55%",
    type: { en: "Green tea", zh: "綠茶" },
    landscape: { en: "Misty mountain terraces on the humid western Sichuan rim", zh: "川西濕潤地帶的雲霧山地梯田" },
    process: { en: "Early spring buds pan-fired, rolled and carefully dried", zh: "早春芽葉經炒製、揉捻與細緻乾燥" },
    story: {
      en: "Mengding Mountain is one of China's most storied tea landscapes, long associated with cultivated mountain tea.",
      zh: "蒙頂山是中國最具歷史聲望的茶地景之一，長久以來與山地茶園相連。"
    },
    ritual: { en: "Soft water, restrained heat and a quiet porcelain cup", zh: "以柔水、適中水溫與清雅瓷杯沖泡" }
  },
  {
    tea: "Junshan Yinzhen",
    teaZh: "君山銀針",
    locality: "Junshan Island, Yueyang",
    localityZh: "岳陽君山島",
    province: "Hunan",
    provinceZh: "湖南",
    x: "57%",
    y: "61%",
    type: { en: "Yellow tea", zh: "黃茶" },
    landscape: { en: "An island tea garden held within the humidity of Dongting Lake", zh: "坐落於洞庭湖濕潤水氣中的島嶼茶園" },
    process: { en: "Tender buds gently heated, wrapped and slowly yellowed", zh: "嫩芽經輕柔殺青、包悶與緩慢黃變" },
    story: {
      en: "This rare yellow tea takes its name from the silver-needle buds traditionally associated with Junshan Island.",
      zh: "這款珍稀黃茶以傳統產於君山島的銀針形芽頭得名。"
    },
    ritual: { en: "A tall clear glass reveals the upright buds and pale gold liquor", zh: "以高身玻璃杯欣賞芽頭豎立與淡金茶湯" }
  },
  {
    tea: "Keemun",
    teaZh: "祁門紅茶",
    locality: "Qimen County",
    localityZh: "祁門縣",
    province: "Anhui",
    provinceZh: "安徽",
    x: "64%",
    y: "55%",
    labelSide: "left",
    type: { en: "Black tea / red tea", zh: "紅茶" },
    landscape: { en: "Forested hills, river valleys and cool mountain humidity", zh: "林木覆蓋的丘陵、河谷與清涼山地濕氣" },
    process: { en: "Withered, rolled, fully oxidized and fired", zh: "萎凋、揉捻、充分氧化與乾燥" },
    story: {
      en: "Qimen gives Keemun its name and its refined profile of fruit, flowers and gentle cocoa depth.",
      zh: "祁門賦予祁紅其名，也塑造出果香、花香與柔和可可氣息。"
    },
    ritual: { en: "Porcelain and a measured infusion, taken plain or with a small addition of milk", zh: "以瓷器適時沖泡，可清飲，也可少量加奶" }
  },
  {
    tea: "Huangshan Maofeng",
    teaZh: "黃山毛峰",
    locality: "Huangshan",
    localityZh: "黃山",
    province: "Anhui",
    provinceZh: "安徽",
    x: "66%",
    y: "52%",
    labelSide: "left",
    type: { en: "Green tea", zh: "綠茶" },
    landscape: { en: "Granite peaks, pine forest and drifting cloud seas", zh: "花崗岩峰、松林與流動雲海" },
    process: { en: "Young spring shoots pan-fired and gently shaped", zh: "早春嫩梢經炒製並輕柔整形" },
    story: {
      en: "Huangshan Maofeng carries the mountain's misted, pine-framed landscape into a delicate spring cup.",
      zh: "黃山毛峰把雲霧與松林環繞的山景帶入細緻春茶之中。"
    },
    ritual: { en: "Use cooler water and leave room for the downy leaves to unfurl", zh: "以較低水溫沖泡，讓帶毫嫩葉舒展" }
  },
  {
    tea: "Biluochun",
    teaZh: "碧螺春",
    locality: "Dongting Mountains, Suzhou",
    localityZh: "蘇州洞庭山",
    province: "Jiangsu",
    provinceZh: "江蘇",
    x: "71%",
    y: "46%",
    labelSide: "left",
    type: { en: "Green tea", zh: "綠茶" },
    landscape: { en: "Lake-side hills where tea gardens mingle with fruit trees", zh: "茶園與果樹相間的太湖山丘" },
    process: { en: "Tiny spring shoots hand-fired and curled into fine spirals", zh: "細嫩春芽手工炒製，捲曲成纖細螺形" },
    story: {
      en: "Biluochun's name — Green Snail Spring — describes both its curled leaf and its early spring character.",
      zh: "「碧螺春」之名，同時描繪了捲曲茶形與早春氣息。"
    },
    ritual: { en: "Cooler water in clear glass, with space for the fine leaves to descend", zh: "以較低水溫注入玻璃杯，觀察細嫩茶葉徐徐下沉" }
  },
  {
    tea: "Fuding White Tea",
    teaZh: "福鼎白茶",
    locality: "Fuding",
    localityZh: "福鼎",
    province: "Fujian",
    provinceZh: "福建",
    x: "71%",
    y: "59%",
    labelSide: "left",
    type: { en: "White tea", zh: "白茶" },
    landscape: { en: "Maritime hills, frequent mist and soft coastal humidity", zh: "臨海丘陵、頻繁雲霧與柔和海洋濕氣" },
    process: { en: "Simply withered and dried to preserve the leaf's natural character", zh: "以萎凋與乾燥為主，保留茶葉自然本質" },
    story: {
      en: "Fuding is a traditional center for white tea, including Silver Needle and White Peony styles.",
      zh: "福鼎是白茶的傳統重鎮，包括白毫銀針與白牡丹等品類。"
    },
    ritual: { en: "Porcelain or glass, gentle water and unhurried infusions", zh: "以瓷器或玻璃、柔和水溫，從容沖泡" }
  },
  {
    tea: "Phoenix Dancong",
    teaZh: "鳳凰單叢",
    locality: "Phoenix Mountain, Chaozhou",
    localityZh: "潮州鳳凰山",
    province: "Guangdong",
    provinceZh: "廣東",
    x: "69%",
    y: "75%",
    labelSide: "left",
    type: { en: "Oolong tea", zh: "烏龍茶" },
    landscape: { en: "Steep mountain gardens warmed by humid coastal air", zh: "受濕潤海風溫暖的陡峭山地茶園" },
    process: { en: "Single-cultivar leaves oxidized and roasted for layered aroma", zh: "單一品種茶葉經氧化與焙火，形成層次香氣" },
    story: {
      en: "Phoenix Mountain's Dancong tradition is known for distinct tree and cultivar fragrances, from honey orchid to magnolia.",
      zh: "鳳凰山單叢傳統以鮮明樹種與品種香著稱，從蜜蘭香到玉蘭香各具風貌。"
    },
    ritual: { en: "Chaozhou gongfu: tiny cups and quick, precise pours", zh: "潮州工夫茶：小杯、快速而精準的注水" }
  }
];

export function TeaAtlasExhibit() {
  const [active, setActive] = useState(origins[0]);
  const { t, language } = useLanguage();

  const activePlace = t(
    `${active.locality}, ${active.province}`,
    `${active.provinceZh} · ${active.localityZh}`
  );

  return (
    <section className={styles.exhibit} aria-label={t("Chinese tea origin atlas", "中國名茶產地圖")}>
      <div className={styles.mapColumn}>
        <div className={styles.map} role="group" aria-label={t("Choose a tea by its traditional origin in China", "按中國傳統產地選擇茶品")}>
          <svg className={styles.china} viewBox="0 0 720 520" aria-hidden="true">
            <path
              className={styles.land}
              d="M96 193 119 174 120 145 153 130 178 104 220 108 246 83 282 87 311 61 348 72 381 48 414 69 457 64 484 91 531 105 551 133 597 143 625 169 650 178 657 207 640 231 660 255 648 280 659 304 642 331 611 340 604 367 576 375 560 401 531 395 509 424 481 414 458 445 428 437 404 461 379 438 344 442 323 414 287 406 266 378 229 369 212 338 175 333 157 306 126 294 128 264 104 241 116 213Z"
            />
            <path className={styles.coastLine} d="M604 367c-23-7-38 5-44 34m-51 23c-5-18 8-27 22-29m-73 50c-7-14 4-25 23-31" />
            <path className={styles.river} d="M184 262c74-9 117 19 175 10 63-9 103-54 191-40" />
            <path className={styles.river} d="M266 333c55-29 105-19 154-4 49 14 90 9 151-15" />
            <path className={styles.mountainLine} d="m157 211 35-31 28 20 33-29 29 25 34-19" />
            <path className={styles.mountainLine} d="m347 143 29-21 25 20 27-20 31 23" />
            <path className={styles.mountainLine} d="m407 365 24-18 22 16 24-20 23 13" />
            <path className={styles.island} d="M565 444c15 6 20 20 10 31-13 7-24-2-25-15 2-8 6-13 15-16Z" />
          </svg>

          <div className={styles.mapHeading} aria-hidden="true">
            <span>中國</span>
            <strong>China · Tea Origins</strong>
          </div>

          {origins.map((origin) => {
            const selected = active.tea === origin.tea;
            const pinLabel = t(
              `${origin.tea} — ${origin.locality}, ${origin.province}`,
              `${origin.teaZh} — ${origin.provinceZh}${origin.localityZh}`
            );

            return (
              <button
                key={origin.tea}
                type="button"
                className={selected ? styles.pointActive : styles.point}
                style={{ left: origin.x, top: origin.y }}
                data-label-side={origin.labelSide ?? "right"}
                onClick={() => setActive(origin)}
                aria-pressed={selected}
                aria-label={pinLabel}
              >
                <span className={styles.pointDot} aria-hidden="true" />
                <span className={styles.pointLabel} aria-hidden="true">
                  {language === "zh" ? origin.teaZh : origin.tea}
                </span>
              </button>
            );
          })}

          <div className={styles.mapActive} aria-live="polite">
            <span>{t("Traditional origin", "傳統產地")}</span>
            <strong>{language === "zh" ? active.teaZh : active.tea}</strong>
            <small>{activePlace}</small>
          </div>
        </div>

        <div className={styles.chipbar} role="group" aria-label={t("Choose a tea origin", "選擇茶產地")}>
          {origins.map((origin) => (
            <button
              key={origin.tea}
              type="button"
              className={active.tea === origin.tea ? styles.chipActive : undefined}
              onClick={() => setActive(origin)}
              aria-pressed={active.tea === origin.tea}
            >
              <span>{language === "zh" ? origin.teaZh : origin.tea}</span>
              <small>{language === "zh" ? origin.localityZh : origin.locality}</small>
            </button>
          ))}
        </div>

        <p className={`${styles.mapNote} text-pretty`}>
          {t(
            "Pins show representative traditional production centers, not the full boundaries of modern growing or protected-origin areas.",
            "圖釘標示具代表性的傳統製茶中心，並非現代產區或地理標誌保護範圍的完整邊界。"
          )}
        </p>
      </div>

      <article className={styles.card}>
        <p className="museum-label">{t("Selected Tea", "所選茶品")}</p>
        <h3 className={`${styles.teaName} text-balance`} lang="zh-Hant">{active.teaZh}</h3>
        <p className={styles.teaNameEnglish}>{active.tea}</p>

        <div className={styles.originBand}>
          <span>{t("Traditional origin", "傳統產地")}</span>
          <strong>{activePlace}</strong>
        </div>

        <dl className={styles.facts}>
          <div>
            <dt>{t("Tea type", "茶類")}</dt>
            <dd>{t(active.type.en, active.type.zh)}</dd>
          </div>
          <div>
            <dt>{t("Landscape", "地景")}</dt>
            <dd className="text-pretty">{t(active.landscape.en, active.landscape.zh)}</dd>
          </div>
          <div>
            <dt>{t("Craft", "製茶工藝")}</dt>
            <dd className="text-pretty">{t(active.process.en, active.process.zh)}</dd>
          </div>
        </dl>

        <div className={styles.story}>
          <p className="museum-label">{t("Place in the cup", "杯中之地")}</p>
          <p className="text-pretty">{t(active.story.en, active.story.zh)}</p>
        </div>

        <div className={styles.ritual}>
          <span>{t("Chazen ritual", "Chazen 茶儀")}</span>
          <p className="text-pretty">{t(active.ritual.en, active.ritual.zh)}</p>
        </div>
      </article>
    </section>
  );
}
