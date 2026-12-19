export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    const headers = {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*"
    };

    if (url.pathname === "/api/products") {
      try {
        const result = await env.DB.prepare(
          "SELECT id, name_ar, name_en, part_number, price, stock, image_url FROM products ORDER BY id DESC"
        ).all();

        return Response.json({
          success: true,
          products: result.results
        }, { headers });
      } catch (error) {
        return Response.json({
          success: false,
          error: "Database error"
        }, { status: 500, headers });
      }
    }

    return Response.json({
      success: true,
      message: "K AUTO SHOP API is running"
    }, { headers });
  }
};
