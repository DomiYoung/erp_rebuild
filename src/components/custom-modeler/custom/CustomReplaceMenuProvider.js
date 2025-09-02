import inherits from 'inherits'
import ReplaceMenuProvider from '@nm/bpmn-js/lib/features/popup-menu/ReplaceMenuProvider'

export default function CustomReplaceMenuProvider(
  popupMenu,
  modeling,
  moddle,
  bpmnReplace,
  rules,
  translate
) {
  ReplaceMenuProvider.call(this, popupMenu, modeling, moddle, bpmnReplace, rules, translate)
}

inherits(CustomReplaceMenuProvider, ReplaceMenuProvider)

CustomReplaceMenuProvider.$inject = [
  'popupMenu',
  'modeling',
  'moddle',
  'bpmnReplace',
  'rules',
  'translate'
]

// 要隐藏的任务类型
const HIDE_TASK_ENTRIES = [
  'replace-with-task',
  'replace-with-receive-task',
  'replace-with-manual-task',
  'replace-with-rule-task',
  'replace-with-service-task',
  'replace-with-script-task',
  'replace-with-call-activity',
  'replace-with-collapsed-subprocess',
  'replace-with-expanded-subprocess'
]

// 重写 getEntries 方法
CustomReplaceMenuProvider.prototype.getEntries = function(element) {
  const entries = ReplaceMenuProvider.prototype.getEntries.call(this, element)

  // 过滤掉不需要的选项
  console.log('CustomReplaceMenuProvider getEntries', entries)
  return entries.filter(entry => !HIDE_TASK_ENTRIES.includes(entry.id))
}
