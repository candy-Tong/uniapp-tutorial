# 页面状态与本地存储

- 交互状态放在页面的 `data()`，用 `computed` 从原始状态计算筛选和统计。新增、勾选和删除都更新同一份待办数组。参考 [待办页](../../../src/pages/todo/todo.vue) 的 `filteredTodos`、`remaining` 和 `doneCount`。
- 跨页面或跨启动保留的数据通过 `uni.getStorageSync` 和 `uni.setStorageSync` 读写。修改共享键或数据形状时，同时核对下表的生产者、读取者和清理逻辑，并用已有数据验证兼容性。

| 键 | 数据 | 读写位置 |
| --- | --- | --- |
| `uni-demo:todos` | `{ id: string, text: string, done: boolean, time: string }[]` | [待办页](../../../src/pages/todo/todo.vue) 保存，[我的页](../../../src/pages/mine/mine.vue) 读取数量 |
| `uni-demo:nickname` | 昵称字符串 | [我的页](../../../src/pages/mine/mine.vue) 保存和回显 |
| `uni-demo:launchCount` | 启动次数 | [App.vue](../../../src/App.vue) 更新，[我的页](../../../src/pages/mine/mine.vue) 回显 |

- 待办示例数据用于首次访问和手动恢复。修改加载逻辑时分别验证无缓存、已有数据以及用户清空后保存的空数组。删除和清理入口沿用 `uni.showModal` 的确认交互。具体流程见 [本地存储教程](../../../docs/04-数据与本地存储.md)。
