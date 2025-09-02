<template>
  <div class="material-list-wrapper">
    <div class="filter-container">
      <el-select v-trim v-model='listQuery.spec_no' clearable filterable placeholder=' 原料编号' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in spec_list" :key="item.value" :label="item.spec_no" :value="item.spec_no">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.spec_name' clearable filterable placeholder=' 原料名' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in spec_list" :key="item.value" :label="item.spec_name" :value="item.spec_name" style="width: 300px;">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.inci_id' clearable filterable remote :remote-method="remoteMethod" placeholder=' INCI名' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in INCI_name_list" :key="item.value" :label="`${item.english_name}-${item.chinese_name}`" :value="item.id" style="height:auto">
          <div>{{item.english_name}}</div>
          <div>{{item.chinese_name}}</div>
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.brand_name' clearable filterable placeholder='品牌名' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in brand_name_list" :key="item.value" :label="item.brand_name" :value="item.brand_name">
        </el-option>
      </el-select>
      <el-cascader
        :options="nature_list"
        :props="cascaderProps"
        v-trim v-model='nature'
        collapse-tags
        placeholder='原料属性'
        class="filter-item" style="width: 200px;"
        :show-all-levels="false"
        expandTrigger="hover"
        @keyup.enter.native="handleFilter"
        @change="handleNatureChaChange"
        clearable></el-cascader>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-refresh" :disabled="ishandleSyncDisable" @click="handleSync">同步原料</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" :disabled="ishandleExportDisable" @click="handleExport">导出</el-button>
    </div>
  <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
      <el-table-column label='原料编号' sortable="custom" prop='spec_no' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.spec_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='原料名' sortable="custom" prop='spec_name' align="center" width="350" show-overflow-tooltip >
        <template slot-scope="scope">
          <span>{{ scope.row.spec_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='INCI名' prop='inci_name' align="center" width="300" show-overflow-tooltip>
        <template slot-scope="scope">
          <span v-if="scope.row.inci_list.length==1">{{ scope.row.inci_list[0].inci_name }}</span>
          <el-popover placement="right" width="600" trigger="click" v-if="scope.row.inci_list.length>1">
              <div style="max-height:400px;overflow-y:auto">
                  <el-table :data="scope.row.inci_list">
                    <el-table-column label='INCI名' prop='inci_name' align="center" :show-overflow-tooltip="true">
                      <template slot-scope="scope">
                        <span>{{ scope.row.inci_name }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column label='比例' prop='ratio' align="center" :show-overflow-tooltip="true">
                        <template slot-scope="scope">
                          <el-tooltip placement="top">
                            <span>{{ scope.row.ratio }}</span>
                          </el-tooltip>
                        </template>
                    </el-table-column>
                  </el-table>
              </div>
              <span slot="reference" style="cursor: pointer;color:rgb(66, 185, 131);text-decoration:underline">
                  <i class="el-icon-zoom-in" style="color:#42b983;font-size:14px;" />复配原料</span>
          </el-popover>
        </template>
      </el-table-column>
      <el-table-column label='比例' sortable="custom" prop='ratio' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.ratio}}</span>
        </template>
      </el-table-column>
      <el-table-column label='单位' sortable="custom" prop='unit' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.unit}}</span>
        </template>
      </el-table-column>
      <el-table-column label='品牌名' sortable="custom" prop='brand_name' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.brand_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='原料属性' sortable="custom" prop='nature' align="center" width="150" show-overflow-tooltip>
        <template slot-scope="scope">
          <span>{{ scope.row.nature}}</span>
        </template>
      </el-table-column>
      <el-table-column label='备注' sortable="custom" prop='remark' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.remark}}</span>
        </template>
      </el-table-column>
      <el-table-column label='更新人' sortable="custom" prop='update_user_name' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.update_user_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='更新时间' sortable="custom" prop='update_time' align="center" :formatter="parseTime">
        </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :title="type=='create'?'新增':'编辑'" :visible.sync="dialogFormVisible" :append-to-body="true" width="80%">
      <el-form v-loading="fomrLoading" :model="formdata" :rules="rules" ref="ruleForm" label-width="130px" class="demo-ruleForm">
        <el-row>
          <el-col :span="6">
            <el-form-item label='原料编号' prop='spec_no'>
              <el-input placeholder='原料编号'  v-trim v-model='formdata.spec_no' disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label='原料名' prop='spec_name'>
              <el-input placeholder='原料名'  v-trim v-model='formdata.spec_name'></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label='品牌名' prop='brand_name'>
              <el-input placeholder='品牌名'  v-trim v-model='formdata.brand_name' disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label='备注' prop='remark'>
              <el-input placeholder='备注'  v-trim v-model='formdata.remark'></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label='原料属性' prop='formdata_nature'>
              <el-cascader
                :options="nature_list"
                :props="cascaderProps"
                v-trim v-model="formdata.formdata_nature"
                collapse-tags
                placeholder='原料属性'
                style="width: 100%"
                @change="handleFormNatureChaChange"
                expandTrigger="hover"
                :show-all-levels="false"
                clearable
                ></el-cascader>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label='' width="80px" label-width="60px">
              <el-button v-waves class="filter-item" icon="el-icon-plus" @click="handleAddAttr">添加属性</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" :disabled="issubmitDisable" @click="submitApply('ruleForm')">保存</el-button>
      </div>
      <div class="filter-container">
        
        <!-- <el-button v-waves class="filter-item" icon="el-icon-plus" @click="handleAddInci">添加INCI</el-button> -->
        <el-button v-waves class="filter-item" icon="el-icon-upload2" @click="handleImportInci">上传INCI</el-button>
        <el-button v-waves class="filter-item" icon="el-icon-download" @click="handleExportInci">下载INCI</el-button>
        <el-button v-waves class="filter-item" icon="el-icon-plus" @click="handleAddInciRow">增加INCI关联</el-button>
      </div>
      <el-table key="1" :data="formdata.inci_list" border fit stripe highlight-current-row style="width: 100%;" height="433">
        <el-table-column label="INCI(英-中文名称)" prop="inci_name" align="left">
          <template slot-scope="scope">
            <span>{{scope.row.inci_name}}</span>
          </template>
        </el-table-column>
        <el-table-column label="选择INCI" align="center">
          <template slot-scope="scope">
            <el-select v-trim v-model='scope.row.inciobj' clearable filterable remote :remote-method="remoteInciMethod" placeholder='INCI名' value-key="id" style="width: 200px;" class="filter-item" @change="((value) => {remoteChange(value,scope.$index)})">
              <el-option v-for="item in inci_names" :key="item.value" :label="`${item.english_name}-${item.chinese_name}`" :value="item" style="height:auto">
                <div>{{item.english_name}}</div>
                <div>{{item.chinese_name}}</div>
              </el-option>
              <!-- <div v-if="INCI_name_list.length > 49"  class="search-keyword">
                <span>只显示前50条结果，请完善搜索关键字</span>
              </div> -->
            </el-select>
          </template>
        </el-table-column>
        <el-table-column label="比例" prop="ratio" align="center" width="100">
          <template slot-scope="scope">
            <el-input v-trim v-model="scope.row.ratio" size="mini"></el-input>
          </template>
        </el-table-column>
        <el-table-column label="备注" prop="remark" align="center">
          <template slot-scope="scope">
            <el-input v-trim v-model="scope.row.remark" size="mini"></el-input>
          </template>
        </el-table-column>
        <el-table-column label="操作" prop="default_field_sort" width="100" align="center">
              <template slot-scope="scope">
                <el-button type="danger" @click="handleDeleteRow(scope.row)">删除</el-button>
              </template>
            </el-table-column>
      </el-table>
    </el-dialog>
    <el-dialog title="新增INCI" :visible.sync="dialogInciFormVisible" :append-to-body="true" width="80%">
          <el-form :model="InciformData" :rules="InciRules" ref="ruleInciForm" label-width="130px" class="demo-ruleForm">
            <el-row>
              <el-col :span="8">
                <el-form-item label='INCI英文名称' prop='english_name'>
                  <el-input placeholder='INCI英文名称'  v-trim v-model='InciformData.english_name'></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label='INCI中文名称' prop='chinese_name'>
                  <el-input placeholder='INCI中文名称'  v-trim v-model='InciformData.chinese_name'></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label='备注' prop='remark'>
                  <el-input placeholder='备注'  v-trim v-model='InciformData.remark'></el-input>
                </el-form-item>
              </el-col>
            </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogInciFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitInciApply('ruleForm')">保存</el-button>
      </div>
    </el-dialog>
    <el-dialog title="上传" :visible.sync="dialogUploadVisible" :append-to-body="true">
      <el-form ref="send" :model="formdata1" label-position="left" label-width="180px">
        <el-form-item label="下载模板">
          <a target="view_window" :href="exampleFile">
            <i class="el-icon-document"></i>下载模板</a>
        </el-form-item>
        <el-form-item label="上传文件">
          <UploadFile :files="file_url" v-if="dialogUploadVisible" id="logo" :acceptedFiles="'.xlsx,'" :maxFiles="1" :disabled='true' @changeFile="changeFile"></UploadFile>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadVisible = false">取消</el-button>
        <el-button type="primary" @click="submitFile()">确认</el-button>
      </div>
    </el-dialog>
    <el-dialog title="新增属性" top="1vh" :visible.sync="dialogAttrVisible" :append-to-body="true" :before-close="handleClose">
      <div style="padding: 0 0 60px 0;overflow: hidden;">
        <AttributeList></AttributeList>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitAttr()">确认</el-button>
      </div>
    </el-dialog>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import { GetINCIById, GetINCIByName, GetAllMaterialGoods, GetAllINCI, GetAllMaterialBrand, SyncMaterialGoods, GetAllMaterialNature, GetMaterialGoodsByCondition, EditMaterialGoodsById, AddINCIInfo, GetINCIByCondition, ImportINCI } from "@/api/ownbrand";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import UploadFile from "@/components/UploadFile";
