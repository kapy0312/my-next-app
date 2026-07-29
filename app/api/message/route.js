export async function POST(request) {
    const body = await request.json();
    console.log("收到留言:", body.message);
    return Response.json({ success: true });
}