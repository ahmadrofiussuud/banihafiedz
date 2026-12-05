import { NextRequest, NextResponse } from "next/server";
import { ACCESS_COOKIE } from "@/lib/auth/core";
import { reportData, validPeriod } from "@/lib/reports/data";
import { pdf, xlsx } from "@/lib/reports/export";

export async function GET(request: NextRequest) {
  const token = request.cookies.get(ACCESS_COOKIE)?.value;
  const start = request.nextUrl.searchParams.get("start") ?? "";
  const end = request.nextUrl.searchParams.get("end") ?? "";
  const format = request.nextUrl.searchParams.get("format");

  if (!token) return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });
  if (!validPeriod(start, end) || !["xlsx", "pdf"].includes(format ?? "")) {
    return NextResponse.json({ error: "INVALID_REQUEST" }, { status: 400 });
  }

  try {
    const data = await reportData(token, start, end);
    const bytes = format === "xlsx" ? xlsx(data.rows) : pdf(data.rows, start, end);
    const type = format === "xlsx"
      ? "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      : "application/pdf";

    return new NextResponse(bytes, {
      headers: {
        "Content-Type": type,
        "Content-Disposition": `attachment; filename="laporan-${start}-${end}.${format}"`,
        "Cache-Control": "private, no-store",
      },
    });
  } catch {
    return NextResponse.json({ error: "EXPORT_FAILED" }, { status: 502 });
  }
}

