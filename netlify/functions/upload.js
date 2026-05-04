export async function handler(event) {
  return {
    statusCode: 200,
    body: JSON.stringify({
      message: "Netlify không lưu file trực tiếp 😅"
    })
  };
}
