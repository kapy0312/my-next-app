"use client";

export default function Error({ error, reset }) {
  return (
    <div>
      <p>發生錯誤了</p>
      <button onClick={() => reset()}>重試</button>
    </div>
  );
}