// app/guestbook/page.jsx

async function addMessage(formData) {
  "use server";

  const message = formData.get("message");
  console.log("收到留言:", message);
  // 這裡之後可以接資料庫,例如 await db.insert(...)
}

export default function GuestbookPage() {
  return (
    <form action={addMessage}>
      <input name="message" placeholder="留言內容" />
      <button type="submit">送出</button>
    </form>
  );
}
