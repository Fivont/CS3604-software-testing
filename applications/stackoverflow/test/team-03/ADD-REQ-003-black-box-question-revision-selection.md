# ADD-REQ-003 · 选择旧问题修订后，编辑器仍显示最新正文

## 测试方法与设计依据

黑盒测试。

发现在发布帖子并修改后，作者可以在 **Rev** 下拉框中选择历史修订版本，但是选中之前的 **Revision** 版本后，编辑器仍显示最新正文。

![ADD-REQ-003 说明](ADD-REQ-003-explanation.png)


## 需求依据

`REQ-3.4` 规定问题作者可在编辑器中通过 **Rev** 选择先前修订。 [REQ-3.4](../../requirements/requirements.yaml#L609)

## 与已有测试的区别

`REQ-3.4` 基线覆盖保存修订和在 **Timeline** 中查看历史，`REQ-3.9` 基线覆盖另一账号读取已保存的新版本。本用例补充在编辑器内通过 **Rev** 切换到较早版本并读取 **Body** 的流程。 [保存修订基线](../baseline/REQ-3.4.spec.ts) · [读取修订基线](../baseline/REQ-3.9.spec.ts)

## 前置条件与复现步骤

用课程提供的 `question_editor` 账号登录，或使用云端为本组分配且可创建并编辑自己问题的测试账号。 [课程账号 fixture](../baseline/fixtures/data.ts)

1. 点击 **Ask Question**，标题填 `SO Question Revision Selection` 并附上本次运行的唯一后缀，使用 `http` 标签并输入下方的初始正文。点击 **Post Your Question**。
2. 在自己发布的问题下点击 **Edit**，在初始正文末尾追加 `Set a maximum of three retry attempts.`，填写编辑摘要 `Document the retry attempt limit.`，点击 **Save edits**。确认详情显示“三次重试”的句子。
3. 再次点击 **Edit**，把刚追加的句子替换为 `Use a ten-second deadline for all retry attempts.`，填写编辑摘要 `Document the overall deadline.`，点击 **Save edits**。确认详情显示“十秒截止时间”的句子。
4. 第三次点击 **Edit**，确认 **Body** 起初显示“十秒截止时间”的版本。在 **Rev** 下拉框中选择 **Revision 1**，检查 **Body**。

```text
I am building a Node.js client that retries idempotent HTTP requests when a connection times out. The service can receive the same operation twice, because a response can be lost after the server has already processed it. How should I use an idempotency key to keep repeated requests safe?
```

## 预期行为与实际行为

- **预期行为**。按课程参考需求，**Rev** 用于选择先前修订。选中 **Revision 1** 后，**Body** 应载入第一次保存的正文，末尾是 `Set a maximum of three retry attempts.`。 [修订选择需求](../../requirements/requirements.yaml#L613)
- **实际行为**。下拉框成功选中 **Revision 1**，**Body** 依然显示第二次保存的正文，末尾是 `Use a ten-second deadline for all retry attempts.`。

## 证据

在白盒测试工作台网站上运行后得到如下的运行结果，证明找到了一个bug。

![ADD-REQ-003 运行结果](ADD-REQ-003.png)

补充本地复现截图：Timeline 显示第一次修订保存了“三次重试”，第二次修订将其替换为“十秒截止时间”。

![ADD-REQ-003 两次保存的修订正文](ADD-REQ-003-history.png)

在同一问题的编辑器中选中 **Revision 1** 后，**Body** 和 **Preview** 仍显示 `Use a ten-second deadline for all retry attempts.`。

![ADD-REQ-003 选中旧修订但正文仍为最新版本](ADD-REQ-003-selected.png)
