<template>
  <div>
    <!-- 导入模态框 -->
    <el-dialog :visible.sync="dialogUploadVisible" :append-to-body="true" :close-on-click-modal="false" width="800px" top="10vh" >
      <el-tabs v-model="activeName" type="card" @tab-click="handleClick">
        <el-tab-pane label="导入" name="first">
          <el-form ref="sendUpload" :rules="uploadrules" :model="uploadformdata" label-position="top" class="let_10" >
            <el-form-item >
              <label slot="label" >
                <span>一、请选择数据模板，并按照数据模板的格式准备要导入的数据。</span>
              </label>
              <el-form-item prop="temp_id">
                <el-select
                  v-trim
                  v-model="uploadformdata.temp_id"
                  clearable
                  filterable
                  placeholder="请选择导入模板"
                  @change="handleTemplateChange"
                >
                  <el-option
                    v-for="item in configList"
                    :key="item.id"
                    :label="item.file_name"
                    :value="item.id"
                  />
                </el-select>
              </el-form-item>
              <a v-if="uploadformdata.temp_id" :href="exampleFile" class="notice_color" target="view_window">
                点击下载模板</a
                >
              <div class="notice-wrapper">
                <div>注意事项：</div>
                <div>1、模板中的表头名称不能更改，表头行不能删除</div>
                <div>2、导入文件请勿超过20MB</div>
                <div>3、必须选择模板才可上传</div>
              </div>
            </el-form-item>
            <el-form-item>
              <label slot="label">
                <span>二、请选择需要导入的文件</span>
              </label>
              <el-form-item prop="file_path">
                <UploadFile v-if="dialogUploadVisible" id="logo" :files="uploadformdata.file_path" :accepted-files="'.xlsx,.xls'" :max-files="maxFiles" :disabled="true" @changeFile="changeFile"/>
              </el-form-item>
            </el-form-item>
            <slot name="errorTable"></slot>
          </el-form>
        </el-tab-pane>
        <el-tab-pane label="导入历史" name="second">
          <div class="filter-container top_10 " >
            <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
              <div slot="searchHeader">
                <el-input
                  v-trim
                  v-model="listQuery.import_no"
                  class="filter-item"
                  placeholder="导入编号"
                  clearable
                  filterable
                  style="width: 130px"
                  @keyup.enter.native="handleFilter"
                />
                <el-date-picker
                  v-trim
                  v-model="listQuery.create_time_start"
                  type="date"
                  style="width: 150px;"
                  class="filter-item"
                  unlink-panels
                  range-separator="-"
                  format="yyyy - MM - dd "
                  value-format="yyyy-MM-dd"
                  placeholder="导入时间起"
                  @keyup.enter.native="handleFilter"/>
                <el-date-picker
                  v-trim
                  v-model="listQuery.create_time_end"
                  type="date"
                  style="width: 150px;"
                  class="filter-item"
                  unlink-panels
                  range-separator="-"
                  format="yyyy - MM - dd "
                  value-format="yyyy-MM-dd"
                  placeholder="导入时间止"
                  @keyup.enter.native="handleFilter"/>
                <el-select
                  v-trim
                  v-model="listQuery.deal_status"
                  class="filter-item"
                  filterable
                  clearable
                  placeholder="请选择处理结果"
                  style="width: 130px"
                >
                  <el-option
                    v-for="item in baseInfo.GeneralUploadDealStatus"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
                <el-select
                  v-trim
                  v-model="listQuery.config_id"
                  clearable
                  class="filter-item"
                  filterable
                  placeholder="请选择导入模板"
                  style="width: 130px"
                >
                  <el-option
                    v-for="item in configList"
                    :key="item.id"
                    :label="item.file_name"
                    :value="item.id"
                  />
                </el-select>
              </div>
              <div slot="searchButton" class="searchButton">
                <el-button icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter"/>
              </div>
            </AdvancedSearch>
            <CommonTable
              :list="list"
              :list-query="listQuery"
              :field-conf="field_conf"
              :total="total"
              :list-loading="listLoading"
              style="padding-top: 10px"
              height="45vh"
              @refresh="getList"
            >
              <template slot="deal_status" slot-scope="scope">
                <tag v-if="scope.row.deal_status === 0" :scene="'wait'">未处理</tag>
                <tag v-if="scope.row.deal_status === 20" :scene="'primary'">处理中</tag>
                <tag v-if="scope.row.deal_status === 40" :scene="'success'">已处理</tag>
                <el-popover
                  placement="right"
                  trigger="hover"
                >
                  <el-table :data="scope.row.error_list" max-height="500" loading="true">
                    <el-table-column :label="'数据异常坐标 ('+(scope.row.error_list.length>= 20? '20+':scope.row.error_list.length)+')'" width="140" property="row" />
                    <el-table-column width="200" property="error_message" show-overflow-tooltip label="备注"/>
                  </el-table>
                  <tag v-if="scope.row.deal_status === 50" slot="reference" :scene="'danger'">失败</tag>
                </el-popover>
              </template>

              <template slot="file_url" slot-scope="scope">
                <el-link
                  :href="upyun + scope.row.file_url"
                  class="lh-color"
                  type="primary"
                  target="_blank"
                >点击下载</el-link
                >
              </template>
            </CommonTable>
          </div>
        </el-tab-pane>
      </el-tabs>

      <div slot="footer" class="dialog-footer">
        <el-button v-if="activeName === 'first'" @click="dialogUploadVisible = false">取消</el-button>
        <el-button v-if="activeName === 'second'" @click="dialogUploadVisible = false">关闭</el-button>
        <el-button
          v-if="activeName === 'first'"
          :loading="uploadTemplateSubmitLoading"
          class="primary-btn"
          type="primary"
          @click="submitFile">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { GetBaseData } from '@/api/common'