import AttributeList from "./AttributeList";
import _ from "lodash"
export default {
  name: "MaterialList",
  components: { Pagination, Contextmenu, UploadFile, AttributeList },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: true, //加载loading
      exampleFile: process.env.BASE_CDN_API+"/erpapi/Uploads/20200617/incif58579eccb2c48cdaf0edef4dcf34f2f_10b97ce7-899a-40f9-9824-fb992ad928f4.xlsx",
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      }, //搜索条件
      list: [], 
      nature: [],
      activeTableRow: {},
      type: "create",
      dialogFormVisible: false,
      dialogInciFormVisible: false,
      dialogUploadVisible: false,
      dialogAttrVisible: false,
      ishandleSyncDisable: false,
      ishandleExportDisable: false,
      issubmitDisable: false,
      cascaderProps: { multiple: true, label: "nature_name", value: "id" },
      formdata: {
        inci_list: [{
          inci_id: "",
          ratio: "",
          remark: ""
        }]
      },
      rules: {
        spec_name: [
          { required: true, message: "请填写原料名", trigger: "blur" }
        ],
        // formdata_nature: [
        //   { type: 'array', required: true, validator: (rule, value, callback) => {
        //     if(this.formdata.formdata_nature) value = this.formdata.formdata_nature;
        //     if(!value) callback(new Error('请填写原料属性'));
        //     if(value && value.length === 0) callback(new Error('请填写原料属性'));
        //     callback()
        //   }, trigger: 'change' }
        // ]
      },
      InciformData: {},
      InciRules: { 
        english_name: [
          { required: true, message: "请填写INCI英文名称", trigger: "blur" }
        ],
        chinese_name: [
          { required: true, message: "请填写INCI中文名称", trigger: "blur" }
        ],
      },
      formdata1: {},
      file_url: "",
      spec_list: [],
      INCI_name_list: [],
      brand_name_list: [],
      nature_list: [],
      mock_nature: [],
      inci_names: [],
      fomrLoading: false
    };
  },
 mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
  },
  created() {
    // 获取信息
    this.getInfo();
    this.getList();
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true;
      GetMaterialGoodsByCondition(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
          if (this.$refs.table) { 
          this.$refs.table.bodyWrapper.scrollTop = 0;
          }
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getInfo() {
      GetAllMaterialGoods().then(response => {
        if (response.data.res_status_code == 0) {
          this.spec_list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      // GetAllINCI().then(response => { // INCI名
      //   if (response.data.res_status_code == 0) {
      //     this.INCI_name_list = response.data.res_content;
      //   } else {
      //     this.$message({
      //       type: "error",
      //       message: response.data.res_message
      //     });
      //   }
      // });
      GetAllMaterialBrand().then(response => { // 品牌名
        if (response.data.res_status_code == 0) {
          this.brand_name_list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetAllMaterialNature().then(response => { // 原料属性
        if (response.data.res_status_code == 0) {
          this.nature_list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    async remoteMethod(query) {
      if(query === "") return;
      await GetINCIByName({ inci_name: query }).then(response => {
        if (response.data.res_status_code == 0) {
          this.INCI_name_list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    async remoteInciMethod(query) {
      if(query === "") return;
      await GetINCIByName({ inci_name: query }).then(response => {
        if (response.data.res_status_code == 0) {
          this.inci_names = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    sortChange(data) {
      const { prop, order } = data;
      if (order == "descending") {
        this.listQuery.direction = "desc";
      } else if (order == "ascending") {
        this.listQuery.direction = "asc";
      } else {
        this.listQuery.direction = "";
      }
      this.listQuery.order_by = prop;
      this.getList();
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    // 同步原料
    handleSync() {
      this.ishandleSyncDisable = true;
      SyncMaterialGoods().then(response => {
        if (response.data.res_status_code == 0) {
          this.getList();
          this.$message({
            type: "success",
            message: "同步成功"
          });
          this.ishandleSyncDisable = false;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
          this.ishandleSyncDisable = false;
        }
      })
    },
    // 导出
    handleExport() {
      this.ishandleExportDisable = true;
      GetMaterialGoodsByCondition({ ...this.listQuery, export_excel: 1 }).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          window.open(response.data.res_content);
          this.ishandleExportDisable = false;
        } else {
          this.ishandleExportDisable = false;
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // change原料属性
    handleNatureChaChange() {
      this.listQuery.nature = this.nature.map(item => {
        return item[item.length-1]
      })
      this.listQuery.nature = this.listQuery.nature.join(",")
    },
    // 编辑中change原料属性
    handleFormNatureChaChange() {
      if(this.formdata.formdata_nature) {
        this.formdata.nature = this.formdata.formdata_nature.map(item => {
          return item[item.length-1]
        })
        this.formdata.nature = this.formdata.nature.join(",");
      }
    },
    // 处理原料属性数据
    getCascaderObj(val,opt) {
      let self = this;
      return val.map(function (value) {
        for (let itm of opt) {
          if (itm.id == value) {
            self.mock_nature.unshift(itm.id)
            self.getCascaderObj([itm.parent_id], self.nature_list)
            return
          }else{
            if(self.isHasChid(itm)){
              self.getCascaderObj(val,itm.children)
            }
          }
        }
        return null;
      });
    },
    isHasChid(value) {
      return value.hasOwnProperty("children")
    },
    // 编辑
    async handleEdit() {
      this.dialogFormVisible = true;
      this.fomrLoading = true;
      this.type = "edit";
      this.inci_names = [];
      this.$nextTick(() => {
        this.$refs["ruleForm"].resetFields();
        this.formdata = _.cloneDeep(this.activeTableRow);
        if(this.formdata.nature_ids) { // 处理原料属性回显(后台只给最后一级id)
          let nature_ids = this.formdata.nature_ids.split(",");
          this.formdata.formdata_nature = this.mock_nature = [];
          nature_ids.map(item => {
            this.mock_nature = []; // 每次循环清空中间数组
            this.getCascaderObj([item],this.nature_list);
            this.formdata.formdata_nature.push(this.mock_nature); // 可回显最终格式[[1,2,3],[4,5,6]]
          })
          // 默认赋值nature
          this.formdata.nature = this.formdata.nature_ids;
        }else {
          // this.formdata.formdata_nature = [];
        }
        this.fomrLoading = false;
      })
    },
    // 提交
    submitApply() {
      this.$refs["ruleForm"].validate(valid => {
        if (valid) {
          this.issubmitDisable = true;
          let formdata = Object.assign({}, this.formdata);
          EditMaterialGoodsById(formdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "保存成功"
              });
              this.issubmitDisable = false;
              this.dialogFormVisible = false;
              this.getList();
              this.getInfo();
            } else {
              this.issubmitDisable = false;
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          });
        } else {
          return false;
        }
      });
    },
    remoteChange(value, index) {
      this.formdata.inci_list[index].inci_id = value.id;
      this.formdata.inci_list[index].inci_name = `${value.chinese_name}-${value.english_name}`;
    },
    // 添加属性
    handleAddAttr() {
      this.dialogAttrVisible = true;
    },
    // 确认添加属性
    submitAttr() {
      this.getInfo();
      this.dialogAttrVisible = false;
    },
    handleClose() {
      this.getInfo();
      this.dialogAttrVisible = false;
    },
     // 新增INCI
    handleAddInci() {
      this.InciformData = Object.assign({}, {});
      this.dialogInciFormVisible = true;
    },
    // 确定新增INCI
    submitInciApply() {
      this.$refs["ruleInciForm"].validate(valid => {
        if (valid) {
          let InciformData = Object.assign({}, this.InciformData);
          AddINCIInfo(InciformData).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "保存成功"
              });
              this.dialogInciFormVisible = false;
              this.getInfo();
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          });
        } else {
          return false;
        }
      });
    },
    // 上传inci
    handleImportInci() {
      this.dialogUploadVisible = true;
      this.file_url = ""
    },
    changeFile(i) {
      this.file_url = i;
    },
    // 确定上传
    submitFile() {
      ImportINCI({ file_path: this.file_url }).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "保存成功"
          });
          this.dialogUploadVisible = false;
          this.getInfo();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 下载inci
    handleExportInci() {
      GetINCIByCondition({ export_excel: 1 }).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          window.open(response.data.res_content);
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // table添加新行
    handleAddInciRow() {
      this.formdata.inci_list.forEach(item => {
        item.inciobj = {}
      })
      this.formdata.inci_list.push({
        inci_id: "",
        ratio: "",
        remark: "",
      })
      
    },
    handleDeleteRow(item) {
      let index = this.formdata.inci_list.indexOf(item)
      if (index !== -1) {
          this.formdata.inci_list.splice(index, 1)
      }
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    parseTime(row, column) {
      if (column.property == 'update_time') return parseTime(row.update_time);
    }
  }
};
</script>

