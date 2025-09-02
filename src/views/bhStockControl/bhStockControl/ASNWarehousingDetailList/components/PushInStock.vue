<!--
 * @Descripttion: 收货操作日志
 * @version: 
 * @Author: etong
 * @Date: 2020-10-21 11:33:20
 * @LastEditors: etong
 * @LastEditTime: 2020-11-25 14:11:38
-->
<template>
    <div class="app-container">
        <el-row :gutter="20" class="header-title-container">
            <el-col :span="12">
                <span>备案编号： </span>
                <span>{{ objData[0].spec_no }}</span>
            </el-col>
            <el-col :span="12">
                <span>ASN入库数量： </span>
                <span>{{ instockNum }}</span>
            </el-col>
        </el-row>
        <el-form ref="ruleForm" :model="formdata">
            <el-table id="goodDetail" v-loading="listLoading" :key="1" ref="multipleTable" :data="formdata.pushEntryList" border fit stripe highlight-current-row show-summary :summary-method="getSum" style="width: 100%;" :height="300" header-cell-class-name="headerstyle2" :row-class-name="tableRowClassName" @selection-change="handleSelectionChange" class="headerstyle2">
                <el-table-column type="selection" width="55">
                </el-table-column>
                <el-table-column label="序号" align="left" width="40" type="index"></el-table-column>
                <el-table-column label="源单单号" prop="no" align="left" width="120">
                    <template slot-scope="scope">
                        <span>{{ scope.row.no }}</span>
                    </template>
                </el-table-column>
                <el-table-column label="仓库" prop="receipt_warehouse_code" align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.receipt_warehouse_code }}</span>
                    </template>
                </el-table-column>
                <el-table-column label="待入库数量" prop="asn_to_push_towdt_qty" align="right">
                    <template slot-scope="scope">
                        <span>{{ scope.row.asn_to_push_towdt_qty }}</span>
                    </template>
                </el-table-column>
                <el-table-column label="本次入库数量 " prop="push_qty" align="right" width="120">
                    <template slot-scope="scope">
                        <el-form-item :prop="'pushEntryList.'+scope.$index+'.push_qty'" ref="push_qty" :rules="[
                            {
                                validator: (rule, value, callback)=>{ checkQuantity(rule, value, callback, scope.row) }, //后面的这几个是传的自定义参数
                                trigger: 'blur'
                            }
                            ]" :label-width="'0'">
                            <el-input class="input-text-align-right" @focus="focus($event)" v-trim v-model="scope.row.push_qty" onkeyup="this.value=this.value.replace(/\D|^0/g,'')" placeholder="请输入"></el-input>
                        </el-form-item>
                    </template>
                </el-table-column>
            </el-table>
        </el-form>
        <div slot="footer" class="dialog-footer">
            <el-button @click="handleCloseThat">取消</el-button>
            <el-button size="mini" class="primary-btn" type="primary" :loading="submitLoading" @click="handlerSave">确定</el-button>
        </div>
    </div>
</template>

<script>
import {
  GetPushEntryList,
  ConfirmPushEntry
} from "@/api/bhStockControl/ASNWarehousingDetailList";
import { GetBaseDataByCondition, GetWarehouseList } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat, addClac, deepClone } from "@/utils/index";
import CommonTable from "@/components/CommonTable";
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
import "@/styles/bhStockControl/index.scss";

