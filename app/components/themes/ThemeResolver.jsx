"use client";
import Theme1 from "./theme1";
import Theme2 from "./theme2";
import Theme4 from "./theme4";
import Theme5 from "./theme5";
import Theme11 from "./theme11";
import Theme12 from "./theme12";
import Theme14 from "./theme14";
import ProThemeEngine, { PRO_THEME_CONFIGS } from "./ProThemeEngine";
import EliteThemeEngine, { ELITE_THEME_CONFIGS } from "./EliteThemeEngine";
import SignatureThemeEngine, { SIGNATURE_THEME_CONFIGS } from "./SignatureThemeEngine";

export default function ThemeResolver({ themeId, userDetails, content }) {
  const id = Number(themeId ?? userDetails?.theme ?? 1);

  if (SIGNATURE_THEME_CONFIGS[id]) {
    return <SignatureThemeEngine themeId={id} userDetails={userDetails} content={content} />;
  }

  if (ELITE_THEME_CONFIGS[id]) {
    return <EliteThemeEngine themeId={id} userDetails={userDetails} content={content} />;
  }

  if (PRO_THEME_CONFIGS[id]) {
    return <ProThemeEngine themeId={id} userDetails={userDetails} content={content} />;
  }

  switch (id) {
    case 1:
    case 25:
    case 26:
    case 27:
    case 84:
    case 85:
    case 86:
    case 87:
    case 337:
    case 338:
    case 339:
    case 340:
    case 341:
    case 342:
      return <Theme1 themeId={id} userDetails={userDetails} content={content} />;
    case 2:
    case 3:
    case 6:
    case 7:
    case 8:
    case 9:
    case 10:
    case 13:
    case 343:
    case 344:
    case 345:
    case 346:
    case 347:
    case 348:
      return <Theme2 themeId={id} userDetails={userDetails} content={content} />;
    case 4:
      return <Theme4 userDetails={userDetails} content={content} colorVariant="emerald" />;
    case 5:
      return <Theme5 userDetails={userDetails} content={content} />;
    case 88:
      return <Theme4 userDetails={userDetails} content={content} colorVariant="purple" />;
    case 89:
      return <Theme4 userDetails={userDetails} content={content} colorVariant="rose" />;
    case 90:
      return <Theme4 userDetails={userDetails} content={content} colorVariant="cyan" />;
    case 91:
      return <Theme4 userDetails={userDetails} content={content} colorVariant="orange" />;
    case 92:
      return <Theme4 userDetails={userDetails} content={content} colorVariant="teal" />;
    case 349:
      return <Theme4 userDetails={userDetails} content={content} colorVariant="pink" />;
    case 350:
      return <Theme4 userDetails={userDetails} content={content} colorVariant="indigo" />;
    case 351:
      return <Theme4 userDetails={userDetails} content={content} colorVariant="amber" />;
    case 352:
      return <Theme4 userDetails={userDetails} content={content} colorVariant="lime" />;
    case 353:
      return <Theme4 userDetails={userDetails} content={content} colorVariant="sky" />;
    case 354:
      return <Theme4 userDetails={userDetails} content={content} colorVariant="red" />;
    case 11:
      return <Theme11 userDetails={userDetails} content={content} colorVariant="cyan" />;
    case 28:
      return <Theme11 userDetails={userDetails} content={content} colorVariant="purple" />;
    case 29:
      return <Theme11 userDetails={userDetails} content={content} colorVariant="emerald" />;
    case 30:
      return <Theme11 userDetails={userDetails} content={content} colorVariant="amber" />;
    case 93:
      return <Theme11 userDetails={userDetails} content={content} colorVariant="rose" />;
    case 94:
      return <Theme11 userDetails={userDetails} content={content} colorVariant="blue" />;
    case 95:
      return <Theme11 userDetails={userDetails} content={content} colorVariant="lime" />;
    case 96:
      return <Theme11 userDetails={userDetails} content={content} colorVariant="orange" />;
    case 355:
      return <Theme11 userDetails={userDetails} content={content} colorVariant="pink" />;
    case 356:
      return <Theme11 userDetails={userDetails} content={content} colorVariant="indigo" />;
    case 357:
      return <Theme11 userDetails={userDetails} content={content} colorVariant="teal" />;
    case 358:
      return <Theme11 userDetails={userDetails} content={content} colorVariant="red" />;
    case 359:
      return <Theme11 userDetails={userDetails} content={content} colorVariant="yellow" />;
    case 360:
      return <Theme11 userDetails={userDetails} content={content} colorVariant="sky" />;
    case 12:
      return <Theme12 userDetails={userDetails} content={content} />;
    case 14:
      return <Theme14 userDetails={userDetails} content={content} colorVariant="teal" />;
    case 31:
      return <Theme14 userDetails={userDetails} content={content} colorVariant="violet" />;
    case 32:
      return <Theme14 userDetails={userDetails} content={content} colorVariant="amber" />;
    case 33:
      return <Theme14 userDetails={userDetails} content={content} colorVariant="sky" />;
    case 97:
      return <Theme14 userDetails={userDetails} content={content} colorVariant="rose" />;
    case 98:
      return <Theme14 userDetails={userDetails} content={content} colorVariant="emerald" />;
    case 99:
      return <Theme14 userDetails={userDetails} content={content} colorVariant="indigo" />;
    case 100:
      return <Theme14 userDetails={userDetails} content={content} colorVariant="orange" />;
    case 361:
      return <Theme14 userDetails={userDetails} content={content} colorVariant="pink" />;
    case 362:
      return <Theme14 userDetails={userDetails} content={content} colorVariant="cyan" />;
    case 363:
      return <Theme14 userDetails={userDetails} content={content} colorVariant="lime" />;
    case 364:
      return <Theme14 userDetails={userDetails} content={content} colorVariant="red" />;
    case 365:
      return <Theme14 userDetails={userDetails} content={content} colorVariant="fuchsia" />;
    case 366:
      return <Theme14 userDetails={userDetails} content={content} colorVariant="blue" />;
    default:
      return <Theme1 userDetails={userDetails} content={content} />;
  }
}
