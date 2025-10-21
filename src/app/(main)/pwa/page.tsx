"use client";
import PushNotificationManager from "@/app/pushNotificationManager";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";

// export const metadata: Metadata = {
//   title: "PWA",
//   description: "test pwa features.",
// };

export default  function pwaPage() {
//   const t = await getTranslations(); // because server component
  // const t = await useTranslation(); // incase of client component

//   await new Promise((resolve) => setTimeout(resolve, 1000));

  return (
    <div>
      <h1 className="text-2xl font-bold">PWA</h1>
      <p className="mt-2 text-gray-600 dark:text-gray-300">
        Test pwa features and notifications. changed
      </p>
        {/* image already changed */}
      <img src="test.png" alt="" style={{ width: '50px' }} />
      <PushNotificationManager />
    </div>
  );
}

