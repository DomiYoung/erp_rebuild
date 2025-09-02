<template>
  <div class="color_home">
    <!-- 备注弹框 -->
    <el-dialog
      v-if="dialogProductionOrderFormVisible"
      :title="title"
      :visible.sync="dialogProductionOrderFormVisible"
      :before-close="closeHandle"
      :append-to-body="true"
      width="30%">
      <div>
        <!-- <p class="tip">
          <i class="el-icon-warning" type="warning"></i>
          确定后，将自动创建生产订单，请及时通知“生产经理”审核！
        </p> -->
        <div class="form">
          <p class="form-label">
            <span>{{ prodRemark }}</span>
            <span>{{ goodsNo }} 所需数量</span>
          </p>
          <el-input
            v-trim
            v-model="formdata.quantity"
            onkeyup="this.value=this.value.replace(/\D/g,'')"
            placeholder="请输入"
            clearable
            class="width filter-item" />
            <!-- <el-tooltip
            content="下单数量 必须是 大于等于MOQ，且是箱规的整数倍"
            class="item"
            placement="right-start"
            effect="dark">
            <i class="el-icon-warning"></i>
          </el-tooltip> -->
        </div>
        <div class="form">
          <p class="form-label">
            <span>交货日期</span>
          </p>
          <el-date-picker
            v-model="formdata.delivery_date"
            :picker-options="startTimePicker"
            type="date"
            class="filter-item"
            placeholder="选择日期"/>
        </div>
      </div>
      <div v-if="authorityRemark" slot="footer" class="dialog-footer">
        <el-button @click="closeHandle">取 消</el-button>
        <el-button :loading="okLoading" type="primary" @click="handleSubmit">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import UploadFile from '@/components/UploadFile'
export default {
  components: { UploadFile },
  props: {
    prodRemark: {
      type: String,
      default: ''
    },
    prodDate: {
      type: String,
      default: ''
    },
    goodsNo: {
      type: String,
      default: ''
    },
    quantityNum: {
      type: String,
      default: ''
    },
    moqNum: {
      type: String,
      default: ''
    },
    ltNum: {
      type: String,
      default: ''
    },
    traceabilityCode: {
      type: String,
      default: ''
    }

  },
  data() {
    return {
      dialogProductionOrderFormVisible: false,
      remarkList: [],
      authorityRemark: true,
      okLoading: false,
      formdata: { delivery_date: '', quantity: '' },
      startTimePicker: {
        disabledDate: time => {
          /* todo:case1  交货日期：默认显示 所选周的最后一天（周日的日期）
              case2  如果要修改日期，只能选择  所选周 的某一天
              case3  当今天+LT周期的天数，为今天天数，超出的日期可以选
              case4  当选择的周内，没有一天提起可以选，就不用有“下生产单”，如：
          例如：我们改为：当前+14天（如：今天0621 +14天，只有7月6号以后，才能下单），  当前周及以后“需求数量”，右键-->生产单 都可以点击，能选的日期只有一周，在7月5号之前的都是禁用不能选*/
          // 获取当前周
          const selectedDate = new Date(this.prodDate)
          // 获取当前天
          const now = new Date()
          const start = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate())
          const end = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate() + 6)
          const nowStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() + Number(this.ltNum) + 1)
          const date1 = new Date(start).getTime()
          const date2 = new Date(nowStart).getTime()
          if (date1 >= date2) {
            return time.getTime() < start.getTime() || time.getTime() > end.getTime()
          } else {
            return time.getTime() < nowStart.getTime() || time.getTime() > end.getTime()
          }
        },
        'firstDayOfWeek': 1
      }
    }
  },
  computed: {
    title() {
      return `填写${this.prodDate}需要的${this.goodsNo} 数量【${this.traceabilityCode === 'True' ? '已' : '未'}绑定溯源码】`
    }
  },
  watch: {
    dialogProductionOrderFormVisible() {
      const selectedDate = new Date(this.prodDate)
      this.formdata.delivery_date = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate() + 6)
    }
  },
  methods: {
    // 备注弹框
    openHandle() {
      // 获取编辑详情
      this.dialogProductionOrderFormVisible = true
    },
    // 保存处理
    handleSubmit() {
      const quantity = this.formdata.quantity
      if (!quantity) {
        this.$message.error('请输入下单数量')
        return
      }

      /* const quantityNum = Number(this.quantityNum)
      const moqNum = Number(this.moqNum)
      const isMultiple = quantity % quantityNum !== 0

      if (quantity < moqNum) {
        const boxes = quantityNum * Math.ceil(quantity / quantityNum) + quantityNum
        const boxesNeeded = boxes < moqNum ? boxes + quantityNum : boxes
        this.$message.error(`${this.goodsNo} 该商品箱规为${quantityNum}！建议数量改为${boxesNeeded}!`)
        return
      }

      if (isMultiple) {
        const boxesNeeded = Math.ceil(quantity / quantityNum) * quantityNum
        this.$message.error(`${this.goodsNo} 该商品箱规为${quantityNum}！建议数量改为${boxesNeeded}!`)
        return
      } */

      // 日期判断
      // 获取当前周
      const selectedDate = new Date(this.prodDate)
      // 获取当前天
      const now = new Date()
      const end = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate() + 6)
      const nowStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() + Number(this.ltNum) + 1)
      const date1 = new Date(end).getTime()
      const date2 = new Date(nowStart).getTime()
      if (date2 > date1) {
        this.$message.error('在LT周期内，不能下生产订单！')
        return
      }
      this.formdata.delivery_date = this.dateHandle(this.formdata.delivery_date)
      this.$emit('submit', this.formdata)
    },
    closeHandle() {
      this.formdata.quantity = ''
      this.formdata.delivery_date = null
      this.dialogProductionOrderFormVisible = false
    },
    // 转换时间
    dateHandle(dateStr) {
      const date = new Date(dateStr)
      const year = date.getFullYear()
      const month = (date.getMonth() + 1).toString().padStart(2, '0')
      const day = date.getDate().toString().padStart(2, '0')
      return `${year}/${month}/${day}`
    }
  }
}
</script>

<style lang="scss" scoped>
.form {
 display: flex;
    align-items: center;
}
.form-label {
 display: flex;
    flex-direction: column;
    text-align: right;
    width: 150px;
    margin-right: 10px;
}
.width {
 width: 220px;
 margin-right: 5px;
}
.tip {
 margin-left: 10px;
    margin-top: -5px;
  /deep/.el-icon-warning:before {
 color: #e6a23c;
}
}

</style>
