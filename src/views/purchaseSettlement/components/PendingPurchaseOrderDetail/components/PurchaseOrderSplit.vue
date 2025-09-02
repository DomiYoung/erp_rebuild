<!-- PurchaseOrderSplit 采购详情拆单 -->
<template>
  <div>
    <el-dialog :visible.sync="visible" :append-to-body="true" :close-on-click-modal="false" title="拆分采购单" width="1200px">
      <el-form ref="form" :model="formdata">
        <el-row>
          <el-col :span="6">
            <el-form-item label="采购单号" prop="purchase_no">
              <span>{{ formdata.purchase_no }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="供应商" prop="provider_name">
              <span>{{ formdata.provider_name }}</span>
            </el-form-item>
          </el-col>
        </el-row>
        <el-table
          v-loading="listLoading"
          v-if="detail_list"
          ref="table"
          :key="1"
          :data="detail_list"
          class="tableStyle2"
          row-key="id"
          border
          fit
          stripe
          highlight-current-row
          @header-click="handleBatchEdits"
        >
          <el-table-column label="  " align="center" width="40" type="index" prop="index"/>
          <el-table-column label="货品编号" prop="wdt_spec_no" align="left" width="100"/>
          <el-table-column label="货品名称" prop="goods_name" align="left"/>
          <el-table-column label="箱规" prop="quantity" align="right" width="90">
            <template slot-scope="scope">
              <span>{{ scope.row.quantity?number_format(scope.row.quantity,0):scope.row.quantity }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="oversea_amount" label="原币金额" align="right" width="100">
            <template slot-scope="scope">
              <span>{{ scope.row.oversea_amount?number_format(scope.row.oversea_amount,0):scope.row.oversea_amount }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="oversea_price" label="原币单价" align="right" width="100">
            <template slot-scope="scope">
              <span>{{ scope.row.oversea_price?number_format(scope.row.oversea_price,0):scope.row.oversea_price }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="num" label="采购数" align="right" width="100">
            <template slot-scope="scope">
              <span>{{ scope.row.num?number_format(scope.row.num,0):scope.row.num }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="splitnum" label="拆分数" align="right" width="100">
            <!-- <template slot="header" slot-scope="scope">
              <el-popover v-trim v-model="visible_splitnum" placement="top" width="300" trigger="manual">
                <div>
                  <p class="bold fz-l">批量修改拆分数</p>
                  <el-form ref="handleBatchEdit1" :model="handleBatchEdit1" label-width="0px" class="rateData">
                    <el-form-item :rules="[{ required: true, message: '请填写拆分数量', trigger: 'blur' }]" label="" prop="splitnum">
                      <el-input-number v-trim v-model="handleBatchEdit1.splitnum" :min="1" :controls="false" placeholder="输入拆分数量" clearable style="width:100%" class="inputNum inputRate"/>
                    </el-form-item>
                  </el-form>
                  <div slot="footer" class="text-right">
                    <el-button @click="visible_splitnum = false">取消</el-button>
                    <el-button type="primary" @click="batchEditSave('handleBatchEdit1','splitnum')">确定</el-button>
                  </div>
                </div>
                <div slot="reference">
                  <span>拆分数</span><i class="el-icon-edit cp"></i>
                </div>
              </el-popover>
            </template> -->

            <template slot-scope="scope">
              <el-input-number :precision="0" :min="0" :max="scope.row.num" v-trim v-model="scope.row.splitnum" :controls="false" class="text-right w100" size="mini" @change="changeSplitNum(scope.row)"/>
            </template>
          </el-table-column>
        </el-table>
        <h4 v-if="formdata.detail_list.length">
          新订单
        </h4>
        <el-table
          v-loading="listLoading"
          v-if="formdata.detail_list.length"
          ref="table"
          :key="2"
          :data="formdata.detail_list"
          class="tableStyle3"
          row-key="id"
          border
          fit
          stripe
          highlight-current-row
        >
          <el-table-column label="  " align="center" width="40">
            <template slot-scope="{row, $index}">
              <span class="el-icon-delete" style="cursor:pointer;color:red;" @click="handleDelete(row,$index)"></span>
            </template>
          </el-table-column>>
          <el-table-column label="  " align="center" width="40" type="index" prop="index"/>
          <el-table-column label="货品编号" prop="wdt_spec_no" align="left" width="100"/>
          <el-table-column label="货品名称" prop="goods_name" align="left"/>
          <el-table-column label="箱规" prop="quantity" align="right" width="90">
            <template slot-scope="scope">
              <span>{{ scope.row.quantity?number_format(scope.row.quantity,0):scope.row.quantity }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="oversea_amount" label="原币金额" align="right" width="100">
            <template slot-scope="scope">
              <span>{{ scope.row.oversea_amount?number_format(scope.row.oversea_amount,0):scope.row.oversea_amount }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="oversea_price" label="原币单价" align="right" width="100">
            <template slot-scope="scope">
              <span>{{ scope.row.oversea_price?number_format(scope.row.oversea_price,0):scope.row.oversea_price }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="num" label="采购数" align="right" width="100">
            <template slot-scope="scope">
              <span>{{ scope.row.num?number_format(scope.row.num,0):scope.row.num }}</span>
            </template>
          </el-table-column>
        </el-table>
      </el-form>
      <div slot="footer" class="text-right">
        <el-button @click="visible = false">取消</el-button>
        <el-button :loading="saveLoading" type="primary" @click="handleSave()">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import Api from '@/api/purchaseSettlement/purchaseOrderList'
import { cloneDeep } from 'lodash'
import { number_format } from '@/utils/index'
export default {
  name: 'PurchaseOrderSplit',
  props: {
    form: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      listLoading: false,
      saveLoading: false,
      visible: false,
      visible_splitnum: false,
      handleBatchEdit1: {
        splitnum: undefined
      },
      formdata: {
        detail_list: []
      },
      detail_list: []
    }
  },
  mounted() {

  },
  methods: {
    number_format,
    handleOpen() {
      const data = cloneDeep(this.form)
      this.formdata.purchase_no = data.purchase_no
      this.formdata.provider_name = data.provider_name
      this.detail_list = cloneDeep(data.detail_list)
      this.$set(this.formdata, 'detail_list', [])
      this.$nextTick(() => {
        this.visible = true
      })
    },
    handleClose() {
      this.visible = false
    },
    handleDelete(row, index) {
      this.formdata.detail_list.splice(index, 1)
      this.detail_list.forEach(item => {
        if (item.wdt_spec_no === row.wdt_spec_no) {
          // item.num += row.num
          item.splitnum = 0
        }
      })
    },
    handleBatchEdits(column) {
      if (column.property === 'splitnum') {
        this.$nextTick(() => {
          this['visible_' + column.property] = !this['visible_' + column.property]
          this.$refs['handleBatchEdit1'] && this.$refs['handleBatchEdit1'].resetFields()
        })
      }
    },
    batchEditSave(formName, val) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.detail_list.forEach(el => {
            this.$set(el, [val], this[formName][val])
          })

          this.$nextTick(() => {
            this.detail_list.forEach(el => {
              this.changeSplitNum(el)
            })
          })
          this.visible_splitnum = false
        }
      })
    },
    changeSplitNum(row) {
      // // 最后一条sku不能全部拆完
      // if (this.detail_list.length === 1 && row.num === row.splitnum) {
      //   return this.$message({
      //     type: 'error',
      //     message: '不能全部拆完'
      //   })
      // }
      if (!row.splitnum && row.splitnum !== 0) return
      if (row.splitnum > row.num) return

      if (row.splitnum === 0) {
        this.formdata.detail_list.forEach((item, index) => {
          if (item.wdt_spec_no === row.wdt_spec_no) {
            // row.num += item.num
            this.formdata.detail_list.splice(index, 1)
          }
        })
      } else {
        if (!this.formdata.detail_list.length) {
          const _row = cloneDeep(row)
          _row.num = row.splitnum
          this.formdata.detail_list.push(_row)
          // row.num -= row.splitnum
        } else {
          let isExist = false
          for (let i = 0; i < this.formdata.detail_list.length; i++) {
            const item = this.formdata.detail_list[i]
            if (item.wdt_spec_no === row.wdt_spec_no) {
              item.num = row.splitnum
              // row.num -= row.splitnum
              isExist = true
              return
            }
          }

          if (!isExist) {
            const _row = cloneDeep(row)
            _row.num = row.splitnum
            this.formdata.detail_list.push(_row)
            // row.num -= row.splitnum
          }
        }
      }
    },
    handleSave() {
      if (!this.formdata.detail_list.length) return
      const flag = this.detail_list.every(item => item.num == 0)
      if (flag) {
        // 最后一条sku不能全部拆完
        return this.$message({
          type: 'error',
          message: '不能全部拆完'
        })
      }
      this.saveLoading = true
      Api.SplitPurchaseOrder(this.formdata).then(response => {
        this.saveLoading = false
        if (response.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '拆单成功'
          })
          this.handleClose()
          this.$router.push({
            name: 'editPurchaseOrder',
            query: {
              backUrl: this.$route.querybackUrl,
              flag: 3,
              id: response.data.res_content,
              parent_t: this.$route.query.parent_t,
              t: this.$route.query.t
            }
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    }
  }
}
</script>
