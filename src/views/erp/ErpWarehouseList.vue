<template>
    <div class="app-container">
        <div class="filter-container">
            <el-input placeholder='仓库编号' v-trim v-model='listQuery.warehouse_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-input placeholder='仓库名称' v-trim v-model='listQuery.name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">新增</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
            <el-table-column label='仓库编号' sortable="custom" prop='warehouse_no' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.warehouse_no}}</span>
                </template>
            </el-table-column>
            <el-table-column label='仓库名称' sortable="custom" prop='name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='仓库类别' sortable="custom" prop='types' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.types}}</span>
                </template>
            </el-table-column>
            <el-table-column label='地址' sortable="custom" prop='address' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.address}}</span>
                </template>
            </el-table-column>
            <el-table-column label='联系人' sortable="custom" prop='contact' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.contact}}</span>
                </template>
            </el-table-column>
            <el-table-column label='邮编' sortable="custom" prop='zip' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.zip}}</span>
                </template>
            </el-table-column>
            <el-table-column label='手机' sortable="custom" prop='mobile' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.mobile}}</span>
                </template>
            </el-table-column>
            <el-table-column label='固话' sortable="custom" prop='telno' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.telno}}</span>
                </template>
            </el-table-column>
            <el-table-column label='拣货员数量' sortable="custom" prop='picker_num' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.picker_num}}</span>
                </template>
            </el-table-column>
            <el-table-column label='外部编号' sortable="custom" prop='ext_warehouse_no' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.ext_warehouse_no}}</span>
                </template>
            </el-table-column>
            <el-table-column label='残次品库' sortable="custom" prop='is_defect' align="center">
                <template slot-scope="scope">
                    <el-tag type='primary' v-if="scope.row.is_defect=='1'">是</el-tag>
                    <el-tag type='info' v-if="scope.row.is_defect=='0'">否</el-tag>
                </template>
            </el-table-column>
            <el-table-column label='停用' sortable="custom" prop='is_disabled' align="center">
                <template slot-scope="scope">
                    <el-tag type='success' v-if="scope.row.is_disabled=='0'">否</el-tag>
                    <el-tag type='info' v-if="scope.row.is_disabled=='1'">是</el-tag>
                </template>
            </el-table-column>
            <el-table-column label='使用外部库存' sortable="custom" prop='is_outer_stock' align="center">
                <template slot-scope="scope">
                    <el-tag type='info' v-if="scope.row.is_outer_stock=='0'">否</el-tag>
                    <el-tag type='success' v-if="scope.row.is_outer_stock=='1'">是</el-tag>
                </template>
            </el-table-column>
        </el-table>
        <Contextmenu ref="menu">
            <div slot="menuList">
                <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
                    <span>编辑</span>
                </el-dropdown-item>
            </div>
        </Contextmenu>
        <el-dialog :title="type=='create'?'新增':'编辑'" :visible.sync="dialogFormVisible" :append-to-body="true" width="70%">
            <el-form ref="send" :model="formdata" :rules="rules" label-position="left" label-width="110px">
                <el-row :gutter="20">
                    <el-col :span="8">
                        <el-form-item label="仓库编号" prop="warehouse_no">
                            <el-input type="text" placeholder="仓库编号" v-trim v-model="formdata.warehouse_no"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="仓库名称" prop="name">
                            <el-input type="text" placeholder="仓库名称" v-trim v-model="formdata.name"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="仓库类别" prop="type">
                            <el-select v-trim v-model="formdata.type" :disabled="type=='edit'?true:false" clearable filterable placeholder="子平台">
                                <el-option v-for="item in formdatatype" :key="item.value" :label="item.name" :value="item.value_int">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row :gutter="20">
                    <!-- <el-col :span="8">
                        <el-form-item label="残次品库" prop="is_defect">
                            <el-select v-trim v-model="formdata.is_defect" clearable filterable placeholder="残次品库">
                                <el-option v-for="item in is_defect" :key="item.value" :label="item.label" :value="item.value">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col> -->
                    <el-col :span="8">
                        <el-form-item label="联系人" prop="contact">
                            <el-input type="text" placeholder="联系人" v-trim v-model="formdata.contact"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="邮编" prop="zip">
                            <el-input type="text" placeholder="邮编" v-trim v-model="formdata.zip"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row :gutter="20">
                    <el-col :span="8">
                        <el-form-item label="手机" prop="mobile">
                            <el-input type="text" placeholder="手机" v-trim v-model="formdata.mobile"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="固话" prop="telno">
                            <el-input type="text" placeholder="固话" v-trim v-model="formdata.telno"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="备注" prop="remark">
                            <el-input type="text" placeholder="备注" v-trim v-model="formdata.remark"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row :gutter="20">
                    <el-col :span="8">
                        <el-form-item label="省份" prop="province">
                            <el-select v-trim v-model="formdata.province" clearable filterable placeholder="省份" @change="getCity">
                                <el-option v-for="item in province" :key="item.province_id" :label="item.name" :value="item.province_id">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="城市" prop="city">
                            <el-select v-trim v-model="formdata.city" clearable filterable placeholder="城市" @change="getDistrict">
                                <el-option v-for="item in city" :key="item.city_id" :label="item.name" :value="item.city_id">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="区县" prop="district">
                            <el-select v-trim v-model="formdata.district" clearable filterable placeholder="区县">
                                <el-option v-for="item in district" :key="item.district_id" :label="item.name" :value="item.district_id">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row :gutter="20">
                    <el-col :span="8">
                        <el-form-item label="地址" prop="address">
                            <el-input type="text" placeholder="地址" v-trim v-model="formdata.address"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="外部编号" prop="ext_warehouse_no">
                            <el-input type="text" placeholder="外部编号" v-trim v-model="formdata.ext_warehouse_no"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="COD物流" prop="cod_logistics_id">
                            <el-select v-trim v-model="formdata.cod_logistics_id" clearable filterable placeholder="COD物流">
                                <el-option v-for="item in logistics_id" :key="item.logistics_id" :label="item.logistics_name" :value="item.logistics_id">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row :gutter="20">
                    <el-col :span="8">
                        <el-form-item label="拣货员数量" prop="picker_num">
                            <el-input-number placeholder="拣货员数量" v-trim v-model="formdata.picker_num"></el-input-number>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="使用外部库存" prop="is_outer_stock">
                            <el-checkbox label="使用外部库存" v-trim v-model="formdata.is_outer_stock" :true-label="1" :false-label="0"></el-checkbox>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="停用" prop="is_disabled">
                            <el-checkbox label="停用" v-trim v-model="formdata.is_disabled" :true-label="1" :false-label="0"></el-checkbox>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisible = false">取消</el-button>
                <el-button type="primary" @click="submitApply('send')">保存</el-button>
            </div>
        </el-dialog>

        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    </div>
