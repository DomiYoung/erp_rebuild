<template>
  <div class="app-container">
    <split-pane split="horizontal" :style="{height:height}" :default-percent='70'>
      <template slot="paneL" >
        <div class="filter-container">
          <el-input placeholder="店铺编号" v-trim v-model="listQuery.shop_no" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input placeholder="店铺名称" v-trim v-model="listQuery.shop_name" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input placeholder="分组" v-trim v-model="listQuery.group_id" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input placeholder="平台账号" v-trim v-model="listQuery.account_nick" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-select v-trim v-model="listQuery.auth_state" clearable filterable placeholder="授权状态" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in auth_state" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
          <el-date-picker type="date" placeholder="授权时间" v-trim v-model="listQuery.auth_time" value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
          <el-input placeholder="授权到期时间" v-trim v-model="listQuery.expire_time" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-checkbox label="启用推送" v-trim v-model="listQuery.push_rds_id" true-label="1" false-label="0"></el-checkbox>
          <el-checkbox label="停用" v-trim v-model="listQuery.is_disabled" true-label="1" false-label="0"></el-checkbox>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">新增</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" height="75%" class="tablestyle" header-cell-class-name="headerstyle">
          <el-table-column label="店铺编号" sortable="custom" prop="shop_no" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.shop_no}}</span>
            </template>
          </el-table-column>
          <el-table-column label="店铺名称" sortable="custom" prop="shop_name" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.shop_name}}</span>
            </template>
          </el-table-column>
          <el-table-column label="分组" width="60" sortable="custom" prop="group_id" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.group_id}}</span>
            </template>
          </el-table-column>
          <el-table-column label="平台" width="60" sortable="custom" prop="platform_name" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.platform_name}}</span>
            </template>
          </el-table-column>
          <el-table-column label="子平台" sortable="custom" prop="sub_platform_name" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.sub_platform_name}}</span>
            </template>
          </el-table-column>
          <el-table-column label="平台账号" sortable="custom" prop="account_nick" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.account_nick}}</span>
            </template>
          </el-table-column>
          <el-table-column label="授权状态" sortable="custom" prop="auth_state" align="center">
            <template slot-scope="scope">
              <el-tag type="info" v-if="scope.row.auth_state=='0'">未授权</el-tag>
              <el-tag type="success" v-if="scope.row.auth_state=='1'">已授权</el-tag>
              <el-tag type="danger" v-if="scope.row.auth_state=='2'">授权失效</el-tag>
              <el-tag type="danger" v-if="scope.row.auth_state=='3'">授权停用</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="授权时间" sortable="custom" prop="auth_time" align="center" :formatter="parseTime">
          </el-table-column>
          <el-table-column label="授权到期时间" sortable="custom" prop="expire_time" align="center" :formatter="parseTime">
          </el-table-column>
          <el-table-column label="启用推送" sortable="custom" prop="push_rds_id" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.push_rds_id}}</span>
            </template>
          </el-table-column>
          <el-table-column label="停用" sortable="custom" prop="is_disabled" align="center">
            <template slot-scope="scope">
              <el-tag type="danger" v-if="scope.row.is_disabled=='1'">是</el-tag>
              <el-tag type="success" v-if="scope.row.is_disabled=='0'">否</el-tag>
            </template>
          </el-table-column>
        </el-table>
        <Contextmenu ref="menu" :offsetX="20" :offsetY="30">
          <div slot="menuList">
            <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
              <span>编辑</span>
            </el-dropdown-item>
          </div>
        </Contextmenu>
        <el-dialog :title="type=='create'?'新增':'编辑'" :visible.sync="dialogFormVisible" :append-to-body="true" width="70%">
          <el-form ref="send" :model="formdata" :rules="rules" label-position="left" label-width="160px">
            <el-row :gutter="20">
              <el-col :span="8">
                <el-form-item label="店铺平台" prop="platform_id">
                  <el-select v-trim v-model="formdata.platform_id" :disabled="type=='edit'?true:false" clearable filterable placeholder="店铺平台" @change="getChildrenPlatform">
                    <el-option v-for="item in platform_id" :key="item.platform_id" :label="item.name" :value="item.platform_id">
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="子平台" prop="sub_platform_id">
                  <el-select v-trim v-model="formdata.sub_platform_id" :disabled="type=='edit'?true:false" clearable filterable placeholder="子平台">
                    <el-option v-for="item in sub_platform_id" :key="item.sub_platform_id" :label="item.sub_platform_name" :value="item.sub_platform_id">
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="店铺编号" prop="shop_no">
                  <el-input type="text" placeholder="店铺编号" v-trim v-model="formdata.shop_no"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="20">
              <el-col :span="8">
                <el-form-item label="店铺名称" prop="shop_name">
                  <el-input type="text" placeholder="店铺名称" v-trim v-model="formdata.shop_name"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="分组(自动合并)" prop="group_id">
                  <el-input-number type="number" placeholder="分组(自动合并)" v-trim v-model="formdata.group_id"></el-input-number>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="联系人" prop="contact">
                  <el-input type="text" placeholder="联系人" v-trim v-model="formdata.contact"></el-input>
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
                <el-form-item label="手机" prop="mobile">
                  <el-input type="text" placeholder="手机" v-trim v-model="formdata.mobile"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="电话" prop="telno">
                  <el-input type="text" placeholder="电话" v-trim v-model="formdata.telno"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="email" prop="email">
                  <el-input type="text" placeholder="email" v-trim v-model="formdata.email"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="20">
              <el-col :span="8">
                <el-form-item label="邮编" prop="zip">
                  <el-input type="text" placeholder="邮编" v-trim v-model="formdata.zip"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="地址" prop="address">
                  <el-input type="text" placeholder="地址" v-trim v-model="formdata.address"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="网站" prop="website">
                  <el-input type="text" placeholder="网站" v-trim v-model="formdata.website"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="20">
              <el-col :span="8">
                <el-form-item label="备注" prop="remark">
                  <el-input type="text" placeholder="备注" v-trim v-model="formdata.remark"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="使用物流" prop="logistics_id">
                  <el-select v-trim v-model="formdata.logistics_id" clearable filterable placeholder="使用物流">
                    <el-option v-for="item in logistics_id" :key="item.logistics_id" :label="item.logistics_name" :value="item.logistics_id">
                    </el-option>
                  </el-select>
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
                <el-form-item label="货品设置" prop="is_setwarebygoods">
                  <el-select v-trim v-model="formdata.is_setwarebygoods" clearable filterable placeholder="货品设置">
                    <el-option v-for="item in is_setwarebygoods" :key="item.value" :label="item.label" :value="item.value">
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="禁用物流" prop="forbidden_logistics_list">
                  <el-select v-trim v-model="formdata.forbidden_logistics_list" multiple clearable filterable placeholder="禁用物流">
                    <el-option v-for="item in logistics_id" :key="item.logistics_id" :label="item.logistics_name" :value="item.logistics_id">
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="禁止按货品选择仓库" prop="is_forbidden_setwarebygoods">
                  <el-checkbox label="禁止按货品选择仓库" v-trim v-model="formdata.is_forbidden_setwarebygoods" :true-label="1" :false-label="0"></el-checkbox>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="20">
              <el-col :span="8">
                <el-form-item label="停用" prop="is_disabled">
                  <el-checkbox label="停用" v-trim v-model="formdata.is_disabled" :true-label="1" :false-label="0"></el-checkbox>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="禁止订单自动合并" prop="is_nomerge">
                  <el-checkbox label="禁止订单自动合并" v-trim v-model="formdata.is_nomerge" :true-label="1" :false-label="0"></el-checkbox>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="禁止订单自动拆分" prop="is_nosplit">
                  <el-checkbox label="禁止订单自动拆分" v-trim v-model="formdata.is_nosplit" :true-label="1" :false-label="0"></el-checkbox>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="20">
              <el-col :span="8">
                <el-form-item label="开启订单自动转预订单" prop="is_topreorder">
                  <el-checkbox label="开启订单自动转预订单" v-trim v-model="formdata.is_topreorder" :true-label="1" :false-label="0"></el-checkbox>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="禁止抓取订单" prop="is_undownload_trade">
                  <el-checkbox label="禁止抓取订单" v-trim v-model="formdata.is_undownload_trade" :true-label="1" :false-label="0"></el-checkbox>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="20">
              <el-col :span="24">
                <p class="fz-s flex_start_center">
                  <span>订单中单个货品的数量不小于</span>
                  <el-input type="text" style="width:150px" placeholder="大单的单品数量最低限制" v-trim v-model="formdata.great_deal_limit"></el-input>
                  <span>时指定订单仓库为</span>
                  <el-select v-trim v-model="formdata.great_deal_warehouse" clearable filterable placeholder="大单指定仓库">
                    <el-option v-for="item in great_deal_warehouse" :key="item.warehouse_id" :label="item.name" :value="item.warehouse_id">
                    </el-option>
                  </el-select>
                  <span>（填0或仓库为无代表不使用此功能）</span>
                </p>
              </el-col>
            </el-row>
          </el-form>
          <div slot="footer" class="dialog-footer">
            <el-button @click="dialogFormVisible = false">取消</el-button>
            <el-button type="primary" @click="submitApply('send')">保存</el-button>
          </div>
        </el-dialog>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
      </template>
      <template slot="paneR">
        <div style="background:white">
          <ErpLogisticsList :item="activeTableRow" :height="220" :shopId="activeTableRow.shop_id" />
        </div>
      </template>
    </split-pane>
  </div>
