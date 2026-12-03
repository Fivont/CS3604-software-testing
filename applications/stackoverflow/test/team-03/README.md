# Stack Overflow · 第 03 组

## 组员

- 51T/吴怡廷 （组长）
- Lyrics/李偌萱

## 提交用例

| 编号 | 原需求 | 测试方法 | 说明 |
| --- | --- | --- | --- |
| ADD-REQ-001 | REQ-3.3 | 黑盒 | [纯空格正文可以发布](ADD-REQ-001-black-box-whitespace-question-body.md) |
| ADD-REQ-002 | REQ-3.3 | 白盒 | [选择标签建议后前缀被发布成独立标签](ADD-REQ-002-white-box-tag-suggestion-prefix.md) |
| ADD-REQ-003 | REQ-3.4 | 黑盒 | [选择旧问题修订后，编辑器仍显示最新正文](ADD-REQ-003-black-box-question-revision-selection.md) |
| ADD-REQ-004 | REQ-4.6 | 黑盒 | [删除回答时确认按钮的文字不可见](ADD-REQ-004-black-box-answer-delete-confirmation-label.md) |
| ADD-REQ-005 | REQ-3.6、REQ-7.4 | 黑盒 | [问题点赞后，投票人的 Votes 缺少这次记录](ADD-REQ-005-black-box-question-upvote-history.md) |
| ADD-REQ-006 | REQ-4.2、REQ-7.1 | 黑盒 | [回答获赞后，作者的声望明细缺少本次加分](ADD-REQ-006-black-box-answer-upvote-reputation-history.md) |
| ADD-REQ-007 | REQ-5.5、REQ-5.7 | 黑盒 | [回答下的评论删除后仍然显示](ADD-REQ-007-black-box-answer-comment-delete.md) |
| ADD-REQ-008 | REQ-7.4 | 白盒 | [未登录也能读取用户的私人投票记录](ADD-REQ-008-white-box-anonymous-private-votes.md) |

## 脚本运行方法

### 依赖与目录

需要 Node.js、npm、`@playwright/test` 和 Playwright Chromium 浏览器，以及已启动、包含课程预置账号与数据的 Stack Overflow 测试网站。

将本文件夹完整放入课程仓库的 `applications/stackoverflow/test/team-03/`，保留相邻的 `test/baseline/helpers.ts` 和 `test/baseline/fixtures/data.ts`。004～007 通过 `../baseline/helpers` 导入公共方法，不能脱离课程仓库作为独立脚本直接执行，也不能用 `node xxx.spec.ts` 运行。

以下命令使用 PowerShell。从课程仓库根目录开始，先进入 Stack Overflow 应用目录并安装测试依赖：

```powershell
cd applications/stackoverflow
npm install --no-save --package-lock=false @playwright/test
npx playwright install chromium
```

若仓库已经安装了 `@playwright/test`，可跳过安装该包的命令；优先使用仓库已有版本。

### 配置目标地址

仍在 `applications/stackoverflow/` 目录执行。将示例地址替换为本次测试网站的实际地址，并确保该地址可访问：

```powershell
$env:STACKOVERFLOW_BASE_URL = 'http://localhost:3000'
@'
import { defineConfig } from '@playwright/test';

if (!process.env.STACKOVERFLOW_BASE_URL) {
  throw new Error('Set STACKOVERFLOW_BASE_URL to the target website URL');
}

export default defineConfig({
  testDir: './test/team-03',
  testMatch: '**/*.spec.ts',
  workers: 1,
  use: {
    baseURL: process.env.STACKOVERFLOW_BASE_URL,
    browserName: 'chromium',
  },
});
'@ | Set-Content -Encoding utf8 team-03.playwright.config.ts
```

001～003 可通过以下环境变量覆盖登录账号；不设置时，001、002 使用 `question_creator@example.com`，003 使用 `question_editor@example.com`，默认密码均为 `Password123!`：

```powershell
$env:STACKOVERFLOW_TEST_EMAIL = '你的测试账号邮箱'
$env:STACKOVERFLOW_TEST_PASSWORD = '你的测试账号密码'
```

004～007 使用 baseline helpers 与 fixtures 中的课程账号，不读取上述两个账号覆盖变量。004 使用 `question_creator`、`answer_delete_user`；005 使用 `question_creator`、`question_upvoter`；006 使用 `question_creator`、`activity_user`、`answer_voter`；007 使用 `question_creator`、`helpful_user`、`comment_delete_user`。目标网站须具备这些账号及相应权限。

008 不需要登录，但目标网站必须存在带预置私人投票记录的 `activity_user`。

运行全套用例时，可清除账号覆盖，使用各脚本的默认账号：

```powershell
Remove-Item Env:STACKOVERFLOW_TEST_EMAIL -ErrorAction SilentlyContinue
Remove-Item Env:STACKOVERFLOW_TEST_PASSWORD -ErrorAction SilentlyContinue
```

### 完整运行命令

在 `applications/stackoverflow/` 目录执行全部八个用例：

```powershell
npx playwright test --config=team-03.playwright.config.ts
```

单独运行某个用例，例如 004：

```powershell
npx playwright test ADD-REQ-004-answer-delete-confirmation-label.spec.ts --config=team-03.playwright.config.ts
```

需要观察浏览器时，在命令末尾加 `--headed`。这些脚本断言的是需求规定的正确行为；目标网站仍存在所述缺陷时，对应断言会失败，应结合失败位置判断结果。


