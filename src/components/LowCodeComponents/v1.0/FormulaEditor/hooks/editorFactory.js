function parseContent(validList, value, defaultProps) {
  // 更新正则表达式以匹配汉字和变量的组合
  const tokens = value.match(/(@?[\w\u4e00-\u9fa5]+(?:\([^)]*\))?|\${[\w\u4e00-\u9fa5]+}|[()\/+*-]|-?\d+(\.\d+)?|[^\s()]+)/g);
  const result = [];

  if (!tokens) {
    return [{
      text: value,
      type: 'string'
    }];
  }

  tokens.forEach(token => {
    if (token.startsWith('@') && token.includes('(')) {
      // 解析函数名，去掉 "@" 符号
      const functionName = token.slice(1, token.indexOf('('));
      result.push({
        text: functionName,
        type: 'function',
        name: functionName
      });
      result.push({ text: '(', type: 'punctuation' });

      // 解析函数参数
      const argumentsString = token.slice(token.indexOf('(') + 1, token.lastIndexOf(')'));
      const parsedArguments = parseContent(validList, argumentsString, defaultProps);

      result.push(...parsedArguments);
      result.push({ text: ')', type: 'punctuation' });
    } else if (token.includes('(') && !token.startsWith('@')) {
      // 处理不带@的函数
      const functionName = token.slice(0, token.indexOf('('));
      result.push({
        text: functionName,
        type: 'function',
        name: functionName
      });
      result.push({ text: '(', type: 'punctuation' });

      // 解析函数参数
      const argumentsString = token.slice(token.indexOf('(') + 1, token.lastIndexOf(')'));
      const parsedArguments = parseContent(validList, argumentsString, defaultProps);

      result.push(...parsedArguments);
      result.push({ text: ')', type: 'punctuation' });
    } else if (token.startsWith('${') && token.endsWith('}')) {
      result.push(parseVariable(token, validList, defaultProps));
    } else if (['/', '+', '-', '*'].includes(token)) {
      result.push({
        text: token,
        type: 'operator'
      });
    } else if (['(', ')'].includes(token)) {
      result.push({
        text: token,
        type: 'punctuation'
      });
    } else if (isNumber(token)) {
      result.push({
        text: token,
        type: 'number'
      });
    } else {
      result.push({
        text: token,
        type: 'string'
      });
    }
  });

  return result;
}

/**
 * @description: 解析变量
 * @param {String} token 变量
 * @param {Array} validList 有效列表
 * @param {Object} defaultProps 默认属性
 * @return {Object} 变量对象
 */
function parseVariable(token, validList, defaultProps) {
  const variableName = token.slice(2, -1); // Remove ${ and }
  return {
    text: token,
    type: 'variable',
    name: findValidLabelRecursively(validList, defaultProps, variableName)
  };
}

/**
 * @description: 判断是否为数字
 * @param {String} token 变量
 * @return {Boolean} 是否为数字
 */
function isNumber(token) {
  return /^-?\d+(\.\d+)?$/.test(token);
}

/**
 * @description: 递归查找有效标签
 * @param {Array} list 列表
 * @param {Object} defaultProps 默认属性
 * @param {String} value 值
 * @return {String} 标签
 */
function findValidLabelRecursively(list, defaultProps, value) {
  for (const item of list) {
    if (item[defaultProps.value] === value) {
      return item[defaultProps.label];
    } else if (item[defaultProps.children]) {
      const childLabel = findValidLabelRecursively(item[defaultProps.children], defaultProps, value);
      if (childLabel) return childLabel;
    }
  }
  return value; // If not found, return the original value
}

export {
  parseContent,
  isNumber,
  findValidLabelRecursively
};

