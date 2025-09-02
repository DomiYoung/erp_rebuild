<!-- 账单配置-生成结算单 -->
<template>
  <div class="app-container">
    <el-dialog title="生成结算单" :visible.sync="dialogVisible" :close-on-click-modal="false" width="600px" :append-to-body="true">
      <el-form ref="send" :rules="formdatarules" :model="formdata" label-position="left">
        <el-form-item label="请选择月份" prop='settlement_period'>
          <el-date-picker value-format="yyyy-MM" v-trim v-model="formdata.settlement_period" type="month" placeholder="请选择月份">
          </el-date-picker>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit" :loading="btnLoading">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  CreateSettleMonthlyBills,
  SaveAndGenerateSettlemenBills
} from "@/api/onlineCelebrity/monthlyAccountingList";
import { GetShopList, GetBaseDataByCodetype, GetBrandList } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import UploadFile from "@/components/UploadFile";
export default {
  name: "RedManAccountBillFinalStatement",
  components: { Pagination },
  directives: { waves },
  props: {
    orderType: {
      type: String,
      default: 'create'
    },
    submitType: {
      type: String,
      default: 'save'
    },
    shopNo: {
      type: String,
    },
    saveFormData: {
      type: Object,
      default: () => {
        return {}
      }
    }
  },
  data() {
    return {
      dialogVisible: false,
      formdatarules: {settlement_period: [{ required: true, message: "请选择月份", trigger: "change" }]},
      formdata: {},
      btnLoading: false,
      apiMap: {
        save: CreateSettleMonthlyBills,
        anewSave: SaveAndGenerateSettlemenBills
      }
    };
  },
  mounted() {
    this.getInfo();
  },
  methods: {
    parseTime,
    getInfo() {
      
    },
    // 新增
    handleVisible() {
      this.dialogVisible = true;
      this.$nextTick(()=> {
        this.$refs.send.resetFields();
        if(this.orderType=='edit' || this.orderType=='copy') {
          this.loading = true;
          this.handleGetDetail();
        }else {
          this.formdata = {}
        }
      })
    },
    handleSubmit() {
      this.$refs["send"].validate(valid => {
        if(valid) {
          this.btnLoading = true;
          this.formdata.shop_no = this.shopNo;
          let formdata = {};
          if(this.submitType === 'save') { // 生成结算单
            formdata = {...this.formdata};
          }else { // 保存并重新生成
            formdata = { ...this.saveFormData, settlement_period: this.formdata.settlement_period };
          }
          this.apiMap[this.submitType](formdata).then(res => {
            if(res.data.res_status_code == 0) {
              this.btnLoading = false;
              this.dialogVisible = false;
              this.$message({
                type: 'success',
                message: '计算账单中，请耐心等待~'
              })
              this.$emit('getList');
            }else {
              this.btnLoading = false;
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        }else {
          return false;
        }
      })
    },
  }
}
</script>

<style lang="scss" scoped>

</style>