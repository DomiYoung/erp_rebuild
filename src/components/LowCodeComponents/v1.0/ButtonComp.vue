<!--
 * @Author: etong
 * @Date: 2023-03-27 17:32:57
 * @LastEditTime: 2023-04-10 17:12:50
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\components\LowCodeComponents\ButtonComp.vue
 * Think first, Program later
-->
<template>
  <el-button
    v-waves
    :type="buttonProps.type"
    :size="buttonProps.size"
    :class="buttonProps.class"
    :disabled="buttonProps.disabled"
    round
    @click="handleClick">
    <slot name="icon"></slot>
    <slot name="text">{{ buttonProps.name }}</slot>
    <slot name="tooltip"></slot>
  </el-button>
</template>
<script>
import waves from '@/directive/waves' // Waves directive
export default {
  name: 'FormButtonComp',
  components: {
  },
  directives: {
    waves
  },
  props: {
    buttonProps: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {

    }
  },
  computed: {},
  watch: {},
  created() {

  },
  mounted() {

  },
  destroyed() {},
  methods: {
    handleClick() {
      const { dialogTitle, dialogWidth, apiMethod, apiParams, apiSuccessCallback, apiErrorCallback } = this.buttonProps
      if (!this.getIsTrue(this.buttonProps)) {
        return false
      }
      if (dialogTitle && this.$emit('open-dialog')) {
        this.$emit('open-dialog', {
          title: dialogTitle,
          width: dialogWidth
        })
      } else if (apiMethod) {
        apiMethod(apiParams)
          .then(response => {
            if (apiSuccessCallback) {
              apiSuccessCallback(response)
            }
          })
          .catch(error => {
            if (apiErrorCallback) {
              apiErrorCallback(error)
            }
          })
      } else {
        this.$emit('click', this.buttonProps)
      }
    },
    /**
     * @description: 判断条件是否符合规则
     * @param {*}
     * @return {*}
     */
    getIsTrue(item) {
      return true
      const { limit_options } = item
      const data = this.multipleData.slice(0)
      const limitations = eval('(' + limit_options + ')')
      const initLimitData = {} // 初始化限制数据对象
      const len = limitations.length
      let isTrue = true
      let errorMessage = ''
      for (let i = 0; i < data.length; i++) {
        const item = data[i]
        if (!isTrue) {
          break
        }
        for (let j = 0; j < len; j++) {
          const { field, value, op, name, tips } = limitations[j]
          const itemValue = item[field]
          if (!(field in initLimitData)) {
            initLimitData[field] = item[field]
          }
          switch (op) {
            case '=':
              if (value) {
                if (itemValue != value) {
                  if (tips) {
                    errorMessage += tips + '，'
                  } else {
                    errorMessage += `${name}不符合要求，`
                  }
                  isTrue = false
                }
              } else {
                if (itemValue != initLimitData[field]) {
                  if (tips) {
                    errorMessage += tips + '，'
                  } else {
                    errorMessage += `${name}不符合要求，`
                  }
                  isTrue = false
                }
              }
              break
            case 'in':
              if (value) {
                if (!value.includes(itemValue)) {
                  if (tips) {
                    errorMessage += tips + '，'
                  } else {
                    errorMessage += `${name}不符合要求，`
                  }
                  isTrue = false
                }
              }
              break
            case 'notIn':
              if (value) {
                if (value.includes(itemValue)) {
                  if (tips) {
                    errorMessage += tips + '，'
                  } else {
                    errorMessage += `${name}不符合要求，`
                  }
                  isTrue = false
                }
              }
              break
            default:
              break
          }
        }
      }
      var reg = /，$/gi
      errorMessage = errorMessage.replace(reg, '')
      return isTrue
    }
  } // 生命周期 - 销毁完成
}
</script>
<style lang='scss' scoped>

</style>
