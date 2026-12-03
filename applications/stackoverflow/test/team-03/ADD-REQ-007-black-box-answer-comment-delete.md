# ADD-REQ-007 · 回答下的评论删除后仍然显示

## 测试方法与设计依据

黑盒测试。

在回答下面添加自己的评论，再点击这条评论的 **Delete**，会发现评论还留在原来的位置。刷新页面后也没有消失。同样的操作放在问题下面，评论可以正常删除，因此这次把评论放到回答下面，检查两个位置的删除结果是否一致。

## 需求依据

`REQ-5.5` 要求作者删除自己的评论后，评论立即消失，不需要确认，同时保留帖子其他内容。`REQ-5.7` 规定回答评论属于对应回答的 **Comments** 区域。 [删除评论](../../requirements/requirements.yaml#L1399) · [回答评论](../../requirements/requirements.yaml#L1464)

## 与已有测试的区别

`REQ-5.5` 基线只删除问题下面的评论，`REQ-5.7` 基线只检查回答评论的发布和归属。本用例在独立问题的回答下发布评论，再删除并刷新，补上回答评论的删除流程。 [删除评论基线](../baseline/REQ-5.5.spec.ts) · [回答评论基线](../baseline/REQ-5.7.spec.ts)

## 前置条件与复现步骤

使用课程预置的 `question_creator`、`helpful_user` 和 `comment_delete_user` 三个账号，密码均为 `Password123!`。 [课程测试数据](../baseline/fixtures/data.ts)

1. 用 `question_creator` 发布独立问题 `SO Answer Comment Delete`，标题附本次运行的唯一后缀。正文使用 fixture 中的 `body`，标签填写 `node.js,http,retry`。
2. 用 `helpful_user` 打开该问题，在 **Your Answer** 填入 fixture 中的 `answerBody`，点击 **Post Your Answer**。
3. 用 `comment_delete_user` 登录，在 **Answer by Helpful User → Comments** 中点击 **Add a comment**，输入 `Please clarify this retry condition.` 并附唯一后缀，按 Enter 发布。
4. 点击这条评论自己的 **Delete**，观察评论是否消失，再刷新问题详情页检查。

## 预期行为与实际行为

- **预期行为**。这条评论立即从回答的 **Comments** 区域消失，刷新后仍不显示，问题和回答保留。
- **实际行为**。删除请求返回 **200**，评论仍显示在回答下面。刷新后仍能看到相同内容。自动化检查中，删除后和刷新后的评论数量都是 **1**，预期都是 **0**。

## 证据与运行命令

本地运行后得到下面的结果。重复检查两次，均停在评论数量应为 **0** 的断言；作为对照，问题评论删除基线两次均通过。

![ADD-REQ-007 删除并刷新后的页面](ADD-REQ-007.png)

[运行日志](ADD-REQ-007-run.log) · [自动化脚本](ADD-REQ-007-answer-comment-delete.spec.ts)

按照 [README 的运行方法](README.md#脚本运行方法) 安装依赖、设置目标网站地址并生成配置后，在 `applications/stackoverflow/` 执行：

```powershell
npx playwright test ADD-REQ-007-answer-comment-delete.spec.ts --config=team-03.playwright.config.ts
```
