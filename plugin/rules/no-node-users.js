const {
  is
} = require('bpmnlint-utils')/** * Rule that reports manual tasks being used. */

const find = require('lodash/find')

module.exports = function() {
  function check(node, reporter) {
    if (is(node, 'bpmn:UserTask')) {
      const extensionElements = node.extensionElements

      if (extensionElements) {
        var properties = find(extensionElements.get('values'), function(e) {
          return is(e, 'flowable:CustomProperties')
        })
        if (!findUserType(properties, 'findUserType')) {
          reporter.report(node.id, '员工节点未设置节点人员!')
        }
        // findUserType：5 远程方法   assigneeField存在
        if (properties.get('findUserType') === '5' && !assigneeField(properties, 'assigneeField')) {
          reporter.report(node.id, '未设置远程方法获取内容!')
        }
      }
    }
    if (is(node, 'bpmn:SequenceFlow')) {
      const conditionExpression = node.conditionExpression
      // 必填条件：conditiontype:3  跳线类型(远程方法)    body:远程方法获取内容
      if (conditionExpression && conditionExpression.$type === 'bpmn:FormalExpression') {
        if (node.$attrs['conditiontype'] === '3' && !conditionExpression.get('body')) {
          reporter.report(node.id, '未设置远程方法获取内容!')
        }
      }
    }
  }

  function findUserType(properties, name) {
    if (!properties) {
      return
    }
    return properties.$attrs[name] || properties.get(name)
  }
  function assigneeField(properties, name) {
    if (!properties) {
      return
    }
    return properties.$attrs[name] || properties.get(name)
  }
  // function findValue(properties, name) {
  //   if (!properties) {
  //     return
  //   }
  //   const values = !properties.values ? [] : properties.values
  //   for (var index in values) {
  //     if (name === values[index].name) {
  //       return values[index].value
  //     }
  //   }
  // }

  return {
    check
  }
}

