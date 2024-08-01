import { NextResponse } from "next/server";
import DBconnect from "../../libs/mongodb";
import Article from "../../models/article";
export async function GET(req) {
  await DBconnect();
  const reqstats = req.nextUrl.searchParams.get("reqstats");
  if (reqstats == "all") {
    return NextResponse.json({ results: Article.find() }, { status: "200" });
  } else if (reqstats == "pending") {
    return NextResponse.json(
      { results: Article.find({ stat: "pending" }) },
      { status: "200" },
    );
  } else if (reqstats == "accepted") {
    return NextResponse.json(
      { results: Article.find({ stat: "accepted" }) },
      { status: "200" },
    );
  } else if (reqstats == "rejected") {
    return NextResponse.json(
      { results: Article.find({ stat: "rejected" }) },
      { status: "200" },
    );
  }
}
