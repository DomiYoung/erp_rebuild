<template>
  <div class="app-container padding-10-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-date-picker
            v-trim
            v-model="time_data"
            :unlink-panels="false"
            type="daterange"
            size="mini"
            value-format="yyyy-MM-dd"
            format="yyyy-MM-dd"
            style="width: 210px; vertical-align: middle; margin-bottom: 10px"
            range-separator="-"
            start-placeholder="开始创建"
            end-placeholder="结束创建"
            @keyup.enter.native="handleFilter"
            @change="changeTime"
          />
          <el-date-picker
            v-trim
            v-model="month_data"
            type="monthrange"
            size="mini"
            value-format="yyyy-MM"
            format="yyyy-MM"
            style="width: 210px; vertical-align: middle; margin-bottom: 10px"
            range-separator="-"
            start-placeholder="开始赔付"
            end-placeholder="结束赔付"
            @keyup.enter.native="handleFilter"
            @change="changeMonth"
          />
          <el-select v-trim v-model="listQuery.compensation_type" clearable filterable placeholder="类型" style="width: 140px; vertical-align: middle; margin-bottom: 10px">
            <el-option v-for="item in TrackingTypeArr" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
          <el-select v-trim v-model="listQuery.aftersales_type" clearable filterable placeholder="售后类型" style="width: 100px; vertical-align: middle; margin-bottom: 10px">
            <el-option v-for="item in TrackingAfterTypeArr" :key="item.value" :label="item.name" :value="parseInt(item.value)" />
          </el-select>
          <el-select v-trim v-model="listQuery.com_status" placeholder="状态" clearable filterable style="width: 100px; vertical-align: middle; margin-bottom: 10px">
            <el-option v-for="item in TrackingStatusArr" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
          <el-input
            v-trim
            v-model="listQuery.compensation_no"
            placeholder="赔付单号"
            clearable
            filterable
            class="filter-item"
            style="width: 150px"
            @keyup.enter.native="handleFilter"
          />
          <el-input v-trim v-model="listQuery.src_no" placeholder="源单号" clearable filterable class="filter-item" style="width: 150px" @keyup.enter.native="handleFilter" />
        </div>
        <div slot="searchButton">
          <el-button v-waves class="filter-item" style="margin-left: 5px" type="primary" icon="el-icon-search" @click="handleFilter" />
          <el-button v-waves class="filter-item" type="primary" @click="handleCreate()">创建客诉物流赔付</el-button>
          <el-button v-waves v-if="checkPermissionByMeta('batch_Confirm', this.$route.meta.page_functions) == '9'" :loading="confirmLoading" class="filter-item" type="primary" @click="handleBatchConfirm()" >批量确认</el-button>
          <el-button v-waves v-if="checkPermissionByMeta('batch_Cancel', this.$route.meta.page_functions) == '9'" :loading="cancelLoading" class="filter-item" type="danger" @click="handleBatchCancel()" >批量取消赔付</el-button>
          <el-dropdown v-if="checkPermissionByMeta('export_list', this.$route.meta.page_functions) == '9'" trigger="click" class="filter-item">
            <el-button :loading="excelFlag" type="primary">
              导出
              <i class="el-icon-arrow-down el-icon--right"></i>
            </el-button>
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item>
                <span @click="handleDownload(0)">导出列表</span>
              </el-dropdown-item>
              <el-dropdown-item>
                <span @click="handleDownload(1)">导出明细</span>
              </el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>
          <el-button v-waves class="filter-item" type="primary" @click="handleBatchInport()">批量建单</el-button>
        </div>
        <div slot="searchList" class="filter-container">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="责任方" prop="delivery_logistics">
                  <el-select v-trim v-model="listQuery.delivery_logistics" clearable filterable placeholder="责任方" style="width: 300px">
                    <el-option v-for="item in getLogistics_arr" :key="item.key" :label="item.value" :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="关联仓库" prop="warehouse_no">
                  <el-select v-trim v-model="listQuery.warehouse_no" clearable filterable placeholder="关联仓库" style="width: 300px">
                    <el-option v-for="item in warehouse_arr" :key="item.value" :label="item.value" :value="item.key" />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="负责人" prop="create_user">
                  <el-select v-trim v-model="listQuery.create_user" clearable filterable placeholder="负责人" style="width: 300px">
                    <el-option v-for="item in createUser_Arr" :key="item.value" :label="item.value" :value="item.key" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="店铺" prop="create_user">
                  <el-select v-trim v-model="shopNo_Arr" multiple clearable filterable placeholder="店铺" style="width: 300px;">
                    <el-option v-for="item in shop_arr" :key="item.key" :label="item.value" :value="item.key" />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
      <CommonTable
        :list="list"
        :list-query="listQuery"
        :field-conf="field_conf"
        :selection="true"
        :total="total"
        :select-init="selectInit"
        :list-loading="listLoading"
        style="padding-top: 10px"
        height="72vh"
        @getSelectionData="getSelectionData"
        @refresh="getList"
      >
        <!-- 赔付单号 -->
        <template slot="compensation_no" slot-scope="scope">
          <a target="_blank" rel="noopener noreferrer" @click="handleOpenDetail(scope.row)">{{ scope.row.compensation_no }}</a>
        </template>

        <!-- 实际赔付金额 -->
        <template slot="actual_compensation_amount" slot-scope="scope">
          <span v-if="scope.row.highlight === 'b'" style="color: black">
            <span v-if="scope.row.actual_compensation_amount !== null">¥</span>
            {{ scope.row.actual_compensation_amount !== null ? scope.row.actual_compensation_amount.toFixed(2) : null }}
          </span>
          <span v-if="scope.row.highlight === 'g'" style="color: green">
            <span v-if="scope.row.actual_compensation_amount !== null">¥</span>
            {{ scope.row.actual_compensation_amount !== null ? scope.row.actual_compensation_amount.toFixed(2) : null }}
          </span>
          <span v-if="scope.row.highlight === 'r'" style="color: red">
            <span v-if="scope.row.actual_compensation_amount !== null">¥</span>
            {{ scope.row.actual_compensation_amount !== null ? scope.row.actual_compensation_amount.toFixed(2) : null }}
          </span>
        </template>

        <!-- 建议赔付金额 -->

        <template slot="proposal_compensation_amount" slot-scope="scope">
          <span>
            <span v-if="scope.row.proposal_compensation_amount !== null">¥</span>
            {{ scope.row.proposal_compensation_amount !== null ? scope.row.proposal_compensation_amount.toFixed(2) : null }}
          </span>
        </template>

        <template slot="com_status" slot-scope="scope">
          <tag v-if="scope.row.com_status === -1" :scene="'start'">待计算</tag>
          <tag v-if="scope.row.com_status === 0" :scene="'start'">草稿</tag>
          <tag v-if="scope.row.com_status === 7" :scene="'info'">已确认</tag>
          <tag v-if="scope.row.com_status === 5" :scene="'info'">已确认待计算</tag>
          <tag v-if="scope.row.com_status === 10" :scene="'wait'">待核帐</tag>
          <tag v-if="scope.row.com_status === 20" :scene="'primary'">待结算</tag>
          <tag v-if="scope.row.com_status === 30" :scene="'success'">已结算</tag>
          <tag v-if="scope.row.com_status === 40" :scene="'danger'">已驳回</tag>
          <tag v-if="scope.row.com_status === 50" :scene="'cancel'">已取消</tag>
        </template>
      </CommonTable>
    </div>
    <!-- 添加信息动态组件 -->
    <!-- <component :is="url" :row="row" :isShowtable="!isShowtable" @close="close" /> -->
    <el-dialog :visible.sync="dialogFormVisible" :append-to-body="true" :close-on-click-modal="false" title="账单导入" width="500px">
      <el-form ref="formdata" :model="formdata" :rules="rules" label-position="right" label-width="120px" >
        <el-form-item label="下载模板">
          <a :href="exampleFile" target="view_window">
          <i class="el-icon-document"></i>下载模板</a>
        </el-form-item>
        <el-form-item label="售后类型" prop="aftersales_type">
          <el-select v-trim v-model="formdata.aftersales_type" clearable filterable placeholder="售后类型" style="width: 200px; ">
            <el-option v-for="item in TrackingAfterTypeArr" :key="item.value" :label="item.name" :value="parseInt(item.value)" />
          </el-select>
        </el-form-item>
        <el-form-item label="导入物流单号" prop="file_path">
          <UploadFile id="logo" :files="formdata.file_path" :accepted-files="'.xlsx,.xls'" :max-files="1" @changeFile="changeFile"/>
        </el-form-item>

      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">关闭</el-button>
        <el-button :loading="submitSaveLoading" type="primary" @click="submitSave()">保存</el-button>
      </div>
    </el-dialog>
    <el-dialog :visible.sync="dialogDetailVisible" :append-to-body="true" title="导入失败" width="40%" class="errorMessageList">
      <div v-for="(item,index) in failList" :key="index">
        <p>
          <span>{{ item['type_name'] }}</span>
        </p>
        <p>
          <span v-for="( temp, tempIndex ) in item.row_list" :key="tempIndex" class="detail">【第{{ temp }}行】</span>
        </p>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="dialogDetailVisible = false">我知道了</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import { GetBaseDataByCodetype } from '@/api/common'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import waves from '@/directive/waves' // Waves directive
