<!-- 弹框 -->
<template>
  <div>
    <el-dialog
      title="确认推广信息"
      :visible.sync="dialogVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      top="5vh"
      width="25%"
    >
      <div class="kol_home">
        <el-form ref="form" :model="formdata" :rules="rules" label-width="100px">
          <el-form-item label="推广方案" prop="project_id">
            <PromotionplanCom
              :project-id="formdata.project_id"
              :project-name="formdata.project_name"
              :show="true"
              @select="selectHandle"
            />
          </el-form-item>
          <el-form-item label="推广商品">
            <div class="mgT-20">
              <div class="fS13 flex_between_center">
                <div class="col6 fontW"></div>
                <div class="bluepro pointer mgT5 mgB2" @click="amountProportionHandle">
                  修改金额占比
                </div>
              </div>
              <div class="div_pd border checkbox 2 hgt105 scroll_x_h">
                <div v-for="item in formdata.product_list" :key="item.id">
                  <el-checkbox
                    v-model="item.is_check"
                    class="checkboxItem"
                    @change="handleCheckChange(item.is_check, item)"
                  >{{ item.goods_name }}</el-checkbox>
                </div>
              </div>
            </div>
          </el-form-item>
          <el-form-item label="部门" prop="exec_department_id">
            <el-select
              v-model="formdata.exec_department_id"
              filterable
              clearable
              placeholder="请选择"
              class="filter-item wth200"
            >
              <el-option v-for="item in departmentList" :key="+item.id" :label="item.name" :value="+item.id" />
            </el-select>
          </el-form-item>
        </el-form>
      </div>

      <div slot="footer" class="dialog-footer">
        <el-button @click="handleClose">取 消</el-button>
        <el-button type="primary" :loading="submitloading" @click="handleSubmit">确 定</el-button>
      </div>
    </el-dialog>
    <!-- 金额占比 -->
    <el-dialog
      :visible.sync="dialogAmountProportionVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      title="选择推广商品"
      top="5vh"
      class="kol_home"
      width="35%"
    >
      <div>
        <el-table :data="isCheckList" border style="width: 100%">
          <el-table-column prop="goods_name" label="推广商品名称" />
          <el-table-column prop="avg_cost_rate" label="金额占比" width="150">
            <template slot-scope="scope">
              <div class="flex_start_center">
                <el-input-number
                  v-model.trim="scope.row.avg_cost_rate"
                  :min="0"
                  :max="100"
                  :precision="0"
                  :controls="false"
                  clearable
                  style="width:83%"
                  class="filter-item w100 inputNum inputRate"
                  placeholder="请填写"
                />
                <div class="percentagesign">%</div>
              </div>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <div slot="footer" class="dialog-footer">
        <span>
          <el-button @click="dialogAmountProportionVisible = false">取 消</el-button>
          <el-button type="primary" @click="amountProportionDigHandle">确定</el-button>
        </span>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { GetProjectProductList } from '@/api/kolPurchase/PromotionplanDetail'
import Api from '@/api/platformRecharge/index'
import PromotionplanCom from '@/views/kolPurchase/RedManPrimaryPool/components/PromotionplanCom.vue'
import { BatchAdopts } from '@/api/kolPurchase/RedSelectionPool'
import { deepClone } from '@/utils'

