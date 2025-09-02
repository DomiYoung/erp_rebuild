<template>
  <div class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <div class="opr-header-container">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <el-row type="flex" align="middle">
                <el-col :span="8">
                  <el-button v-waves class="filter-item ml_10 hasIcon-btn color333" size="mini" type="default" @click="closeCurrentPage">返回</el-button>
                  <el-button
                    v-waves
                    :loading="saveLoading"
                    class="filter-item saveBtn ml_10 hasIcon-btn primary-btn"
                    size="mini"
                    @click="handleSubmitSave(false)">保存</el-button>

                  <el-button
                    v-waves
                    :loading="saveLoading"
                    class="filter-item saveBtn ml_10 hasIcon-btn primary-btn"
                    size="mini"
                    @click="handleSubmitSave(true)">保存提交审批</el-button>

                </el-col>
                <el-col :span="8" class="el-dropdown-container"/>
                <el-col :span="8">
                  <div class="flex_end_center pd0_5">

                  </div>
                </el-col>

              </el-row>

            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="5" :xl="5" class="right-align-center"/>
          </div>
        </el-row>
      </div>
      <div class="body">
        <el-card>
          <el-row class="flex_between_stretch fw">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <el-form v-loading="detailloading" ref="ruleForm" :rules="rules" :model="formdata" class="rule-form pd0_10" label-width="110px" label-position="right">
                <el-row>
                  <el-col :span="12">
                    <el-form-item label="申请事由" prop="apply_reason">
                      <el-input v-trim v-model="formdata.apply_reason" placeholder="请输入申请事由" clearable filterable style="width:33%" />
                    </el-form-item>
                  </el-col>
                  <el-col :span="11">
                    <el-form-item label="处理件数" prop="total_count">
                      <el-input v-trim v-model="formdata.total_count" disabled placeholder="请输入处理件数" clearable filterable style="width:33%" />
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="17">
                    <el-form-item label="仓库类别" prop="warehouse_type">
                      <el-select v-trim v-model="formdata.warehouse_type" style="width:100%;" clearable filterable placeholder="仓库类别">
                        <el-option v-for="item in warehouseTypeList" :key="item.value" :label="item.name" :value="item.value"/>
                      </el-select>
                    </el-form-item>
                  </el-col>

                </el-row>
                <el-row>
                  <el-col :span="17">
                    <el-form-item label="责任及赔偿情况" prop="memo">
                      <el-input v-model="formdata.memo" :rows="3" type="textarea" placeholder="请输入责任及赔偿情况" clearable filterable />
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="17">
                    <el-form-item label="附件">
                      <UploadFile :version="2" :files="formdata.file_list" :accepted-files="'.xlsx,.xls,.doc,.docx,.pdf,.jpg,.gif,.png'" :max-files="1" :is-allow="true" :del-flag="0" @changeFileList="changeFiles" />
                    </el-form-item>
                  </el-col>
                </el-row>
              </el-form>
              <CommonTable
                :list="list"
                :list-query="listQuery"
                :field-conf="field_conf"
                :total="total"
                :list-loading="listLoading"
                class="tableStyle"
                height="45vh"
                @refresh="getDetail"
              >
                <template slot="adj_type" slot-scope="scope">
                  <el-select v-trim v-model="scope.row.adj_type" style="width:100%;" clearable filterable placeholder="未处理">
                    <el-option v-for="item in adjTypeList" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </template>

                <template slot="dispose_reason" slot-scope="scope">
                  <el-input v-trim v-model="scope.row.dispose_reason" style="width:100%;" clearable filterable />
                </template>

                <template slot="responsible_party" slot-scope="scope">
                  <el-input v-trim v-model="scope.row.responsible_party" style="width:100%;" clearable filterable />
                </template>

              </CommonTable>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="5" :xl="5" class="border-left"/>
          </el-row>
        </el-card>

      </div>
      <div class="footer"></div>
    </div>

  </div>
</template>
<script>
import CommonPage from '@/views/commonPage/commonForm'
import UploadFile from '@/components/UploadFile'
import CommonTable from '@/components/CommonTable'
import waves from '@/directive/waves' // Waves directive
import { GetBaseDataByCodetype } from '@/api/common'
import Apis from '@/api/commonPage/commonList.js'
import {
  SaveAndPush
} from '@/api/ztcTransferIoCheck'

