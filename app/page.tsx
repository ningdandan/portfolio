import { getNotionPage } from "./lib/notion";
import { HomeView } from "./HomeView";

export default async function Home() {
  const recordMap = await getNotionPage();

  return <HomeView recordMap={recordMap} />;
}
