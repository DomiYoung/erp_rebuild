<template>
  <div class="">
    <CommonList
      ref="commonList"
      :select-init="selectInit"
      :table-height="height-80"
      module-prop="erp"
      doc-model-prop="LogisticsStopArea"
      @getMulitleData="getMulitleData"
    >
      <template slot="listTopRightOprSlots">
        <el-button
          v-waves
          class="filter-item primary-btn hasIcon-btn"
          type="primary"
          icon="el-icon-plus"
          round
          @click="handleCreate(0)">新增</el-button>
        <el-button
          v-waves
          class="filter-item primary-btn hasIcon-btn"
          type="primary"
          icon="el-icon-plus"
          round
          @click="handleCreate(1)">批量新增</el-button>
          <!-- <Log
          :in-dialog="true"
          :is-custom="true"
          :custom-data="customData"
          :is-low-code-type="true"
          title="操作日志"
          show-type="button" /> -->
      </template>
      <template slot="oprMultipleTopBtns">
        <el-button
          v-waves
          class="filter-item primary-btn hasIcon-btn"
          type="primary"
          round
          icon="el-icon-open"
          @click="handleMultiSet(multipleData, 0)">批量启用</el-button>
        <el-button
          v-waves
          class="filter-item hasIcon-btn"
          type="danger"
          icon="el-icon-turn-off"
          round
          @click="handleMultiSet(multipleData, 1)">批量禁用</el-button>
      </template>
      <template slot-scope="slotProps" slot="contextMenuListSlots">
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
          @click.native="handleEdit(slotProps.scopeRow)">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-s-promotion"
          @click.native="handleStatus(slotProps.scopeRow)">
          <span>{{ slotProps.scopeRow.stop_status=='0'?'停用':'启用' }}</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-delete"
          @click.native="handleDel(slotProps.scopeRow)">
          <span>删除</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log
            :in-dialog="true"
            :is-custom="true"
            :custom-data="customData"
            :is-low-code-type="true"
            :id="slotProps.scopeRow.id"
            title="操作日志"
            show-type="text" />
        </el-dropdown-item>
      </template>
    </CommonList>
    <!-- 新增 修改 -->
    <el-dialog
      :title="dialogStatus=='0'?(isBatchAdd?'批量新增':'新增'):'修改'"
      :visible.sync="dialogFormVisible"
      :append-to-body="true">
      <el-form
        ref="send"
        :rules="rules"
        :model="formdata"
        label-position="right"
        label-width="150px">
        <el-form-item v-if="isBatchAdd" label="下载模板">
          <!-- <a :href="exampleFile" target="view_window">
          <i class="el-icon-document"></i>下载模板</a> -->
          <TemplateLink template-code="logistics_stop_area" />
        </el-form-item>
        <el-form-item label="仓库" prop="warehouse_no">
          <el-select
            v-trim
            v-model="formdata.warehouse_no"
            :multiple="!!isBatchAdd"
            placeholder="请选择仓库"
            filterable
            style="width: 100%;">
            <el-option
              v-for="item in logisticsList"
              :key="item.warehouse_no"
              :label="item.warehouse_name"
              :value="item.warehouse_no"/>
          </el-select>
        </el-form-item>
        <el-form-item v-if="!isBatchAdd" label="省市区" prop="city_name">
          <el-input
            v-trim
            v-model="formdata.city_name"
            placeholder="请输入省市区"/>
        </el-form-item>
        <el-form-item v-if="!isBatchAdd" label="街道" prop="street_name">
          <el-input
            v-trim
            v-model="formdata.street_name"
            placeholder="请输入街道名"/>
        </el-form-item>
        <el-form-item v-if="!isBatchAdd" label="商品名" prop="goods_name">
          <el-input
            v-trim
            v-model="formdata.goods_name"
            placeholder="请输入商品名(例如：防晒喷雾，压力罐)"/>
        </el-form-item>
        <el-form-item label="停用时间范围" prop="time">
          <el-date-picker
            v-trim
            v-model="formdata.time"
            type="datetimerange"
            unlink-panels
            value-format="yyyy-MM-dd HH:mm:ss"
            range-separator="至"
            style="vertical-align: middle;"
            start-placeholder="停用开始时间"
            end-placeholder="停用结束时间"/>
        </el-form-item>
        <el-form-item label="申请备注" prop="remark">
          <el-input
            v-trim
            :rows="3"
            v-model="formdata.remark"
            type="textarea"
            placeholder="请输入备注"/>
        </el-form-item>
        <el-form-item v-if="isBatchAdd" prop="file_url" label="导入停用信息">
          <UploadFile
            id="logo"
            :files="formdata.file_url"
            :accepted-files="'.xlsx,'"
            :max-files="1"
            @changeFile="changeFile"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button
          type="primary"
          @click="submitApply()">
          保存
        </el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import CommonTable from '@/components/CommonTable'
import waves from '@/directive/waves' // Waves directive
import Log from '@/components/Log'
import {
  SaveLogisticsStopArea,
  SetLogisticsStopArea, // 停启用
  DelLogisticsStopArea, // 删除
  GetLogisticsStopWarehouseList // 仓库
} from '@/api/system'
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import UploadFile from '@/components/UploadFile'
import { isArray } from 'lodash'
import TemplateLink from '@/components/UploadTemplate/link'