import {
  GetCompensationManagementList, // 追踪管理列表查询
  ExportompensationTrackingList, // 导出赔付追踪列表
  GetLogisticsList, // 查询责任方
  GetWarehouseList, // 关联仓库
  GetCreateUserList, // 关联负责人
  AffirmCompensationTracking, // 确认和批量确认
  CancelCompensationTracking, // 取消喝批量取消
  GetShopList, // 查询店铺
  ImportCompensationTracking // 批量建赔付单
} from '@/api/compensation/CompensationTrack'
import UploadFile from '@/components/UploadFile'

export default {
  name: 'CompensationTrack',
  components: {
    // 组件的引用
    AdvancedSearch,
    CommonTable,
    UploadFile
  },
  directives: {
    waves
  },
  props: {
    // 父辈向子辈传参
  },
  data() {
    return {
      listQuery: {
        page_size: 50,
        page_no: 1,
        compensation_type: '',
        com_status: '',
        compensation_no: '',
        warehouse_no: '',
        src_no: '',
        delivery_logistics: '',
        create_user: '',
        // 售后类型
        aftersales_type: '',
        shop_no: ''
      },
      formdata: {
        aftersales_type: ''
      },
      dialogFormVisible: false,
      dialogDetailVisible: false,
      failList: [],
      submitSaveLoading: false,
      exampleFile: process.env.BASE_CDN_API + '/erpapi/Uploads/20220523/赔付单导入模板_13905733-eae8-4f8b-93e6-81980568ffe8.xlsx',
      shopNo_Arr: [],
      shop_arr: [],
      time_data: '',
      month_data: '',
      payTypeList: [],
      // 赔付类型
      TrackingTypeArr: [],
      TrackingStatusArr: [],
      TrackingAfterTypeArr: [],
      // 表格数据
      list: [],
      multipleSelection: [],
      total: 0,
      field_conf: {},
      listLoading: false,
      confirmLoading: false,
      cancelLoading: false,
      getLogistics_arr: [],
      warehouse_arr: [],
      createUser_Arr: [],
      btnPrev: false,
      btnNext: false,
      excelFlag: false,
      rules: {
        aftersales_type: [{ required: true, message: '请选择售后类型', trigger: 'change' }],
        file_path: [
          { required: true, message: '请上传文件', trigger: 'change' }
        ]
      }
    }
  },
  computed: {
    // 默认时间 默认显示上个月到当前月
    timeDefault() {
      const date = new Date()
      // 通过时间戳计算
      let defalutStartTime = date.getTime() - 30 * 24 * 3600 * 1000 // 转化为时间戳
      let defalutEndTime = date.getTime()
      const startDateNs = new Date(defalutStartTime)
      const endDateNs = new Date(defalutEndTime)
      // 月，日 不够10补0
      defalutStartTime = startDateNs.getFullYear() + '-' + (startDateNs.getMonth() + 1 >= 10 ? startDateNs.getMonth() + 1 : '0' + (startDateNs.getMonth() + 1))
      defalutEndTime = endDateNs.getFullYear() + '-' + (endDateNs.getMonth() + 1 >= 10 ? endDateNs.getMonth() + 1 : '0' + (endDateNs.getMonth() + 1))
      return [defalutStartTime, defalutEndTime]
    }
  },
  watch: {
    // 监测变化
  },
  created() {
    // 实例被创建之后时干些事情
    this.month_data = this.timeDefault
    this.$set(this.listQuery, 'compensation_date_start', (this.month_data && this.month_data[0]) || '')
    this.$set(this.listQuery, 'compensation_date_end', (this.month_data && this.month_data[1]) || '')
  },

  mounted() {
    // 页面进入时加载内容时干些事情
    this.getInfo()
    this.GetLogisticsList()
    this.GetWarehouseList()
    this.GetCreateUserList()
    this.GetShopList()
    this.getList()
  },
  updated() {
    // 页面更新时干些事情
  },
  destroyed() {
    // 页面销毁时干些事情
  },
  activated() {
    // this.getList()
  },
  methods: {
    // 方法
    checkPermissionByMeta,
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    getList() {
      this.listLoading = true
      if (this.shopNo_Arr) {
        this.listQuery.shop_no = this.shopNo_Arr.toString()
      }
      GetCompensationManagementList(this.listQuery).then(res => {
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
    },

    handleDownload(type) {
      this.excelFlag = true
      this.listQuery.export_type = type
      if (this.shopNo_Arr) {
        this.listQuery.shop_no = this.shopNo_Arr.toString()
      }
      ExportompensationTrackingList(this.listQuery).then(res => {
        if (res.data.res_status_code === '0') {
          this.excelFlag = false
          window.open(res.data.res_content)
        } else {
          this.$message.error(res.data.res_message)
          this.excelFlag = false
        }
      })
    },

    // 查询责任方
    GetLogisticsList() {
      GetLogisticsList().then(res => {
        if (res.data.res_status_code === '0') {
          this.getLogistics_arr = res.data.res_content
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    // 关联仓库
    GetWarehouseList() {
      GetWarehouseList().then(res => {
        if (res.data.res_status_code === '0') {
          this.warehouse_arr = res.data.res_content
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    // 获取店铺
    GetShopList() {
      GetShopList().then(res => {
        if (res.data.res_status_code === '0') {
          this.shop_arr = res.data.res_content
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    // 查询关联负责人
    GetCreateUserList() {
      GetCreateUserList().then(res => {
        if (res.data.res_status_code === '0') {
          this.createUser_Arr = res.data.res_content
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    clearQuery() {
      this.shopNo_Arr = []
      this.$refs['searchForm'].resetFields()
    },
    changeTime() {
      this.$set(this.listQuery, 'create_time_start', (this.time_data && this.time_data[0]) || '')
      this.$set(this.listQuery, 'create_time_end', (this.time_data && this.time_data[1]) || '')
      // this.handleFilter();
    },
    // 选择月份
    changeMonth() {
      this.$set(this.listQuery, 'compensation_date_start', (this.month_data && this.month_data[0]) || '')
      this.$set(this.listQuery, 'compensation_date_end', (this.month_data && this.month_data[1]) || '')
    },
    async getInfo() {
      // 赔付类型
      await this.handleGetBaseDataByCodetype('CompensationTrackingType', 'TrackingTypeArr')
      // 赔付状态
      await this.handleGetBaseDataByCodetype('CompensationTrackingStatus', 'TrackingStatusArr')
      await this.handleGetBaseDataByCodetype('CompensationTrackingAfterType', 'TrackingAfterTypeArr')
    },
    async handleGetBaseDataByCodetype(codetype, obj) {
      await GetBaseDataByCodetype({ codetype }).then(res => {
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
    selectInit(row, index) {
      return true
    },
    handleCreate() {
      this.$router.push({
        path: 'AddCompensationTrack',
        query: {
          t: +new Date(),
          backUrl: 'compensationTrack'
        }
      })
    },

    handleOpenDetail(obj) {
      this.list.forEach((item, index) => {
        if (obj.id === item.id) {
          this.listindex = index
        }
      })
      const arr = this.$getMenuChangeToStatus(this.list.length, this.listQuery.page_no, this.listQuery.page_size, this.listindex, this.total)
        ;[this.btnPrev, this.btnNext] = arr
      this.$router.push({
        path: 'compensationTrackDetail',
        query: {
          id: obj.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          backUrl: 'compensationTrack'
        }
      })
    },
    // 批量取消赔付
    handleBatchCancel() {
      if (this.multipleSelection.length === 0) {
        return this.$message({
          type: 'error',
          message: '请先勾选要批量取消赔付的数据',
          duration: '2000'
        })
      }
      const statusFlag = this.multipleSelection.every(item => {
        // eslint-disable-next-line eqeqeq
        return item.com_status === 0 || item.com_status === -1 || item.com_status === 5 || item.com_status === 7
      })
      console.log(statusFlag)
      if (!statusFlag) {
        return this.$message({
          type: 'error',
          message: '只有草稿状态，待计算状态，已确认状态，已确认待计算状态才能批量取消赔付',
          duration: '2000'
        })
      }
      const id_list = []
      this.multipleSelection.forEach(item => {
        id_list.push({ id: item.id })
      })
      this.updateCancel(id_list)
    },
    // 批量取消
    updateCancel(id_list) {
      this.$confirm('确定批量取消赔付吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.cancelLoading = true
          CancelCompensationTracking(id_list).then(res => {
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '批量确认成功'
              })
              this.cancelLoading = false
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        })
        .catch(() => {})
    },

    handleBatchConfirm() {
      if (this.multipleSelection.length === 0) {
        return this.$message({
          type: 'error',
          message: '请先勾选要批量确认的数据',
          duration: '2000'
        })
      }
      const statusFlag = this.multipleSelection.every(item => {
        // eslint-disable-next-line eqeqeq
        return item.com_status === -1 || item.com_status === 0
      })
      console.log(statusFlag)
      if (!statusFlag) {
        return this.$message({
          type: 'error',
          message: '只有草稿状态和待计算状态才能批量确认',
          duration: '2000'
        })
      }
      const id_list = []
      this.multipleSelection.forEach(item => {
        id_list.push({ id: item.id })
      })
      this.updateSubmit(id_list)
    },

    updateSubmit(id_list) {
      this.$confirm('确定批量确认吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.confirmLoading = true
          AffirmCompensationTracking(id_list).then(res => {
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '批量确认成功'
              })
              this.confirmLoading = false
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        })
        .catch(() => {})
    },

    getSelectionData(val) {
      this.multipleSelection = val
      console.log(this.multipleSelection)
    },

    // 批量建单
    handleBatchInport() {
      this.$set(this.formdata, 'file_path', '')
      this.$set(this.formdata, 'aftersales_type', '')
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['formdata'].resetFields()
      })
    },

    // 上传文件
    changeFile(i) {
      this.$set(this.formdata, 'file_path', i)
    },

    // 批量建赔付单
    submitSave() {
      this.$refs['formdata'].validate(valid => {
        if (valid) {
          this.submitSaveLoading = true
          ImportCompensationTracking({
            file_path: this.formdata.file_path,
            aftersales_type: this.formdata.aftersales_type
          }).then(response => {
            this.submitSaveLoading = false
            const { res_content } = response.data
            if (response.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '导入成功'
              })
              this.dialogFormVisible = false
              this.getList()
            } else if (response.data.res_status_code === '99999') {
              if (res_content) {
                if (Object.prototype.toString.call(res_content) === '[object Array]') {
                  this.failList = res_content
                  if (this.failList.length > 0) {
                    this.dialogDetailVisible = true
                  }
                } else {
                  this.$message({
                    type: 'error',
                    message: res_content,
                    duration: 0,
                    showClose: true
                  })
                }
              }
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          }).catch(res => {
          })
        }
      })
    }

  }
}
</script>
<style scoped lang="scss"></style>
