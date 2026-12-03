# ADD-REQ-002 · 选择标签建议后前缀被发布成独立标签

## 测试方法与设计依据

发现在添加tag的时候，需要首先键入字母才能跳出下面的推荐tag。如果我还没有输入完毕，但是看到了心仪的tag想要选择，那么前面输入的“半成品”就会被用作一个独立的tag，但是在一般现实生活中使用类似功能，更多是一个“自动补全”的功能。

具体的测试实现中，采用白盒分支测试。提问页建议按钮的点击处理器在 `current.trim()` 为真时，先移除末尾的逗号及空白，再追加所选标签。选用 `http,nod` 走这一分支，保留第一项 `http` 作为对照，并用 `nod` 检查末尾片段是否被替换。随后提交表单，覆盖后端 `cleanTags` 对字符串按逗号拆分并保留非空片段的路径。 [建议点击分支](../../frontend/src/App.tsx#L1044) · [标签清理分支](../../backend/src/api/register.ts#L36) · [问题发布路径](../../backend/src/api/register.ts#L131)

## 需求依据

`REQ-3.3` 要求提问页提供标签建议，接受以逗号分隔的所选标签，并在发布后展示所选标签。 [REQ-3.3](../../requirements/requirements.yaml#L526)

## 与已有测试的区别

基线检查建议列表是否显示，然后直接填写完整的 `node.js,http,retry` 提交。本用例输入已有标签和待补全的前缀，点击建议后提交，并刷新详情页检查前缀是否被当作第三个标签保存。 [发布问题基线](../baseline/REQ-3.3.spec.ts)

## 前置条件与复现步骤

用课程提供的 `question_creator` 账号登录，或使用云端分配且可发布问题的账号。测试实例应提供 `http` 和 `node.js` 标签。 [课程账号 fixture](../baseline/fixtures/data.ts)

1. 点击 **Ask Question**，标题填 `SO Tag Suggestion Prefix` 并附上本次运行的唯一后缀，正文使用下方内容。
2. 在 **Tags** 中输入 `http,nod`，再点击 **Suggestions** 中的 `node.js`。
3. 点击 **Post Your Question**，刷新问题详情并检查正文下方的标签。

```text
I am building a Node.js client that retries idempotent HTTP requests when a connection times out. The service can receive the same operation twice, because a response can be lost after the server has already processed it. How should I use an idempotency key to keep repeated requests safe?
```

## 预期行为与实际行为

- **预期行为**。按课程参考需求，发布结果应对应用户选定的标签。输入 `http,nod` 后点击 `node.js`，应保留 `http`，以 `node.js` 补全当前片段。详情页只应显示 `http` 和 `node.js`。 [标签选择与发布场景](../../requirements/requirements.yaml#L547)
- **实际行为**。点击建议后输入框变为 `http,nod,node.js`。提交并刷新后，详情页仍显示 `http`、`nod`、`node.js` 三个独立标签。

## 证据

在白盒测试工作台网站上运行后得到如下的运行结果，证明找到了一个bug。

![ADD-REQ-002 运行结果](ADD-REQ-002.png)

补充本地复现截图：输入 `http,nod` 并点击 `node.js` 后，Tags 变为 `http,nod,node.js`。

![ADD-REQ-002 点击建议后保留了输入前缀](ADD-REQ-002-selected.png)

发布并刷新后，同一问题仍显示 `http`、`nod`、`node.js` 三个标签。

![ADD-REQ-002 发布并刷新后的三个标签](ADD-REQ-002-published.png)
