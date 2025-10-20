import { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export const metadata: Metadata = {
  title: "Home page",
  description: "Quick access to Fleet, Accounting, and HR modules will be here.",
};

export default async function HomePage() {
  const t = await getTranslations(); // because server component
  // const t = await useTranslation(); // incase of client component

  await new Promise((resolve) => setTimeout(resolve, 1000));

  return (
    <div>
      <h1 className="text-2xl font-bold">{t('Home')}</h1>
      <p className="mt-2 text-gray-600 dark:text-gray-300">
        Quick access to Fleet, Accounting, and HR modules will be here.
      </p>
    </div>
  );
}

