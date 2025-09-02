<template>
  <div id="launchArea" class="launchArea">
    <el-dialog :visible.sync="visible" :append-to-body="true" :close-on-click-modal="false" title="收货电话" width="600px">
      <el-form ref="form" :model="form" :rules="rules">
        <el-form-item label="收货电话" prop="receiver_phone" label-width="100px">
          <el-input v-trim v-model="form.receiver_phone" placeholder="请输入收货电话" clearable />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="visible = false">取 消</el-button>
        <el-button type="primary" @click="submit()">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  GetRelatedInfo // 搜索店铺信息
} from '@/api/blackList/BlacklistManagement'
export default {
  name: 'LaunchArea',
  components: {
    // 组件的引用
  },
  props: {
    // 父辈向子辈传参
    row: {
      type: Object,
      default: Object
    }
  },
  data() {
    return {
      form: {
        receiver_phone: ''
      },
      list: [],
      list1: [],
      list2: [],
      visible: false,
      rules: {
        receiver_phone: [
          { required: true, message: '请输入收货电话', trigger: 'blur' },
          {
            min: 0,
            max: 13,
            message: '最多不能超过13个字符',
            trigger: 'blur'
          },
          {
            pattern: /^[0-9\+\-\(\)\#\s]+$/g,
            message: '请输入正确的号码',
            trigger: 'blur'
          }
        ]
      }
    }
  },
  computed: {
    // 计算属性
  },
  watch: {
    // 监测变化
  },
  created() {
    // 实例被创建之后时干些事情
  },
  mounted() {
    // 页面进入时加载内容时干些事情
    this.visible = true
    // 如果是点编辑进来的，默认编辑
    this.form.receiver_phone = this.row.receiver_phone
  },
  updated() {
    // 页面更新时干些事情
  },
  destroyed() {
    // 页面销毁时干些事情
  },
  methods: {
    // 方法
    submit() {
      this.$refs['form'].validate(valid => {
        if (valid) {
          const params = {
            blacklist_type: 3,
            blacklist_type_detail: this.form.receiver_phone
          }
          GetRelatedInfo(params).then(res => {
            if (res.data.res_status_code == 0) {
              this.list = res.data.res_content.res_content
              if (this.list.length !== 0) {
                // 有其他信息
                this.other_flag = 1
                // 这里面是有其他信息的
                this.$confirm('您所添加的"' + this.form.receiver_phone + '"的收货电话有其他信息可以设置，请确认是否添加其他信息', '提示', {
                  distinguishCancelAndClose: true,
                  confirmButtonText: '去添加',
                  cancelButtonText: '不添加',
                  type: 'warning'
                })
                  .then(() => {
                    /**
                     *  这一步操作是把勾选上的所有信息都回填到信息列表中，采用 push 数据的方法
                     */
                    this.addAll_flag = 1
                    this.list1 = []
                    this.list2 = []
                    this.chunkObj(this.list).forEach(item => {
                      this.list1.push(item)
                    })
                    // 根据两个字段进行去重
                    // this.list1 = this.dupRemoval(this.list1)
                    this.list1.forEach(item => {
                      if (item.receiver_phone === this.form.receiver_phone) {
                        this.list2.push(item)
                      }
                    })
                    this.$emit('transData', this.list2)
                    this.visible = false
                  })
                  .catch(action => {
                    if (action === 'cancel') {
                      /**
                       *   在这里操作是把当前页面选中的内容仅添加店铺信息，其他信息不做回填
                       *   采用替换数据的方法
                       */
                      // // this.$emit('addAll_flag', 0)
                      this.addAll_flag = 0
                      this.list1 = []
                      this.list2 = []
                      this.chunkObj(this.list).forEach(item => {
                        this.list1.push(item)
                      })
                      // 根据两个字段进行去重
                      // this.list1 = this.dupRemoval(this.list1)
                      this.list1.forEach(item => {
                        if (item.receiver_phone === this.form.receiver_phone) {
                          this.list2.push(item)
                        }
                      })
                      this.$emit('transData', this.list2)
                      this.visible = false
                    }
                  })
              } else {
                /**
                 * 如果没有其他信息就直接把该条数据插入到父组件的表格中
                 *  other_flag 0  没有其他信息
                 *  other_flag 1  有其他信息
                 */
                this.other_flag = 0
                const params = {
                  receiver_phone: this.form.receiver_phone
                }
                this.$emit('transData', params)
                this.visible = false
              }
            }
          })
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    chunkObj(list) {
      var newList = []
      for (let i = 0; i < list.length; i++) {
        if (list[i].receiver_phone) {
          if (list[i].receiver_phone.split(',').length > 1) {
            var a = list[i].receiver_phone.split(',')
            for (let j = 0; j < a.length; j++) {
              const item = this.deepClone(list[i])
              item.receiver_phone = a[j]
              newList.push(item)
            }
          } else {
            newList.push(list[i])
          }
        }
      }
      return newList
    },
    deepClone(obj) {
      const objClone = Array.isArray(obj) ? [] : {}
      if (obj && typeof obj === 'object') {
        for (const key in obj) {
          if (obj[key] && typeof obj[key] === 'object') {
            objClone[key] = deepClone(obj[key])
          } else {
            objClone[key] = obj[key]
          }
        }
      }
      return objClone
    }

  }
}
</script>
<style scoped lang='scss'>
</style>
