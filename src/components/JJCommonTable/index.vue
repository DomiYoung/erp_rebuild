<!--
 * @Author: etong
 * @Date: 2021-07-21 14:39:45
 * @LastEditTime: 2022-08-09 16:53:09
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\components\JJCommonTable\index.vue
 * Think first, Program later
-->
<script>
import CommonTable from '@/components/CommonTable'
import JJuxCommonTable from '@/components/JJuxCommonTable/JJuxCommonTable'

export default {
  name: 'JJcommonTable',
  props: {
    // 是否是表格嵌套表单
    isForm: {
      type: Boolean,
      default: false
    }
    // list: {
    //   type: Array,
    //   default: () => []
    // }
  },
  data() {
    return {

    }
  },
  created() {

  },
  methods: {
    /**
     * @description: 往上层抛数据 删除行数据
     * @param {*} data
     * @return {*}
     */
    getDelList(data) {
      this.$emit('getDelList', data || [])
    },
    /**
     * @description: 往上层抛数据 修改的数据
     * @param {*} data
     * @return {*}
     */
    getEditList(data) {
      this.$emit('getEditList', data || [])
    },
    /**
     * @description: 表格验证
     * @param {*}
     * @return {*}
     */
    tableRuleFormTable() {
      return new Promise((resolve, reject) => {
        this.$refs['tableRuleFormTable'].validate(valid => {
          if (valid) {
            const testFormDataCp = Object.assign({}, this.formdata)
            resolve({
              type: 'table',
              valid,
              tableData: testFormDataCp
            })
          } else {
            reject({
              valid: false,
              message: '表单校验不通过'
            })
          }
        })
      })
    }
  },
  render() {
    const parentData = {
      props: {
        ...this.$props,
        ...this.$attrs
      },
      on: {
        ...this.$listeners,
        click() {
        }
      }
    }
    return (
      this.isForm
        ? <el-form
          ref='tableRuleFormTable'
        >
          <JJuxCommonTable
            { ...parentData }
            on-getEditList={this.getEditList}
          />
        </el-form>
        : <JJuxCommonTable
          { ...parentData }
          on-getDelList={this.getDelList}
        />
    )
  }
}
</script>

