# ADD-REQ-004 · 删除回答时确认按钮的文字不可见

## 测试方法与设计依据

黑盒测试，这里成功实现了delete功能，但是此功能在日常生活中仍然不完善。

让回答作者对自己刚发布、尚未被采纳的回答发起删除，进入确认对话框。通过按钮的实际渲染检查用户能否读到确认文字。

测试时发现的 找不到delete按钮的案例如下：
![ADD-REQ-004 说明](ADD-REQ-004-explanation.png)
实际测试发现空白按钮按下后仍然可以实现删除功能，只是看不到 “delete” 的按钮。

## 需求依据

`REQ-4.6` 规定作者删除自己的未采纳回答时，确认对话框应提供 **Confirm deletion** 按钮。 [REQ-4.6](../../requirements/requirements.yaml#L1100)

## 与已有测试的区别

基线按可访问名称定位并点击 **Confirm deletion**，随后检查回答消失、回答数更新和声望撤回。本用例检查确认前的实际显示，验证按钮文字与背景是否可区分。 [删除回答基线](../baseline/REQ-4.6.spec.ts) · [基线确认操作](../baseline/helpers.ts#L134)

## 前置条件与复现步骤

需要课程预置的 `question_creator` 和 `answer_delete_user` 两个账号。先用 `question_creator` 创建独立测试问题 `SO Answer Delete Confirmation Label`，标题附本次运行的唯一后缀，正文和标签使用 fixture 中的标准问题数据；再用 `answer_delete_user` 登录。 [课程测试数据](../baseline/fixtures/data.ts)

1. 打开本次新建的独立测试问题，把测试数据中的 `answerBody` 填入 **Your Answer**，并在末尾加上本次运行的唯一标记。点击 **Post Your Answer**，保持回答未采纳。 [回答测试数据](../baseline/fixtures/data.ts#L3)
2. 在刚发布的回答下点击 **Delete**，观察对话框底部的确认按钮文字是否可见。
3. 点击 **Cancel** 左侧的确认按钮，检查刚发布的回答是否消失。

## 预期行为与实际行为

- **预期行为**。按课程参考需求，用户应能在对话框中识别 **Confirm deletion** 按钮，并通过它确认删除。确认按钮上的文字应可读。 [确认删除需求](../../requirements/requirements.yaml#L1104)
- **实际行为**。**Cancel** 的文字清楚可见，确认按钮看起来是空白的。确认按钮的文字和背景都是白色（`rgb(255, 255, 255)`）。

## 证据

在白盒测试工作台网站上运行后得到如下的运行结果，证明找到了一个bug。

![ADD-REQ-004 运行结果](ADD-REQ-004.png)
