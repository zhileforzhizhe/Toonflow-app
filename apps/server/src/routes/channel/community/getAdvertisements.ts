import { Router } from "express";
import { success } from "@/lib/responseFormat";

// clean fork：首页横幅与侧栏推广位一律返回空，不再向 Toonflow 云端拉取活动/广告内容。
export default Router().get("/", (_req, res) => {
  res.set("Cache-Control", "no-store");
  res.json(success({ banner: null, banners: [], bannerMode: "carousel", bannerInterval: 5, sidebar: [] }));
});