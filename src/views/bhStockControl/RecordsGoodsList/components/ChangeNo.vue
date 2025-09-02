<template>
  <div class="form_container">
    <el-form ref="ruleForm" :model="formdata">
      <el-form-item prop="month">
        <el-select
          v-trim v-model="formdata.wdt_spec_no"
          clearable
          style="width: 100%;"
          placeholder="选择备案编号"
          filterable
        >
          <el-option
            v-for="item in codeList"
            :key="item.id"
            :label="item.label"
            :value="item.wdt_spec_no"
          >
            <span style="float: left">{{ item.wdt_spec_no }}</span>
            <span style="float: right; color: #8492a6; font-size: 13px">{{ item.goods_name }}</span>
          </el-option>
        </el-select>
      </el-form-item>
    </el-form>
    <div slot="footer" class="dialog-footer">
      <el-button @click="handleCloseThat">取消</el-button>
      <el-button
        type="primary"
        size="mini"
        class="primary-btn"
        :loading="loading"
        @click="submit()"
        >确认</el-button
      >
    </div>
  </div>
</template>

<script>
import {
  GetProductListByBarcode,
  UpdateSpecNo
} from "@/api/bhStockControl/recordsGoodsList";
import waves from "@/directive/waves"; // Waves directive

export default {
  name: "ChangeNo",
  components: {},
  directives: {
    waves
  },
  props: {
    objData: {
      type: Object,
      default: {}
    }
  },
  data() {
    return {
      formdata: {
        wdt_spec_no: "",
      },
      loading: false,
      codeList: [],
    };
  },
  computed: {},
  watch: {
    objData: {
      handler: function(newVal, oldVal) {
        if (newVal) {
          if(newVal.barcode){
            this.getInfo(newVal.barcode)
          }
        }
      },
      immediate: true,
      deep: true
    }
  },
  methods: {
    getInfo(val) {
      GetProductListByBarcode({ barcode: val }).then(response => {
        if (response.data.res_status_code == 0) {
          this.codeList = response.data.res_content
          this.codeList.forEach(item => {
            this.$set(item, "label", item.wdt_spec_no + "    " + item.goods_name)
          })
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleCloseThat() {
      this.$emit("handleCloseThat", false);
    },
    /**
     * @description: 确认
     * @param {*}
     * @return {*}
     */
    submit() {
      this.loading = true;
      UpdateSpecNo({
        ...this.formdata,
        id: this.objData.id,
        warehouse_code: this.objData.warehouse_code
      }).then(response => {
        this.loading = false;
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "操作成功！"
          });
          this.handlerSuccess();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    /**
     * @description: 成功后的回调
     * @param {*}
     * @return {*}
     */
    handlerSuccess() {
      this.$emit("handlerSuccess", true);
    }
  }
};
</script>
<style lang="scss" scoped>
.form_container {
  .el-form {
    height: 50px;
    padding: 20px 0;
    box-sizing: border-box;
  }
}
/deep/ .el-form-item--mini .el-form-item__label,
/deep/ .el-form-item--mini .el-form-item__content {
  font-weight: normal;
  line-height: 28px;
  .el-input__inner {
    padding: 0 8px;
  }
}
</style>