</template>
<script>
import { GetShopList, GetShopInfoById, SaveShop } from "@/api/erp";
import {
  PlatformList,
  SubPlatformList,
  ProvinceList,
  CityList,
  DistrictList,
  LogisticsList,
  WarehouseList
} from "@/api/erpCommon";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import splitPane from "vue-splitpane";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import ErpLogisticsList from "./components/ErpLogisticsList";
export default {
  name: "erpShopList",
  components: { Pagination, splitPane, Contextmenu, ErpLogisticsList },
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
      auth_state: [
        { label: "未授权", value: "0" },
        { label: "已授权", value: "1" },
        { label: "授权失效", value: "2" },
        { label: "授权停用", value: "3" }
      ],
      type: "create",
      dialogFormVisible: false,
      formdata: {},
      rules: {
        shop_no: [
          { required: true, message: "请填写店铺编号", trigger: "change" }
        ],
        shop_name: [
          { required: true, message: "请填写店铺名称", trigger: "change" }
        ],
        group_id: [{ required: true, message: "请填写分组", trigger: "change" }]
      },
      platform_id: [],
      sub_platform_id: [],
      province: [],
      city: [],
      district: [],
      logistics_id: [],
      is_setwarebygoods: [
        { label: "无", value: 0 },
        { label: "指定仓库", value: 1 }
      ],
      great_deal_warehouse: [],
      shopLogisticsList: []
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
      GetShopList(this.listQuery).then(response => {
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
      PlatformList().then(response => {
        if (response.data.res_status_code == 0) {
          this.platform_id = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      ProvinceList().then(response => {
        if (response.data.res_status_code == 0) {
          this.province = response.data.res_content;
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
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      WarehouseList().then(response => {
        if (response.data.res_status_code == 0) {
          this.great_deal_warehouse = response.data.res_content;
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
      this.getDetail();
    },
    getDetail() {
      GetShopInfoById({
        shop_id: this.activeTableRow.shop_id
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.formdata = response.data.res_content;
          this.getChildrenPlatform();
          if (this.formdata.province) {
            this.getDistrict();
            this.getCity();
          }
          if (this.formdata.forbidden_logistics_list) {
            this.$set(
              this.formdata,
              "forbidden_logistics_list",
              this.formdata.forbidden_logistics_list.split(",")
            );
          }
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getChildrenPlatform() {
      SubPlatformList({ platform_id: this.formdata.platform_id }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.sub_platform_id = response.data.res_content;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        }
      );
    },
    getCity() {
      this.$set(this.formdata, "district", "");
      this.$set(this.formdata, "city", "");
      CityList({ province_id: this.formdata.province }).then(response => {
        if (response.data.res_status_code == 0) {
          this.city = response.data.res_content;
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
          if (formdata.forbidden_logistics_list.length > 0) {
            formdata.forbidden_logistics_list = formdata.forbidden_logistics_list.join(
              ","
            );
          }
          SaveShop(formdata).then(response => {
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
    },
    parseTime(row, column) {
      if (column.property == "auth_time") return parseTime(row.auth_time);
      if (column.property == "expire_time") return parseTime(row.expire_time);
    }
  }
};
//{"search":[{"type":"input","placeholder":"店铺编号","model":"shop_no","dataname":"","func":"","label":"","value":"","format":""},{"type":"input","placeholder":"店铺名称","model":"shop_name"},{"type":"input","placeholder":"分组","model":"group_id"},{"type":"input","placeholder":"平台账号","model":"account_nick"},{"type":"input","placeholder":"授权状态","model":"auth_state"},{"type":"datepicker","placeholder":"授权时间","model":"auth_time"},{"model":"expire_time","type":"input","placeholder":"授权到期时间"},{"type":"checkbox","true_label":"1","false_label":"0","placeholder":"启用推送","model":"push_rds_id"},{"type":"checkbox","placeholder":"停用","true_label":"1","false_label":"0","model":"is_disabled"}],"add":{"show":true,"link":""},"table":[{"label":"店铺编号","prop":"shop_no","type":"text","content":"shop_no"},{"label":"店铺名称","prop":"shop_name","type":"text","content":"shop_name"},{"label":"分组","type":"text","prop":"group_id","content":"group_id"},{"label":"平台","type":"text","prop":"platform_name","content":"platform_name"},{"label":"子平台","type":"text","prop":"sub_platform_name","content":"sub_platform_name"},{"label":"平台账号","type":"text","prop":"account_nick","content":"account_nick"},{"label":"授权状态","type":"tag","prop":"auth_state","content":"auth_state","enum":[{"type":"info","status_code":"0","status":"未授权"},{"type":"success","status_code":"1","status":"已授权"},{"type":"danger","status_code":"2","status":"授权失效"},{"type":"danger","status_code":"3","status":"授权停用"}]},{"label":"授权时间","type":"time","prop":"auth_time","content":"auth_time"},{"label":"授权到期时间","type":"time","prop":"expire_time","content":"expire_time"},{"label":"启用推送","type":"text","prop":"push_rds_id","content":"push_rds_id"},{"label":"停用","type":"tag","prop":"is_disabled","content":"is_disabled","enum":[{"type":"danger","status_code":"1","status":"是"},{"type":"success","status_code":"0","status":"否"}]}],"name":"erpShopList","file":"erp","pagesize":"50","port":"GetShopList","iscontextmenu":true}
</script>

<style scoped>
.app-container {
  padding: 20px;
  position: absolute;
  height: 100%;
  width: 100%;
  overflow: auto;
}
.components-container {
  position: relative;
  height: 100vh;
}

.left-container {
  background-color: #f38181;
  height: 100%;
}

.right-container {
  background-color: #fce38a;
  height: 200px;
}

.top-container {
  background-color: #fce38a;
  width: 100%;
  height: 100%;
}

.bottom-container {
  width: 100%;
  background-color: #95e1d3;
  height: 100%;
}
</style>
