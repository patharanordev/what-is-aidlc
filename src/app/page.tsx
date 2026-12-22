import { ExplorerPage } from "@/features/explorer";
import { I18nProvider } from "@/shared/i18n";

/** Home route: the whole app is the explorer, wrapped in the locale provider. */
export default function Home() {
  return (
    <I18nProvider>
      <ExplorerPage />
    </I18nProvider>
  );
}
