import { NotionAPI } from "notion-client";

const pageId = process.env.NEXT_PUBLIC_NOTION_TEST_PAGE_ID;
const authToken = process.env.NOTION_TOKEN;

export async function getNotionPage() {
  if (!pageId) return null;
  const notion = new NotionAPI({
    authToken: authToken ?? undefined,
  });
  try {
    const recordMap = await notion.getPage(pageId, { signFileUrls: true });
    return recordMap;
  } catch {
    return null;
  }
}
