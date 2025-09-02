export default {
    /**
     * 钩子函数
     * @param {*} el 
     * @param {*} vDir 
     * @param {*} vNode 
     */
    inserted(el, vDir, vNode) {
      // vDir.value 有指令的参数
      let content;
      // 设置输入框的值,触发input事件,改变v-model绑定的值
      const setVal = val => {
        if (vNode.componentInstance) {
          // 如果是自定义组件就触发自定义组件的input事件
          vNode.componentInstance.$emit('input', val)
        } else {
          // 如果是原生组件就触发原生组件的input事件
          el.value = val
          el.dispatchEvent(new Event('input'))
        }
      }

      const preventSetInput = function(e) {
        const inputKey = String.fromCharCode(typeof e.charCode === 'number' ? e.charCode : e.keyCode)
        let re = /\d|\.|-/;
        // 正整数
        if(+vDir.value.precision === 0) {
          re = /\d/;
        }
        let content = e.target.value;
        // 转换成字符串
        // let pointAfterContent = ( +content % 1 ) + ''; // 有精度问题 content = "1.2" pointAfterContent = 0.1999999999
        let pointAfterContent = content.split(".")[1];
        // 输入长度是否超出规定位数 减去小数点
        let islenBeyond = pointAfterContent&&pointAfterContent.length >= +vDir.value.precision;
        // 定义方法,阻止输入
        function preventInput() {
          if (e.preventDefault) {
            e.preventDefault();
          } else {
            e.returnValue = false;
          }
        }

        if (!re.test(inputKey) && !e.ctrlKey) {
          preventInput()
        } else if (content.indexOf('.') > 0&& inputKey === '.') { 
          // 已有小数点,再次输入小数点
          preventInput()
        }else if(content.indexOf('.') > 0 && islenBeyond) {
          // 已有小数点,小数点后输入位数超出
          preventInput()
        }
      }

      // 按键按下=>只允许输入 数字/小数点/减号
      el.addEventListener('keypress', event => {
        const e = event || window.event
        preventSetInput(e)
      })
      // 按键弹起=>并限制最大最小
      el.addEventListener('keyup', event => {
        const e = event || window.event
        preventSetInput(e);

        content = parseFloat(e.target.value)
        if (!content) {
          content = 0.00
        }
        let arg_max = ''
        let arg_min = ''
        if (vDir.value) {
          arg_max = parseFloat(vDir.value.max)
          arg_min = parseFloat(vDir.value.min)
        }
        if (arg_max !== undefined && content > arg_max) {
          setVal(arg_max)
          content = arg_max
        }
        if (arg_min !== undefined && content < arg_min) {
          setVal(arg_min)
          content = arg_min
        }
      })

      // 失去焦点=>保留指定位小数
      el.addEventListener('focusout', event => { // 此处会在 el-input 的 @change 后执行
        const e = event || window.event
        content = parseFloat(e.target.value)
        if (!content) {
          content = 0.00
        }
        let arg_precision = 0// 默认保留至整数
        if (vDir.value.precision) {
          arg_precision = parseFloat(vDir.value.precision)
        }
        e.target.value = content.toFixed(arg_precision)
        setVal(e.target.value)

      })
    }
  }
  