import DraftEditorClient from "./DraftEditorClient";

export default async function DraftEditPage({ searchParams }) {
  const sp = await searchParams;
  const urlPath = sp?.url || "";
  return <DraftEditorClient urlPath={urlPath} />;
}