import UploadFile from '@/components/UploadFile'
import AdvancedSearch from '@/components/AdvancedSearch'
import {
  GeneralUploadExecuteFile,
  GetGeneralUploadFilePageList // 查看导入历史
} from '@/api/toolBox/GeneralFileUpload'
import waves from '@/directive/waves' // Waves directive
import CommonTable from '@/components/CommonTable'
import { GetGeneralUploadConfigList } from '@/api/toolBox/generalFileTemConf'
export default {
  name: 'UploadTemplate',
  components: { UploadFile, AdvancedSearch, CommonTable },
  directives: {
    waves
  },
  props: {
    maxFiles: {
      type: Number,
      default: 1
    },
    temp_code: {
      type: String
    },
    business_id: {
      type: [String, Number]
    }// 业务单据id
  },
  data() {
    return {
      activeName: 'first',
      dialogUploadVisible: false,
      uploadTemplateSubmitLoading: false,
      uploadformdata: {},
      listQuery: {
        page_size: 50,
        page_no: 1
      },
      list: [],
      total: 0,
      field_conf: {},
      listLoading: false,
      configList: [],
      exampleFile: '', // 模板下载地址
      baseInfo: {},
      uploadrules: {
        file_path: [
          { required: true, message: '请选择导入文件', trigger: 'change' }
        ],
        temp_id: [
          { required: true, message: '请选择导入模板', trigger: 'change' }
        ]
      }
    }
  },
  computed: {
    upyun() {
      return process.env.BASE_CDN_API
    }
  },
  watch: {
    business_id: {
      handler(newVal, oldVal) {
        this.$set(this.uploadformdata, 'business_id', newVal)
      },
      deep: true,
      immediate: true
    },
    temp_code: {
      handler(newVal, oldVal) {
        if (newVal) {
          this.getInfo()
        }
      },
      deep: true,
      immediate: true
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    changeFile(i) {
      this.uploadformdata.file_path = i
    },
    handleOpen() {
      // this.activeName = 'first'
      this.listQuery = {
        page_size: 50,
        page_no: 1
      }
      this.$set(this.uploadformdata, 'file_path', '')
      this.dialogUploadVisible = true
    },
    handleClose() {
      this.dialogUploadVisible = false
    },
    submitFile() {
      this.$refs['sendUpload'].validate(valid => {
        if (valid) {
          this.uploadTemplateSubmitLoading = true
          GeneralUploadExecuteFile(this.uploadformdata).then(response => {
            this.uploadTemplateSubmitLoading = false
            if (response.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              // this.dialogFormVisible = false
              // this.getList()
              this.uploadformdata.temp_id = ''
              this.uploadformdata.file_path = ''
              this.$refs['sendUpload'].resetFields()
              this.$emit('submitFile')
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

    handleClick() {
      if (this.activeName === 'second') {
        this.getList()
      }
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    clearQuery() {
      this.$refs['searchForm'].resetFields()
    },
    getInfo() {
      // 查询文件配置列表的接口
      GetGeneralUploadConfigList({ page_size: 9999, page_no: 1, temp_code: this.temp_code }).then(res => {
        if (res.data.res_status_code === '0') {
          this.configList = res.data.res_content.data_list
          if (this.configList.length === 1) {
            // this.$set(this.listQuery, 'config_id', this.configList[0].id)
            this.$set(this.uploadformdata, 'temp_id', this.configList[0].id)
            this.description = this.configList[0].description
          }
          this.exampleFile = this.configList[0].file_template_path
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '5000'
          })
        }
      })
      // 处理状态
      GetBaseData({
        codetypes: 'GeneralUploadDealStatus'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleTemplateChange(val) {
      if (!val) return (this.exampleFile = '')
      const record = this.configList.filter(item => item.id == val)
      this.exampleFile = record[0].file_template_path
    },
    getList() {
      this.listLoading = true
      this.list = []
      this.listQuery.temp_code = this.temp_code
      GetGeneralUploadFilePageList(this.listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content.data_list
          this.list = list
          this.field_conf = res.data.res_content.field_conf
          this.total = res.data.res_content.total_count
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    }

  }
}
</script>

<style lang="scss" scoped>
.notice-wrapper{
  color:#959595;
  margin-top: 5px;
}
.let_10{
  margin-left: 10px;
}
.top_10{
  padding-top: 10px;
}
.notice_color{
  color: #85a7f0
}
</style>