export default {
  name: "pushInStock",
  components: {
    CommonTable
  },
  directives: {
    waves
  },
  props: {
    id: {
      type: String,
      default: "" //
    },
    type: {
      type: Number,
      default: 0 // 0 采购单 1 调拨单
    },
    objData: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      }, //搜索条件
      list: [],
      fieldConf: {},
      slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
      instockNum: 0, // 入库数量
      curInstockNum: 0, // 本次入库数量
      formdata: {},
      submitLoading: false
    };
  },
  computed: {},
  watch: {
    objData: {
      handler: function(newVal, oldVal) {
        if (newVal) {
          console.log("newVal", newVal);
          this.listQuery["sku_no"] = newVal[0].sku_no;
          this.listQuery["ids"] = newVal.map(item => item.id).join(",");
          this.instockNum = 0;
          this.instockNum = newVal.reduce((pre, cur) => {
            return pre + cur.to_push_towdt_qty;
          }, 0);
        }
        this.getList();
      },
      immediate: true,
      deep: true
    }
  },
  //生命周期 - 创建完成（可以访问当前this实例）
  created() {},
  //生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {},
  methods: {
    checkPermissionByMeta,
    addClac,
    deepClone,
    /**
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    getList() {
      this.listLoading = true;
      let listQuery = Object.assign({}, this.listQuery);
      GetPushEntryList({
        ...listQuery
      }).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          let data = deepClone(response.data.res_content.data_list);
          if (data.length === 1) {
            data[0].push_qty = Math.min(
              data[0].asn_to_push_towdt_qty,
              this.instockNum
            );
            this.$nextTick(() => {
              this.$refs.multipleTable.toggleRowSelection(data[0], true);
            });
          }
          this.$set(this.formdata, "pushEntryList", data);
          this.multipleSelection = [];
          this.$nextTick(() => {
            this.$refs.multipleTable.doLayout();
          });
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    /**
     * @description: 动态循环校验
     * @param {type}
     * @return {type}
     */
    checkQuantity(rule, values, callback, row) {
      if (this.multipleSelection.indexOf(row) > -1) {
        if (values < 0) {
          return callback(new Error("入库数量不能为负数"));
        }
        if (values=='0'||!values) {
          return callback(new Error("请填写入库数量"));
        }
        if (values > row.asn_to_push_towdt_qty) {
          return callback(new Error("不能超过待入库数量"));
        } else {
          return callback();
        }
      }else {
          return callback();
        }
    },
    /**
     * @description: 总计
     * @param {type}
     * @return {type}
     */
    getSum(param) {
      const { columns, data } = param;
      let sums = [];
      let values = {};
      values["push_qty"] = data.map(item => Number(item["push_qty"]));
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = "合计";
          return;
        }
        switch (column.property) {
          case "push_qty":
            sums[index] = this.sum(values["push_qty"]);
            this.curInstockNum = this.sum(values["push_qty"]);
            break;
          default:
            break;
        }
      });
      return sums;
    },
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr);
        if (!isNaN(value)) {
          return this.addClac(prev, curr);
        } else {
          return prev;
        }
      }, 0);
    },
    handlerSave() {
      let formdata = deepClone(this.formdata);
      formdata.stock_detail_ids = this.listQuery["ids"];
      formdata.pushEntryList=this.multipleSelection;
      // 通过
      if (this.multipleSelection && this.multipleSelection.length <= 0) {
        this.$message({
          type: "warning",
          message: "请选择推送入库数据"
        });
        return;
      }
     
      this.$refs["ruleForm"].validate(valid => {
        if (valid) {
          if (this.curInstockNum > this.instockNum) {
            this.$message({
              type: "warning",
              message: "本次入库数量不能超过ASN入库数量"
            });
            return;
          }
          this.submitLoading = true;
          this.$confirm(`确定保存?`, "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning"
          })
            .then(() => {
              ConfirmPushEntry( formdata ).then(res => {
                  this.submitLoading = false;
                  if (res.data.res_status_code == 0) {
                      this.$message({
                          type: "success",
                          message: "操作成功！"
                      });
                  } else {
                      this.$message({
                          type: "error",
                          message: res.data.res_message
                      });
                  }
                  this.handlerSuccess();
              });
            })
            .catch(() => {
              this.$message({
                type: "info",
                message: `已取消操作`
              });
              this.submitLoading = false;
            });
        }
      });
    },
    tableRowClassName(row, index) {
      // 给每条数据添加一个索引
      row.row.index = row.rowIndex;
      // row.row.push_qty = 0;
    },
    handleSelectionChange(val) {
      console.log(val);
      this.multipleSelection = val;
    },
    /**
     * @description: 取消按钮关闭模态框
     * @param {type}
     * @return {type}
     */
    handleCloseThat() {
      this.$emit("handleCloseThat", true);
    },
    /**
     * @description: 成功后的回调
     * @param {*}
     * @return {*}
     */
    handlerSuccess() {
      this.$emit("handlerSuccess", true);
    },
    focus(event) {
      event.currentTarget.select();
    }
  },
  destroyed() {} //生命周期 - 销毁完成
};
</script>
<style lang='scss' scoped>
a {
  color: rgb(66, 185, 131);
  text-decoration: underline;
}
.header-title-container {
  margin-bottom: 10px;
}
/deep/ .el-table__body-wrapper {
  /deep/ .el-form-item--mini.el-form-item {
    margin-bottom: 0;
  }
}
</style>