export default {
  name: 'LogisticsListLowcode',
  components: {
    CommonList,
    CommonTable,
    Log,
    Pagination,
    Contextmenu,
    UploadFile,
    TemplateLink
  },
  directives: {
    waves
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      docModel: 'LogisticsStopArea',
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        stop_status: ''
      },
      customData: {
        serviceCode: 'erp',
        table: 'logistics_stop_area_tbl'
      }, // 日志查询参数
      formdata: {},
      dialogFormVisible: false, // 新增修改弹框显示隐藏
      listLoading: true, // 加载loading
      logisticsList: [],
      dialogStatus: 0, // 0新增，1修改
      isBatchAdd: 0, // 0 单个新增 1 批量新增
      multipleData: [] // 明细表多选数据exampleFile:
    }
  },
  computed: {
    rules: function() {
      const rules = {
        warehouse_no: [
          {
            required: true,
            message: '请选择仓库',
            trigger: 'change'
          }
        ],
        city_name: [
          {
            required: true,
            message: '请输入省市区',
            trigger: 'blur'
          }
        ],
        time: [
          {
            required: true,
            message: '请选择时间',
            trigger: 'change'
          }
        ],
        file_url: [
          {
            required: true,
            message: '请上传文件',
            trigger: 'change'
          }
        ]
      }
      return rules
    }
  },
  watch: {

  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getInfo()
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {

  },
  methods: {
    parseTime,
    /**
     * @description: 重载列表数据
     * @return {*}
     */
    handleFilter() {
      this.$refs['commonList'] && this.$refs['commonList'].handleFilter()
    },
    getInfo() {
      // 获取新建 修改中的仓库数据源
      GetLogisticsStopWarehouseList().then(response => {
        if (response.data.res_status_code == 0) {
          this.logisticsList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 新增
     * @param {*} type 0 单个新增 1 批量新增
     * @return {*}
     */
    handleCreate(type) {
      this.dialogFormVisible = true
      this.isBatchAdd = type
      this.formdata = {}
      this.dialogStatus = 0
      this.$nextTick(() => {
        this.$refs['send'].clearValidate()
      })
    },
    /**
     * @description: 删除
     * @param {*} row
     * @return {*}
     */
    handleDel(row) {
      const item = Object.assign({}, row)
      DelLogisticsStopArea({
        id: item.id
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '操作成功'
          })
          this.handleFilter()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 保存
    submitApply() {
      this.$refs['send'].validate(valid => {
        if (valid) {
          const formdata = Object.assign({}, this.formdata)
          formdata['isBatchAdd'] = !!this.isBatchAdd
          const warehouse_no = formdata['warehouse_no']
          formdata['warehouse_no'] = (warehouse_no.length > 0 && isArray(warehouse_no)) ? warehouse_no.join(',') : warehouse_no

          if (this.formdata.time && this.formdata.time.length > 0) {
            formdata.start_time = this.formdata.time[0]
            formdata.end_time = this.formdata.time[1]
          } else {
            formdata.start_time = ''
            formdata.end_time = ''
          }
          SaveLogisticsStopArea(formdata).then(response => {
            if (+response.data.res_status_code == 0) {
              this.dialogFormVisible = false
              this.$message({
                type: 'success',
                message: '操作成功'
              })
              this.handleFilter()
              this.$set(this.formdata, 'file_url', '')
              // 重置表单验证
              this.$nextTick(() => {
                this.$refs['send'].clearValidate()
              })
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        }
      })
    },
    /**
     * @description: 修改
     * @param {*} row
     * @return {*}
     */
    handleEdit(row) {
      this.isBatchAdd = 0
      this.formdata = Object.assign({}, row)
      this.$set(this.formdata, 'time', [row.start_time.replace(/T/, ' '), row.end_time.replace(/T/, ' ')])
      this.dialogFormVisible = true
      this.dialogStatus = 1
    },
    /**
     * @description: 停用启用
     * @param {*} row
     * @return {*}
     */
    handleStatus(row) {
      const item = Object.assign({}, row)
      if (item.stop_status == 0) {
        item.stop_status = 1
      } else if (item.stop_status == 1) {
        item.stop_status = 0
      }
      this.statusOperate(item.id, item.stop_status)
    },
    /**
     * @description: 批量启用停用
     * @param {*} data 勾选数据
     * @param {*} status
     * @return {*}
     */
    handleMultiSet(data, status) {
      const ids = data.length > 0 ? data.map(item => item.id).join(',') : data[0].id
      this.statusOperate(ids, status)
    },
    /**
     * @description: 状态修改操作
     * @param {*} ids 修改的数据Id
     * @param {*} stop_status 状态
     * @return {*}
     */
    statusOperate(ids, stop_status) {
      SetLogisticsStopArea({
        ids: ids,
        status: stop_status
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '操作成功'
          })
          this.handleFilter()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description:
     * @param {*} path 文件路径
     * @return {*}
     */
    changeFile(path) {
      this.$set(this.formdata, 'file_url', path)
    },
    /**
     * @description: 复选初始化
     * @param {*} row
     * @param {*} index
     * @return {*}
     */
    selectInit(row, index) {
      if (this.multipleData.length <= 0) {
        return true
      }
      const chooseStatus = this.multipleData.length > 0 && this.multipleData[0].stop_status
      return +row.stop_status === +chooseStatus
    },
    /**
     * @description: 获取多选的值
     * @param {*} data
     * @return {*}
     */
    getMulitleData(data) {
      this.multipleData = data
    }

  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>
  .padding-10-container.app-container {
    padding: 0;
    height: 100%;
  }
</style>
