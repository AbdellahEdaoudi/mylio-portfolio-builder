import { getTranslation } from "../../translations/portfolio";
import PreviewFrameClient from "./PreviewFrameClient";

export const metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

export default async function ThemePreviewRoute({ params, searchParams }) {
  const resolvedParams = await params;
  const resolvedSearch = await searchParams;
  const themeId = Number(resolvedParams?.themeId) || 2;
  const lang =
    typeof resolvedSearch?.lang === "string" && resolvedSearch.lang
      ? resolvedSearch.lang
      : "en";

  const dict = await getTranslation(lang);

  return <PreviewFrameClient themeId={themeId} lang={lang} dict={dict} />;
}
