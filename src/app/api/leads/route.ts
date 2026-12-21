export function POST() {
  return Response.json(
    {
      error: "Email delivery is disabled. Download your PDF report instead."
    },
    { status: 410 }
  );
}