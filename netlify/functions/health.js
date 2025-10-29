export async function handler(event, context) {
  return {
    statusCode: 200,
    body: JSON.stringify({
      message: "Health check successful!",
      timestamp: new Date().toISOString(),
    }),
  };
}