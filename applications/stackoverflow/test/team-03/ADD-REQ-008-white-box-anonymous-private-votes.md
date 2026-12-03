# ADD-REQ-008 · 未登录也能读取用户的私人投票记录

## 测试方法与设计依据

白盒测试。

从未登录状态打开其他用户的个人页，页面里确实看不到可用的 **Votes**。但是继续检查首页请求的数据，会发现投票记录已经被返回到浏览器，里面有投票类型、对应问题和时间。

具体的测试实现中，沿着 `GET /api/state → sendState → publicState → safeUser` 检查匿名请求的返回路径。`safeUser` 只移除了 `passwordHash`，其余字段直接返回；`publicState` 又通过 `users: state.users.map(safeUser)` 返回所有用户，所以 `privateVotes` 也包含在内。选用课程预置的 `activity_user`，它有一条已知投票记录，能够直接判断匿名响应是否泄露了私人数据。 [状态接口](../../backend/src/api/register.ts#L47) · [用户字段处理](../../backend/src/api/state.ts#L260) · [公共状态返回](../../backend/src/api/state.ts#L278)

## 需求依据

`REQ-7.4` 规定私人 **Votes** 仅对本人可见，匿名访问其他用户时不得披露私人投票记录。 [私人投票记录要求](../../requirements/requirements.yaml#L1997) · [匿名访问场景](../../requirements/requirements.yaml#L2042)

## 与已有测试的区别

`REQ-7.4` 基线检查匿名访问时页面上的 **Votes** 不可用，活动区域没有显示预置投票。本用例检查匿名浏览器实际收到的接口数据，覆盖页面隐藏入口之后仍返回私人记录的路径。已有 005 检查新投票是否写入本人历史，本用例检查其他人能否读取私人历史。 [隐私基线](../baseline/REQ-7.4.spec.ts#L33)

## 前置条件与复现步骤

使用带课程初始数据的测试实例。`activity_user@example.com` 的私人记录包含一次对 `How can I safely retry an idempotent HTTP request in Node.js?` 的 `upvote`，时间为 `2026-07-18T12:00:00Z`。

1. 打开新的无痕窗口，不登录账号。
2. 进入网站首页，打开开发者工具的 **Network** 面板，刷新页面，选择 `GET /api/state` 请求。
3. 在响应中确认 `currentUser` 为 `null`。
4. 在 `users` 数组中找到邮箱为 `activity_user@example.com` 的用户，查看它的 `privateVotes`。

## 预期行为与实际行为

- **预期行为**。匿名响应不包含该用户的私人投票明细；`privateVotes` 可以省略或为空，但不能提供投票对象和时间。
- **实际行为**。响应状态为 **200**，`currentUser` 为 `null`，该用户的 `privateVotes` 仍包含下面这条记录：

```json
{
  "action": "upvote",
  "post": "How can I safely retry an idempotent HTTP request in Node.js?",
  "time": "2026-07-18T12:00:00Z"
}
```

## 证据与运行命令

本地运行后，匿名请求两次都返回了这条记录，私人记录应为空的断言两次失败；页面隐私基线两次均通过。

[运行日志](ADD-REQ-008-run.log) · [自动化脚本](ADD-REQ-008-anonymous-private-votes.spec.ts)

补充本地匿名响应截图：在未登录的新浏览器会话中直接打开 `/api/state`，使用浏览器的 **Pretty-print** 格式化显示原始 JSON。响应顶部为 `currentUser: null`，下方 `activity_user@example.com` 的 `privateVotes` 仍包含投票类型、问题标题和时间。截图中的数据来自实际接口响应。

![ADD-REQ-008 匿名响应仍包含其他用户的私人投票记录](ADD-REQ-008-response.png)

按照 [README 的运行方法](README.md#脚本运行方法) 安装依赖、设置目标网站地址并生成配置后，在 `applications/stackoverflow/` 执行：

```powershell
npx playwright test ADD-REQ-008-anonymous-private-votes.spec.ts --config=team-03.playwright.config.ts
```
