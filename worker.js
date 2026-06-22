export default {
  async fetch(request) {

    const prompt =
      new URL(request.url).searchParams.get("prompt");

    const response = await env.AI.run(
      "@cf/meta/llama-3.1-8b-instruct",
      {
        messages: [
          {
            role: "user",
            content: prompt
          }
        ]
      }
    );

    return new Response(
      response.response,
      {
        headers: {
          "Content-Type": "text/plain; charset=utf-8"
        }
      }
    );
  }
}
