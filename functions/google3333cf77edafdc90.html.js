export async function onRequest() {
  return new Response("google-site-verification: google3333cf77edafdc90.html", {
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}
