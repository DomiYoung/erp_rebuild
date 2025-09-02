<!--
 * @Descripttion: 广告列表
 * @Author: etong
 * @Date: 2022-04-22 10:39:10
 * @LastEditors: yangtao yangtao@shjinjia.com.cn
 * @LastEditTime: 2023-12-15 18:45:15
-->
<template>
  <div id="specificID" class="app-container padding-10-container">
    <el-tabs v-model.trim="activeName" type="card" @tab-click="handleTabClick">
      <el-tab-pane label="广告列表" name="AllList">
        <keep-alive>
          <CommonList v-if="activeName=='AllList'" ref="commonList" :table-height="tableHeight" :offset-y="offsetY" :module-prop="modules" :model-code="'AllList'" >
            <template slot="listTopRightOprSlots">
              <el-button v-if="checkPermissionByMeta('createPower',this.$route.meta.page_functions)=='9'" class="filter-item primary-btn hasIcon-btn" round type="primary" icon="el-icon-plus" @click="handleOpenDialog">新建</el-button>
              <el-button
                v-waves
                v-if="checkPermissionByMeta('exportPower',this.$route.meta.page_functions)=='9'"
                class="filter-item hasIcon-btn"
                round
                type="default"
                icon="el-icon-download"
                @click="handleExport">导出</el-button>
            </template>
          </CommonList>
        </keep-alive>
      </el-tab-pane>
      <el-tab-pane label="待发布广告" name="ExectingList">
        <keep-alive>
          <CommonList v-if="activeName=='ExectingList'" ref="commonList" :table-height="tableHeight" :offset-y="offsetY" :module-prop="modules" :model-code="'ExectingList'" />
        </keep-alive>
      </el-tab-pane>
      <el-tab-pane label="待验收广告" name="FinanceList">
        <keep-alive>
          <CommonList v-if="activeName=='FinanceList'" ref="commonList" :table-height="tableHeight" :offset-y="offsetY" :module-prop="modules" :model-code="'FinanceList'" @rightMenuOperation="rightMenuOperation" >
            <template slot="oprMultipleTopBtns">
              <el-button v-waves round class="filter-item hasIcon-btn" @click="createAdAcceptance('batch')">发起验收</el-button>
            </template>
            <template slot="contextMenuItemSlots">
              <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="createAdAcceptance()">
                <span>发起验收</span>
              </el-dropdown-item>
            </template>
          </CommonList>
        </keep-alive>
      </el-tab-pane>
      <el-tab-pane label="超时未发布广告" name="TimeOutList">
        <keep-alive>
          <CommonList v-if="activeName=='TimeOutList'" ref="commonList" :table-height="tableHeight" :offset-y="offsetY" :module-prop="modules" :model-code="'TimeOutList'" />
        </keep-alive>
      </el-tab-pane>
    </el-tabs>
    <el-dialog :visible.sync="dialogVisiblePromotion" :append-to-body="true" :close-on-click-modal="false" title="新建推广" width="80%" >
      <CreatePromotion ref="CreatePromotion" operation-type="1" @handleCloseDialog="handleCloseDialog" />
    </el-dialog>
    <el-dialog :close-on-click-modal="false" :visible.sync="dialogFormVisibleAcceptance" :append-to-body="true" title="确认发起验收" width="400px">
      <el-form ref="ruleForm" :rules="ruleForm" :model="formdata" label-position="right" label-width="80px">
        <el-form-item label="入账月份" prop="ad_bill_time">
          <el-date-picker
            v-model.trim="formdata.ad_bill_time"
            :picker-options="pickerOptions"
            type="month"
            placeholder="选择月"
            style="width:100%;"
            value-format="yyyy-MM" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleAcceptance = false">取消</el-button>
        <el-button :loading="acceptanceBtnLoading" type="primary" @click="submitForm">确认</el-button>
      </div>
    </el-dialog>
    <Approvedepartment ref="approvedepartment" @DepIdFunc="DepIdFunc" />
  </div>
</template>
<script>
import Approvedepartment from '@/components/Approvedepartment'
import CommonList from '@/views/commonPage/commonList'
import CreatePromotion from '@/views/advertising/components/CreatePromotion'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import FormApis from '@/api/commonPage/commonForm.js'
import waves from '@/directive/waves'
import {
  GetBaseDataByCodetype
} from '@/api/common'

