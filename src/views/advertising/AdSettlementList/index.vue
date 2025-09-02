<!--
 * @Descripttion: 广告结算单
 * @Author: etong
 * @Date: 2022-03-17 17:26:57
 * @LastEditors: WangQi
 * @LastEditTime: 2023-02-27 10:51:28
-->
<template>
  <div>
    <CommonList ref="commonList" :module-prop="module" :doc-model-prop="docModel" @rightMenuOperation="rightMenuOperation">
      <template slot="listTopRightOprSlots">
        <el-button
          v-waves
          class="filter-item primary-btn hasIcon-btn"
          round
          type="primary"
          icon="el-icon-plus"
          @click="handleCreateSettlementSheet()">生成结算单</el-button>
      </template>
      <template slot="oprMultipleTopBtns">
        <el-button v-waves round class="filter-item hasIcon-btn" @click="handleAddSetSettlement()">发送账单</el-button>
        <el-button v-waves round class="filter-item hasIcon-btn" @click="handleBatchDelSettlement()">批量删除</el-button>
        <el-button v-waves :loading="exportBtnLoading" round class="filter-item hasIcon-btn" @click="handleBatchExportSettlement()">批量下载</el-button>

      </template>
      <template slot="contextMenuItemSlots" slot-scope="slotProps">
        <el-dropdown-item size="mini" icon="el-icon-download" @click.native="handleDownload(slotProps)">
          <span>下载账单</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.settlement_status===3&&activeTableRow.hr_invoice_status==='N'&&activeTableRow.hr_pay_status==='N'" size="mini" icon="el-icon-edit-outline" @click.native="handleDeApproval()">
          <span>反审核</span>
        </el-dropdown-item>
      </template>
    </CommonList>
    <el-dialog :close-on-click-modal="false" :visible.sync="dialogVisibleSetSettlement" :append-to-body="true" title="生成结算单" width="400px">
      <el-form ref="ruleForm" :rules="ruleForm" :model="formdata" label-position="right" label-width="80px">
        <el-form-item label="红人昵称">
          <el-select v-trim v-model="formdata.hr_id" :remote-method="remoteMethod" remote clearable filterable placeholder="红人昵称" style="width: 100%;">
            <el-option v-for="item in redList" :key="item.id" :label="item.nick_name" :value="item.id"/>
          </el-select>
        </el-form-item>
        <el-form-item label="账期" prop="settlement_date">
          <el-date-picker
            v-model.trim="formdata.settlement_date"
            type="month"
            placeholder="选择月"
            style="width:100%;"
            value-format="yyyy-MM" />
        </el-form-item>
        <div style="color:red" class="text-right">注意：红人昵称不填即全量生成</div>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleSetSettlement = false">取消</el-button>
        <el-button :loading="setSettlementBtnLoading" type="primary" @click="submitForm">确认</el-button>
      </div>
    </el-dialog>
    <el-dialog :close-on-click-modal="false" :visible.sync="dialogSendBillVisible" :append-to-body="true" title="提示" width="60%">
      <div class="mg_bom_10">此操作将会给以下红人发送邮件，确认操作？</div>
      <el-form v-loading="sendBillLoading" ref="sendBill" :model="sendBillFormdata">
        <el-table
          ref="table1"
          :key="1"
          :data="sendBillFormdata.list"
          border
          fit
          stripe
          highlight-current-row
          height="600"
          style="width: 100%;"
          header-cell-class-name="headerstyle2"
          class="tableStyle3">
          <template>
            <el-table-column label="操作" prop="" align="left" width="40">
              <template slot-scope="scope">
                <span v-if="sendBillFormdata.list.length>1" class="el-icon-delete addcolor cp" @click="handleDeleteRecord(scope.$index,scope.row)"></span>
              </template>
            </el-table-column>
            <el-table-column label="红人" prop="hr_name" align="left" width="100" show-overflow-tooltip/>
            <el-table-column label="账期" prop="settlement_date_str" align="left" width="60"/>
            <el-table-column label="邮箱" prop="addressee_email" align="left" width="160"/>
            <el-table-column label="邮件话术" prop="email_body" align="left">
              <template slot-scope="scope">
                <el-input v-model="scope.row.email_body" type="textarea" class="w100" rows="21" />
              </template>
            </el-table-column>
          </template>
        </el-table>
      </el-form>

      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogSendBillVisible = false">取消</el-button>
        <el-button :loading="sendBillBtnLoading" :disabled="sendBillFormdata.list.length===0" type="primary" @click="submitSendBill()">确定</el-button>
      </div>
    </el-dialog>

  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import Api from '@/api/advertising/adSettlement'
