import { Router } from "express";
import { success } from "@/lib/responseFormat";

// clean fork：不再拉取赞助商列表，关于页的赞助商展位同步隐藏。
export default Router().get("/", (_req, res) => {
  res.set("Cache-Control", "no-store");
  res.json(success([]));
});