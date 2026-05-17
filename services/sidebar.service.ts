export async function getSidebar() {
  const res = await fetch(
    "/api/sidebar"
  );

  return res.json();
}