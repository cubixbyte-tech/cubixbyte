import { notFound } from "next/navigation";
import { ShellPreview } from "@/features/shell-preview/ShellPreview";
import { isRouteId } from "@/config/routes";
import { serviceCategories } from "@/content/services";
export default async function ShellPage({
  searchParams,
}: {
  searchParams: Promise<{ route?: string; category?: string; theme?: string }>;
}) {
  if (process.env.NODE_ENV !== "development") notFound();
  const { route = "home", category, theme } = await searchParams;
  if (
    !isRouteId(route) ||
    (category &&
      (route !== "services" ||
        !serviceCategories.some((item) => item.id === category)))
  )
    notFound();
  return (
    <ShellPreview
      routeId={route}
      category={category}
      theme={theme === "dark" ? "dark" : "light"}
    />
  );
}
