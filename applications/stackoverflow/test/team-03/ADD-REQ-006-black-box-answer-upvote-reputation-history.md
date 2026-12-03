# ADD-REQ-006 · 回答获赞后，作者的声望明细缺少本次加分

## 测试方法与设计依据

黑盒测试。

同样是给帖子或回复点赞的情况，会发现虽然作者的声望数值发生了变化，但是这个变化并没有体现在对应用户主页的 `Reputation history`栏目中，没有新增本次获赞记录。

## 需求依据

`REQ-4.2` 规定回答获赞后，回答得分增加 1、作者声望增加 10。`REQ-7.1` 规定 **Reputation history** 展示 `answer upvoted` 等贡献原因、带正负号的变动值和对应帖子的链接。 [REQ-4.2](../../requirements/requirements.yaml#L929) · [REQ-7.1](../../requirements/requirements.yaml#L1896)

## 与已有测试的区别

`REQ-4.2` 基线在回答详情验证分数与作者声望总分。`REQ-7.1` 基线检查课程预置声望明细。本用例把两个流程串起来，确认一次新的回答点赞在产生 `+10` 总分变动后，也生成与该回答所属问题对应的明细。 [回答点赞基线](../baseline/REQ-4.2.spec.ts) · [声望明细基线](../baseline/REQ-7.1.spec.ts)

## 前置条件与复现步骤

需要课程预置的 `question_creator`、`activity_user` 和 `answer_voter` 三个账号。 [课程测试数据](../baseline/fixtures/data.ts)

1. 用 `question_creator` 发布问题 `SO Answer Upvote Reputation History`，标题附唯一后缀，使用 fixture 中的标准问题正文和标签。
2. 用 `activity_user` 打开该问题，发表 fixture 中的标准回答。
3. 用 `answer_voter` 打开问题，记录回答作者当前的 **Reputation**，再点击回答内的 **Up vote**。确认回答得分从 **0** 变为 **1**，作者声望增加 **10**。
4. 在独立会话中用 `activity_user` 登录，打开本人个人页，从 **Profile navigation** 选择 **Reputation**。检查 **Reputation history** 中是否出现指向本次问题的 `answer upvoted`、`+10` 记录。

## 预期行为与实际行为

- **预期行为**。作者历史明细新增一条 `answer upvoted`、`+10` 记录，链接指向本次获赞回答所属的问题。
- **实际行为**。在初始世界中，作者声望从 **100** 增至 **110**。历史明细没有新增本次获赞记录，找不到指向本次测试问题的条目。

## 证据

在白盒测试工作台网站上运行后得到如下的运行结果，证明找到了一个bug。

![ADD-REQ-006 运行结果](ADD-REQ-006.png)

补充本地复现截图：以下比较的是页面下方回答作者 `activity_user` 的声望。点赞前，回答分数为 **0**，回答作者声望为 **100**。

![ADD-REQ-006 回答获赞前的分数与作者声望](ADD-REQ-006-before.png)

点赞后，回答分数变为 **1**，回答作者声望变为 **110**。

![ADD-REQ-006 回答获赞后的分数与作者声望](ADD-REQ-006-after.png)

随后由 `activity_user` 在独立会话中打开本人 **Reputation**，历史仍只有两条预置记录，没有本次问题对应的新记录。[本次记录](ADD-REQ-006-evidence.log)包含完整问题标题、声望前后值和历史页面文本。

![ADD-REQ-006 声望历史缺少本次获赞记录](ADD-REQ-006-history.png)
