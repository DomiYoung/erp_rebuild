<template>
  <div id="launchArea" class="launchArea">
    <el-dialog :visible.sync="visible" :append-to-body="true" :close-on-click-modal="false" title="店铺链接" width="600px">
      <el-form ref="form" :model="form" :rules="rules">
        <el-form-item label="店铺链接" prop="seller_shop_shop_link" label-width="100px">
          <el-input v-trim v-model="form.seller_shop_shop_link" placeholder="请输入店铺链接" clearable />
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
  name: 'AddWangId',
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
        seller_shop_shop_link: ''
      },
      visible: false,
      rules: {
        seller_shop_shop_link: [{ required: true, message: '请输入客户电话', trigger: 'blur' }]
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
    this.form.seller_shop_shop_link = this.row.seller_shop_shop_link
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
            blacklist_type: 6,
            blacklist_type_detail: this.form.seller_shop_shop_link
          }
          GetRelatedInfo(params).then(res => {
            if (res.data.res_status_code == 0) {
              this.list = res.data.res_content.res_content
              if (this.list.length !== 0) {
                // 有其他信息
                this.other_flag = 1
                // 这里面是有其他信息的
                this.$confirm('您所添加的"' + this.form.seller_shop_shop_link + '"的店铺链接有其他信息可以设置，请确认是否添加其他信息', '提示', {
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
                    this.$emit('transData', this.list)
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
                      this.$emit('transData', this.list)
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
                  seller_shop_shop_link: this.form.seller_shop_shop_link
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
    }
  }
}
</script>
<style scoped lang='scss'>
</style>
