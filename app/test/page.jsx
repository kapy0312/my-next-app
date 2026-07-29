"use client";

export default function TestPage() {
  const handleClick = async () => {
    const res = await fetch("/api/message", {
      method: "POST",
      body: JSON.stringify({ message: "測試留言" }),
    });
    const data = await res.json();
    console.log(data);
  };

  return <button onClick={handleClick}>送出</button>;
}