import { GetCelebrityByCondition } from '@/api/common'
import waves from '@/directive/waves'
import { exportBlob } from '@/utils/index'
export default {
  name: 'AdSettlementList',
  components: {
    CommonList
  },
  directives: {
    waves
  },
  data() {
    return {
      module: 'hr',
      docModel: 'AdSettlementModule',
      dialogVisibleSetSettlement: false,
      dialogSendBillVisible: false,
      setSettlementBtnLoading: false,
      formdata: {},
      redList: [],
      sendBillFormdata: {
        list: []
      },
      sendBillLoading: false,
      sendBillBtnLoading: false,
      exportBtnLoading: false,
      activeTableRow: {},
      ruleForm: {
        settlement_date: [{ required: true, message: '请选择账期', trigger: 'change' }]
      }
    }
  },

  methods: {
    exportBlob,
    // 打开生成结算单弹框
    handleCreateSettlementSheet() {
      this.dialogVisibleSetSettlement = true
      this.formdata = {
        hr_id: undefined,
        settlement_date: ''
      }
      this.$set(this, 'redList', [])
      this.$nextTick(() => {
        this.$refs['ruleForm'].clearValidate()
      })
    },
    // 确认生成结算单
    submitForm() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          this.setSettlementBtnLoading = true
          Api.CreateSettlementSheet({ ...this.formdata }).then(res => {
            if (res.data.res_status_code === '0') {
              this.dialogVisibleSetSettlement = false
              this.$message({
                type: 'success',
                message: '操作成功！'
              })
              this.$refs.commonList && this.$refs.commonList.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
            this.setSettlementBtnLoading = false
          })
        }
      })
    },
    // 打开发送账单弹框
    handleAddSetSettlement() {
      const multipleList = this.$refs['commonList'].multipleData
      const settlementList = multipleList.filter(item => item.settlement_status === 3) || []
      if (settlementList.length < multipleList.length) {
        return this.$message.warning('勾选结算单状态全部已完成才可发送账单')
      }
      this.dialogSendBillVisible = true
      this.sendBillLoading = true
      this.sendBillBtnLoading = false
      const ids = multipleList.map(item => { return item.id }).join(',')
      Api.GetSendEmailDatas({ settlement_ids: ids }).then(res => {
        this.sendBillLoading = false
        if (res.data.res_status_code === '0') {
          this.$set(this.sendBillFormdata, 'list', res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 批量删除
    handleBatchDelSettlement() {
      const multipleData = this.$refs['commonList'].multipleData
      const flag = multipleData.every((item) => {
        return item.settlement_status === 0
      })
      if (!flag) {
        return this.$message.error('草稿状态才可批量删除')
      }
      this.$confirm('确认删除？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            const idList = multipleData.map(item => { return item.id })
            instance.confirmButtonLoading = true
            Api.DelSettlement({ idList: idList }).then(res => {
              if (+res.data.res_status_code === 0) {
                this.$message({
                  type: 'success',
                  message: '删除成功！'
                })
                this.refreshList()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              done()
              instance.confirmButtonLoading = false
            })
          } else {
            done()
          }
        }
      }).catch(() => {})
    },
    // 批量下载
    handleBatchExportSettlement() {
      const idList = this.$refs['commonList'].multipleData.map(item => { return item.id })
      this.exportBtnLoading = true
      Api.ExportSettlementBiz({ idList: idList }).then(res => {
        this.exportBtnLoading = false
        this.exportBlob(res)
        this.$refs['commonList'].closeFloatHeader()
      })
    },
    // 确认发送账单
    submitSendBill() {
      this.sendBillBtnLoading = true
      Api.SendAdSettlementEmail({ email_models: this.sendBillFormdata.list }).then(res => {
        this.dialogSendBillVisible = false
        this.sendBillBtnLoading = false
        if (res.data.res_status_code === '0') {
          this.refreshList()
          this.$message({
            type: 'success',
            message: '发送成功'
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 删除邮件
    handleDeleteRecord(index) {
      this.sendBillFormdata.list.splice(index, 1)
    },
    handleDownload(slotProps) {
      Api.ExportSettlementExcel({ id: slotProps.scopeRow.id }).then((res) => {
        this.exportFlag = false
        const { data, request: {
          responseURL
        }} = res
        if (res.data.res_status_code && res.data.res_status_code !== 0) {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '1000'
          })
        } else {
          const blob = new Blob([data])
          const disposition = decodeURI(res.headers['content-disposition'])
          // 从响应头中获取文件名称
          const fileName = disposition.substring(disposition.indexOf('filename*=') + 17, disposition.length)
          if ('download' in document.createElement('a')) {
          // 非IE下载
            const elink = document.createElement('a')
            elink.download = fileName || '文件出错'
            elink.style.display = 'none'
            elink.href = URL.createObjectURL(blob)
            document.body.appendChild(elink)
            elink.click()
            URL.revokeObjectURL(elink.href) // 释放URL 对象
            document.body.removeChild(elink)
          } else {
          // IE10+下载
            navigator.msSaveBlob(blob, fileName)
          }
        }
      })
    },
    remoteMethod(query) {
      if (query !== '') {
        GetCelebrityByCondition({
          nick_name: query
        }).then(res => {
          if (res.data.res_status_code == 0) {
            this.$set(this, 'redList', res.data.res_content)
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }
    },
    // 右键操作
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },
    // 反审核(已完成状态可操作)
    handleDeApproval() {
      this.$confirm('确认反审核？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            Api.CounterAuditHrSettlement({
              id: this.activeTableRow.id
            }).then(res => {
              if (res.data.res_status_code === '0') {
                this.$message({
                  type: 'success',
                  message: '操作成功！'
                })
                this.refreshList()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
            })
            done()
            instance.confirmButtonLoading = false
          } else {
            done()
          }
        }
      }).catch(() => {})
    },
    refreshList() {
      this.$refs.commonList && this.$refs.commonList.getList()
    }
  }
}
</script>