</template>
<script>
import { GetWarehouseList, AddWarehouse } from "@/api/erp";
import {
  ProvinceList,
  CityList,
  DistrictList,
  LogisticsList,
  GetBaseList
} from "@/api/erpCommon";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
export default {
  name: "erpWarehouseList",
  components: { Pagination, Contextmenu },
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
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      }, //搜索条件
      list: [],
      activeTableRow: {},
      type: "create",
      dialogFormVisible: false,
      formdata: {},
      rules: {
        warehouse_no: [
          { required: true, message: "请填写仓库编号", trigger: "change" }
        ],
        name: [{ required: true, message: "请填写仓库名称", trigger: "change" }]
      },
      is_defect: [{ label: "是", value: "1" }, { label: "否", value: "0" }],
      province: [],
      city: [{ city_id: 0, name: "无" }],
      district: [{ district_id: 0, name: "无" }],
      logistics_id: [],
      formdatatype:[]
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
      GetWarehouseList(this.listQuery).then(response => {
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
      ProvinceList().then(response => {
        if (response.data.res_status_code == 0) {
          this.province = response.data.res_content;
          this.province.push({ province_id: 0, name: "无" });
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      LogisticsList().then(response => {
        if (response.data.res_status_code == 0) {
          this.logistics_id = response.data.res_content;
          this.logistics_id.push({ logistics_id: 0, logistics_name: "无" });
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetBaseList({code:'warehouse_type'}).then(response => {
        if (response.data.res_status_code == 0) {
          this.formdatatype = response.data.res_content;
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
    handleAdd() {
      this.formdata = Object.assign({}, {});
      this.dialogFormVisible = true;
      this.type = "create";
    },
    handleEdit() {
      this.formdata = Object.assign(this.activeTableRow, {});
      this.dialogFormVisible = true;
      this.type = "edit";
      if (this.formdata.province) {
        this.getDistrict();
        this.getCity();
      }
    },
    getCity() {
      this.$set(this.formdata, "district", "");
      this.$set(this.formdata, "city", "");
      CityList({ province_id: this.formdata.province }).then(response => {
        if (response.data.res_status_code == 0) {
          this.city = response.data.res_content;
          this.city.push({ city_id: 0, name: "无" });
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getDistrict() {
      this.$set(this.formdata, "district", "");
      DistrictList({ city_id: this.formdata.city }).then(response => {
        if (response.data.res_status_code == 0) {
          this.district = response.data.res_content;
          this.district.push({ district_id: 0, name: "无" });
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 提交
    submitApply() {
      this.$refs["send"].validate(valid => {
        if (valid) {
          let formdata = Object.assign({}, this.formdata);
          AddWarehouse(formdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "保存成功"
              });
              this.dialogFormVisible = false;
              this.getList();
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
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    }
  }
};
//{"search":[{"type":"input","placeholder":"仓库编号","model":"warehouse_no","dataname":"","func":"","label":"","value":"","format":""},{"type":"input","placeholder":"仓库名称","model":"name"}],"add":{"show":true,"link":""},"table":[{"label":"仓库编号","prop":"warehouse_no","content":"warehouse_no","type":"text"},{"label":"仓库名称","prop":"name","content":"name","type":"text"},{"label":"仓库类别","prop":"type","content":"type","type":"text"},{"label":"地址","prop":"address","content":"address","type":"text"},{"prop":"contact","content":"contact","type":"text","label":"联系人"},{"label":"邮编","prop":"zip","type":"text","content":"zip"},{"label":"手机","prop":"mobile","content":"mobile","type":"text"},{"label":"固话","prop":"telno","content":"telno","type":"text"},{"label":"拣货员数量","prop":"picker_num","content":"picker_num","type":"text"},{"label":"外部编号","prop":"ext_warehouse_no","content":"ext_warehouse_no","type":"text"},{"label":"残次品库","prop":"is_defect","content":"is_defect","type":"tag","enum":[{"type":"primary","status_code":"1","status":"是"},{"type":"info","status_code":"0","status":"否"}]},{"label":"停用","type":"tag","prop":"is_disabled","content":"is_disabled","enum":[{"type":"success","status_code":"0","status":"否"},{"type":"info","status_code":"1","status":"是"}]},{"label":"使用外部库存","prop":"is_outer_stock","content":"is_outer_stock","type":"tag","enum":[{"type":"info","status_code":"0","status":"否"},{"type":"success","status_code":"1","status":"是"}]}],"name":"erpWarehouseList","file":"erp","pagesize":"50","port":"GetWarehouseList","iscontextmenu":true}
</script>

