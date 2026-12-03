# ADD-REQ-005 · 问题点赞后，投票人的 Votes 缺少这次记录

## 测试方法与设计依据

黑盒测试。

在搭建的网站上发现新建用户并给已有的帖子或回复点赞后，个人页面中的 `Votes` 仍然为空，没有记录下点赞的数据。

## 需求依据

`REQ-3.6` 规定问题点赞增加 1 分，选中状态在刷新后保留。`REQ-7.4` 规定本人可在 **Activity → Votes** 查看投票动作及对应帖子。 [REQ-3.6](../../requirements/requirements.yaml#L689) · [REQ-7.4](../../requirements/requirements.yaml#L1989)

## 与已有测试的区别

`REQ-3.6` 基线检查分数、点赞状态和作者声望。`REQ-7.4` 基线使用 `activity_user` 的预置投票记录。本用例检查新投出的赞是否进入投票人自己的 **Votes**，并用本次新建的问题标题识别这条记录。 [问题点赞基线](../baseline/REQ-3.6.spec.ts) · [活动基线](../baseline/REQ-7.4.spec.ts)

## 前置条件与复现步骤

需要课程预置的 `question_creator` 和 `question_upvoter` 两个账号。 [课程测试数据](../baseline/fixtures/data.ts)

1. 用 `question_creator` 发布问题 `SO Question Upvote History`，标题附唯一后缀，正文和标签可使用 fixture 中的标准问题数据。
2. 用 `question_upvoter` 在独立会话中打开刚发布的问题，确认分数为 **0**，点击 **Up vote**。确认分数变为 **1**，刷新后分数仍为 **1**，点赞按钮仍处于选中状态。
3. 用同一账号打开自己的个人页，进入 **Activity → Votes**，查找指向该问题的 `upvote` 记录。

## 预期行为与实际行为

- **预期行为**。**Votes** 显示这次 `upvote`，并提供指向本次测试问题的链接。
- **实际行为**。详情页刷新后仍显示分数 **1** 及选中状态，**Votes** 仍显示 `You have not cast any votes`。

## 证据

在白盒测试工作台网站上运行后得到如下的运行结果，证明找到了一个bug。

![ADD-REQ-005 运行结果](ADD-REQ-005.png)

补充本地复现截图：`question_upvoter` 点赞后刷新，问题分数仍为 **1**，点赞按钮仍选中。

![ADD-REQ-005 刷新后保留的问题点赞](ADD-REQ-005-upvoted.png)

同一会话进入本人 **Activity → Votes**，仍显示 `You have not cast any votes`。[本次记录](ADD-REQ-005-evidence.log)包含对应问题的完整标题、投票账号及页面检查结果。

![ADD-REQ-005 投票人本人的 Votes 仍为空](ADD-REQ-005-history.png)
