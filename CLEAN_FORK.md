# 去广告版 Fork 说明（clean 分支）

本仓库是 [HBAI-Ltd/Toonflow-app](https://github.com/HBAI-Ltd/Toonflow-app) 的 fork，仅做「去掉首页横幅与广告促销」的最小改动，其余功能与官方保持一致。

## 分支约定

| 分支 | 用途 |
| --- | --- |
| `clean`（默认分支） | 去广告版；内容 = 上游 `master` + 一个独立的清理提交（`clean fork`） |
| `master` | 上游 `master` 的只读镜像，不做任何自定义提交，自动快进同步 |

## 改了什么

所有改动都在一个提交里，只涉及 6 个文件：

1. `apps/server/src/routes/channel/community/getAdvertisements.ts`
   首页横幅 / 侧栏轮播推广接口直接返回空数据，不再请求 Toonflow 云端的活动广告。
2. `apps/server/src/routes/channel/community/getSponsorList.ts`
   赞助商列表接口直接返回空数组。
3. `apps/web/src/pages/home/index.vue`
   `loadAdvertisements()` 入口直接返回空数据，不加载、不展示任何首页横幅与侧栏推广。
4. `apps/web/src/components/settings/panels/about/index.vue`
   隐藏「赞助商」展位、「成为赞助商」入口和「微信交流群」卡片。
5. `apps/web/src/components/appTitleBar.vue`
   隐藏标题栏的「加入交流群 / 商务合作」入口。
6. `apps/web/src/pages/workspace/components/canvasToolButtons.vue`
   隐藏画布帮助菜单里的「加入交流群」「商务合作」入口。

> 账号、充值、模型供应商、插件市场、探索社区等属于功能本身，未做改动。

## 跟随上游更新（代码层）

自动：`.github/workflows/fork-sync.yml` 每天北京时间约 03:23 运行一次，也可以到 Actions 页手动点击「Run workflow」。它会：

1. 把 `master` 快进到上游最新提交；
2. 把 `clean` 变基到上游最新提交并推送（`--force-with-lease`）；
3. 如果上游改动与清理提交冲突，会停止并开一个 Issue 提醒手动处理。

手动在本机同步：

```bash
git fetch upstream master
git checkout clean
git rebase upstream/master      # 如冲突：改完后 git add . && git rebase --continue
git push --force-with-lease origin clean
```

由于清理改动只集中在一个提交、且大多在独立的小文件/独立分支处，正常情况可以直接无冲突变基；冲突时保留 `clean fork` 的行为即可（接口返回空、入口隐藏）。

## 跟随上游更新（软件版本层）

应用自带的更新源选项里，「官方源」「GitHub」都指向 HBAI-Ltd 官方，更新后会装回**带广告的官方版**，不要选。要把本 fork 的构建作为更新源：

1. 设置 → 开发者 → **自定义更新源**，填入：

   ```text
   https://github.com/zhileforzhizhe/Toonflow-app/releases/latest/download
   ```

   点「保存」。
2. 设置 → 关于 → **更新源**，选择「自定义源」。

这样客户端会从本 fork 的 GitHub Release 拉取与官方同版本号（如 `v2.0.15`）的安装包与增量更新，`latest/download` 永远指向最新发布。

发布本 fork 的版本：上游发布新 tag（`vX.Y.Z`）后，`clean` 同步完成，在本仓库 Actions 运行「Release Toonflow」（或手动推送同名 tag `vX.Y.Z` 到 `clean`），等待构建出 Release 即可。注意上游发布工作流末尾有一步上传到官方更新托管站点，fork 没有对应 Secrets 会报错，但 GitHub Release 已在此之前生成，自定义源不受影响。只在自己电脑上用时，也可以在本仓库 Actions 运行「Debug build」，选择对应平台（如 `windowsX64`）单独构建安装包。

## 本地构建

```bash
bun install --frozen-lockfile
bun run dev              # 开发
bun run build            # 构建服务端（见 package.json 其它构建脚本）
```