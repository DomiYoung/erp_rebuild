<template>
  <div class="app-container">
    <el-dialog :title="actionType=='create'?'新增':'编辑'" :visible.sync="dialogVisible" :close-on-click-modal="false" top="2vh" width="800px" :append-to-body="true">
      <el-form ref="send" v-loading="loading" :rules="formrules" :model="formdata" label-position="right" label-width="120px">
        <el-row v-if="actionType=='edit'">
          <el-col>
            <span class="mytitle">仓库</span>
            <el-form-item label="仓库" prop="warehouse_name">
              <span>{{ formdata.warehouse_name }}</span>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row v-if="actionType=='edit'">
          <el-col>
            <span class="mytitle">归属大仓</span>
            <el-form-item label="归属大仓" prop="big_warehouse_no">
              <el-select v-trim v-model='formdata.big_warehouse_no' style="width: 300px;" filterable clearable placeholder='归属大仓'>
                <el-option v-for="item in bigwarehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col><span class="mytitle">调入仓统计</span></el-col>
          <el-col :span="24">
            <el-form-item label="销量" prop="stockin_sales_statistics_active">
              <el-radio v-trim v-model="formdata.stockin_sales_statistics_active" :label="1">是</el-radio>
              <el-radio v-trim v-model="formdata.stockin_sales_statistics_active" :label="0">否</el-radio>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="库存" prop="stockin_stock_statistics_active">
              <el-radio v-trim v-model="formdata.stockin_stock_statistics_active" :label="1">是</el-radio>
              <el-radio v-trim v-model="formdata.stockin_stock_statistics_active" :label="0">否</el-radio>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col><span class="mytitle">调出仓统计</span></el-col>
          <el-col :span="24">
            <el-form-item label="销量" prop="stockout_sales_statistics_active">
              <el-radio v-trim v-model="formdata.stockout_sales_statistics_active" :label="1">是</el-radio>
              <el-radio v-trim v-model="formdata.stockout_sales_statistics_active" :label="0">否</el-radio>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="库存" prop="stockout_stock_statistics_active">
              <el-radio v-trim v-model="formdata.stockout_stock_statistics_active" :label="1">是</el-radio>
              <el-radio v-trim v-model="formdata.stockout_stock_statistics_active" :label="0">否</el-radio>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row v-if="actionType=='create'">
          <el-col>
            <span class="mytitle">归属大仓</span>
            <el-form-item label="归属大仓" prop="big_warehouse_no">
              <el-select v-trim v-model='formdata.big_warehouse_no' style="width: 300px;" filterable clearable placeholder='归属大仓'>
                <el-option v-for="item in bigwarehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row v-if="actionType=='create'">
          <el-col>
            <span class="mytitle">添加仓库</span>
            <el-form-item label="添加仓库" prop="mywarehouse_no">
              <el-select v-trim v-model='formdata.mywarehouse_no' style="width: 300px;" filterable multiple collapse-tags clearable placeholder='仓库' value-key="warehouse_no">
                <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col>
            <el-form-item label="" prop="">
              <el-card shadow="never" style="min-height: 100px;">
                <el-tag
                  style="margin: 5px;"
                  v-for="tag in formdata.mywarehouse_no"
                  :key="tag.warehouse_no"
                  closable
                  type=""
                  @close="handleCloseTag(tag)">
                  {{tag.warehouse_name}}
                </el-tag>
                <span v-if="!formdata.mywarehouse_no||!formdata.mywarehouse_no.length">暂无数据</span>
              </el-card>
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
import { GetWarehouseConfigList, SaveBaseWarehouseConfig, GetPretransferBaseWarehouseConfigById } from '@/api/intelligentAllocation/warehouseConfigList';
import { GetWarehouseList } from '@/api/common'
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
    }
  },
  data() {
    return {
      loading: false, //加载loading
      dialogVisible: false,
      btnloading: false,
      formrules: {
        big_warehouse_no: [{ required: true, message: '请选择归属大仓', trigger: 'change' }],
        stockin_sales_statistics_active: [{ required: true, message: '请选择调入仓销量统计', trigger: 'change' }],
        stockin_stock_statistics_active: [{ required: true, message: '请选择调入仓库存统计', trigger: 'change' }],
        stockout_sales_statistics_active: [{ required: true, message: '请选择调出销量仓统计', trigger: 'change' }],
        stockout_stock_statistics_active: [{ required: true, message: '请选择调出仓库存统计', trigger: 'change' }],
        mywarehouse_no: [{ required: true, message: '请选择仓库', trigger: 'change' }],
      },
      formdata: {
        stockin_sales_statistics_active: 1,
        stockin_stock_statistics_active: 1,
        stockout_sales_statistics_active: 1,
        stockout_stock_statistics_active: 1,
        big_warehouse_no: '',
        mywarehouse_no: [],
      },
      bigwarehouseList: [],
      warehouseList: [],
    }
  },
  mounted() {

  },
  methods: {
    getInfo() {
      GetWarehouseList().then(res => {
        if (res.data.res_status_code == 0) {
          this.bigwarehouseList = res.data.res_content;
        }else {
          this.$message({
            type: "error",
            message: response.data.res_message,duration:"5000"
          });
        }
      })
      GetWarehouseConfigList().then(res => {
        if (res.data.res_status_code == 0) {
          this.warehouseList = res.data.res_content;
        }else {
          this.$message({
            type: "error",
            message: response.data.res_message,duration:"5000"
          });
        }
      })
    },
    handleGetDetail() {
      this.loading = true;
      GetPretransferBaseWarehouseConfigById({id: this.rowid}).then(res => {
        if (res.data.res_status_code == 0) {
          this.formdata = res.data.res_content;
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
    async handleOpen() {
      this.dialogVisible = true;
      this.btnloading = false;
      await this.getInfo();
      this.$nextTick(async ()=> {
        if(this.actionType === 'edit') {
          await this.handleGetDetail();
        }
        this.$refs["send"].resetFields();
        this.$set(this.formdata, 'mywarehouse_no', []);
        setTimeout(() => {
          this.$refs["send"].clearValidate();
        },300)
      })
    },
    handleCloseTag(tag) {
      this.formdata.mywarehouse_no.splice(this.formdata.mywarehouse_no.indexOf(tag), 1);
    },
    submitApply() {
      this.$refs["send"].validate(valid => {
        if(valid) {
          this.btnloading = true;
          if(this.actionType == 'create') {
            let warehouse_no = '';
            this.formdata.mywarehouse_no.forEach((item,index) => {
              if(index==0) {
                warehouse_no = item.warehouse_no;
              }else {
                warehouse_no += `,${item.warehouse_no}`;
              }
            })
            this.formdata.warehouse_no = warehouse_no;
            this.formdata.id = '';
          }else { // 后端不判断，前端都没这个字段，为了后端判断。。。
            if(this.formdata.warehouse_no == this.formdata.big_warehouse_no) {
              this.formdata.is_big_warehouse = 1;
            }else {
              this.formdata.is_big_warehouse = 0;
            }
          }
          SaveBaseWarehouseConfig(this.formdata).then(res => {
            if(res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: '保存成功',duration:"5000"
              });
              this.dialogVisible = false;
              this.btnloading = false;
              this.$emit('handleGetList');
            }else {
              this.btnloading = false;
              this.$message({
                type: "error",
                message: res.data.res_message,duration:"5000"
              });
            }
          })
        }else {
          return false;
        }
      })
    },
    parseTime
  }
}
</script>

<style lang="scss" scoped>
.mytitle {
  width: 80px;
  display: inline-block;
  margin-bottom: 8px;
  font-size: 16px;
  text-align: right;
}
/deep/.el-card__body {
  padding: 8px;
}
</style>