export default {
  name: 'BatchAdoptionCom',
  components: {
    PromotionplanCom
  },
  props: {
  },
  data() {
    return {
      formdata: {
        project_id: '',
        exec_department_id: '',
        project_name: '',
        // 商品列表
        product_list: [],
        intention_ids: []
      },
      submitloading: false,
      dialogVisible: false,
      dialogAmountProportionVisible: false,
      isCheckList: [],
      departmentList: [],
      rules: {
        exec_department_id: [
          { required: true, message: '请选择部门', trigger: 'change' }
        ],
        project_id: [
          { required: true, message: '请选择推广方案', trigger: 'change' }
        ]
      }
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    deepClone,

    /**
     * @description: 下拉数据
     * @param {type}
     * @return {type}
     */
    async getInfo() {
      // 申请部门
      Api.GetCurrentUserDeptList().then((response) => {
        if (response.data.res_status_code === '0') {
          this.departmentList = response.data.res_content
          if (this.departmentList.length === 1) {
            this.$set(
              this.formdata,
              'exec_department_id',
              this.departmentList[0].id
            )
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    // 获取推广商品列表
    getProjectProductList(row) {
      const params = {
        project_id: row.project_id,
        id: -1
      }
      GetProjectProductList(params).then(res => {
        if (res.data.res_status_code === '0') {
          this.$set(
            this.formdata,
            'product_list',
            res.data.res_content
          )
          if (this.formdata.product_list.length === 1) {
            this.formdata.product_list[0].is_check = true
            this.formdata.product_list[0].avg_cost_rate = 100
            this.isCheckList = this.formdata.product_list
          } else {
            this.isCheckList = res.data.res_content.filter((v) => v.is_check)
          }
        }
      })
    },
    handleClose() {
      this.dialogVisible = false
    },

    // 打开选择方案的弹框
    handleOpen(list) {
      // 数据初始化
      this.formdata.project_id = ''
      this.formdata.exec_department_id = ''
      this.formdata.project_name = ''
      this.formdata.product_list = []
      this.isCheckList = []
      this.formdata.intention_ids = list
      this.dialogVisible = true
      this.$nextTick(() => {
        this.$refs.form.resetFields()
        this.getInfo()
      })
    },

    // 提交方法
    handleSubmit() {
      // 处理product_list 将this.isCheckList中的avg_cost_rate赋值给product_list
      // 必填校验
      this.$refs.form.validate((valid) => {
        if (!valid) return false
        this.submitloading = true
        const params = { ...this.formdata }
        const list = deepClone(this.isCheckList)
        list.forEach((v) => (v.avg_cost_rate = v.avg_cost_rate / 100))
        params.product_list = list
        BatchAdopts(params).then((response) => {
          if (response.data.res_status_code === '0') {
            this.$message({
              type: 'success',
              message: '操作成功'
            })
            this.dialogVisible = false
            this.$emit('handleSubmit')
          } else {
            const { res_message } = response.data
            // 将res_message中的\n替换为<br/>
            const escapedMessage = res_message.replace(/\n/g, '<br>')
            // 处理成html格式
            const htmlMessage = '<sapn>' + escapedMessage + '</span>'
            this.$message({
              type: 'error',
              message: htmlMessage,
              dangerouslyUseHTMLString: true // 允许使用html格式
            })
            this.dialogVisible = false
            this.$emit('handleSubmit')
          }
        }).finally(() => {
          this.submitloading = false
        })
      })
    },

    // 获取到方案
    selectHandle(val) {
      this.formdata.project_id = val.project_id
      this.formdata.project_name = val.project_name
      this.getProjectProductList(val)
    },

    // 商品勾选方法
    handleCheckChange(val, item) {
      this.updateCheckList()
      return
    },

    // 勾选变动后，重新计算金额占比
    updateCheckList() {
      this.isCheckList = this.allocateRates()
    },

    // 金额占比处理方法
    allocateRates() {
      const list = this.formdata.product_list.filter((v) => v.is_check)
      const length = list.length
      if (length === 0) return list // 防止除以零

      if (length === 1) {
        list[0].avg_cost_rate = 100
        return list
      }

      const baseRate = 100 / length
      const baseRateFixed = Math.floor(baseRate) // 使用 Math.floor() 来确保结果为整数
      const totalBase = baseRateFixed * length
      const tailDifference = 100 - totalBase // 计算尾差
      // 分配基本率
      list.forEach((item) => {
        item.avg_cost_rate = baseRateFixed.toString()
      })

      // 将尾差加到最后一个元素
      list[list.length - 1].avg_cost_rate = baseRateFixed + tailDifference

      return list
    },

    amountProportionHandle() {
      if (this.isCheckList.length === 0) {
        return this.$message.warning('请先选择推广商品')
      }
      this.dialogAmountProportionVisible = true
    },

    amountProportionDigHandle() {
      this.$emit('amountProportionDigHandle', this.isCheckList)
      this.dialogAmountProportionVisible = false
    }
  }
}
</script>