export default {
  name: 'ZtcTransferIoCheckForm',
  components: {
    CommonPage,
    CommonTable,
    UploadFile
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      testFormData: {},
      slotsFormData: {}, // testFormData副本
      flagType: null,
      formValue: {},
      submitLoading: false, // 保存loading
      formdata: {},
      detailloading: false,
      listQuery: {
        page_size: 50,
        page_no: 1
      },
      list: [],
      total: 0,
      field_conf: {
        function_method: 'ZtcTransferIoCheck.ztc_transfer_io_check_detail_tbl.GetPageList'
      },
      listLoading: false, // 加载loading
      master_id: '',
      warehouseTypeList: [],
      saveLoading: false,
      rules: {
        apply_reason: [{
          required: true,
          message: '请输入申请事由',
          trigger: 'change'
        }],
        warehouse_type: [{
          required: true,
          message: '请输入仓库类别',
          trigger: 'change'
        }],
        memo: [{
          required: true,
          message: '请输入责任及赔偿情况',
          trigger: 'change'
        }]
      }

    }
  },
  computed: {

  },
  watch: {},
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getInfo()
    const {
      master_id
    } = this.$route.query
    this.master_id = master_id
    master_id && this.getDetail()
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    // this.flagType = this.$route.query.type
  },
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前

  destroyed() {},
  methods: {
    /**
     * @description: 获取base表的下拉数据源
     * @param {*}
     * @return {*}
     */
    getInfo() {
      this.handleGetBaseDataByCodetype('adj_type', 'adjTypeList')
      this.handleGetBaseDataByCodetype('ztc_warehouse_type', 'warehouseTypeList')
    },
    handleGetBaseDataByCodetype(codetype, obj) {
      GetBaseDataByCodetype({ codetype }).then(res => {
        if (res.data.res_status_code === '0') {
          this[obj] = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
     * @description: 关闭当前页
     * @param {*}
     * @return {*}
     */
    closeCurrentPage() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: 'ztcTransferIoCheckTableList',
        query: {
          t: +new Date(), // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          backUrl: 'ztcTransferIoCheckTableList'
        }
      })
    },

    /**
       * @description: 上传附件
       * @param {*} i
       * @return {*}
       */
    changeFiles(i) {
      this.$set(this.formdata, 'file_list', i)
    },

    /**
     * @description: 保存
     * @param {*}
     * @return {*}
     */
    handleSubmitSave(type) {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          var params = this.formdata
          params.id = 0
          params.is_push = type
          const detail_list = []
          this.list.forEach(item => {
            const detailObject = {}
            detailObject.check_detail_id = item.id
            detailObject.id = 0
            detailObject.adj_type = item.adj_type
            detailObject.dispose_reason = item.dispose_reason
            detailObject.responsible_party = item.responsible_party
            detail_list.push(detailObject)
          })
          params.detail_list = detail_list
          this.saveLoading = true
          SaveAndPush(this.formdata).then(response => {
            this.saveLoading = false
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.closeCurrentPage()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    },

    /**
     * @description: 查询
     * @param {*}
     * @return {*}
     */

    getDetail() {
      this.listLoading = true
      const params = {
        DocModel: 'ZtcTransferIoCheck',
        queryName: 'ZtcTransferIoCheckEdit',
        Query: {
          master_id: this.master_id
        }
      }
      console.log(params)
      const paramsObj = {
        module: 'nc',
        params: { ...params }
      }
      Apis.GetList(paramsObj).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content
          this.list = list

          this.formdata.total_count = this.sum(list.map(item => Number(item['gap_count'])))
          if (list.length > 100) {
            this.$message.error('数据异常')
            this.list = []
            this.formdata.total_count = 0
          }
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    /**
     * @description: 数组求和
     * @param {*}
     * @return {*}
     */

    sum(arr) {
      return arr.reduce(function(prev, curr, idx, arr) {
        return prev + curr
      })
    }
  } // 生命周期 - 销毁完成
}
</script>
<style lang='scss' scoped>
.pd0_10{
  padding-top: 20px;
}
.tableStyle{
  // padding-left: 10px;
  // padding-top: 10px;
  // padding-bottom: 10px;
  // width:90%
  padding:10px
}
</style>
