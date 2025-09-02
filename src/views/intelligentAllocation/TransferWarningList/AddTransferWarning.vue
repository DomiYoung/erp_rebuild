<!-- 调拨预警配置-新增 -->
<template>
  <div class="app-container">
    <el-dialog :title="actionType=='create'?'新增':'编辑'" :visible.sync="dialogVisible" :close-on-click-modal="false" top="2vh" width="1200px" :append-to-body="true">
      <el-form ref="send" v-loading="loading" :rules="formrules" :model="formdata" label-position="right" label-width="120px">
        <el-row>
          <el-col :span="24">
            <el-form-item label="维护方式" prop="manner">
              <el-radio v-trim v-model="formdata.manner" label="1">批量</el-radio>
              <el-radio v-trim v-model="formdata.manner" label="2">单品</el-radio>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row v-if="formdata.manner==1">
          <el-col :span="24">
            <el-form-item label="维度" prop="dimension">
              <el-radio-group v-trim v-model="formdata.dimension" @change="handleMySelectChange">
                <el-radio label="1">分类</el-radio>
                <el-radio label="2">品牌</el-radio>
                <el-radio label="3">总代/非总代</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label=" " prop="dimension_value" v-if="formdata.dimension==1">
              <el-checkbox-group v-trim v-model="formdata.dimension_value">
                <el-checkbox v-for="item in classNameList" :label="item.name" :key="item.value">{{ item.name }}</el-checkbox>
              </el-checkbox-group>
            </el-form-item>
            <el-form-item label=" " prop="dimension_value" v-else-if="formdata.dimension==2">
              <el-row :gutter="10">
                <el-col :span="6">
                  <el-select v-trim v-model='formdata.dimension_value' class="filter-item " style="width: 100%;" :loading="selectLoading" remote :remote-method="handleRemoteMethod" filterable multiple collapse-tags clearable placeholder='品牌' value-key="brand_code">
                    <el-option v-for="item in brandLsit" :key="item.brand_code" :label="item.brand_name" :value="item">
                    </el-option>
                  </el-select>
                </el-col>
                <el-col :span="16">
                  <el-card shadow="never" style="min-height: 100px;">
                    <el-tag
                      style="margin: 5px;"
                      v-for="tag in formdata.dimension_value"
                      :key="tag.brand_code"
                      closable
                      type=""
                      @close="handleCloseTag(tag)">
                      {{tag.brand_name}}
                    </el-tag>
                    <span v-if="formdata.dimension_value.length==0">暂无数据</span>
                  </el-card>
                </el-col>
              </el-row>
            </el-form-item>
            <el-form-item label=" " prop="dimension_value" v-else-if="formdata.dimension==3">
              <el-radio-group v-trim v-model="formdata.dimension_value">
                <el-radio label="1">总代</el-radio>
                <el-radio label="2">非总代</el-radio>
              </el-radio-group>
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
        <el-row v-else>
          <el-row>
            <el-col :span="24">
              <el-form-item label="货品编码" prop="goods_no">
                <el-input placeholder='多编码以,隔开' v-trim v-model='formdata.goods_no' clearable filterable style="width:300px;" />
                <el-button type="primary" @click="handleSerch()">加载</el-button>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <el-form-item label="" prop="">
              <el-col :span="6">
                <el-table key="2" :data="goodsList" border fit stripe highlight-current-row style="width: 100%;" height="350" @row-click="handleSelectGood">
                  <el-table-column label="货品" prop="goods_name" align="left">
                    <template slot-scope="scope">
                      <span>{{ scope.row.goods_name }}</span>
                    </template>
                  </el-table-column>
                </el-table>
              </el-col>
              <el-col :span="12">
                <el-table key="3" :data="goodsWarehoseList" border fit stripe highlight-current-row style="width: 100%;" height="350">
                  <el-table-column label="仓库" prop="warehouse_name" align="left">
                    <template slot-scope="scope">
                      <span>{{ scope.row.warehouse_name }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="预警天数" prop="safety_stock_days" align="left">
                    <template slot-scope="scope">
                      <el-input v-trim v-model="scope.row.safety_stock_days" size="mini"></el-input>
                    </template>
                  </el-table-column>
                  <el-table-column label="储货天数" prop="storage_days" align="left">
                    <template slot-scope="scope">
                      <el-input v-trim v-model="scope.row.storage_days" size="mini"></el-input>
                    </template>
                  </el-table-column>
                  <el-table-column label="操作" prop="default_field_sort" width="120" align="center">
                    <template slot-scope="scope">
                      <el-button type="text" size="mini" @click="handleSaveRow(scope.row)">保存</el-button>
                      <el-button type="text" size="mini" style="color:red;font-size: 15px;" @click="handleDeleteRow(scope.row)">删除</el-button>
                    </template>
                  </el-table-column>
                </el-table>
              </el-col>
            </el-form-item>
          </el-row>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="btnloading" @click="submitApply()">确定</el-button>
      </div>
    </el-dialog>
    <el-dialog title="更新确认" :visible.sync="dialogConfirmVisible" top="2vh" :close-on-click-modal="false" :append-to-body="true" width="800px">
      <el-alert
        :title="alertTitle"
        type="warning"
        description="确认后所选记录将被新的配置覆盖"
        show-icon>
      </el-alert>
      <el-form label-position="top" label-width="180px" style="margin-top:10px;">
        <el-form-item label="以下配置已存在">
          <el-table key="1" :data="list" border fit stripe highlight-current-row style="width: 100%;" height="350">
            <el-table-column label="货品名称" prop="goods_name" align="left">
              <template slot-scope="scope">
                <el-input v-trim v-model="scope.row.goods_name" size="mini"></el-input>
              </template>
            </el-table-column>
            <el-table-column label="仓库" prop="warehouse_name" align="left">
              <template slot-scope="scope">
                <el-input v-trim v-model="scope.row.warehouse_name" size="mini"></el-input>
              </template>
            </el-table-column>
            <el-table-column label="预警天数" prop="safety_stock_days" align="left">
              <template slot-scope="scope">
                <el-input v-trim v-model="scope.row.safety_stock_days" size="mini"></el-input>
              </template>
            </el-table-column>
            <el-table-column label="储货天数" prop="storage_days" align="left">
              <template slot-scope="scope">
                <el-input v-trim v-model="scope.row.storage_days" size="mini"></el-input>
              </template>
            </el-table-column>
          </el-table>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogConfirmVisible = false">取消</el-button>
        <el-button type="primary" :disabled="submitLoading" @click="submitSave(1)">全部更新</el-button>
        <el-button type="primary" :disabled="submitLoading" @click="submitSave(0)">保留原记录</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { GetBrandList, GetBaseDataByCodetype } from '@/api/common';
import { InsertPreTransferGoodsConfig, GetConfigedProductList, GetProductByGoodsNo, GetWarehouseByGoodsNo, DeletePreTransferGoodsConfig } from '@/api/intelligentAllocation/transferWarningList'
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import _ from 'lodash';
export default {
  name: "AddTransferWarning",
  components: { Pagination, },
  directives: { waves },
  props: {
    actionType: {
      type: String,
      default: 'create'
    },
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      loading: false, //加载loading
      dialogVisible: false,
      btnloading: false,
      selectLoading: false,
      dialogConfirmVisible: false,
      submitLoading: false,
      list: [],
      goodsList: [],
      goodsWarehoseList: [],
      activeTableRow: {},
      field_conf: {},
      formrules: {
        safety_stock_days: [{ required: true, message: '请填写预警天数', trigger: 'blur' }],
        storage_days: [{ required: true, message: '请填写储货天数', trigger: 'blur' }],
      },
      formdata: {
        manner: '1',
        dimension: '1',
        dimension_value: [],
        safety_stock_days: '',
        storage_days: '',
      },
      classNameList: [],
      brandLsit: [],
      goods_no: '',
      alertTitle: '',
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
      await GetBaseDataByCodetype({ codetype: 'pretransfer_goods_group_qhyl' }).then(res => {
        if(res.data.res_status_code == 0) {
          this.classNameList = res.data.res_content;
        }else {
          this.$message({
            type: "error",
            message: response.data.res_message,duration:"5000"
          });
        }
      })
    },
    handleRemoteMethod(query) {
      if (query == '') return;
      this.selectLoading = true;
      const debounce = _.debounce(() => {
        GetBrandList({ brand_name: query }).then(res => {
          if(res.data.res_status_code == 0) {
            this.selectLoading = false;
            this.brandLsit = res.data.res_content;
          }else {
            this.$message({
              type: "error",
              message: response.data.res_message,duration:"5000"
            });
          }
        })
      },500);
      debounce();
    },
    // 维度change
    handleMySelectChange() {
      if(this.formdata.dimension == 1) {
        this.$set(this.formdata, 'dimension_value', []);
      }else if (this.formdata.dimension == 2) {
        this.$set(this.formdata, 'dimension_value', []);
      }else if (this.formdata.dimension == 2) {
        this.$set(this.formdata, 'dimension_value', '1');
      }
    },
    handleCloseTag(tag) {
      this.formdata.dimension_value.splice(this.formdata.dimension_value.indexOf(tag), 1);
    },
    // 保存时候处理dimension_value
    initDimensionValue() {
      let dimension_value = null;
      if(this.formdata.dimension==1) {
        dimension_value = [];
        dimension_value = this.formdata.dimension_value.join(',')
      }else if(this.formdata.dimension==2) {
        dimension_value = '';
        this.formdata.dimension_value.forEach((item,index) => {
          if(index==0) {
            dimension_value = item.brand_code;
          }else {
            dimension_value += `,${item.brand_code}`;
          }
        })
      }else {
        dimension_value = '';
        dimension_value = this.formdata.dimension_value;
      }
      return dimension_value;
    },
    // 保存
    submitApply() {
      this.$refs["send"].validate(valid => {
        if(valid) {
          this.btnloading = true;
          let data = {
            dimension: this.formdata.manner == 2 ? 0 : this.formdata.dimension,
            dimension_value: this.initDimensionValue()
          }
          if(this.formdata.manner == 1) { // 批量
            // 查询有无已经存在记录
            GetConfigedProductList(data).then(res => {
              if(res.data.res_status_code == 0) {
                this.list = res.data.res_content;
                // 没有已经存在的直接全部更新
                if(this.list.length>0) {
                  this.dialogConfirmVisible = true;
                  this.alertTitle = `确定要对以下已存在${this.list.length}条记录进行更新吗？`
                  this.btnloading = false;
                }else {
                  this.submitSave(1);
                }
              }else {
                this.$message({
                  type: "error",
                  message: res.data.res_message,duration:"5000"
                });
              }
            })
          }else { // 单品
            this.$message({
              type: "success",
              message: '保存成功',duration:"5000"
            });
            this.btnloading = false;
            this.dialogVisible = false;
            this.$emit('handleGetList');
          }
        }else {
          return false;
        }
      })
    },
    // 全部更新1 保留原记录0
    submitSave(type) {
      let data = {
        dimension: this.formdata.manner == 2 ? 0 : this.formdata.dimension,
        dimension_value: this.initDimensionValue(),
        safety_stock_days: this.formdata.safety_stock_days,
        storage_days: this.formdata.storage_days,
        is_update_configed: type
      }
      this.submitLoading = true;
      InsertPreTransferGoodsConfig(data).then(res => {
        if(res.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: '保存成功',duration:"5000"
          });
          this.dialogConfirmVisible = false;
          this.dialogVisible = false;
          this.$emit('handleGetList');
        }else {
          this.$message({
            type: "error",
            message: res.data.res_message,duration:"5000"
          });
        }
        this.submitLoading = false;
        this.btnloading = false;
      })
    },
    // 单品加载货品
    handleSerch() {
      GetProductByGoodsNo({ goods_no: this.formdata.goods_no }).then(res => {
        if(res.data.res_status_code == 0) {
          this.goodsList = res.data.res_content;
        }else {
          this.$message({
            type: "error",
            message: res.data.res_message,duration:"5000"
          });
        }
      })
    },
    // 根据货品查询仓库
    handleSelectGood(row, column, event) {
      this.goods_no = row.goods_no;
      GetWarehouseByGoodsNo({ goods_no: this.goods_no }).then(res => {
        if(res.data.res_status_code == 0) {
          this.goodsWarehoseList = res.data.res_content;
        }else {
          this.$message({
            type: "error",
            message: res.data.res_message,duration:"5000"
          });
        }
      })
    },
    handleSaveRow(row) {
      InsertPreTransferGoodsConfig({ warehouse_list: [row] }).then(res => {
        if(res.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: '保存成功',duration:"5000"
          });
        }else {
          this.submitLoading = false;
          this.$message({
            type: "error",
            message: res.data.res_message,duration:"5000"
          });
        }
      })
    },
    handleDeleteRow(row) {
      DeletePreTransferGoodsConfig({ goods_config_list: [row] }).then(res => {
        if(res.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: '保存成功',duration:"5000"
          });
        }else {
          this.$message({
            type: "error",
            message: res.data.res_message,duration:"5000"
          });
        }
      })
    },
    checkDays(value, name) {
      if(!value) {
        value = 0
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
      this.btnloading = false;
      this.dialogVisible = true;
      await this.getInfo();
      this.$nextTick(()=> {
        this.$refs["send"].resetFields();
        setTimeout(() => {
          this.$refs["send"].clearValidate();
        },300)
      })
    },
    parseTime
  }
};
</script>

<style lang="scss" scoped>
.myselect {
  /deep/.el-select .el-input {
    width: 90px;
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
/deep/.el-card__body {
  padding: 8px;
}
</style>
