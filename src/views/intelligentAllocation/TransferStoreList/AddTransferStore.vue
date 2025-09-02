<!-- 调拨预警配置-新增 -->
<template>
  <div class="app-container">
    <el-dialog :title="actionType=='create'?'新增':'编辑'" :visible.sync="dialogVisible" :close-on-click-modal="false" top="2vh" width="1200px" :append-to-body="true">
      <el-form ref="send" v-loading="loading" :rules="formrules" :model="formdata" label-position="right" label-width="120px">
        <el-row>
          <el-col :span="8" v-if="actionType=='edit'">
            <el-form-item label="仓库" prop="warehouse_no">
              <el-input placeholder='预警天数' v-trim v-model='formdata.warehouse_name' clearable filterable disabled />
            </el-form-item>
          </el-col>
          <el-col :span="8" v-else>
            <el-form-item label="仓库" prop="warehouse_no">
              <el-select v-trim v-model='formdata.warehouse_no' filterable placeholder='仓库' style="width:100%;" :disabled="actionType=='edit'" @change="handleChangeWarehose" >
                <el-option v-for="item in warehouseList" :key="item.big_warehouse_no" :label="item.warehouse_name" :value="item.big_warehouse_no">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="预警天数" prop="safety_stock_days">
              <el-input placeholder='预警天数' v-trim v-model='formdata.safety_stock_days' clearable filterable @blur="checkDays(formdata.safety_stock_days, 'safety_stock_days')" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="储货天数" prop="storage_days">
              <el-input placeholder='储货天数' v-trim v-model='formdata.storage_days' @blur="checkDays(formdata.storage_days, 'storage_days')" clearable filterable />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="理货天数" prop="pending_days">
              <el-input placeholder='理货天数' v-trim v-model='formdata.pending_days' @blur="checkCargoDays(formdata.pending_days, 'pending_days')" clearable filterable />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="禁止调入规格" prop="is_ban_compare">
              <el-radio v-trim v-model="formdata.is_ban_compare" :label="1">无</el-radio>
              <el-radio v-trim v-model="formdata.is_ban_compare" :label="0">按数量</el-radio>
            </el-form-item>
          </el-col>
          <el-col :span="8" v-if="formdata.is_ban_compare==0">
            <el-form-item label="禁止调入重量" prop="ban_compare_condition">
              <span class="myselect" style="display:inline-block;width:180px;">
                <el-input placeholder="请填写重量" v-trim v-model="formdata.ban_compare_target" class="input-with-select">
                  <el-select v-trim v-model="formdata.ban_compare_condition" slot="prepend" placeholder=" " class="select-inside-input">
                    <el-option v-for="item in banCompareConditionList" :key="item.value" :label="item.label" :value="item.value">
                    </el-option>
                  </el-select>
                </el-input>
              </span>
              <span style="display:inline-block;width: 60px;line-height: 28px;vertical-align: top;">kg的货品</span>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="可调入仓库" prop="details">
              <el-transfer
                v-trim v-model="formdata.details"
                :props="{
                  key: 'big_warehouse_no',
                  label: 'warehouse_name'
                }"
                :titles="['全部仓库', '可调入仓库']"
                @change="handleTransferChange"
                @right-check-change="handleRightCheckChange"
                :data="warehouseTransList">
                <span slot-scope="{ option }">
                  <span v-if="option.isRight">
                    <span>{{ option.warehouse_name }}</span>
                    <el-select v-trim v-model='option.sort' filterable placeholder='优先级' style="width:90px;" >
                      <el-option v-for="item in sortList" :key="item.value" :label="item.label" :value="item.value">
                      </el-option>
                    </el-select>
                    <el-select v-if="actionType=='edit'" v-trim v-model='option.active_status' filterable placeholder='是否启用' style="width:100px;" >
                      <el-option v-for="item in activeStatusList" :key="item.value" :label="item.label" :value="item.value">
                      </el-option>
                    </el-select>
                  </span>
                  <span v-else>{{ option.warehouse_name }}</span>
                </span>
              </el-transfer>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="btnloading" @click="submitApply()">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { GetWarehouseList, InsertPreTransferWarehouseConfig, UpdatePreTransferWarehouseConfig, GetPreTransferWarehouseConfigById } from '@/api/intelligentAllocation/transferStoreList';
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import _ from 'lodash';
export default {
  name: "AddTransferStore",
  components: { Pagination, },
  directives: { waves },
  props: {
    actionType: {
      type: String,
      default: 'create'
    },
    rowid: {
      type: Number
    },
    warehouseNo: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      loading: false, //加载loading
      dialogVisible: false,
      btnloading: false,
      list: [],
      activeTableRow: {},
      field_conf: {},
      formrules: {
        warehouse_no: [{ required: true, message: '请选择仓库', trigger: 'change' }],
        safety_stock_days: [{ required: true, message: '请填写预警天数', trigger: 'blur' }],
        storage_days: [{ required: true, message: '请填写储货天数', trigger: 'blur' }],
        pending_days: [{ required: true, message: '请填写理货天数', trigger: 'blur' }],
        details: [{ required: true, message: '请选择可调入仓库', trigger: 'blur' }],
      },
      formdata: {
        warehouse_no: '',
        safety_stock_days: '',
        storage_days: '',
        pending_days: '',
        is_ban_compare: 1,
        ban_compare_condition: '',
        ban_compare_target: '',
        config_details: [], // 实际提交的数组
        details: []  // 处理数据的数组
      },
      warehouseList: [],
      warehouseTransList: [],
      activeStatusList: [
        { label: '正常', value: 0 },
        { label: '暂停', value: 1 }
      ],
      sortList: [
        { label: '9', value: 9 },
        { label: '8', value: 8 },
        { label: '7', value: 7 },
        { label: '6', value: 6 },
        { label: '5', value: 5 },
        { label: '4', value: 4 },
        { label: '3', value: 3 },
        { label: '2', value: 2 },
        { label: '1', value: 1 },
      ],
      banCompareConditionList: [
        { label: '=', value: '=' },
        { label: '≠', value: '!=' },
        { label: '≥', value: '>=' },
        { label: '≤', value: '<=' },
        { label: '>', value: '>' },
        { label: '<', value: '<' },
      ]
    };
  },
  mounted() {

  },
  created() {
    // 获取信息
    this.getList();
  },
  methods: {
    // 获取列表
    getList() {},
    async getInfo() {
      await GetWarehouseList().then(res => {
        if (res.data.res_status_code == 0) {
          this.warehouseList = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message,duration:"5000"
          });
        }
      });
    },
    // 编辑获取详情
    async handleGetDetail() {
      this.loading = true;
      await GetPreTransferWarehouseConfigById({id: this.rowid}).then(res => {
        if (res.data.res_status_code == 0) {
          this.formdata = res.data.res_content;
          this.formdata.details = [];
          let config_details = _.cloneDeep(this.formdata.config_details);
          
          this.warehouseTransList.forEach((item,i) => {
            config_details.forEach((value,j) => {
              if(item.big_warehouse_no == value.stockin_warehouse_no) {
                item.isRight = true;
                item.big_warehouse_no = value.stockin_warehouse_no;
                value.big_warehouse_no = value.stockin_warehouse_no;
                value.warehouse_name = value.stockin_warehouse_name;
                this.$set(item, 'active_status', value.active_status);
                this.$set(item, 'sort', value.sort);
                this.formdata.details.push(value.stockin_warehouse_no);
              }
            })
          })
          this.formdata.config_details = [];
          this.warehouseTransList.forEach((item,i) => {
            if(item.isRight) {
              this.formdata.config_details.push(item);
            }
          })
          this.loading = false;
        } else {
          this.loading = false;
          this.$message({
            type: "error",
            message: res.data.res_message,duration:"5000"
          });
        }
      })
    },
    // 仓库下拉change
    async handleChangeWarehose(value, clearDetails=true) {
      await GetWarehouseList({ warehouse_no: value }).then(res => {
        if (res.data.res_status_code == 0) {
          if(clearDetails) {
            this.formdata.details = [];
          }
          this.warehouseTransList = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message,duration:"5000"
          });
        }
      });
    },
    // 穿梭框change
    handleTransferChange(value, direction, movedKeys) {
      if(direction === 'right') {
        // 显示下拉框
        this.warehouseTransList.forEach((item,i) => {
          movedKeys.forEach((value,j) => {
            if(item.big_warehouse_no == value) {
              item.isRight = true;
              item.stockin_warehouse_no = item.big_warehouse_no;
              this.$set(item, 'active_status', 0);
              this.$set(item, 'sort', 1);
              this.formdata.config_details.push(item);
            }
          })
        })
        this.$forceUpdate()
      }else {
        this.warehouseTransList.forEach((item,i) => {
          movedKeys.forEach((value,j) => {
            if(item.big_warehouse_no == value) {
              item.isRight = false;
            }
          })
        })
        this.formdata.config_details.forEach((item,i) => {
          movedKeys.forEach((value,j) => {
            if(item.big_warehouse_no == value) {
              this.formdata.config_details.splice(i, 1);
            }
          })
        })
        this.$forceUpdate()
      }
    },
    // 穿梭框到右
    handleRightCheckChange(value) {
      
    },
    // 保存
    submitApply() {
      this.$refs["send"].validate(valid => {
        if(valid) {
          this.btnloading = true;
          if(this.actionType == 'create') {
            if(this.formdata.is_ban_compare==1) {
              this.$set(this.formdata, 'ban_compare_target', '');
              this.$set(this.formdata, 'ban_compare_condition', '');
            }
            InsertPreTransferWarehouseConfig(this.formdata).then(res => {
              if(res.data.res_status_code == 0) {
                this.$message({
                  type: "success",
                  message: '保存成功',duration:"5000"
                });
                this.dialogVisible = false;
                this.$emit('handleGetList');
              }else {
                this.$message({
                  type: "error",
                  message: res.data.res_message,duration:"5000"
                });
              }
              this.btnloading = false;
            })
          }else {
            if(this.formdata.is_ban_compare==1) {
              this.$set(this.formdata, 'ban_compare_target', '');
              this.$set(this.formdata, 'ban_compare_condition', '');
            }
            UpdatePreTransferWarehouseConfig(this.formdata).then(res => {
              if(res.data.res_status_code == 0) {
                this.$message({
                  type: "success",
                  message: '保存成功',duration:"5000"
                });
                this.dialogVisible = false;
                this.$emit('handleGetList');
              }else {
                this.$message({
                  type: "error",
                  message: res.data.res_message,duration:"5000"
                });
              }
              this.btnloading = false;
            })
          }
        }else {
          return false;
        }
      })
    },
    checkDays(value, name) {
      if(!value) {
        value = 0;
      }
      value = value.toString();
      value= value.replace(/[^\d.]/g, "");
      value= value.replace(/^\./g, "");
      value= value.replace(/\.{2,}/g, ".");
      value= value.replace(".", "$#$").replace(/\./g, "").replace("$#$", ".");
      //两位小数，‘\.(\d\d)’匹配到两位数
      value= value.replace(/^(\-)*(\d+)\.().*$/, '$1$2.$3');
      this.$set(this.formdata, name, parseInt(value));
    },
    checkCargoDays(value, name) {
      if(!value) {
        value = 1;
      }else if(value<=0) {
        value = 1;
      }
      value = value.toString();
      value= value.replace(/[^\d.]/g, "");
      value= value.replace(/^\./g, "");
      value= value.replace(/\.{2,}/g, ".");
      value= value.replace(".", "$#$").replace(/\./g, "").replace("$#$", ".");
      //两位小数，‘\.(\d\d)’匹配到两位数
      value= value.replace(/^(\-)*(\d+)\.().*$/, '$1$2.$3');
      this.$set(this.formdata, name, parseInt(value));
    },
    // 打开弹框
    async handleOpen() {
      this.dialogVisible = true;
      this.loading = true;
      await this.getInfo();
      this.$set(this.formdata, 'ban_compare_target', '');
      if(this.actionType === 'edit') {
        this.formdata.config_details = [];
        await this.handleChangeWarehose(this.warehouseNo, false);
        await this.handleGetDetail();
      }else {
        this.loading = false;
        this.$nextTick(()=> {
          this.formdata.config_details = [];
          this.warehouseTransList = [];
          this.$refs["send"].resetFields();
          setTimeout(() => {
            this.$refs["send"].clearValidate();
          },300)
        })
      }
    },
    parseTime
  }
};
</script>

<style lang="scss" scoped>
.myselect {
  /deep/.el-select .el-input {
    width: 60px;
  }
  /deep/.input-with-select .el-input-group__prepend {
    background-color: #fff;
  }
}
/deep/ .el-transfer-panel {
  width: 450px;
}
/deep/.el-transfer-panel__item.el-checkbox {
  line-height: 30px; vertical-align: top;
}
</style>