export default {
  name: 'AdvertisingList',
  directives: { waves },
  components: {
    CommonList,
    CreatePromotion,
    Approvedepartment
  },
  data() {
    return {
      activeName: 'AllList',
      modules: 'hr',
      dialogVisiblePromotion: false,
      activeTableRow: {},
      offsetY: 80,
      dialogFormVisibleAcceptance: false,
      formdata: {},
      acceptanceType: '',
      acceptanceBtnLoading: false,
      ruleForm: {
        ad_bill_time: [{ required: true, message: '请选择入账月份', trigger: 'change' }]
      },
      tableHeight: 0, // 初始高度
      check_time: '',
      pickerOptions: {
        disabledDate: time => {
          return this.disabledDate(time)
        }
      }
    }
  },
  mounted() {
    this.$nextTick(() => {
      this.resizeTable()
    })
    // 监听窗口调整大小事件
    window.addEventListener('resize', this.resizeTable)
  },
  beforeDestroy() {
    // 移除窗口调整大小事件监听
    window.removeEventListener('resize', this.resizeTable)
  },
  created() {
    this.getInfo()
  },

  methods: {
    checkPermissionByMeta,

    // 计算列表高度方法
    resizeTable() {
      // 获取到 el-table 距离视口顶部的距离
      const table = this.$refs.commonList.$el
      const offsetTop = table.getBoundingClientRect().top
      // 设置 el-table 的高度为 视口高度 - el-table 顶部偏移量 - 底部的 10px
      this.tableHeight = window.innerHeight - offsetTop - 95
    },

    // tab页切换事件
    handleTabClick(tab, event) {
      this.$nextTick(() => {
        this.resizeTable()
      })
    },

    // 获取数据源
    getInfo() {
      // 获取配置的每月关账时间
      GetBaseDataByCodetype({
        codetype: 'ad_hr_account_time'
      }).then(
        res => {
          if (res.data.res_status_code === '0') {
            this.check_time = res.data.res_content[0] ? res.data.res_content[0].name : ''
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        }
      )
    },

    disabledDate(time) {
      const date = new Date()
      const year = date.getFullYear()
      const month = this.getMonth(date.getMonth() + 1)
      let lastYear = date.getFullYear()
      let lastMonth = this.getMonth(date.getMonth())
      const timeyear = time.getFullYear()
      const timemonth = this.getMonth(time.getMonth() + 1)
      if (lastMonth === 0) {
        lastYear--
        lastMonth = 12
      }
      const nowDate = year.toString() + month.toString()
      const lastMonthDate = lastYear.toString() + lastMonth.toString()
      const elTimeData = timeyear.toString() + timemonth.toString()
      // 判断当前日是否超过每月配置的关账时间
      if (new Date().getDate() > this.check_time) {
        // 超出时，可选开始月份为当月
        return elTimeData < nowDate
      } else {
        // 未超出时，可选开始月份为上月
        return elTimeData < lastMonthDate
      }
    },

    getMonth(month) {
      if (month >= 1 && month <= 9) {
        // 如果是1月到9月就要在前面补上一个0
        month = '0' + month
      }
      return month
    },

    // 新建推广
    handleOpenDialog() {
      this.dialogVisiblePromotion = true
      this.$nextTick(() => {
        this.$refs.CreatePromotion && this.$refs.CreatePromotion.handleInit({})
      })
    },

    // 导出
    handleExport() {
      this.$refs.commonList.handleExport()
    },

    // 关闭弹框
    handleCloseDialog(type) {
      this.dialogVisiblePromotion = false
      if (type !== 'cancel') {
        this.$refs.commonList && this.$refs.commonList.getList()
      }
    },

    // 发起验收
    createAdAcceptance(type) {
      const all = this.$refs['commonList'].multipleData.every(item => item.ad_bill_time)
      this.$set(this, 'acceptanceType', type)
      // 勾选数据全部都有入账月份，无需打开弹框填写入账月份
      if (!all) {
        this.dialogFormVisibleAcceptance = true
        const formdata = {
          ad_bill_time: ''
        }
        this.$set(this, 'formdata', formdata)
        this.$nextTick(() => {
          this.acceptanceBtnLoading = false
          this.$refs['ruleForm'].clearValidate()
        })
      } else {
        this.applyAccept()
      }
    },

    // 确认发起验收
    submitForm() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          this.applyAccept()
        }
      })
    },

    // 发起验收
    applyAccept(department_id) {
      let idsModels = ''
      if (this.acceptanceType == 'batch') {
        const multipleSelection = this.$refs['commonList'].multipleData
        idsModels = multipleSelection.map(item => item.id).join(',')
      } else {
        idsModels = this.activeTableRow.id
      }
      const formData = {
        docModel: 'AdAcceptanceModule',
        'formData': JSON.stringify({
          idsModels,
          ad_bill_time: this.formdata.ad_bill_time || '',
          department_id
        })
      }
      const params = {
        module: this.modules,
        params: { ...formData }
      }
      this.acceptanceBtnLoading = true
      FormApis.SaveDocument(params).then(res => {
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          this.$refs.commonList && this.$refs.commonList.getList()
        } else if (+res.data.res_status_code === 99099) {
        // 找不到上级审批人，调用选择部门组件
          this.$refs.approvedepartment.getDepartmentList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      }).finally(() => {
        this.acceptanceBtnLoading = false
        this.dialogFormVisibleAcceptance = false
      })
    },

    DepIdFunc(data) {
      this.applyAccept(data) // 选择的部门id
    },

    // 右键操作
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    }
  }
}
</script>
<style scoped lang="scss">

#specificID {
  padding: 20px;
    background-color: #ffffff !important;
}
</style>
