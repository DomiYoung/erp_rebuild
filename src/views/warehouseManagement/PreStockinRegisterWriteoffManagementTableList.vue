<template>
  <div class="">
    <div>
      <CommonList ref="commonList" module-prop="erp" doc-model-prop="PreStockinRegisterWriteoffManagement" >
        <template slot="multipleListTopBtns" slot-scope="multipleData">
          <el-button v-waves class="filter-item " type="primary" @click="handlePush(multipleData.scopeData)">批量其他入库</el-button>
        </template>
      </CommonList>
    </div>

    <div slot="listCustomeSlot">
      <el-dialog :visible.sync="dialogDetailVisible" :append-to-body="true" title="推送信息" width="40%" class="errorMessageList">
        <div v-for="(item,index) in errorList" :key="index">
          <p>
            <span>{{ item['orderNo'] + ','+item['pushMessage'] }}</span>
          </p>
        </div>
        <div slot="footer" class="dialog-footer">
          <el-button type="primary" @click="dialogDetailVisible = false">我知道了</el-button>
        </div>
      </el-dialog>
    </div>

    <el-dialog :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" title="处理备注" width="600px">
      <el-form ref="formdata" :model="formdata" :rules="rules" label-position="right" label-width="80px">
        <el-form-item label="处理备注" prop="ProcessRemark">
          <el-input
            v-trim
            v-model="formdata.ProcessRemark"
            :rows="5"
            placeholder="请输入处理备注"
            type="textarea"
            style="width:100%;" />
        </el-form-item>

      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button :loading="loading" type="primary" @click="handleSubmit()">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import waves from '@/directive/waves' // Waves directive
import {
  PreDoStockin
} from '@/api/preStockinRepeatManagementTableList'
export default {
  name: 'PreStockinRegisterWriteoffManagementTableList',
  components: {
    CommonList
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      visible: false,
      list: [],
      loading: false,
      dialogDetailVisible: false,
      errorList: [],
      dialogVisible: false,
      formdata: {
        ProcessRemark: ''
      },
      activeTableRow: {},
      rules: {
        ProcessRemark: [{ required: true, message: '请填写备注', trigger: 'blur' }]

      }

    }
  },
  computed: {},
  watch: {

  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {

  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {

  },
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {},
  methods: {

    /**
       * @description:推送
       * @param {type}
       * @return {type}
       */

    handlePush(multipleData) {
      this.dialogVisible = true
      this.formdata.ProcessRemark = ''
      this.activeTableRow = multipleData
    },

    handleSubmit() {
      this.$refs['formdata'].validate(valid => {
        if (valid) {
          this.$confirm('确认提交吗?', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          })
            .then(() => {
              this.loading = true
              const params = {
                OrderNos: this.activeTableRow.map(item => item.stockio_no),
                StockinType: 6,
                ProcessRemark: this.formdata.ProcessRemark
              }
              PreDoStockin(params).then(res => {
                this.loading = false
                if (+res.data.res_status_code === 0) {
                  this.$message({
                    type: 'success',
                    message: res.data.res_message
                  })
                  this.dialogVisible = false
                  this.$refs['commonList'].handleFilter()
                  this.errorList = res.data.res_content
                  this.dialogDetailVisible = true
                } else {
                  this.$message({
                    type: 'error',
                    message: res.data.res_message
                  })
                }
              })
                .catch(res => {
                })
            }).catch(() => {})
        }
      })
    }

  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>

</style>
